"""Identität dieser Instanz im Verbund: Instanz-ID und zwei Schlüsselpaare.

- Ed25519 und ML-DSA-65 zum Unterschreiben (Absender und Unverändertheit jedes Pakets),
  hybrid: Eine Unterschrift gilt nur, wenn beide Teile stimmen. ML-DSA (FIPS 204) ist ein
  Post-Quanten-Verfahren. Öffentlicher Schlüssel: 32 Byte Ed25519, dann 1952 Byte ML-DSA-65;
  Unterschrift: 64 Byte Ed25519, dann 3309 Byte ML-DSA-65.
- X25519 und ML-KEM-768 zum Verschlüsseln (nur die Empfänger-Instanz kann ein Paket lesen,
  auch ein vorgeschalteter Webserver mit eigenem TLS nicht). Beide Verfahren zusammen
  (hybrid): Ein Angreifer müsste beide brechen. ML-KEM ist ein Post-Quanten-Verfahren und
  schützt mitgeschnittene Pakete auch dann, wenn X25519 einmal fällt (Hinweise auf
  Schwächen der 256-Bit-Kurven, Dezember 2026). Der öffentliche Verschlüsselungsschlüssel
  ist beides hintereinander: 32 Byte X25519, dann 1184 Byte ML-KEM-768.

Der private Schlüssel liegt als Datei im privaten Speicher (nicht in der
Datenbank). Er wird beim ersten Gebrauch erzeugt. Backend und Worker teilen sich
die Datei; das Anlegen ist gegen gleichzeitige Starts abgesichert.

Der Schlüssel landet mit dem privaten Speicher in der (verschlüsselten)
Sicherung. Nach einer Rücksicherung bleibt die Instanz dieselbe.

Schlüsselwechsel (Härtung H6): ``rotate()`` erzeugt neue Schlüssel. Beim geplanten
Wechsel bleiben die alten 30 Tage als ``previous`` erhalten: Anfragen tragen dann
zwei Unterschriften, und Pakete an den alten Verschlüsselungsschlüssel lassen sich
noch öffnen. Danach wird der alte private Schlüssel gelöscht, damit mitgeschnittene
Pakete aus der Zeit davor nicht mehr lesbar werden. Beim Notfallwechsel gilt der
alte Schlüssel sofort nicht mehr.
"""

from __future__ import annotations

import base64
import contextlib
import datetime
import fcntl
import hashlib
import json
import os
import uuid
from dataclasses import dataclass, field
from pathlib import Path

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric.ed25519 import (
    Ed25519PrivateKey,
    Ed25519PublicKey,
)
from cryptography.hazmat.primitives.asymmetric.mldsa import MLDSA65PrivateKey, MLDSA65PublicKey
from cryptography.hazmat.primitives.asymmetric.mlkem import MLKEM768PrivateKey
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey
from django.conf import settings
from django.utils import timezone

# Nur für die App (Eigentümer) und die Gruppe lesbar: Der Backup-Container gehört zur
# Gruppe der App (group_add in docker-compose.server.yml) und muss die Datei mitsichern.
# Mit 0600 brach die Dateiliste des Backups ab (Testserver 31.10.2026).
KEY_FILE_MODE = 0o640

FORMAT = "hubiplan-instance"
# So lange gelten die alten Schlüssel nach einem geplanten Wechsel weiter
TRANSITION = datetime.timedelta(days=30)
# Automatischer Wechsel nach so langer Zeit
MAX_AGE = datetime.timedelta(days=365)


# Längen öffentlicher Schlüssel (Byte): Unterschrift Ed25519, Verschlüsselung X25519 + ML-KEM-768
ED25519_LEN = 32
ED25519_SIG_LEN = 64
MLDSA_PUBLIC_LEN = 1952
PUBLIC_KEY_LEN = ED25519_LEN + MLDSA_PUBLIC_LEN
# Trennt ML-DSA-Unterschriften des Verbunds von anderen Verwendungen desselben Schlüssels
MLDSA_CONTEXT = b"hubiplan-peering"
X25519_LEN = 32
MLKEM_PUBLIC_LEN = 1184
ENC_PUBLIC_KEY_LEN = X25519_LEN + MLKEM_PUBLIC_LEN


def b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def unb64(text: str) -> bytes:
    text = (text or "").strip()
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))


def fingerprint(public_key: str, enc_public_key: str) -> str:
    """Kurzer, vorlesbarer Fingerabdruck der öffentlichen Schlüssel einer Instanz."""
    digest = hashlib.sha256(unb64(public_key) + unb64(enc_public_key)).hexdigest()[:24].upper()
    return " ".join(digest[i : i + 4] for i in range(0, len(digest), 4))


