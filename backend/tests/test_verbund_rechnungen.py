"""Verbund Schritt 3: Mitgliederzahlen nach oben, Rechnungen mit Zahlungsstand (erfundene Daten)."""

import datetime
from decimal import Decimal

import pytest
from django.utils import timezone

from billing import services as billing
from billing.models import Invoice
from core.tenancy import tenant_context
from finance.models import Booking
from peering import services
from peering.models import RemoteInvoice, RemoteState
from tests.vorrat.verbund_kopplung import (
    VERBAND,
    VEREIN,
    _setup,  # noqa: F401
    api,
    couple,
    net,  # noqa: F401
    world,  # noqa: F401
)
from tests.vorrat.verbund_rechnungen import (
    account,
    category,
    coupled,
    fed_settings,
    issue,
    members,  # noqa: F401
)

from .factories import give_role, make_user
from .verbund_netz import release

pytestmark = pytest.mark.django_db
JSON = "application/json"


class TestMitgliederzahlen:
    def test_nur_zahlen_und_beitragsrechnung(self, net, world, members):
        fed = world["fed"]
        lower, upper = coupled(net, world)
        state = RemoteState.objects.get(coupling=upper, key="members")
        assert state.data["total"] == 3  # „intern“ wird nicht gemeldet
        assert {r["kind"] for r in state.data["counts"]} == {"active", "passive"}
        # Keine Namen, nur Geburtsmonat und Anzahl
        assert "Anna" not in str(state.data)
        assert all(set(r) == {"kind", "birth", "n"} for r in state.data["counts"])

        fed_settings(fed)
        with net.on(VERBAND):
            with tenant_context(fed.pk):
                items = billing.plan_federation_run(fed, billing.period(fed, 2026, "yearly", 1))
        item = next(i for i in items if i.club == upper.remote_unit)
        assert item.members == 3
        assert item.total == Decimal("24.00")  # 2 × 10 + 1 × 4

    def test_ohne_freigabe_keine_zahlen(self, net, world, members):
        lower, upper = couple(net, world)
        assert not RemoteState.objects.filter(coupling=upper, key="members").exists()
        with net.on(VEREIN):
            release(lower, {"unit": "on", "members": "a"})
        assert RemoteState.objects.filter(coupling=upper, key="members").exists()
        with net.on(VEREIN):
            release(lower, {"unit": "on"})
        assert not RemoteState.objects.filter(coupling=upper, key="members").exists()


class TestRechnungen:
    def test_rechnung_zahlung_und_rueckmeldung(self, net, world, members):
        fed, club = world["fed"], world["club"]
        lower, upper = coupled(net, world)
        fed_account = fed_settings(fed)
        invoice = issue(net, world, upper)

        incoming = RemoteInvoice.objects.get(coupling=lower)
        assert incoming.number == invoice.display_number
        assert incoming.total == Decimal("30.00")
        assert incoming.data["bank"]["iban"] == "DE89370400440532013000"
        assert incoming.data["lines"][0]["text"] == "aktive Mitglieder"
        assert incoming.file
        sent = RemoteInvoice.objects.get(coupling=upper)
        assert sent.invoice_id == invoice.pk and sent.uid == incoming.uid

        # Teilzahlung beim Aussteller: Verein sieht den Zahlungsstand
        with net.on(VERBAND):
            with tenant_context(fed.pk):
                billing.add_payment(
                    invoice,
                    date=timezone.localdate(),
                    amount=Decimal("10.00"),
                    method="transfer",
                    account=fed_account,
                    user=None,
                )
        incoming.refresh_from_db()
        assert incoming.data["paid"] == "10.00" and not incoming.data["settled"]

        # Verein: PDF abrufen und als bezahlt melden, mit Ausgabe in der eigenen Kasse
        club_account = account(club)
        club_cat = category(club, "expense")
        with net.on(VEREIN):
            c = api(world["club_board"])
            base = f"/api/orgs/{club.pk}/peering/couplings/{lower.pk}"
            data = c.get(f"{base}/").json()
            entry = data["invoices"][0]
            assert entry["incoming"] and entry["paid"] == "10.00"
            resp = c.get(entry["download_url"])
            assert resp.status_code == 200
            assert b"".join(resp.streaming_content).startswith(b"%PDF")
            resp = c.post(
                f"{base}/invoices/{incoming.pk}/paid/",
                {"date": "2026-10-30", "account": club_account.pk, "category": club_cat.pk},
                content_type=JSON,
            )
        assert resp.status_code == 200, resp.json()
        with tenant_context(club.pk):
            booking = Booking.objects.get(organization=club)
            assert booking.kind == "expense" and booking.amount == Decimal("30.00")
            assert booking.receipts.count() == 1
        sent.refresh_from_db()
        assert sent.paid_reported_on == datetime.date(2026, 10, 30)
        # Ein zweites „bezahlt melden“ legt keine zweite Ausgabe an (Audit 31.10.b, INF-F06)
        with net.on(VEREIN):
            again = c.post(
                f"{base}/invoices/{incoming.pk}/paid/",
                {"date": "2026-10-31", "account": club_account.pk, "category": club_cat.pk},
                content_type=JSON,
            )
        assert again.status_code == 400
        with tenant_context(club.pk):
            assert Booking.objects.filter(organization=club).count() == 1
        # Maßgeblich bleibt der Zahlungseingang beim Aussteller
        invoice.refresh_from_db()
        assert invoice.status == Invoice.Status.OPEN

    def test_storno(self, net, world, members):
        lower, upper = coupled(net, world)
        fed_settings(world["fed"])
        invoice = issue(net, world, upper)
        with net.on(VERBAND):
            with tenant_context(world["fed"].pk):
                billing.cancel(invoice, "Testgrund Storno")
        incoming = RemoteInvoice.objects.get(coupling=lower)
        assert incoming.status == RemoteInvoice.Status.CANCELLED
        with net.on(VEREIN):
            resp = api(world["club_board"]).post(
                f"/api/orgs/{world['club'].pk}/peering/couplings/{lower.pk}"
                f"/invoices/{incoming.pk}/paid/",
                {},
                content_type=JSON,
            )
        assert resp.status_code == 400

    def test_ohne_freigabe_keine_rechnung_im_verbund(self, net, world, members):
        lower, upper = coupled(net, world)
        with net.on(VERBAND):
            release(upper, {"unit": "on", "events": "on"})
        fed_settings(world["fed"])
        issue(net, world, upper)
        assert not RemoteInvoice.objects.exists()

    def test_buchen_braucht_kassenrecht(self, net, world, members):
        lower, upper = coupled(net, world)
        fed_settings(world["fed"])
        issue(net, world, upper)
        incoming = RemoteInvoice.objects.get(coupling=lower)
        club = world["club"]
        with net.on(VEREIN):
            user = make_user("verbund@verein.example")
            give_role(user, club, permissions=["peering.edit"], name="Verbund")
            resp = api(user).post(
                f"/api/orgs/{club.pk}/peering/couplings/{lower.pk}/invoices/{incoming.pk}/paid/",
                {"account": account(club).pk, "category": category(club, "expense").pk},
                content_type=JSON,
            )
        assert resp.status_code == 403


