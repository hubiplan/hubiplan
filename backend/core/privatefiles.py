"""Private Dateien verschlüsselt ablegen (Schlüssel je Verein, siehe core/crypto.py).

- :class:`EncryptedStorage` verschlüsselt beim Schreiben mit dem Schlüssel des Vereins,
  dem die Datei gehört, und entschlüsselt beim Lesen. Dateien von vor der Umstellung
  (ohne Kennung im Kopf) liest er unverändert, bis ``dateien_verschluesseln`` lief.
- :class:`PrivateFileField` merkt sich beim Speichern, zu welchem Verein die Datei
  gehört (``organization`` des Datensatzes, sonst ``encryption_org_id()``).

``.path`` zeigt auf die verschlüsselte Datei. Wer den Inhalt braucht, liest über
``open()`` oder :func:`local_copy`.
"""

from __future__ import annotations

import os
import shutil
import tempfile
from collections.abc import Iterator
from contextlib import contextmanager

from django.conf import settings
from django.core.files import File
from django.core.files.storage import FileSystemStorage
from django.core.signals import setting_changed
from django.db import models
from django.db.models.fields.files import FieldFile
from django.dispatch import receiver
from django.utils.functional import LazyObject, empty
from django.utils.translation import gettext

from . import crypto


class _EncryptedContent(File):
    """Liefert beim Speichern die verschlüsselten Blöcke (kein temporary_file_path:
    sonst würde Django die Klartextdatei einfach verschieben)."""

    def __init__(self, content, key_id: int, key: bytes):
        super().__init__(None, name=getattr(content, "name", None))
        self._content = content
        self._key_id = key_id
        self._key = key

    def chunks(self, chunk_size=None):
        source = self._content
        if hasattr(source, "seek"):
            try:
                source.seek(0)
            except (OSError, ValueError):
                pass
        if hasattr(source, "open") and getattr(source, "closed", False):
            source.open("rb")
        yield from crypto.encrypt_chunks(source, self._key_id, self._key)

    def __bool__(self) -> bool:
        return True


class _StoredFile(File):
    """Datei aus dem privaten Speicher, im Klartext gelesen. ``open()`` nach dem
    Schließen öffnet sie wieder über den Speicher (nie die verschlüsselte Datei direkt)."""

    def __init__(self, storage, name, org_id: int | None = None):
        self._storage = storage
        self._org_id = org_id
        super().__init__(storage._open_plain(name, org_id), name)

    def open(self, mode=None, *args, **kwargs):
        if mode and any(c in mode for c in "wa+"):
            raise ValueError(gettext("Private Dateien nur über save() schreiben."))
        if not self.closed:
            self.seek(0)
        else:
            self.file = self._storage._open_plain(self.name, self._org_id)
        return self


class EncryptedStorage(FileSystemStorage):
    def _save(self, name, content):
        key_id, key = crypto.current_key()
        return super()._save(name, _EncryptedContent(content, key_id, key))

    def _open(self, name, mode="rb"):
        if "w" in mode or "a" in mode or "+" in mode:
            raise ValueError(gettext("Private Dateien nur über save() schreiben."))
        return _StoredFile(self, name)

    def open_for(self, name, org_id: int | None):
        """Wie ``open()``, prüft aber, dass der Schlüssel dem Verein ``org_id`` gehört."""
        return _StoredFile(self, name, org_id)

    def _open_plain(self, name, org_id: int | None = None):
        raw = open(self.path(name), "rb")
        try:
            return crypto.open_plain(raw, org_id)
        except Exception:
            raw.close()
            raise

    def size(self, name):
        path = self.path(name)
        total = os.path.getsize(path)
        with open(path, "rb") as raw:
            head = raw.read(len(crypto.MAGIC))
        return crypto.plain_size(total) if crypto.is_encrypted_header(head) else total

    def is_encrypted(self, name) -> bool:
        with open(self.path(name), "rb") as raw:
            return crypto.is_encrypted_header(raw.read(len(crypto.MAGIC)))


