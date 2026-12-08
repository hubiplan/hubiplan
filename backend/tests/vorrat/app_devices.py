"""Gemeinsame Testvoraussetzungen, vorher in test_app_devices.py."""

import pytest
from django.test import Client

from tests.vorrat.m12_events import JSON, cal, member_with_access  # noqa: F401

APP = "/api/app/v1/"


def pairing_code(client) -> str:
    resp = client.post(f"{APP}pairing/")
    assert resp.status_code == 201, resp.json()
    url = resp.json()["url"]
    assert "#code=" in url
    return url.split("#code=")[1]


def pair(code="", login_link="", name="Pixel 8"):
    return Client().post(
        f"{APP}pair/",
        {"code": code, "login_link": login_link, "name": name, "app_version": "1"},
        content_type=JSON,
    )


# Vorstandsschlüssel → Geräteschlüssel desselben Geräts (der Vorstandsschlüssel gilt nur mit ihm)
DEVICE_OF_ADMIN: dict[str, str] = {}


# Vorstandsschlüssel → privater Vorstands-Schlüssel (jede Vorstandsanfrage ist unterschrieben)
ADMIN_KEYS: dict[str, object] = {}


def _b64(data: bytes) -> str:
    import base64

    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def _public(key) -> str:
    from cryptography.hazmat.primitives import serialization

    return _b64(
        key.public_key().public_bytes(
            serialization.Encoding.X962, serialization.PublicFormat.UncompressedPoint
        )
    )


class _AppClient(Client):
    """Wie die App: Geräteschlüssel, beim Freischalten Schlüsselpaare (Fachfrage 3) und
    unterschriebene Vorstandsanfragen."""

    def __init__(self, token: str):
        headers = {"HTTP_AUTHORIZATION": f"Bearer {token}"}
        if token in DEVICE_OF_ADMIN:
            headers["HTTP_X_HUBIPLAN_DEVICE"] = DEVICE_OF_ADMIN[token]
        super().__init__(**headers)
        self.token = token

    def post(self, path, data=None, *args, **kwargs):
        key = None
        if path.endswith("/admin/unlock/") and isinstance(data, dict) and "admin_key" not in data:
            from cryptography.hazmat.primitives.asymmetric import ec

            # Geräteschlüsselpaar nachmelden (wie die App) und Vorstands-Schlüsselpaar mitgeben
            device_key = _public(ec.generate_private_key(ec.SECP256R1()))
            super().put(f"{APP}devices/current/key/", {"device_key": device_key}, content_type=JSON)
            key = ec.generate_private_key(ec.SECP256R1())
            data = {**data, "admin_key": _public(key)}
        resp = super().post(path, data, *args, **kwargs)
        if path.endswith("/admin/unlock/") and resp.status_code == 201:
            DEVICE_OF_ADMIN[resp.json()["token"]] = self.token
            if key is not None:
                ADMIN_KEYS[resp.json()["token"]] = key
        return resp

    def generic(self, method, path, data="", content_type="application/octet-stream", **extra):
        key = ADMIN_KEYS.get(self.token)
        if key is not None and "HTTP_X_HUBIPLAN_SIGNATURE" not in extra:
            import secrets
            from urllib.parse import urlsplit

            from cryptography.hazmat.primitives import hashes
            from cryptography.hazmat.primitives.asymmetric import ec
            from django.utils import timezone

            from devices import devicekey

            body = data.encode() if isinstance(data, str) else (data or b"")
            parts = urlsplit(path)
            query = extra.get("QUERY_STRING") or parts.query
            if extra.get("query_params"):
                from urllib.parse import urlencode

                query = urlencode(extra["query_params"], doseq=True)
            headers = {k.lower(): v for k, v in (extra.get("headers") or {}).items()}
            full = parts.path + (f"?{query}" if query else "")
            # Uhr des Servers: Tests, die sie stellen (test_app_form), signieren passend
            ts = str(int(timezone.now().timestamp()))
            nonce = secrets.token_urlsafe(16)
            message = devicekey.admin_message(
                method,
                full,
                ts,
                body,
                nonce=nonce,
                idempotency=extra.get("HTTP_IDEMPOTENCY_KEY") or headers.get("idempotency-key", ""),
            )
            extra.update(
                HTTP_X_HUBIPLAN_TIME=ts,
                HTTP_X_HUBIPLAN_NONCE=nonce,
                HTTP_X_HUBIPLAN_SIGNATURE=_b64(key.sign(message, ec.ECDSA(hashes.SHA256()))),
            )
        return super().generic(method, path, data, content_type, **extra)


def app(token: str, *, with_device: bool = True) -> Client:
    """Client der App; zum Vorstandsschlüssel kommt der Geräteschlüssel automatisch dazu."""
    if not with_device:
        return Client(HTTP_AUTHORIZATION=f"Bearer {token}")
    return _AppClient(token)


@pytest.fixture
def member(cal):
    _, user, access = member_with_access(cal["a"], "Erika")
    return user, access


@pytest.fixture
def token(member, api):
    user, _ = member
    resp = pair(pairing_code(api(user)))
    assert resp.status_code == 201, resp.json()
    return resp.json()["token"]