def test_loesen_behaelt_rechnungen(net, world, members):
    lower, upper = coupled(net, world)
    fed_settings(world["fed"])
    issue(net, world, upper)
    with net.on(VEREIN):
        services.end(lower, None)
    assert RemoteInvoice.objects.filter(coupling=lower).exists()
    assert RemoteInvoice.objects.filter(coupling=upper).exists()
    assert not RemoteState.objects.filter(coupling=upper, key="members").exists()


def test_nur_verbundrecht_sieht_keine_rechnungen(net, world, members):
    """Gesamtaudit 30.10.a (BSEC-V02): Rechnungen brauchen die Rechnungsrechte."""
    from access.catalog import PEERING_EDIT

    lower, upper = coupled(net, world)
    fed_settings(world["fed"])
    issue(net, world, upper)
    incoming = RemoteInvoice.objects.get(coupling=lower)
    club = world["club"]
    with net.on(VEREIN):
        nur = make_user("verbund@verein.example")
        give_role(nur, club, [PEERING_EDIT], name="Verbundpflege")
        c = api(nur)
        base = f"/api/orgs/{club.pk}/peering/couplings/{lower.pk}"
        data = c.get(f"{base}/").json()
        assert data["invoices"] == [] and "invoices" in data["hidden"]
        assert c.get(f"{base}/invoices/{incoming.pk}/file/").status_code == 403
        resp = c.post(f"{base}/invoices/{incoming.pk}/paid/", {}, content_type=JSON)
        assert resp.status_code == 403
        # der Vorstand mit allen Rechten sieht sie weiter
        data = api(world["club_board"]).get(f"{base}/").json()
        assert len(data["invoices"]) == 1 and data["hidden"] == []


def test_rechnung_noch_einmal_aendert_nichts(net, world, members):
    """Gesamtaudit 01.11., GA-F01: Eine empfangene Rechnung bleibt, wie sie ist."""
    from django.core.exceptions import ValidationError

    from peering import packet_invoices
    from peering.packet_invoices import _issue_data

    lower, upper = coupled(net, world)
    fed_settings(world["fed"])
    invoice = issue(net, world, upper)
    incoming = RemoteInvoice.objects.get(coupling=lower)
    incoming.data = {**incoming.data, "booking_id": 4711}
    incoming.save(update_fields=["data"])
    with net.on(VERBAND), tenant_context(world["fed"].pk):
        data = _issue_data(invoice, incoming.uid)
    with net.on(VEREIN), tenant_context(world["club"].pk):
        # dieselbe Rechnung noch einmal: still quittiert, nichts geändert
        packet_invoices.receive(lower, "invoice.issue", data)
        incoming.refresh_from_db()
        assert incoming.data["booking_id"] == 4711
        # geänderter Betrag: abgelehnt
        with pytest.raises(ValidationError):
            packet_invoices.receive(lower, "invoice.issue", {**data, "total": "99.00"})
    incoming.refresh_from_db()
    assert incoming.total == Decimal("30.00") and incoming.data["booking_id"] == 4711