def _enc_pub(enc_key: X25519PrivateKey, kem_key: MLKEM768PrivateKey) -> str:
    raw = enc_key.public_key().public_bytes(
        serialization.Encoding.Raw, serialization.PublicFormat.Raw
    )
    return b64(raw + kem_key.public_key().public_bytes_raw())


def _sign_pub(key: Ed25519PrivateKey, pq_key: MLDSA65PrivateKey) -> str:
    raw = key.public_key().public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw)
    return b64(raw + pq_key.public_key().public_bytes_raw())


def _sign(key: Ed25519PrivateKey, pq_key: MLDSA65PrivateKey, data: bytes) -> str:
    return b64(key.sign(data) + pq_key.sign(data, MLDSA_CONTEXT))


def _new_pq() -> str:
    """Neuer ML-DSA-65-Schlüssel (gespeichert wird der 32-Byte-Startwert)."""
    return b64(MLDSA65PrivateKey.generate().private_bytes_raw())


def _pq(value: str) -> MLDSA65PrivateKey:
    return MLDSA65PrivateKey.from_seed_bytes(unb64(value))


def _new_kem() -> str:
    """Neuer ML-KEM-768-Schlüssel (gespeichert wird der 64-Byte-Startwert)."""
    return b64(MLKEM768PrivateKey.generate().private_bytes_raw())


def _kem(value: str) -> MLKEM768PrivateKey:
    return MLKEM768PrivateKey.from_seed_bytes(unb64(value))


def _raw(key) -> str:
    return b64(
        key.private_bytes(
            serialization.Encoding.Raw,
            serialization.PrivateFormat.Raw,
            serialization.NoEncryption(),
        )
    )


@dataclass(frozen=True)
class Identity:
    instance_id: str
    private_key: Ed25519PrivateKey
    pq_key: MLDSA65PrivateKey
    enc_key: X25519PrivateKey
    kem_key: MLKEM768PrivateKey
    created: str
    # Zeitpunkt des letzten Wechsels (sonst created)
    rotated_at: str = ""
    # Alte Schlüssel während der Übergangszeit nach einem geplanten Wechsel
    previous_key: Ed25519PrivateKey | None = field(default=None, compare=False)
    previous_pq: MLDSA65PrivateKey | None = field(default=None, compare=False)
    previous_enc: X25519PrivateKey | None = field(default=None, compare=False)
    previous_kem: MLKEM768PrivateKey | None = field(default=None, compare=False)
    previous_until: str = ""
    # Notfallwechsel: alter Schlüssel nur noch für die Ankündigung, nie für Pakete
    previous_revoked: bool = False

    @property
    def has_previous(self) -> bool:
        return (
            self.previous_key is not None
            and self.previous_pq is not None
            and not self.previous_revoked
            and _future(self.previous_until)
        )

    @property
    def previous_public_key(self) -> str:
        return _sign_pub(self.previous_key, self.previous_pq) if self.has_previous else ""

    @property
    def decryption_keys(self) -> list[tuple[X25519PrivateKey, MLKEM768PrivateKey]]:
        # Auch nach einem Notfall: Partner haben Pakete vielleicht noch für den alten
        # Schlüssel versiegelt (Warteschlange, höchstens 14 Tage). Öffnen schadet nicht,
        # die Unterschrift der Absenderin wird davon unabhängig geprüft.
        keys = [(self.enc_key, self.kem_key)]
        if (
            self.previous_enc is not None
            and self.previous_kem is not None
            and _future(self.previous_until)
        ):
            keys.append((self.previous_enc, self.previous_kem))
        return keys

    def sign_previous(self, data: bytes) -> str:
        """Zweite Unterschrift mit dem alten Schlüssel (leer ohne Übergangszeit)."""
        if not self.has_previous:
            return ""
        return _sign(self.previous_key, self.previous_pq, data)

    def sign_announcement(self, data: bytes) -> str:
        """Unterschrift des alten Schlüssels für die Ankündigung des Wechsels (auch im Notfall):
        Nur wer den alten Schlüssel hat, kann einen Wechsel ankündigen."""
        if self.previous_key is None or self.previous_pq is None:
            return ""
        if not _future(self.previous_until):
            return ""
        return _sign(self.previous_key, self.previous_pq, data)

    @property
    def last_change(self) -> datetime.datetime | None:
        from django.utils.dateparse import parse_datetime

        return parse_datetime(self.rotated_at or self.created or "")

    @property
    def public_key(self) -> str:
        return _sign_pub(self.private_key, self.pq_key)

    @property
    def enc_public_key(self) -> str:
        return _enc_pub(self.enc_key, self.kem_key)

    @property
    def fingerprint(self) -> str:
        """Fingerabdruck über beide öffentlichen Schlüssel."""
        return fingerprint(self.public_key, self.enc_public_key)

    def sign(self, data: bytes) -> str:
        return _sign(self.private_key, self.pq_key, data)


