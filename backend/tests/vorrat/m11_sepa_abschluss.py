"""Gemeinsame Testvoraussetzungen, vorher in test_m11_sepa_abschluss.py."""

import datetime

import pytest
from django.utils import timezone

from billing import sepa

JSON = "application/json"


CREDITOR = "DE98ZZZ09999999999"


NS = {"p": sepa.NS}


@pytest.fixture(autouse=True)
def _private(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.enabled_modules = ["finance", "members", "billing"]
    club.member_portal_enabled = True
    club.save()
    return club


@pytest.fixture
def c(api, board_a):
    return api(board_a)


@pytest.fixture
def base(club):
    return f"/api/orgs/{club.pk}/billing"


@pytest.fixture
def fin(club):
    return f"/api/orgs/{club.pk}/finance"


@pytest.fixture
def setup(c, base, fin):
    bank = c.post(
        f"{fin}/accounts/",
        {
            "name": "Girokonto",
            "iban": "DE89370400440532013000",
            "bic": "COBADEFFXXX",
            "opening_date": "2024-01-01",
        },
        content_type=JSON,
    ).json()["id"]
    cat = c.post(
        f"{fin}/categories/", {"name": "Mitgliedsbeiträge", "kind": "income"}, content_type=JSON
    ).json()["id"]
    resp = c.patch(
        f"{base}/settings/",
        {
            "account": bank,
            "category": cat,
            "sepa_enabled": True,
            "creditor_id": CREDITOR,
            "prenotification_days": 5,
        },
        content_type=JSON,
    )
    assert resp.status_code == 200, resp.json()
    return {"bank": bank, "cat": cat}


def open_invoice(c, base, member, amount="60.00"):
    resp = c.post(
        f"{base}/invoices/",
        {
            "recipient_kind": "member",
            "membership": member.pk,
            "subject": "Mitgliedsbeitrag",
            "lines": [{"text": "Beitrag", "amount": amount}],
        },
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    pk = resp.json()["id"]
    assert c.post(f"{base}/invoices/{pk}/finalize/").status_code == 200
    return pk


def next_workday(days: int) -> datetime.date:
    """Bankarbeitstag in mindestens ``days`` Tagen: ohne Wochenende und TARGET2-Feiertage
    (sonst schlägt der Test um Weihnachten und Neujahr fehl, der Server lehnt den 25.12. ab)."""
    d = timezone.localdate() + datetime.timedelta(days=days)
    while not sepa.bank_day(d):
        d += datetime.timedelta(days=1)
    return d
