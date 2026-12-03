"""Gemeinsame Testvoraussetzungen, vorher in test_app_verwaltung.py."""

import pytest
from allauth.mfa.totp.internal.auth import TOTP, generate_totp_secret

from tests.factories import PASSWORD, give_role
from tests.vorrat.app_devices import APP, app, pair, pairing_code
from tests.vorrat.auth import totp_code
from tests.vorrat.m12_events import JSON, cal, member_with_access  # noqa: F401

ADMIN = f"{APP}admin/"


@pytest.fixture
def board(cal, api):
    """Vorstand von Verein a, selbst Mitglied, mit App und 2FA."""
    m, user, access = member_with_access(cal["a"], "Vera")
    give_role(user, cal["a"], ["members.view", "members.edit"], name="Schriftführung")
    secret = generate_totp_secret()
    TOTP.activate(user, secret)
    resp = pair(pairing_code(api(user)))
    assert resp.status_code == 201, resp.json()
    return {"user": user, "membership": m, "token": resp.json()["token"], "secret": secret}


def fresh_code(secret: str) -> str:
    """Code nicht kurz vor dem Wechsel des 30-Sekunden-Fensters (sonst ungültig beim Prüfen)."""
    import time

    if time.time() % 30 > 28:
        time.sleep(30 - time.time() % 30 + 0.1)
    return totp_code(secret)


def unlock(board, password=PASSWORD, code=None):
    return app(board["token"]).post(
        f"{ADMIN}unlock/",
        {"password": password, "code": code or fresh_code(board["secret"])},
        content_type=JSON,
    )


@pytest.fixture
def admin_token(board):
    from django.core.cache import cache

    # Begrenzung und genutzte Codes liegen im Cache: jeder Test fängt frisch an
    cache.clear()
    resp = unlock(board)
    assert resp.status_code == 201, resp.json()
    return resp.json()["token"]