def verify(public_key: str, data: bytes, signature: str) -> bool:
    """Hybride Unterschrift prüfen: Ed25519 UND ML-DSA-65 müssen stimmen."""
    if not public_key or not signature:
        return False
    try:
        pk, sig = unb64(public_key), unb64(signature)
        if len(pk) != PUBLIC_KEY_LEN or len(sig) <= ED25519_SIG_LEN:
            return False
        Ed25519PublicKey.from_public_bytes(pk[:ED25519_LEN]).verify(sig[:ED25519_SIG_LEN], data)
        MLDSA65PublicKey.from_public_bytes(pk[ED25519_LEN:]).verify(
            sig[ED25519_SIG_LEN:], data, MLDSA_CONTEXT
        )
    except (InvalidSignature, ValueError, TypeError):
        return False
    return True


def key_path() -> Path:
    configured = getattr(settings, "PEERING_KEY_FILE", "")
    return (
        Path(configured)
        if configured
        else Path(settings.PRIVATE_ROOT) / "peering" / "instance.json"
    )


# Pfad → (Änderungszeit der Datei, Identität): ein Wechsel in einem anderen Prozess
# (Worker, zweites Backend) wird beim nächsten Gebrauch bemerkt
_cache: dict[str, tuple[int, Identity]] = {}


def _future(until: str) -> bool:
    from django.utils.dateparse import parse_datetime

    when = parse_datetime(until or "")
    return when is not None and when > timezone.now()


def _load(path: Path) -> Identity:
    data = json.loads(path.read_text())
    if data.get("format") != FORMAT:
        raise RuntimeError(f"{path}: unbekanntes Format")
    key = Ed25519PrivateKey.from_private_bytes(unb64(data["private_key"]))
    pq = _pq(data["pq_key"])
    enc = X25519PrivateKey.from_private_bytes(unb64(data["enc_key"]))
    kem = _kem(data["kem_key"])
    prev = data.get("previous") or {}
    prev_key = prev_pq = prev_enc = prev_kem = None
    if prev and _future(prev.get("until", "")):
        prev_key = Ed25519PrivateKey.from_private_bytes(unb64(prev["private_key"]))
        prev_pq = _pq(prev["pq_key"]) if prev.get("pq_key") else None
        prev_enc = X25519PrivateKey.from_private_bytes(unb64(prev["enc_key"]))
        prev_kem = _kem(prev["kem_key"]) if prev.get("kem_key") else None
    return Identity(
        data["instance_id"],
        key,
        pq,
        enc,
        kem,
        data.get("created", ""),
        rotated_at=data.get("rotated_at", ""),
        previous_key=prev_key,
        previous_pq=prev_pq,
        previous_enc=prev_enc,
        previous_kem=prev_kem,
        previous_until=prev.get("until", "") if prev_key else "",
        previous_revoked=bool(prev.get("emergency")),
    )


def _write(path: Path, data: dict) -> None:
    """Datei ersetzen (erst vollständig schreiben, dann umbenennen)."""
    tmp = path.with_name(f".{path.name}.{os.getpid()}.{uuid.uuid4().hex}")
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_EXCL, KEY_FILE_MODE)
    with os.fdopen(fd, "w") as fh:
        json.dump(data, fh)
        fh.flush()
        os.fsync(fh.fileno())
    os.replace(tmp, path)


@contextlib.contextmanager
def _locked(path: Path):
    lock = path.with_name(f".{path.name}.lock")
    fd = os.open(lock, os.O_WRONLY | os.O_CREAT, KEY_FILE_MODE)
    try:
        fcntl.flock(fd, fcntl.LOCK_EX)
        yield
    finally:
        fcntl.flock(fd, fcntl.LOCK_UN)
        os.close(fd)


def _create(path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    key = Ed25519PrivateKey.generate()
    raw = key.private_bytes(
        serialization.Encoding.Raw,
        serialization.PrivateFormat.Raw,
        serialization.NoEncryption(),
    )
    enc_raw = X25519PrivateKey.generate().private_bytes(
        serialization.Encoding.Raw,
        serialization.PrivateFormat.Raw,
        serialization.NoEncryption(),
    )
    data = {
        "format": FORMAT,
        "instance_id": str(uuid.uuid4()),
        "private_key": b64(raw),
        "pq_key": _new_pq(),
        "enc_key": b64(enc_raw),
        "kem_key": _new_kem(),
        "created": timezone.now().isoformat(),
    }
    tmp = path.with_name(f".{path.name}.{os.getpid()}.{uuid.uuid4().hex}")
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_EXCL, KEY_FILE_MODE)
    with os.fdopen(fd, "w") as fh:
        json.dump(data, fh)
    try:
        # link() schlägt fehl, wenn ein anderer Prozess schneller war: dann gilt dessen Datei
        os.link(tmp, path)
    except FileExistsError:
        pass
    finally:
        tmp.unlink(missing_ok=True)


