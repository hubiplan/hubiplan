"""Gemeinsame Testvoraussetzungen, vorher in test_nextcloud_gruppen.py."""

from __future__ import annotations

from tests.vorrat.nextcloud_anmeldung import code_of, redeem, start, verify_jwt


def groups_of(api, client, secret, user) -> list[str]:
    token = redeem(client, secret, code_of(start(api(user), client))).json()["id_token"]
    return verify_jwt(token)["groups"]
