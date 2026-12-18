"""Wer darf in einen Dienst (Nextcloud …)? Entscheidung als Tabelle (oidc.claims.darf_hinein)."""

from types import SimpleNamespace as NS
from unittest.mock import patch

import pytest

from oidc import claims
from oidc.models import Client

ROLLE = NS(role=NS(permissions=["members.view"]))
AMT = NS(role=NS(permissions=["members.view"]))
MITGLIED = object()


def _client(audience, active=True, org_active=True):
    return NS(
        audience=audience,
        is_active=active,
        name="Wolke",
        organization=NS(is_active=org_active, name="SV Musterstadt"),
    )


# audience, Rollen, Ämter, Mitgliedschaft, zählen die Rechte (2FA), Ergebnis
FAELLE = [
    (Client.Audience.BOARD, [ROLLE], [], None, True, "hinein"),
    (Client.Audience.BOARD, [], [AMT], None, True, "hinein"),
    (Client.Audience.BOARD, [], [], MITGLIED, True, claims.REASON_NONE),
    (Client.Audience.BOARD, [ROLLE], [], None, False, claims.REASON_MFA),
    (Client.Audience.ROLES, [], [AMT], None, True, claims.REASON_NONE),
    (Client.Audience.ROLES, [ROLLE], [AMT], None, True, "hinein"),
    (Client.Audience.MEMBERS, [], [], MITGLIED, True, "hinein"),
    (Client.Audience.MEMBERS, [], [], None, True, claims.REASON_NONE),
    (Client.Audience.MEMBERS, [ROLLE], [], MITGLIED, False, "hinein"),
]


@pytest.mark.parametrize(("audience", "rollen", "aemter", "mitglied", "zaehlt", "erwartet"), FAELLE)
def test_zugang_je_fall(audience, rollen, aemter, mitglied, zaehlt, erwartet):
    user = NS(is_active=True)
    bindung = claims.Bindung(roles=rollen, unit_roles=aemter, membership=mitglied)
    with patch.object(claims, "_counts", return_value=zaehlt):
        if erwartet == "hinein":
            ergebnis = claims.darf_hinein(_client(audience), user, bindung)
            # Ämter in Untereinheiten zählen bei „nur Rollen dieser Einheit“ nie
            if audience == Client.Audience.ROLES:
                assert ergebnis.unit_roles == []
            return
        with pytest.raises(claims.NotAllowed) as fehler:
            claims.darf_hinein(_client(audience), user, bindung)
    assert fehler.value.reason == erwartet


@pytest.mark.parametrize(
    ("konto", "dienst", "einheit"), [(False, True, True), (True, False, True), (True, True, False)]
)
def test_gesperrt_heisst_nie_hinein(konto, dienst, einheit):
    client = _client(Client.Audience.MEMBERS, active=dienst, org_active=einheit)
    bindung = claims.Bindung(roles=[ROLLE], membership=MITGLIED)
    with pytest.raises(claims.NotAllowed) as fehler:
        claims.darf_hinein(client, NS(is_active=konto), bindung)
    assert fehler.value.reason == claims.REASON_INACTIVE
