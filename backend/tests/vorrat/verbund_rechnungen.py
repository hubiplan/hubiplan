"""Gemeinsame Testvoraussetzungen, vorher in test_verbund_rechnungen.py."""

import datetime
from decimal import Decimal

import pytest
from django.utils import timezone

from billing import services as billing
from billing.models import BillingSettings, Invoice, InvoiceLine
from core.tenancy import tenant_context
from finance.models import Account, Category
from members.models import MemberType
from tests.factories import make_member
from tests.verbund_netz import release
from tests.vorrat.verbund_kopplung import VERBAND, VEREIN, couple, net, world  # noqa: F401


def account(org):
    with tenant_context(org.pk):
        return Account.objects.create(
            organization=org,
            name="Girokonto",
            iban="DE89370400440532013000",
            bic="COBADEFFXXX",
            bank_name="Musterbank",
            opening_date=datetime.date(2024, 1, 1),
        )


def category(org, kind):
    with tenant_context(org.pk):
        return Category.objects.create(organization=org, name="Verbandsbeiträge", kind=kind)


@pytest.fixture
def members(net, world):
    club = world["club"]
    with net.on(VEREIN):
        with tenant_context(club.pk):
            passiv = MemberType.objects.create(organization=club, name="passiv", active=False)
            intern = MemberType.objects.create(organization=club, name="intern", reported=False)
        make_member(club, "Anna", "Aktiv", birth_date=datetime.date(1980, 5, 17))
        make_member(club, "Bert", "Aktiv", birth_date=datetime.date(2012, 3, 2))
        make_member(club, "Paul", "Passiv", member_type=passiv)
        make_member(club, "Ingo", "Intern", member_type=intern)


def coupled(net, world, members_level="a"):
    lower, upper = couple(net, world)
    with net.on(VEREIN):
        release(lower, {"unit": "on", "events": "on", "members": members_level})
    lower.refresh_from_db()
    upper.refresh_from_db()
    return lower, upper


def fed_settings(fed):
    acc = account(fed)
    cat = category(fed, "income")
    with tenant_context(fed.pk):
        BillingSettings.objects.create(
            organization=fed,
            club_rate_active=Decimal("10"),
            club_rate_passive=Decimal("4"),
            account=acc,
            category=cat,
        )
    return acc


def issue(net, world, upper, amount="30.00"):
    fed = world["fed"]
    with net.on(VERBAND):
        with tenant_context(fed.pk):
            invoice = Invoice.objects.create(
                organization=fed,
                recipient_kind=Invoice.Recipient.CLUB,
                club=upper.remote_unit,
                subject="Verbandsbeitrag 2026",
                date=timezone.localdate(),
                due_date=timezone.localdate() + datetime.timedelta(days=14),
                **billing.club_recipient(upper.remote_unit),
            )
            InvoiceLine.objects.create(
                organization=fed,
                invoice=invoice,
                position=0,
                text="aktive Mitglieder",
                detail="3 × 10,00 €",
                amount=Decimal(amount),
                is_fee=True,
            )
            billing.finalize(invoice)
    return invoice
