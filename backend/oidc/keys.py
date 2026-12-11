"""Schlüssel, mit dem HUBIplan die Anmeldebestätigungen (ID-Token) unterschreibt.

RSA 4096 mit RS256, weil das jede OpenID-Connect-Bibliothek kann (auch die Nextcloud-App
„user_oidc“). Post-Quanten-Unterschriften (ML-DSA) kennen die Dienste noch nicht; RSA ist von
den Hinweisen auf Schwächen elliptischer Kurven (Dezember 2026) nicht betroffen. Bis Dezember
2026 waren es 2048 Bit; ``upgrade_key_size`` wechselt einen solchen Schlüssel einmal aus.

Die Datei liegt im privaten Speicher (in den Backups enthalten) und wird beim ersten
Gebrauch angelegt.

Schlüsselwechsel (Gesamtaudit 19.11., S-07): ``rotate`` legt einen neuen Schlüssel an und
behält den bisherigen als ``signing.previous.pem``. Die Schlüsselliste nennt beide, damit
Dienste Token des alten Schlüssels weiter prüfen können, bis sie die Liste neu geholt
haben. ``drop_previous`` nimmt den alten heraus.
"""

from __future__ import annotations

import base64
import hashlib
import json
import os
import uuid
from dataclasses import dataclass
from pathlib import Path

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding, rsa
from django.conf import settings

KEY_FILE_MODE = 0o640

_cache: dict[str, tuple[int, SigningKey]] = {}


def b64url(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def _int(value: int) -> str:
    return b64url(value.to_bytes((value.bit_length() + 7) // 8, "big"))


@dataclass(frozen=True)
class SigningKey:
    key: rsa.RSAPrivateKey
    kid: str

    def sign(self, data: bytes) -> bytes:
        return self.key.sign(data, padding.PKCS1v15(), hashes.SHA256())

    def jwk(self) -> dict:
        numbers = self.key.public_key().public_numbers()
        return {
            "kty": "RSA",
            "use": "sig",
            "alg": "RS256",
            "kid": self.kid,
            "n": _int(numbers.n),
            "e": _int(numbers.e),
        }


def key_path() -> Path:
    configured = getattr(settings, "OIDC_KEY_FILE", "")
    if configured:
        return Path(configured)
    return Path(settings.PRIVATE_ROOT) / "oidc" / "signing.pem"


def _kid(key: rsa.RSAPrivateKey) -> str:
    der = key.public_key().public_bytes(
        serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo
    )
    return b64url(hashlib.sha256(der).digest()[:12])


def previous_path() -> Path:
    path = key_path()
    return path.with_name(f"{path.stem}.previous{path.suffix}")


KEY_SIZE = 4096


def _new_pem() -> bytes:
    key = rsa.generate_private_key(public_exponent=65537, key_size=KEY_SIZE)
    return key.private_bytes(
        serialization.Encoding.PEM,
        serialization.PrivateFormat.PKCS8,
        serialization.NoEncryption(),
    )


def _write_tmp(path: Path, pem: bytes) -> Path:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(f".{path.name}.{os.getpid()}.{uuid.uuid4().hex}")
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_EXCL, KEY_FILE_MODE)
    with os.fdopen(fd, "wb") as fh:
        fh.write(pem)
    return tmp


def _create(path: Path) -> None:
    tmp = _write_tmp(path, _new_pem())
    try:
        # link() schlägt fehl, wenn ein anderer Prozess schneller war: dann gilt dessen Datei
        os.link(tmp, path)
    except FileExistsError:
        pass
    finally:
        tmp.unlink(missing_ok=True)


def _load(path: Path) -> SigningKey:
    mtime = path.stat().st_mtime_ns
    cached = _cache.get(str(path))
    if cached is not None and cached[0] == mtime:
        return cached[1]
    key = serialization.load_pem_private_key(path.read_bytes(), password=None)
    if not isinstance(key, rsa.RSAPrivateKey):
        raise RuntimeError(f"{path}: kein RSA-Schlüssel")
    result = SigningKey(key, _kid(key))
    _cache[str(path)] = (mtime, result)
    return result


def signing_key() -> SigningKey:
    path = key_path()
    if not path.exists():
        _create(path)
    return _load(path)


def public_keys() -> list[dict]:
    """Schlüsselliste: der aktuelle Schlüssel, nach einem Wechsel auch der vorherige."""
    result = [signing_key().jwk()]
    previous = previous_path()
    if previous.exists():
        jwk = _load(previous).jwk()
        if jwk["kid"] != result[0]["kid"]:
            result.append(jwk)
    return result


def rotate() -> tuple[str, str]:
    """Neuen Schlüssel anlegen, den bisherigen als vorherigen behalten. Liefert die Kennungen
    (neu, alt). Beide Dateien wechseln jeweils in einem Schritt, es fehlt nie ein Schlüssel."""
    path = key_path()
    old = signing_key()
    os.replace(_write_tmp(previous_path(), path.read_bytes()), previous_path())
    os.replace(_write_tmp(path, _new_pem()), path)
    reset_cache()
    return signing_key().kid, old.kid


def upgrade_key_size() -> bool:
    """Vorhandenen kürzeren Schlüssel (bis Dezember 2026: RSA 2048) gegen einen neuen mit
    ``KEY_SIZE`` tauschen, wie ``rotate``: Der bisherige bleibt in der Schlüsselliste. Ohne
    Schlüsseldatei (noch nie gebraucht) nichts tun. Liefert, ob gewechselt wurde."""
    if not key_path().exists() or signing_key().key.key_size >= KEY_SIZE:
        return False
    rotate()
    return True


def drop_previous() -> bool:
    """Den vorherigen Schlüssel aus der Liste nehmen. ``False``, wenn es keinen gab."""
    previous = previous_path()
    if not previous.exists():
        return False
    previous.unlink()
    reset_cache()
    return True


def reset_cache() -> None:
    _cache.clear()


def jwt(claims: dict) -> str:
    """Unterschriebenes JWT (RS256)."""
    key = signing_key()
    header = {"alg": "RS256", "typ": "JWT", "kid": key.kid}
    head = b64url(json.dumps(header, separators=(",", ":")).encode())
    body = b64url(json.dumps(claims, separators=(",", ":"), ensure_ascii=False).encode())
    signing_input = f"{head}.{body}".encode()
    return f"{head}.{body}.{b64url(key.sign(signing_input))}"
