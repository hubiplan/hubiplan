"""Verschlüsselte Datenbankfelder mit dem Schlüssel des Vereins (core/crypto.py).

Der Wert wird beim Speichern verschlüsselt (``pre_save``), am Objekt bleibt der
Klartext. Beim Laden wird entschlüsselt. In der Datenbank steht
``enc1:<Base64(Schlüsselnummer · Nonce · AES-GCM-Chiffrat)>``. Leere Werte bleiben leer.

Die Datenbank kann in diesen Feldern weder suchen noch sortieren. Deshalb sind nur
``isnull`` und der Vergleich mit dem leeren Wert erlaubt; jede andere Abfrage bricht
mit einem Fehler ab, statt still nichts zu finden. Werte ohne ``enc1:`` (von vor der
Umstellung) werden unverändert gelesen, bis ``daten_verschluesseln`` lief.

Wem ein Wert gehört, steht in ``encryption_org_id()`` des Modells, sonst in
``organization_id``, sonst in ``scope_id`` (Verbandsbereich, z. B. Kontaktdaten).
"""

from __future__ import annotations

import base64
import contextvars
import datetime
import json
import logging
import os
import struct

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from django.core.exceptions import FieldError
from django.db import models, transaction
from django.db.models.expressions import DatabaseDefault
from django.utils.translation import gettext

from . import crypto

logger = logging.getLogger(__name__)

PREFIX = "enc1:"
ALLOWED_LOOKUPS = {"isnull", "exact", "in"}


def is_encrypted(value) -> bool:
    return isinstance(value, str) and value.startswith(PREFIX)


def _aad(field) -> bytes:
    return f"{field.model._meta.label_lower}.{field.attname}".encode()


def encrypt_text(text: str, org_id: int, field) -> str:
    key_id, key = crypto.key_for_org(org_id)
    return encrypt_text_with_key(text, field, key_id, key)


def encrypt_text_with_key(text: str, field, key_id: int, key: bytes) -> str:
    """Mit einer fest ausgewählten Generation schreiben (Bestandsumstellung)."""
    nonce = os.urandom(12)
    ct = AESGCM(key).encrypt(nonce, text.encode(), _aad(field))
    return PREFIX + base64.b64encode(struct.pack(">Q", key_id) + nonce + ct).decode()


def decrypt_text(value: str, field) -> str:
    return _decrypt(value, field)[0]


def _decrypt(value: str, field) -> tuple[str, int]:
    try:
        raw = base64.b64decode(value[len(PREFIX) :])
        key_id = struct.unpack(">Q", raw[:8])[0]
    except (ValueError, struct.error) as exc:
        raise crypto.DecryptionError(gettext("Verschlüsselter Wert ist beschädigt.")) from exc
    key = crypto.key_by_id(key_id)
    try:
        return AESGCM(key).decrypt(raw[8:20], raw[20:], _aad(field)).decode(), key_id
    except InvalidTag as exc:
        raise crypto.DecryptionError(gettext("Verschlüsselter Wert ist verändert.")) from exc


# Zuletzt entschlüsselter Wert je Feld mit seiner Schlüsselnummer. Django wandelt eine Zeile
# um und baut sofort danach das Objekt (from_db); erst dort steht fest, wem die Zeile gehört.
_seen: contextvars.ContextVar[dict | None] = contextvars.ContextVar(
    "hubiplan_enc_seen", default=None
)


def _remember(field, value, key_id: int) -> None:
    seen = _seen.get()
    if seen is None:
        seen = {}
        _seen.set(seen)
    # Je Feld eine Liste: Holt eine Abfrage per select_related dasselbe Modell zweimal (z. B.
    # Eintrag und übergeordneter Eintrag), überschriebe sonst die zweite Zeile die erste und
    # deren Wert bliebe ungeprüft (Sicherheitsprüfung 06.12.2026, M-02)
    seen.setdefault(field, []).append((value, key_id))


