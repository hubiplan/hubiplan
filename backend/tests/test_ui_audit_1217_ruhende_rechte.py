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


def test_nach_der_frist_ruhen_alle_eigenen_rechte(orgs, api):
    """S4: Nach Ablauf der Frist meldet der Server alle eigenen Rechte als ruhend."""
    import datetime

    from django.utils import timezone

    club = orgs["a"]
    board = make_user("frist-abgelaufen@example.org")
    give_role(board, club)
    User.objects.filter(pk=board.pk).update(
        mfa_required_by=timezone.now() - datetime.timedelta(days=1)
    )
    board = User.objects.get(pk=board.pk)
    summary = _summary(api, board, club)
    assert summary["permissions"] == []
    assert {CIRCULARS_EDIT, "members.view", "events.edit"} <= set(summary["paused_permissions"])


def test_app_meldet_ruhende_verwaltung(orgs):
    """S4: Die App erfährt, dass Verwaltungsrechte nur ruhen, und nennt den Grund."""
    from devices.admin_api import admin_rights_paused

    club = orgs["a"]
    board = make_user("app-frist@example.org")
    give_role(board, club)
    # Frist beginnt mit dem ersten Abruf der Rechte
    from access.permissions import permissions_in

    permissions_in(board, club)
    board = User.objects.get(pk=board.pk)
    assert admin_rights_paused(board) is True
    helper = make_user("app-ohne-rechte@example.org")
    assert admin_rights_paused(helper) is False
