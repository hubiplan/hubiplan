"""Gemeinsame Testvoraussetzungen, vorher in test_mcp_verein.py."""

from __future__ import annotations

import base64
import hashlib
import json
import time
from urllib.parse import parse_qs, urlsplit

import pytest
from allauth.account.internal.flows.login import AUTHENTICATION_METHODS_SESSION_KEY
from allauth.mfa.models import Authenticator
from django.test import Client as HttpClient

from tests.factories import give_role, make_user, make_website

JSON = "application/json"


REDIRECT = "https://assistent.example.org/callback"


VERIFIER = "pruefwert-" * 6


TEXT = {
    "key": "c:t1",
    "kind": "text",
    "on": True,
    "data": {"title": "Über uns", "text": "Seit 1900."},
}


def challenge(verifier: str = VERIFIER) -> str:
    digest = hashlib.sha256(verifier.encode()).digest()
    return base64.urlsafe_b64encode(digest).rstrip(b"=").decode()


@pytest.fixture
def club(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "events", "website", "mcp"]
    org.save()
    return org


@pytest.fixture
def site(club):
    site = make_website(
        club,
        public_key="mcp-a",
        state="public",
        privacy_mode="link",
        privacy_url="https://example.org/datenschutz",
    )
    site.home_sections = [{"key": "greeting", "on": True}, TEXT]
    site.save()
    return site


def with_mfa(user, client: HttpClient | None = None) -> HttpClient:
    Authenticator.objects.get_or_create(
        user=user, type=Authenticator.Type.TOTP, defaults={"data": {}}
    )
    c = client or HttpClient()
    c.force_login(user)
    session = c.session
    session[AUTHENTICATION_METHODS_SESSION_KEY] = [
        {"method": "password", "at": time.time()},
        {"method": "mfa", "at": time.time(), "type": "totp"},
    ]
    session.save()
    return c


@pytest.fixture
def editor(club):
    user = make_user("ki-redaktion@example.org", first_name="Erika", last_name="Muster")
    give_role(user, club, permissions=["webcontent.edit", "mcp.connect"], name="Redaktion")
    return user


def register(**extra) -> dict:
    body = {"client_name": "Testassistent", "redirect_uris": [REDIRECT], **extra}
    resp = HttpClient().post("/api/mcp/oauth/register", json.dumps(body), content_type=JSON)
    assert resp.status_code == 201, resp.content
    return resp.json()


def params(client_id: str, **extra) -> dict:
    data = {
        "client_id": client_id,
        "redirect_uri": REDIRECT,
        "response_type": "code",
        "code_challenge": challenge(),
        "code_challenge_method": "S256",
        "state": "zustand-1",
        "scope": "webseite.lesen webseite.entwurf",
        **extra,
    }
    return {k: v for k, v in data.items() if v is not None}


def consent(c, client_id, org_id, haken=(), **extra):
    # haken: Bereiche, die die Person auf der Seite eigens anhakt (Erscheinungsbild)
    return c.post(
        "/api/mcp/oauth/authorize/",
        {"params": params(client_id, **extra), "organization": org_id, "extra": list(haken)},
        content_type=JSON,
    )


def code_of(resp) -> str:
    assert resp.status_code == 200, resp.content
    url = resp.json()["redirect"]
    assert url.startswith(REDIRECT + "?")
    query = parse_qs(urlsplit(url).query)
    assert query["state"] == ["zustand-1"]
    assert query["iss"][0].endswith("/api/mcp/oauth")
    return query["code"][0]


def redeem(client_id: str, code: str, **extra):
    data = {
        "grant_type": "authorization_code",
        "client_id": client_id,
        "code": code,
        "redirect_uri": REDIRECT,
        "code_verifier": VERIFIER,
        **extra,
    }
    return HttpClient(enforce_csrf_checks=True).post("/api/mcp/oauth/token", data)


def connect(user, club, scope="webseite.lesen webseite.entwurf", haken=()) -> dict:
    client_id = register()["client_id"]
    c = with_mfa(user)
    resp = redeem(client_id, code_of(consent(c, client_id, club.pk, haken=haken, scope=scope)))
    assert resp.status_code == 200, resp.content
    return {"client_id": client_id, **resp.json()}


def rpc(token, method, params=None, msg_id=1):
    body = {"jsonrpc": "2.0", "id": msg_id, "method": method, "params": params or {}}
    headers = {"HTTP_AUTHORIZATION": f"Bearer {token}"} if token else {}
    return HttpClient().post("/api/mcp/verein/", json.dumps(body), content_type=JSON, **headers)


def call(token, name, **args):
    resp = rpc(token, "tools/call", {"name": name, "arguments": args})
    assert resp.status_code == 200, resp.content
    result = resp.json()["result"]
    return result["content"][0]["text"], result["isError"]