def check_owner(instance) -> None:
    """Gehört der Schlüssel jedes gerade entschlüsselten Werts dem Inhaber der Zeile?

    Sonst hat jemand mit Schreibzugriff auf die Datenbank das Chiffrat aus einer Zeile
    eines anderen Vereins hierher kopiert (Sicherheitsprüfung 29.11.2026, H-08). Der Wert
    gilt dann wie ein veränderter Wert als nicht lesbar. Abfragen mit ``values()`` bauen
    kein Objekt und bleiben ungeprüft."""
    seen = _seen.get()
    if not seen:
        return
    # Erst alle Werte dieser Zeile einsammeln: Das Nachladen des Inhabers unten baut selbst
    # ein Objekt und darf ihre Einträge nicht vorher verbrauchen
    found = []
    for field in instance._meta.concrete_fields:
        if not isinstance(field, EncryptedMixin):
            continue
        entries = seen.get(field)
        if not entries:
            continue
        value = instance.__dict__.get(field.attname)
        for i, entry in enumerate(entries):
            if value is entry[0]:
                found.append((field, entries.pop(i)))
                break
        if not entries:
            seen.pop(field, None)
    if not found:
        return
    org_id = _owner_of_loaded(instance)
    if org_id is None:
        if callable(getattr(instance, "encryption_org_id", None)):
            # Eigene Zuordnung, die unter RLS nicht immer nachzusehen ist (Verbund): wie bisher
            return
        # Ohne Verein in der Zeile hätte der Wert nie verschlüsselt werden können
        # (_owner_or_fail): untergeschoben (Sicherheitsprüfung 06.12.2026, M-02)
        for field, _entry in found:
            if field.strict:
                raise crypto.DecryptionError(gettext("Verschlüsselter Wert ist verändert."))
            logger.warning("Wert in %s ohne Inhaber", field.model._meta.label)
            instance.__dict__[field.attname] = field._broken()
        return
    holder = None
    for field, entry in found:
        key_holder = crypto.key_holder(entry[1])
        # Meist gehört der Schlüssel der Organisation selbst; nur sonst (Untereinheit) den
        # Inhaber nachschlagen
        if key_holder == org_id:
            continue
        if holder is None:
            holder = crypto.key_owner_id(org_id)
        if key_holder == holder:
            continue
        if field.strict:
            raise crypto.DecryptionError(gettext("Verschlüsselter Wert ist verändert."))
        logger.warning("Wert in %s mit fremdem Schlüssel", field.model._meta.label)
        instance.__dict__[field.attname] = field._broken()


def _owner_of_loaded(instance) -> int | None:
    """Inhaber einer gerade geladenen Zeile, auch wenn ``only()``/``defer()`` ihn weggelassen
    hat: dann eigens nachlesen statt die Prüfung auszulassen (Sicherheitsprüfung 04.12.2026,
    BE-H2)."""
    deferred = {"organization_id", "scope_id"} & instance.get_deferred_fields()
    if not deferred or callable(getattr(instance, "encryption_org_id", None)):
        return owner_org_id(instance)
    names = [n for n in ("organization_id", "scope_id") if n in deferred]
    row = type(instance)._base_manager.filter(pk=instance.pk).values_list(*names).first()
    if row is None:
        return None
    for name, value in zip(names, row, strict=True):
        instance.__dict__[name] = value
    return owner_org_id(instance)


def reset_seen() -> None:
    """Gemerkte Schlüssel am Ende einer Anfrage verwerfen (Werte aus ``values()`` bleiben
    sonst bis zur nächsten Anfrage desselben Threads liegen)."""
    _seen.set(None)


def install_owner_check() -> None:
    """``from_db`` aller Modelle mit verschlüsselten Feldern um ``check_owner`` ergänzen."""
    from django.apps import apps

    for model in apps.get_models():
        if not any(isinstance(f, EncryptedMixin) for f in model._meta.concrete_fields):
            continue
        original = model.from_db.__func__
        if getattr(original, "_owner_check", False):
            continue

        def from_db(cls, db, field_names, values, _original=original):
            instance = _original(cls, db, field_names, values)
            check_owner(instance)
            return instance

        from_db._owner_check = True
        model.from_db = classmethod(from_db)


def owner_org_id(instance) -> int | None:
    getter = getattr(instance, "encryption_org_id", None)
    if callable(getter):
        return getter()
    for attname in ("organization_id", "scope_id"):
        value = getattr(instance, attname, None)
        if value is not None:
            return value
    return None


def _owner_or_fail(instance, field) -> int:
    org_id = owner_org_id(instance)
    if org_id is None:
        raise FieldError(
            f"{field.model._meta.label}.{field.name}: Verein für die Verschlüsselung fehlt."
        )
    return org_id