def org_id_of(instance) -> int | None:
    """Verein, dem die Dateien eines Datensatzes gehören."""
    getter = getattr(instance, "encryption_org_id", None)
    if callable(getter):
        return getter()
    org_id = getattr(instance, "organization_id", None)
    if org_id is not None:
        return org_id
    # Noch nicht gesetzt (z. B. erst in save() vom übergeordneten Datensatz übernommen):
    # beim übergeordneten Datensatz nachsehen
    for field in instance._meta.concrete_fields:
        if not field.is_relation or field.related_model is None:
            continue
        related_id = getattr(instance, field.attname, None)
        if related_id is None or not any(
            f.attname == "organization_id" for f in field.related_model._meta.concrete_fields
        ):
            continue
        from .tenancy import rls_bypass

        with rls_bypass():
            org_id = (
                field.related_model._base_manager.filter(pk=related_id)
                .values_list("organization_id", flat=True)
                .first()
            )
        if org_id is not None:
            return org_id
    return None


class PrivateFieldFile(FieldFile):
    """Gelesen wird nur mit einem Schlüssel des Vereins, dem der Datensatz gehört: Ein
    untergeschobener Dateiname eines anderen Vereins wird nicht entschlüsselt
    (Sicherheitsprüfung 04.12.2026, BE-H2, wie H-08 für Felder)."""

    def _open_stored(self):
        storage = self.storage
        if isinstance(storage, EncryptedStorage):
            org_id = org_id_of(self.instance)
            if org_id is None:
                # save() verschlüsselt ohne Verein mit dem Schlüssel der Plattform; dann muss
                # die Datei auch diesen tragen (Sicherheitsprüfung 06.12.2026, M-02)
                from . import orgtree

                org_id = orgtree.platform_id()
            return storage.open_for(self.name, org_id)
        return storage.open(self.name, "rb")

    def _get_file(self):
        self._require_file()
        if getattr(self, "_file", None) is None:
            self._file = self._open_stored()
        return self._file

    file = property(_get_file, FieldFile._set_file, FieldFile._del_file)

    def open(self, mode="rb"):
        self._require_file()
        if getattr(self, "_file", None) is None:
            if mode and any(c in mode for c in "wa+"):
                raise ValueError(gettext("Private Dateien nur über save() schreiben."))
            self.file = self._open_stored()
        else:
            self.file.open(mode)
        return self

    def save(self, name, content, save=True):
        org_id = org_id_of(self.instance)
        with crypto.owner(org_id):
            super().save(name, content, save)
        from . import virenscan

        if virenscan.upload_held(content):
            # Scanner beim Hochladen nicht erreichbar: gesperrt bis zur Nachprüfung
            virenscan.hold(self.name, org_id, getattr(content, "name", "") or self.name)


class PrivateFileField(models.FileField):
    """FileField für den privaten Speicher. Für Migrationen ein gewöhnliches
    FileField (deconstruct), damit die Umstellung keine Migration braucht."""

    attr_class = PrivateFieldFile

    def deconstruct(self):
        name, _path, args, kwargs = super().deconstruct()
        return name, "django.db.models.FileField", args, kwargs


@contextmanager
def local_copy(fieldfile, suffix: str = "") -> Iterator[str]:
    """Pfad einer entschlüsselten Kopie im temporären Verzeichnis (für Bibliotheken,
    die einen Dateinamen brauchen). Wird danach gelöscht."""
    handle, path = tempfile.mkstemp(suffix=suffix, prefix="hubiplan-")
    try:
        with os.fdopen(handle, "wb") as target, fieldfile.open("rb") as source:
            shutil.copyfileobj(source, target, 1024 * 1024)
        yield path
    finally:
        try:
            os.unlink(path)
        except FileNotFoundError:
            pass


def read_private(relative_name: str) -> bytes:
    """Inhalt einer Datei im privaten Speicher (entschlüsselt, falls nötig)."""
    with private_storage().open(relative_name, "rb") as handle:
        return handle.read()


class PrivateStorage(LazyObject):
    def _setup(self):
        # Verschlüsselt mit dem Schlüssel des Vereins (core/crypto.py)
        self._wrapped = EncryptedStorage(location=settings.PRIVATE_ROOT, base_url=None)


_private = PrivateStorage()


@receiver(setting_changed)
def _reset_private(*, setting, **kwargs):
    # Tests setzen PRIVATE_ROOT je Test um; sonst bliebe der erste Pfad hängen
    # und parallele Testläufe teilten sich ein Verzeichnis.
    if setting == "PRIVATE_ROOT":
        _private._wrapped = empty


def private_storage():
    """Privater Speicher. Als Funktion übergeben, damit Migrationen keinen
    rechnerabhängigen Pfad enthalten (Django ruft sie beim Anlegen des Felds auf)."""
    return _private
