"""UI-/UX-Audit 17.12.2026, W-02: In der Frist für die Zwei-Faktor-Anmeldung meldet der Server,
welche Rechte nur ruhen. Die Oberfläche zeigt Rundschreiben dann weiter an und nennt den Grund."""

import pytest

from access.catalog import CIRCULARS_EDIT, EXPORT_FULL, FINANCE_EDIT
from accounts.models import User

from .factories import give_role, make_user

pytestmark = pytest.mark.django_db


@pytest.fixture(autouse=True)
def _sofort(settings):
    settings.MFA_IMMEDIATE = True


def _summary(api, user, org):
    response = api(user).get("/api/me/organizations/")
    assert response.status_code == 200, response.content
    return next(o for o in response.json() if o["id"] == org.pk)


def test_ruhende_rechte_in_der_frist(orgs, api):
    club = orgs["a"]
    board = make_user("frist-vorstand@example.org")
    give_role(board, club)
    summary = _summary(api, board, club)
    assert CIRCULARS_EDIT not in summary["permissions"]
    assert {CIRCULARS_EDIT, EXPORT_FULL, FINANCE_EDIT} <= set(summary["paused_permissions"])


def test_nur_eigene_rechte_ruhen(orgs, api):
    club = orgs["a"]
    helper = make_user("frist-helfer@example.org")
    give_role(helper, club, ["events.edit"], name="Termine")
    assert _summary(api, helper, club)["paused_permissions"] == []


def test_mit_zweitem_faktor_ruht_nichts(orgs, api):
    from allauth.mfa.models import Authenticator

    club = orgs["a"]
    board = make_user("mit-faktor@example.org")
    give_role(board, club)
    Authenticator.objects.create(user=board, type=Authenticator.Type.TOTP, data={})
    board = User.objects.get(pk=board.pk)
    summary = _summary(api, board, club)
    assert CIRCULARS_EDIT in summary["permissions"]
    assert summary["paused_permissions"] == []