def update_encrypted(qs, **values):
    """Konstante Änderungen an bereichsgebundenen Kopien, etwa bei Löschfristen.

    Der übergebene Berechtigungs-/Fachfilter bleibt erhalten. Je Organisation wird
    mit ihrem Schlüssel vorbereitet; keine Signale und keine Änderung an updated_at,
    wie beim bisherigen update(). Person mit Suchmarken benötigt weiterhin save().
    """
    if qs.query.is_sliced:
        raise TypeError("Sammeländerungen benötigen ein ungeschnittenes QuerySet.")
    encrypted = {name: qs.model._meta.get_field(name) for name in values}
    count = 0
    with transaction.atomic(using=qs.db):
        org_ids = list(qs.order_by().values_list("organization_id", flat=True).distinct())
        for org_id in org_ids:
            instance = qs.model(organization_id=org_id)
            prepared = {
                name: encrypted[name].stored_value(instance, value)
                if isinstance(encrypted[name], EncryptedMixin)
                else value
                for name, value in values.items()
            }
            count += qs.filter(organization_id=org_id).update(**prepared)
    return count


class EncryptedMixin:
    """Gemeinsamer Teil für Text- und JSON-Felder.

    ``plain_values``: feste Werte, die im Klartext bleiben dürfen (z. B. „geleert“),
    damit die Datenbank danach filtern kann. Sie verraten nichts über den Inhalt."""

    empty_values_db = ("", None)

    def __init__(self, *args, plain_values=(), strict=False, **kwargs):
        self.plain_values = tuple(plain_values)
        self.strict = strict
        super().__init__(*args, **kwargs)

    def deconstruct(self):
        name, path, args, kwargs = super().deconstruct()
        if self.strict:
            kwargs["strict"] = True
        return name, path, args, kwargs

    def _stays_plain(self, value) -> bool:
        return value in self.empty_values_db or value in self.plain_values

    def _plain_to_text(self, value) -> str:
        return value

    def _text_to_plain(self, text: str):
        return text

    def _broken(self):
        return ""

    def pre_save(self, model_instance, add):
        value = getattr(model_instance, self.attname)
        if isinstance(value, DatabaseDefault):
            if self._stays_plain(self.db_default):
                return value
            raise FieldError("Verschlüsselte Felder erlauben nur leere Datenbank-Standardwerte.")
        # Eingaben sind immer Klartext, auch wenn sie mit „enc1:“ beginnen: Sonst ließe sich ein
        # Chiffrat aus einem Datenbank-Dump einschleusen und über die API entschlüsselt lesen
        # (Gesamtaudit 15.11., OPS-01; früher nur für strenge Felder). Gespeicherte Werte kommen
        # beim Laden entschlüsselt an; Bestandsläufe schreiben direkt in die Datenbank.
        if self._stays_plain(value):
            return value
        text = self._plain_to_text(value)
        return encrypt_text(text, _owner_or_fail(model_instance, self), self)

    def stored_value(self, instance, value):
        """Gespeicherte (verschlüsselte) Form eines Werts, z. B. für ``update()``."""
        old = getattr(instance, self.attname)
        setattr(instance, self.attname, value)
        try:
            return self.pre_save(instance, False)
        finally:
            setattr(instance, self.attname, old)

    def decrypt_db_value(self, value):
        if not is_encrypted(value):
            return value
        try:
            text, key_id = _decrypt(value, self)
            plain = self._text_to_plain(text)
        except crypto.DecryptionError:
            if self.strict:
                raise
            # Schlüssel gelöscht (Verein entfernt) oder Wert verändert
            logger.warning("Wert in %s nicht lesbar", self.model._meta.label)
            return self._broken()
        _remember(self, plain, key_id)
        return plain

    def get_lookup(self, lookup_name):
        if lookup_name not in ALLOWED_LOOKUPS:
            raise FieldError(
                f"{self.model._meta.label}.{self.name} ist verschlüsselt: "
                f"Abfrage „{lookup_name}“ geht nicht in der Datenbank."
            )
        return super().get_lookup(lookup_name)

    def get_transform(self, lookup_name):
        raise FieldError(
            f"{self.model._meta.label}.{self.name} ist verschlüsselt: keine Teilabfragen."
        )


class EncryptedCharField(EncryptedMixin, models.CharField):
    """CharField, verschlüsselt gespeichert. ``max_length`` gilt für den Klartext
    (Prüfung in Formularen und der API); die Spalte ist ``text``."""

    def db_type(self, connection):
        return "text"

    def cast_db_type(self, connection):
        return "text"

    def from_db_value(self, value, expression, connection):
        return self.decrypt_db_value(value)

    def get_prep_value(self, value):
        value = super().get_prep_value(value)
        if self._stays_plain(value) or is_encrypted(value):
            return value
        raise FieldError(
            f"{self.model._meta.label}.{self.name} ist verschlüsselt: nur über save() "
            "schreiben, nicht über update(), bulk_update() oder eine Abfrage."
        )


