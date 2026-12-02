"""Sicherheitsprüfung 29.11.2026, Paket 1: Konten, Vertretung, frische Bestätigung."""

# ruff: noqa: F811  (Fixtures als Parameter)
from __future__ import annotations

import time

import pytest
from allauth.mfa.models import Authenticator

from accounts.mfa_policy import has_mfa
from accounts.models import EmailChange, User
from core.tenancy import rls_bypass, tenant_context
from meetings.models import Meeting
from memberaccess.models import PortalAccess
from members.models import ContactPerson
from organizations.decoys import AUTH_PATH
from organizations.models import Department, DepartmentRole
from portal.models import ChangeRequest

from .factories import make_member, make_user
from .test_nextcloud_anmeldung import make_client
from .test_sicherheit_1126_zugang import ansprechpartner  # noqa: F401
from .test_versammlungen import kind_named, new_meeting, ok, setup  # noqa: F401

pytestmark = pytest.mark.django_db
JSON = "application/json"


def _totp(user):
    return Authenticator.objects.create(user=user, type=Authenticator.Type.TOTP, data={})


def _fresh_login(client, method="code"):
    """Wie allauth nach einer Anmeldung: Zeitpunkt der Anmeldung in der Sitzung."""
    from allauth.account.internal.flows.login import AUTHENTICATION_METHODS_SESSION_KEY

    session = client.session
    session[AUTHENTICATION_METHODS_SESSION_KEY] = [{"method": method, "at": time.time()}]
    session.save()


# --- H-01: erstes Passwort und E-Mail-Wechsel nur frisch bestätigt ---


def test_erstes_passwort_nur_kurz_nach_der_anmeldung(api, settings):
    settings.MFA_STEP_UP = True
    user = User.objects.create_user(email="link@example.org", password=None)
    c = api(user)
    resp = c.post(
        "/api/me/password/", {"new_password": "Ganz-Neues-Passwort-42"}, content_type=JSON
    )
    assert resp.status_code == 403, resp.content
    assert "Anmeldelink" in resp.json()["detail"]
    user.refresh_from_db()
    assert not user.has_usable_password()
    _fresh_login(c)
    resp = c.post(
        "/api/me/password/", {"new_password": "Ganz-Neues-Passwort-42"}, content_type=JSON
    )
    assert resp.status_code == 200, resp.content
    user.refresh_from_db()
    assert user.has_usable_password()


def test_passwortwechsel_mit_zwei_faktor_braucht_frischen_code(api, settings):
    from .factories import PASSWORD

    settings.MFA_STEP_UP = True
    user = make_user("zweifaktor@example.org")
    _totp(user)
    c = api(user)
    resp = c.post(
        "/api/me/password/",
        {"current_password": PASSWORD, "new_password": "Ganz-Neues-Passwort-42"},
        content_type=JSON,
    )
    assert resp.status_code == 403 and resp.json()["step_up"] == "code"
    resp = c.post(
        "/api/me/email/", {"email": "neu@example.org", "password": PASSWORD}, content_type=JSON
    )
    assert resp.status_code == 403 and resp.json()["step_up"] == "code"
    assert not EmailChange.objects.filter(user=user).exists()
    _fresh_login(c, method="mfa")
    resp = c.post(
        "/api/me/email/", {"email": "neu@example.org", "password": PASSWORD}, content_type=JSON
    )
    assert resp.status_code == 201, resp.content


# --- H-02: E-Mail aus einer Datenänderung bestätigt auch die bisherige Adresse ---


def test_meldung_mit_neuer_email_verlangt_bestaetigung_der_alten(orgs):
    from portal.views import _sync_login_email

    club = orgs["a"]
    mitglied = make_member(club, "Erika", "Muster", email="erika@example.org")
    user = make_user("erika@example.org")
    with rls_bypass():
        PortalAccess.objects.create(organization=club, membership=mitglied, user=user)
        cr = ChangeRequest.objects.create(
            organization=club, membership=mitglied, user=user, data={"email": "neu@example.org"}
        )
        _sync_login_email(cr)
    change = EmailChange.objects.get(user=user)
    assert change.new_email == "neu@example.org"
    assert change.old_token_hash, "Die bisherige Adresse muss mitbestätigen"


# --- H-03: Ansprechpartner erben in der Nextcloud keine Einheiten und Ämter ---


def test_oidc_ansprechpartner_ohne_aemter_der_untereinheit(ansprechpartner):
    from oidc.claims import NotAllowed, profile
    from oidc.models import Client

    club = ansprechpartner["access"].organization
    board, _ = make_client(club, audience=Client.Audience.BOARD)
    with pytest.raises(NotAllowed):
        profile(board, ansprechpartner["user"])
    members, _ = make_client(club, audience=Client.Audience.MEMBERS, groups_units=True)
    groups = profile(members, ansprechpartner["user"]).groups
    assert ansprechpartner["dept"].name not in groups
    assert not any("Leitung" in g for g in groups)


