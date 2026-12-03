"""Gemeinsame Testvoraussetzungen, vorher in test_nextcloud_konten.py."""

from __future__ import annotations

import datetime
import json

import pytest

from access.models import RoleAssignment
from accounts.mfa import encrypt
from core import safehttp
from core.tenancy import rls_bypass
from tests.vorrat.nextcloud_anmeldung import code_of, make_client, redeem, start, verify_jwt

YESTERDAY = datetime.date.today() - datetime.timedelta(days=1)


class FakeNextcloud:
    """Nachgebaute OCS-Schnittstelle: merkt sich Aufrufe, Antwort wie die Nextcloud."""

    def __init__(self):
        self.calls: list[tuple[str, str]] = []
        self.status = 200
        self.statuscode = 200
        # Wie eine Nextcloud, die fürs Aktivieren/Deaktivieren eine Passwortbestätigung verlangt
        self.confirm = False

    def __call__(self, method, url, *, headers=None, body=None, **kwargs):
        assert headers["OCS-APIRequest"] == "true"
        assert headers["Authorization"].startswith("Basic ")
        path = url.split("/ocs/v2.php/")[1].split("?")[0]
        if path.startswith("cloud/users/hubiplan-pruefung-"):
            # Probe der Verbindungsprüfung: Benutzer gibt es nicht (oder vorher schon 403)
            code = 403 if self.confirm else 404
            payload = {"ocs": {"meta": {"statuscode": code}, "data": {}}}
            return safehttp.Response(code, {}, json.dumps(payload).encode())
        self.calls.append((method, path))
        if self.confirm and method == "PUT":
            payload = {"ocs": {"meta": {"statuscode": 403}, "data": {}}}
            return safehttp.Response(403, {}, json.dumps(payload).encode())
        data = {"id": "hubiplan-dienst", "display-name": "HUBIplan-Dienst"}
        payload = {"ocs": {"meta": {"statuscode": self.statuscode}, "data": data}}
        return safehttp.Response(self.status, {}, json.dumps(payload).encode())


@pytest.fixture
def cloud(monkeypatch):
    fake = FakeNextcloud()
    monkeypatch.setattr(safehttp, "request", fake)
    return fake


def managed(org, **extra):
    return make_client(
        org,
        manage_accounts=True,
        service_user="hubiplan-dienst",
        service_password=encrypt("app-passwort", purpose="nextcloud"),
        account_group="HUBIplan",
        **extra,
    )


def login(api, client, secret, user) -> dict:
    return verify_jwt(redeem(client, secret, code_of(start(api(user), client))).json()["id_token"])


def end_roles(user):
    with rls_bypass():
        RoleAssignment.all_objects.filter(user=user).update(valid_until=YESTERDAY)
