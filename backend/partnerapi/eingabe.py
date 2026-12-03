"""Angaben eines Partnerzugangs prüfen (Einstellungen › Schnittstelle).

Eine Prüfung je Regel: Untereinheit, Bereiche, Gültigkeit, Netze, Einbetten, Empfänger und
Rechtsgrundlage, Benachrichtigungen. Die Reihenfolge zählt, weil spätere Regeln die bereinigten
Bereiche und den Empfänger der früheren lesen. Die Ansicht (``manage_views``) ruft nur
:func:`pruefe_zugang` auf.
"""

from __future__ import annotations

import datetime
from dataclasses import dataclass, field

from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework import serializers

from . import scopes as sc
from . import webhooks
from .models import MAX_LIFETIME, ApiAccess, parse_networks

# Bereiche, die nie aus fremden Webseiten abrufbar sein dürfen
NUR_INTERN = {sc.EVENTS_MEMBERS, sc.STATISTICS_READ, sc.REPORT_READ}


def _end_of(day: datetime.date) -> datetime.datetime:
    """Gültig bis zum Ende dieses Tages (Ortszeit)."""
    return timezone.make_aware(datetime.datetime.combine(day, datetime.time(23, 59, 59)))


@dataclass
class _Zugang:
    org: object
    data: dict
    instance: ApiAccess | None
    units: object
    partners: object
    errors: dict = field(default_factory=dict)
    unit: object = None
    partner: object = None

    def jetzt(self, name: str, default):
        """Wert nach der Änderung: neu angegeben, sonst wie bisher, sonst ``default``"""
        if name in self.data:
            return self.data[name]
        return getattr(self.instance, name) if self.instance is not None else default

    @property
    def scopes(self) -> list:
        return self.jetzt("scopes", [])

    @property
    def personal(self) -> bool:
        return sc.personal(self.scopes, self.jetzt("report_level", "a"))


def _pruefe_untereinheit(z: _Zugang) -> None:
    data = z.data
    z.unit = z.instance.unit if z.instance is not None else None
    if "unit" in data:
        unit_id = data.pop("unit")
        z.unit = None
        if unit_id is not None:
            z.unit = next((u for u in z.units() if u.pk == unit_id), None)
            if z.unit is None:
                z.errors["unit"] = _("Diese Untereinheit gibt es hier nicht.")
        data["unit"] = z.unit


def _pruefe_bereiche(z: _Zugang) -> None:
    data = z.data
    if "scopes" in data:
        data["scopes"] = sc.clean(data["scopes"], z.org, z.unit)
        if not data["scopes"]:
            z.errors["scopes"] = _("Bitte mindestens einen Bereich wählen.")
    elif z.instance is not None and "unit" in data:
        data["scopes"] = sc.clean(z.instance.scopes or [], z.org, z.unit)
        if not data["scopes"]:
            z.errors["scopes"] = _("Für eine Untereinheit bleibt keiner der Bereiche übrig.")


def _pruefe_gueltigkeit(z: _Zugang) -> None:
    if "expires_at" not in z.data:
        return
    until = _end_of(z.data["expires_at"])
    now = timezone.now()
    if until <= now:
        z.errors["expires_at"] = _("Das Datum muss in der Zukunft liegen.")
    elif until > now + MAX_LIFETIME:
        z.errors["expires_at"] = _("Höchstens ein Jahr; danach lässt sich verlängern.")
    z.data["expires_at"] = until


def _pruefe_netze(z: _Zugang) -> None:
    if "allowed_networks" not in z.data:
        return
    try:
        z.data["allowed_networks"] = parse_networks(z.data["allowed_networks"])
    except ValueError:
        z.errors["allowed_networks"] = _(
            "Bitte Adressen oder Netze eintragen, zum Beispiel 203.0.113.7 oder "
            "203.0.113.0/24, höchstens 20."
        )


def _pruefe_einbetten(z: _Zugang) -> None:
    """Aus fremden Webseiten abrufbar: der Schlüssel ist dann öffentlich"""
    if not z.jetzt("embeddable", False):
        return
    if z.personal or NUR_INTERN & set(z.scopes or []):
        z.errors["embeddable"] = _(
            "Aus fremden Webseiten aufrufbar geht nur ohne Mitgliedertermine, "
            "Mitgliederzahlen und Personendaten: Der Schlüssel steht dann im Quelltext der "
            "Webseite."
        )
    elif sc.writes(z.scopes):
        z.errors["embeddable"] = _(
            "Aus fremden Webseiten aufrufbar geht nur ohne Schreiben: Der Schlüssel steht "
            "dann im Quelltext der Webseite."
        )