class EncryptedEmailField(EncryptedCharField, models.EmailField):
    pass


class EncryptedDateField(EncryptedMixin, models.DateField):
    """DateField, verschlüsselt gespeichert (Spalte ``text``, ISO-Datum im Chiffrat).
    Vergleiche, Sortierung und Jahr/Monat gehen nur noch in Python."""

    def db_type(self, connection):
        return "text"

    def cast_db_type(self, connection):
        return "text"

    def _plain_to_text(self, value) -> str:
        return self.to_python(value).isoformat()

    def _text_to_plain(self, text: str):
        return datetime.date.fromisoformat(text)

    def _broken(self):
        return None

    def pre_save(self, model_instance, add):
        value = getattr(model_instance, self.attname)
        # Wie bei den Textfeldern (OPS-01): Ein eingegebenes „enc1:…“ wird nie ungeprüft
        # durchgereicht; es scheitert hier als ungültiges Datum.
        if value is None:
            return value
        return encrypt_text(self._plain_to_text(value), _owner_or_fail(model_instance, self), self)

    def from_db_value(self, value, expression, connection):
        if value is None or isinstance(value, datetime.date):
            return value
        if is_encrypted(value):
            return self.decrypt_db_value(value)
        # Von vor der Umstellung (Spalte als Text, noch nicht verschlüsselt)
        return datetime.date.fromisoformat(value)

    def get_prep_value(self, value):
        if value is None or is_encrypted(value):
            return value
        raise FieldError(
            f"{self.model._meta.label}.{self.name} ist verschlüsselt: nur über save() "
            "schreiben, nicht über update(), bulk_update() oder eine Abfrage."
        )

    def get_db_prep_value(self, value, connection, prepared=False):
        return self.get_prep_value(value)


class EncryptedTextField(EncryptedCharField, models.TextField):
    """TextField, verschlüsselt gespeichert. Die Spalte bleibt ``text`` (keine Migration)."""

    def deconstruct(self):
        name, _path, args, kwargs = super().deconstruct()
        kwargs.pop("strict", None)
        kwargs.pop("plain_values", None)
        return name, "django.db.models.TextField", args, kwargs


class EncryptedJSONField(EncryptedMixin, models.JSONField):
    """JSONField, verschlüsselt gespeichert als ``{"enc1": "<Chiffrat>"}`` (die Spalte
    bleibt jsonb; daher keine Migration). Für Migrationen ein gewöhnliches JSONField."""

    KEY = "enc1"
    # Leere Werte bleiben lesbar (verraten nichts, z. B. ein geleertes Protokoll)
    empty_values_db = (None, {}, [], "")

    def deconstruct(self):
        name, _path, args, kwargs = super().deconstruct()
        kwargs.pop("strict", None)
        return name, "django.db.models.JSONField", args, kwargs

    def _plain_to_text(self, value) -> str:
        return json.dumps(value, cls=self.encoder, ensure_ascii=False)

    def _text_to_plain(self, text: str):
        return json.loads(text, cls=self.decoder)

    def _broken(self):
        return None

    def pre_save(self, model_instance, add):
        value = getattr(model_instance, self.attname)
        # Wie oben: auch ein eingegebenes {"…": "enc1:…"} wird als Klartext verschlüsselt (OPS-01)
        if self._stays_plain(value):
            return value
        text = self._plain_to_text(value)
        return {self.KEY: encrypt_text(text, _owner_or_fail(model_instance, self), self)}

    def _wrapped(self, value) -> bool:
        return (
            isinstance(value, dict) and set(value) == {self.KEY} and is_encrypted(value[self.KEY])
        )

    def from_db_value(self, value, expression, connection):
        value = super().from_db_value(value, expression, connection)
        if self._wrapped(value):
            return self.decrypt_db_value(value[self.KEY])
        return value

    def get_db_prep_value(self, value, connection, prepared=False):
        if not prepared and not self._stays_plain(value) and not self._wrapped(value):
            raise FieldError(
                f"{self.model._meta.label}.{self.name} ist verschlüsselt: nur über save() "
                "schreiben, nicht über update(), bulk_update() oder eine Abfrage."
            )
        return super().get_db_prep_value(value, connection, prepared)
