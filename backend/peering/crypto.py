"""Verschlüsseln und Unterschreiben von Verbund-Paketen.

Jedes Paket ist zusätzlich zu HTTPS Ende-zu-Ende verschlüsselt, hybrid aus einem
klassischen und einem Post-Quanten-Verfahren: X25519 (Einmalschlüssel der Absenderin +
Schlüssel der Empfängerin) und ML-KEM-768 (FIPS 203, gekapselt an den Schlüssel der
Empfängerin). Beide Geheimnisse gehen zusammen durch HKDF-SHA256 (Bauart wie X-Wing:
Kapsel, Einmalschlüssel und Empfängerschlüssel als Salz), verschlüsselt wird mit
ChaCha20-Poly1305. Wer ein Paket lesen will, muss X25519 und ML-KEM brechen. Die
Instanz-IDs beider Seiten sind als Zusatzdaten eingebunden: Ein Paket für Instanz B lässt
sich nicht an Instanz C umleiten.

Unterschrieben wird die ganze Anfrage (Methode, Pfad, Zeit, Einmalwert,
Prüfsumme des Inhalts) mit Ed25519. Der Empfänger prüft die Unterschrift mit
dem gespeicherten (beim Koppeln geprüften) Schlüssel der Absenderin.
"""

from __future__ import annotations

import hashlib
import json
import os

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric.mlkem import MLKEM768PublicKey
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey, X25519PublicKey
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from django.utils.translation import gettext

from .identity import ENC_PUBLIC_KEY_LEN, X25519_LEN, Identity, b64, unb64, verify

INFO = b"hubiplan-peering-v2"
ENVELOPE = "hubiplan-sealed-v2"


class CryptoError(ValueError):
    pass


def _key(kem_shared: bytes, x_shared: bytes, kem_ct: bytes, epk: bytes, rpk: bytes) -> bytes:
    """Gemeinsamer Schlüssel aus beiden Verfahren. ``rpk``: ganzer öffentlicher Schlüssel der
    Empfängerin (X25519 + ML-KEM)."""
    return HKDF(algorithm=hashes.SHA256(), length=32, salt=kem_ct + epk + rpk, info=INFO).derive(
        kem_shared + x_shared
    )


def _aad(sender: str, recipient: str) -> bytes:
    return f"{ENVELOPE}|{sender}|{recipient}".encode()


def seal(payload: dict, *, sender: str, recipient: str, recipient_enc_key: str) -> dict:
    """Verschlüsselt ``payload`` für die Empfänger-Instanz."""
    rpk = unb64(recipient_enc_key)
    if len(rpk) != ENC_PUBLIC_KEY_LEN:
        raise CryptoError(gettext("Schlüssel der Empfängerin ist veraltet oder ungültig"))
    eph = X25519PrivateKey.generate()
    epk = eph.public_key().public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw)
    x_shared = eph.exchange(X25519PublicKey.from_public_bytes(rpk[:X25519_LEN]))
    kem_shared, kem_ct = MLKEM768PublicKey.from_public_bytes(rpk[X25519_LEN:]).encapsulate()
    nonce = os.urandom(12)
    plain = json.dumps(payload, separators=(",", ":"), ensure_ascii=False).encode()
    key = _key(kem_shared, x_shared, kem_ct, epk, rpk)
    ct = ChaCha20Poly1305(key).encrypt(nonce, plain, _aad(sender, recipient))
    return {
        "format": ENVELOPE,
        "from": sender,
        "to": recipient,
        "epk": b64(epk),
        "kem": b64(kem_ct),
        "nonce": b64(nonce),
        "ct": b64(ct),
    }


def open_sealed(envelope: dict, ident: Identity) -> dict:
    """Entschlüsselt ein Paket an diese Instanz."""
    if not isinstance(envelope, dict) or envelope.get("format") != ENVELOPE:
        raise CryptoError(gettext("kein verschlüsseltes Paket"))
    if envelope.get("to") != ident.instance_id:
        raise CryptoError(gettext("Paket ist nicht für diese Instanz"))
    # Nach einem geplanten Schlüsselwechsel: auch der alte Schlüssel (Übergangszeit)
    for enc_key, kem_key in ident.decryption_keys:
        try:
            epk = unb64(envelope["epk"])
            kem_ct = unb64(envelope["kem"])
            rpk = (
                enc_key.public_key().public_bytes(
                    serialization.Encoding.Raw, serialization.PublicFormat.Raw
                )
                + kem_key.public_key().public_bytes_raw()
            )
            x_shared = enc_key.exchange(X25519PublicKey.from_public_bytes(epk))
            # ML-KEM lehnt eine falsche Kapsel nicht ab, sondern liefert ein zufälliges
            # Geheimnis: Dann scheitert unten die Prüfung des Inhalts (InvalidTag).
            kem_shared = kem_key.decapsulate(kem_ct)
            key = _key(kem_shared, x_shared, kem_ct, epk, rpk)
            plain = ChaCha20Poly1305(key).decrypt(
                unb64(envelope["nonce"]),
                unb64(envelope["ct"]),
                _aad(str(envelope.get("from", "")), ident.instance_id),
            )
            return json.loads(plain)
        except InvalidTag:
            continue
        except (KeyError, ValueError, TypeError) as exc:
            raise CryptoError(gettext("Paket lässt sich nicht entschlüsseln")) from exc
    raise CryptoError(gettext("Paket lässt sich nicht entschlüsseln"))


def signing_input(method: str, path: str, date: str, nonce: str, body: bytes) -> bytes:
    digest = hashlib.sha256(body).hexdigest()
    return "\n".join([method.upper(), path, date, nonce, digest]).encode()


def sign_request(ident: Identity, method: str, path: str, date: str, nonce: str, body: bytes):
    return ident.sign(signing_input(method, path, date, nonce, body))


def sign_request_previous(ident: Identity, method, path, date, nonce, body) -> str:
    """Zweite Unterschrift mit dem alten Schlüssel während der Übergangszeit."""
    return ident.sign_previous(signing_input(method, path, date, nonce, body))


def verify_request(public_key, method, path, date, nonce, body, signature) -> bool:
    return verify(public_key, signing_input(method, path, date, nonce, body), signature)


def verify_request_matched(public_keys, method, path, date, nonce, body, signatures) -> str | None:
    """Liefert den öffentlichen Schlüssel, zu dem eine gültige Unterschrift passt (sonst None)."""
    data = signing_input(method, path, date, nonce, body)
    for k in public_keys:
        if not k:
            continue
        for s in signatures:
            if s and verify(k, data, s):
                return k
    return None


def verify_request_any(public_keys, method, path, date, nonce, body, signatures) -> bool:
    """Gültig, wenn eine der Unterschriften zu einem der angenommenen Schlüssel passt."""
    return (
        verify_request_matched(public_keys, method, path, date, nonce, body, signatures) is not None
    )