def _merke_neues_schreiben(z: _Zugang) -> None:
    before = set(z.instance.scopes or []) if z.instance is not None else set()
    z.data["_writes_new"] = bool({s for s in z.scopes if sc.SCOPE_BY_CODE[s].write} - before)


def _pruefe_empfaenger(z: _Zugang) -> None:
    """Empfänger, Rechtsgrundlage und ihre Bestätigung bei Personendaten"""
    data, instance = z.data, z.instance
    z.partner = instance.partner if instance is not None else None
    if "partner" in data:
        partner_id = data.pop("partner")
        z.partner = None
        if partner_id is not None:
            z.partner = next((p for p in z.partners() if p.pk == partner_id), None)
            if z.partner is None:
                z.errors["partner"] = _("Diesen Geschäftspartner gibt es hier nicht.")
        data["partner"] = z.partner
    partner, personal = z.partner, z.personal
    basis = z.jetzt("legal_basis", "")
    before = (
        (instance.partner_id, instance.legal_basis, bool(instance.legal_confirmed_at))
        if instance is not None
        else (None, "", False)
    )
    # Die Bestätigung gilt für genau diesen Empfänger und diese Rechtsgrundlage
    same = (partner.pk if partner else None, basis) == before[:2]
    confirmed = bool(data.pop("legal_confirmed", False)) or (same and before[2])
    if personal:
        if partner is None and "partner" not in z.errors:
            z.errors["partner"] = _(
                "Für Personendaten bitte den Empfänger aus den Geschäftspartnern wählen."
            )
        if not basis:
            z.errors["legal_basis"] = _("Für Personendaten bitte die Rechtsgrundlage wählen.")
        elif not confirmed:
            z.errors["legal_confirmed"] = _("Bitte die Rechtsgrundlage bestätigen.")
    data["_confirm"] = bool(partner and basis and confirmed) and not (same and before[2])
    data["_unconfirm"] = not (partner and basis and confirmed)
    scopes_now = z.scopes
    data["_personal_new"] = personal and (
        instance is None
        or not sc.personal(instance.scopes, instance.report_level)
        or not same
        or bool(set(z.jetzt("member_fields", [])) - set(instance.member_fields or []))
        or bool(
            {s for s in scopes_now if sc.SCOPE_BY_CODE[s].personal} - set(instance.scopes or [])
        )
        or (z.jetzt("report_level", "a") == "b" and instance.report_level != "b")
    )


def _ordne_felder(z: _Zugang) -> None:
    if "member_fields" in z.data:
        wanted = set(z.data["member_fields"])
        z.data["member_fields"] = [f for f in sc.MEMBER_FIELDS if f in wanted]


def _pruefe_benachrichtigung(z: _Zugang) -> None:
    data = z.data
    if "webhook_url" in data:
        try:
            data["webhook_url"] = webhooks.clean_url(data["webhook_url"])
        except ValueError:
            z.errors["webhook_url"] = _(
                "Bitte eine Adresse mit https:// eintragen, ohne Benutzername und Passwort."
            )
    if "webhook_events" in data or "scopes" in data:
        data["webhook_events"] = webhooks.clean_events(z.jetzt("webhook_events", []), z.scopes)


SCHRITTE = (
    _pruefe_untereinheit,
    _pruefe_bereiche,
    _pruefe_gueltigkeit,
    _pruefe_netze,
    _pruefe_einbetten,
    _merke_neues_schreiben,
    _pruefe_empfaenger,
    _ordne_felder,
    _pruefe_benachrichtigung,
)


def pruefe_zugang(org, data: dict, instance: ApiAccess | None, *, units, partners) -> dict:
    """Bereinigte Angaben für ``apply``; ``units`` und ``partners`` liefern die wählbaren
    Untereinheiten bzw. Geschäftspartner. Wirft ``ValidationError`` mit allen Fehlern."""
    z = _Zugang(org=org, data=data, instance=instance, units=units, partners=partners)
    for schritt in SCHRITTE:
        schritt(z)
    if z.errors:
        raise serializers.ValidationError(z.errors)
    return z.data
