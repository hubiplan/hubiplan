"""Gemeinsame Testvoraussetzungen, vorher in test_nextcloud_anmeldung.py."""

from __future__ import annotations

import base64
import hashlib
import json
from urllib.parse import parse_qs, urlsplit

import pytest
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding, rsa
from django.test import Client as HttpClient

from core.tenancy import tenant_context
from oidc import keys
from oidc.models import Client

JSON = "application/json"


CLOUD = "https://cloud.example.org"


REDIRECT = f"{CLOUD}/apps/user_oidc/code"


@pytest.fixture(autouse=True)
def _key(tmp_path_factory, settings):
    # Ein Schlüssel für alle Tests (RSA anlegen dauert)
    settings.OIDC_KEY_FILE = str(tmp_path_factory.getbasetemp() / "oidc-signing.pem")
    settings.FRONTEND_URL = "https://verein.example.org"
    settings.OIDC_ISSUER = ""
    keys.reset_cache()


def b64d(text: str) -> bytes:
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))


def verify_jwt(token: str) -> dict:
    head, body, sig = token.split(".")
    jwk = HttpClient().get("/api/oidc/jwks").json()["keys"][0]
    assert json.loads(b64d(head))["kid"] == jwk["kid"]
    public = rsa.RSAPublicNumbers(
        int.from_bytes(b64d(jwk["e"]), "big"), int.from_bytes(b64d(jwk["n"]), "big")
    ).public_key()
    public.verify(b64d(sig), f"{head}.{body}".encode(), padding.PKCS1v15(), hashes.SHA256())
    return json.loads(b64d(body))


def make_client(org, **extra) -> tuple[Client, str]:
    with tenant_context(org.pk):
        client = Client(organization=org, base_url=CLOUD, **extra)
        secret = client.set_secret()
        client.save()
    return client, secret


# Fachfrage FQ26: PKCE ist Pflicht; die Hilfen schicken es mit wie user_oidc
VERIFIER = "pruefwert-" * 6


def _challenge(verifier: str) -> str:
    return keys.b64url(hashlib.sha256(verifier.encode()).digest())


def start(c, client, **extra) -> dict:
    if "code_challenge" not in extra:
        extra = {"code_challenge": _challenge(VERIFIER), "code_challenge_method": "S256", **extra}
    extra = {k: v for k, v in extra.items() if v is not None}
    params = {
        "client_id": client.client_id,
        "redirect_uri": REDIRECT,
        "response_type": "code",
        "scope": "openid profile email groups",
        "state": "zustand-1",
        "nonce": "einmal-1",
        **extra,
    }
    return c.post("/api/oidc/authorize/", params, content_type=JSON)


def code_of(resp) -> str:
    assert resp.status_code == 200, resp.content
    url = resp.json()["redirect"]
    assert url.startswith(REDIRECT + "?")
    query = parse_qs(urlsplit(url).query)
    assert query["state"] == ["zustand-1"]
    assert query["iss"] == ["https://verein.example.org/api/oidc"]
    return query["code"][0]


def redeem(client, secret, code, **extra):
    auth = base64.b64encode(f"{client.client_id}:{secret}".encode()).decode()
    data = {
        "grant_type": "authorization_code",
        "code": code,
        "redirect_uri": REDIRECT,
        "code_verifier": VERIFIER,
        **extra,
    }
    return HttpClient(enforce_csrf_checks=True).post(
        "/api/oidc/token", data, HTTP_AUTHORIZATION=f"Basic {auth}"
    )
