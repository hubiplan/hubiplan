"""Gemeinsame Testvoraussetzungen, vorher in test_app_push.py."""

import base64
import os
import struct

import pytest
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.hmac import HMAC

from devices import webpush
from tests.vorrat.app_devices import APP, app, pair, pairing_code
from tests.vorrat.m12_events import JSON, cal, member_with_access  # noqa: F401

ENDPOINT = "https://push.example.org/up/abc"


def unb64(text: str) -> bytes:
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))


def b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def _hmac(key: bytes, data: bytes) -> bytes:
    h = HMAC(key, hashes.SHA256())
    h.update(data)
    return h.finalize()


class Receiver:
    """Gegenstelle wie in der App: Schlüsselpaar und auth, entschlüsselt nach RFC 8291."""

    def __init__(self):
        self.key = ec.generate_private_key(ec.SECP256R1())
        self.auth = os.urandom(16)

    @property
    def p256dh(self) -> str:
        return b64(
            self.key.public_key().public_bytes(
                serialization.Encoding.X962, serialization.PublicFormat.UncompressedPoint
            )
        )

    def decrypt(self, body: bytes) -> bytes:
        salt, rs, idlen = body[:16], struct.unpack("!I", body[16:20])[0], body[20]
        assert rs == 4096
        as_public = body[21 : 21 + idlen]
        ciphertext = body[21 + idlen :]
        sender = ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(), as_public)
        shared = self.key.exchange(ec.ECDH(), sender)
        ua_public = unb64(self.p256dh)
        prk_key = _hmac(self.auth, shared)
        ikm = _hmac(prk_key, b"WebPush: info\x00" + ua_public + as_public + b"\x01")
        prk = _hmac(salt, ikm)
        cek = _hmac(prk, b"Content-Encoding: aes128gcm\x00\x01")[:16]
        nonce = _hmac(prk, b"Content-Encoding: nonce\x00\x01")[:12]
        plain = AESGCM(cek).decrypt(nonce, ciphertext, None)
        # Füllbytes (RFC 8188): Nullen nach dem Trennbyte 0x02
        plain = plain.rstrip(b"\x00")
        assert plain.endswith(b"\x02")
        return plain[:-1]


class PushOutbox(list):
    """Gesendete Pushes; ``answer`` stellt die Antwort des Dienstes ein."""

    def __init__(self):
        super().__init__()
        self.answer = {"status": 201}


@pytest.fixture
def push_outbox(monkeypatch):
    """Push-Dienst ersetzen: hält fest, was an welchen Endpunkt ging."""
    sent = PushOutbox()

    def fake_post(url, headers, body):
        sent.append({"url": url, "headers": headers, "body": body})
        return sent.answer["status"]

    monkeypatch.setattr(webpush, "_post", fake_post)
    return sent


@pytest.fixture
def allow_endpoint(monkeypatch):
    monkeypatch.setattr(webpush, "check_endpoint", lambda url: None)


def register(token: str, receiver: Receiver, endpoint: str = ENDPOINT):
    return app(token).put(
        f"{APP}devices/current/push/",
        {
            "kind": "unifiedpush",
            "endpoint": endpoint,
            "p256dh": receiver.p256dh,
            "auth": b64(receiver.auth),
        },
        content_type=JSON,
    )


@pytest.fixture
def anna(cal, api):
    """Mitglied mit App und Push."""
    m, user, access = member_with_access(cal["a"], "Anna")
    resp = pair(pairing_code(api(user)))
    assert resp.status_code == 201, resp.json()
    return {"membership": m, "user": user, "access": access, "token": resp.json()["token"]}