def identity() -> Identity:
    path = key_path()
    if not path.exists():
        _create(path)
    _add_missing_keys(path)
    mtime = path.stat().st_mtime_ns
    cached = _cache.get(str(path))
    if cached is not None and cached[0] == mtime:
        ident = cached[1]
        # Übergangszeit abgelaufen: alte Schlüssel nicht mehr benutzen
        if ident.previous_key is None or _future(ident.previous_until):
            return ident
    ident = _load(path)
    _cache[str(path)] = (mtime, ident)
    return ident


# Später dazugekommene Schlüssel: ML-KEM (Verschlüsselung) und ML-DSA (Unterschrift)
_NEW_KEYS = {"kem_key": _new_kem, "pq_key": _new_pq}


def _add_missing_keys(path: Path) -> None:
    """Schlüsseldatei aus der Zeit vor ML-KEM/ML-DSA (bis Dezember 2026) um die fehlenden
    Schlüssel ergänzen. Die öffentlichen Schlüssel ändern sich damit; Partner, die die alten
    kennen, müssen neu koppeln (es gab noch keine verteilten Installationen)."""
    cached = _cache.get(str(path))
    if cached is not None and cached[0] == path.stat().st_mtime_ns:
        return
    if all(name in json.loads(path.read_text()) for name in _NEW_KEYS):
        return
    with _locked(path):
        data = json.loads(path.read_text())
        missing = [name for name in _NEW_KEYS if name not in data]
        if not missing:
            return
        for name in missing:
            data[name] = _NEW_KEYS[name]()
        _write(path, data)


def reset_cache() -> None:
    _cache.clear()


def rotate(*, emergency: bool = False) -> Identity:
    """Neue Schlüssel erzeugen. Geplant: alte gelten 30 Tage weiter. Notfall: Pakete gelten nur
    noch mit dem neuen Schlüssel, und die Partner müssen den neuen Fingerabdruck bestätigen."""
    path = key_path()
    identity()  # legt die Datei an, falls es sie noch nicht gibt
    with _locked(path):
        data = json.loads(path.read_text())
        now = timezone.now()
        # Den alten Schlüssel braucht es auch im Notfall noch: nur er beweist den Partnern,
        # dass die Ankündigung von hier kommt. Pakete unterschreibt und öffnet er dann nicht mehr.
        data["previous"] = {
            "private_key": data["private_key"],
            "pq_key": data["pq_key"],
            "enc_key": data["enc_key"],
            "kem_key": data["kem_key"],
            "until": (now + TRANSITION).isoformat(),
            "emergency": emergency,
        }
        data["private_key"] = _raw(Ed25519PrivateKey.generate())
        data["pq_key"] = _new_pq()
        data["enc_key"] = _raw(X25519PrivateKey.generate())
        data["kem_key"] = _new_kem()
        data["rotated_at"] = now.isoformat()
        _write(path, data)
    reset_cache()
    return identity()


def drop_expired() -> bool:
    """Alte private Schlüssel nach der Übergangszeit aus der Datei löschen."""
    path = key_path()
    if not path.exists():
        return False
    with _locked(path):
        data = json.loads(path.read_text())
        prev = data.get("previous")
        if not prev or _future(prev.get("until", "")):
            return False
        data.pop("previous")
        _write(path, data)
    reset_cache()
    return True


def valid_public_key(value, length: int = PUBLIC_KEY_LEN) -> bool:
    """Ist ``value`` ein öffentlicher Schlüssel der erwarteten Länge (base64url)?"""
    try:
        return isinstance(value, str) and len(unb64(value)) == length
    except (ValueError, TypeError):
        return False


def key_statement(instance_id: str, public_key: str, enc_public_key: str, at: str) -> bytes:
    """Inhalt, den beim Wechsel alter und neuer Schlüssel unterschreiben."""
    return f"hubiplan-keys-v1|{instance_id}|{public_key}|{enc_public_key}|{at}".encode()


def base_url() -> str:
    """Öffentliche Adresse dieser Instanz (ohne Schrägstrich am Ende)."""
    return (getattr(settings, "PEERING_BASE_URL", "") or settings.FRONTEND_URL).rstrip("/")
