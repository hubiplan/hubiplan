"""Gemeinsame Testvoraussetzungen, vorher in test_app_verwaltung_b4.py."""

import pytest
from allauth.mfa.totp.internal.auth import TOTP, generate_totp_secret

from tests.factories import PASSWORD
from tests.vorrat.app_devices import APP, app, pair, pairing_code
from tests.vorrat.app_verwaltung import fresh_code
from tests.vorrat.m12_events import JSON

ADMIN = f"{APP}admin/"


@pytest.fixture(autouse=True)
def _private(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


def unlocked(api, user) -> str:
    """Gerät verbinden, 2FA einrichten, Verwaltung freischalten: Vorstandsschlüssel."""
    from django.core.cache import cache

    cache.clear()
    secret = generate_totp_secret()
    TOTP.activate(user, secret)
    token = pair(pairing_code(api(user))).json()["token"]
    resp = app(token).post(
        f"{ADMIN}unlock/", {"password": PASSWORD, "code": fresh_code(secret)}, content_type=JSON
    )
    assert resp.status_code == 201, resp.json()
    return resp.json()["token"]