# --- H-04, M-01: Vertretungsrecht in Versammlungen und bei Datenänderungen ---


def _kontakt(org, *, represents: bool):
    with rls_bypass(), tenant_context(org.pk):
        firma = make_member(org, "Fritz", "Firma")
        kontakt = ContactPerson.objects.create(
            organization=org,
            membership=firma,
            last_name="Kontakt",
            first_name="Karl",
            represents=represents,
            member_access=True,
        )
        user = make_user(f"kontakt-{int(represents)}@example.org")
        access = PortalAccess.objects.create(
            organization=org, membership=firma, contact_person=kontakt, user=user
        )
    return user, access


@pytest.mark.parametrize("represents", [False, True])
def test_versammlung_nur_mit_vertretungsrecht(setup, api, represents):
    s = setup
    org = s["org"]
    org.member_portal_enabled = True
    org.save(update_fields=["member_portal_enabled"])
    user, access = _kontakt(org, represents=represents)
    meeting = new_meeting(s)
    Meeting.objects.filter(pk=meeting["id"]).update(status="invited")
    portal = api(user)
    url = f"/api/portal/{access.pk}/meetings/"
    listing = ok(portal.get(url))
    assert listing["can_represent"] is represents
    resp = portal.post(
        f"{url}{meeting['id']}/motions/",
        {"title": "Neue Fahne", "text": "Die alte ist verschlissen."},
        content_type=JSON,
    )
    assert resp.status_code == (201 if represents else 403), resp.content
    resp = portal.post(f"{url}{meeting['id']}/live/checkin/", {"remote": True}, content_type=JSON)
    if not represents:
        assert resp.status_code == 403
    resp = portal.post(
        f"/api/portal/{access.pk}/change-requests/", {"phone": "0123 456"}, content_type=JSON
    )
    if not represents:
        assert resp.status_code == 403


# --- M-02: Ämter und Rechte in Einheiten nur frisch bestätigt ---


def test_amt_in_einheit_braucht_frische_bestaetigung(api, orgs, board_a, settings):
    settings.MFA_STEP_UP = True
    with tenant_context(orgs["a"].pk):
        zug = Department.objects.create(organization=orgs["a"], name="Jäger")
        role = DepartmentRole.objects.create(department=zug, name="Leitung")
    erika = make_member(orgs["a"], "Erika", "Muster", departments=[zug])
    c = api(board_a)
    resp = c.post(
        f"/api/orgs/{orgs['a'].pk}/members/{erika.pk}/department-roles/",
        {"role": role.pk, "valid_from": "2026-01-01"},
        content_type=JSON,
    )
    assert resp.status_code == 403 and "step_up" in resp.json(), resp.content
    resp = c.post(
        f"/api/orgs/{orgs['a'].pk}/departments/{zug.pk}/manager/",
        {"member": erika.pk},
        content_type=JSON,
    )
    assert resp.status_code == 403 and "step_up" in resp.json(), resp.content
    _fresh_login(c, method="password")
    resp = c.post(
        f"/api/orgs/{orgs['a'].pk}/members/{erika.pk}/department-roles/",
        {"role": role.pk, "valid_from": "2026-01-01"},
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.content


# --- M-03: nur Faktoren, die die Anmeldung abfragt ---


def test_zwei_faktor_nur_mit_aktivem_faktor(settings):
    user = make_user("passkey@example.org")
    Authenticator.objects.create(user=user, type=Authenticator.Type.RECOVERY_CODES, data={})
    assert has_mfa(User.objects.get(pk=user.pk)) is False
    Authenticator.objects.create(user=user, type=Authenticator.Type.WEBAUTHN, data={})
    settings.MFA_SUPPORTED_TYPES = ["totp", "recovery_codes", "webauthn"]
    assert has_mfa(User.objects.get(pk=user.pk)) is True
    settings.MFA_SUPPORTED_TYPES = ["totp", "recovery_codes"]
    assert has_mfa(User.objects.get(pk=user.pk)) is False


# --- L-04: Köderadressen auch beim Anmeldelink des Mitgliederbereichs ---


def test_koeder_auch_beim_anmeldelink():
    assert AUTH_PATH.search("/api/public/login-link/")
    assert AUTH_PATH.search("/_allauth/browser/v1/auth/login")
    assert not AUTH_PATH.search("/api/public/login-link/abc/")
