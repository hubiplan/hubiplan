"""Sicherheitsprüfung 29.11.2026, Paket 3: Module, Löschen und Kleinkram."""

# ruff: noqa: F811  (Fixtures als Parameter)
from __future__ import annotations

import datetime

import pytest
from django.utils import timezone

from bookings.models import Booking
from core.tenancy import rls_bypass, tenant_context
from memberaccess.models import PortalAccess
from pushgateway import app as gw

from .factories import make_member, make_user
from .test_belegung_mitglied import mitglied  # noqa: F401
from .test_buchungen import JSON, at, book, setup  # noqa: F401
from .test_cards import _private, club, erika, zug  # noqa: F401
from .test_pushgateway import ENDPOINT, GATEWAY, vapid  # noqa: F401

pytestmark = pytest.mark.django_db


# --- M-06: Buchungen im Mitgliederbereich ---


def _portal_buchung(s, api, starts, ends):
    org = s["org"]
    org.member_portal_enabled = True
    org.save(update_fields=["member_portal_enabled"])
    s["hall"].booking_rules = {"enabled": True, "approval": True, "portal": True}
    s["hall"].save()
    user = make_user("erika@example.org")
    access = PortalAccess.objects.create(organization=org, membership=s["membership"], user=user)
    booking = book(s["vorstand"], s["url"], s["hall"], starts, ends, member=s["membership"].pk)
    return api(user), f"/api/portal/{access.pk}/bookings/", booking.json()


def test_begonnene_buchung_nicht_selbst_stornieren(mitglied, api):
    s = mitglied
    portal, url, booking = _portal_buchung(s, api, at(6, 10), at(6, 12))
    Booking.objects.filter(pk=booking["id"]).update(
        handed_out_at=timezone.now() - datetime.timedelta(hours=1)
    )
    resp = portal.post(
        f"{url}{booking['id']}/cancel/", {"version": booking["version"]}, content_type=JSON
    )
    assert resp.status_code == 400, resp.content
    assert Booking.objects.get(pk=booking["id"]).status == booking["status"]
    Booking.objects.filter(pk=booking["id"]).update(handed_out_at=None)
    resp = portal.post(
        f"{url}{booking['id']}/cancel/", {"version": booking["version"]}, content_type=JSON
    )
    assert resp.status_code == 200 and resp.json()["status"] == "cancelled"


def test_buchungen_nur_mit_modul(mitglied, api):
    s = mitglied
    portal, url, _ = _portal_buchung(s, api, at(6, 10), at(6, 12))
    assert portal.get(url).status_code == 200
    org = s["org"]
    org.enabled_modules = [m for m in org.enabled_modules if m != "bookings"]
    org.save(update_fields=["enabled_modules"])
    assert portal.get(url).status_code == 404


# --- M-07: Ausweis nur für Mitglieder und mit Modul ---


def test_ausweis_pdf_nicht_nach_dem_austritt(club, erika, api, board_a):
    from cards import wallet
    from cards.models import MemberCard
    from members.models import MembershipPeriod

    api(board_a).post(f"/api/orgs/{club.pk}/members/{erika.pk}/access/")
    access = PortalAccess.objects.get(membership=erika)
    c = api(access.user)
    assert c.get(f"/api/portal/{access.pk}/card/").status_code == 200
    url = f"/api/portal/{access.pk}/card/pdf/"
    assert c.get(url).status_code == 200
    with tenant_context(club.pk):
        card = MemberCard.objects.get(membership=erika)
        MembershipPeriod.objects.filter(membership=erika).update(
            exit_date=timezone.localdate() - datetime.timedelta(days=1)
        )
    assert c.get(url).status_code == 404
    with tenant_context(club.pk):
        MembershipPeriod.objects.filter(membership=erika).update(exit_date=None)
        card = MemberCard.objects.select_related("organization", "membership").get(pk=card.pk)
        card.organization.card_wallet_enabled = True
        assert wallet.offered(card)
        card.organization.enabled_modules = [
            m for m in card.organization.enabled_modules if m != "cards"
        ]
        assert not wallet.offered(card)


# --- M-09: Push-Weiterleitung ---


def test_vapid_schluessel_nur_in_einer_schreibweise(vapid):
    header = vapid.vapid_header(ENDPOINT)
    key = vapid.vapid_public_key()
    assert gw.check_vapid(header, GATEWAY) == key
    for other in (key + "=", key + "!", key[:-1]):
        with pytest.raises(gw.Rejected):
            gw.check_vapid(header.replace(f"k={key}", f"k={other}"), GATEWAY)


def test_grenze_wird_nicht_fuer_alle_geleert():
    limit = gw.RateLimit(per_minute=1)
    assert limit.allow("a", now=1000.0)
    for i in range(10_001):
        limit.allow(f"x{i}", now=1000.0)
    assert not limit.allow("a", now=1001.0)
    # Abgelaufene Einträge verschwinden trotzdem
    assert limit.allow("a", now=1100.0)


def test_gateway_zaehlt_ipv6_je_netz():
    """Sicherheitsprüfung 01.12.2026, BE-M6"""
    assert gw.ip_bucket("2001:db8:1:2:aaaa::1") == gw.ip_bucket("2001:db8:1:2:bbbb::2")
    assert gw.ip_bucket("2001:db8:1:3::1") != gw.ip_bucket("2001:db8:1:2::1")
    assert gw.ip_bucket("::ffff:192.0.2.7") == "192.0.2.7"
    assert gw.ip_bucket("192.0.2.7") == "192.0.2.7"
    assert gw.ip_bucket("") == ""


# --- M-14: Löschen erfasst Noten, Auslagen, Belegung und Pinnwand ---


def test_loeschen_erfasst_neuere_bereiche(orgs):
    from expenses.models import ExpenseLink
    from members.models import Membership
    from members.workflows import NAME_PURGED, purge_membership
    from music.models import Musician
    from pinboard.models import NoticeSeen

    club = orgs["a"]
    member = make_member(club, "Erika", "Muster")
    with tenant_context(club.pk):
        musician = Musician.objects.create(
            organization=club, membership=member, name="Erika Muster", contact="0123 456"
        )
        link = ExpenseLink.objects.create(
            organization=club,
            name="Erika Muster",
            membership=member,
            token_hash="f" * 64,
            valid_until=timezone.localdate() + datetime.timedelta(days=30),
        )
        NoticeSeen.objects.create(organization=club, membership=member, seen_at=timezone.now())
        purge_membership(Membership.objects.get(pk=member.pk), after_deadline=True)
    with rls_bypass():
        musician.refresh_from_db()
        link.refresh_from_db()
        assert (musician.name, musician.contact, musician.active) == (NAME_PURGED, "", False)
        assert link.revoked_at is not None
        assert not NoticeSeen.objects.filter(membership=member).exists()
