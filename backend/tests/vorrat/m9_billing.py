"""Gemeinsame Testvoraussetzungen, vorher in test_m9_billing.py."""

import datetime

import pytest

from core.tenancy import tenant_context
from members.models import MembershipPeriod, MemberType
from organizations.models import Department
from tests.factories import make_member

JSON = "application/json"


@pytest.fixture(autouse=True)
def _private(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.enabled_modules = [
        "finance",
        "members",
        "billing",
        "circulars",
        "docs",
        "todos",
        "awards",
        "tax",
        "donations",
    ]
    club.member_portal_enabled = True
    club.department_access_enabled = True
    club.contact_email = "kasse@verein-a.example.org"
    club.save()
    return club


@pytest.fixture
def base(club):
    return f"/api/orgs/{club.pk}/billing"


@pytest.fixture
def c(api, board_a):
    return api(board_a)


@pytest.fixture
def zug(club):
    return Department.objects.create(
        self_managed=True, organization=club, name="Jägerzug", founding_year=1950
    )


@pytest.fixture
def setup(club, c, base, zug):
    """Konto, Kategorie, Beitragssätze und eine Altersstufe."""
    fin = f"/api/orgs/{club.pk}/finance"
    bank = c.post(
        f"{fin}/accounts/",
        {
            "name": "Girokonto",
            "iban": "DE89370400440532013000",
            "bic": "COBADEFFXXX",
            "opening_date": "2025-01-01",
        },
        content_type=JSON,
    ).json()["id"]
    cash = c.post(
        f"{fin}/accounts/",
        {"name": "Barkasse", "kind": "cash", "opening_date": "2025-01-01"},
        content_type=JSON,
    ).json()["id"]
    cat = c.post(
        f"{fin}/categories/", {"name": "Mitgliedsbeiträge", "kind": "income"}, content_type=JSON
    ).json()["id"]
    resp = c.patch(f"{base}/settings/", {"account": bank, "category": cat}, content_type=JSON)
    assert resp.status_code == 200, resp.json()
    with tenant_context(club.pk):
        aktiv, _ = MemberType.objects.get_or_create(
            organization=club, name="aktiv", defaults={"active": True}
        )
        passiv = MemberType.objects.create(organization=club, name="passiv", active=False)
        frei = MemberType.objects.create(organization=club, name="Ehrenmitglied", active=False)
    resp = c.put(
        f"{base}/fees/",
        [
            {"member_type": aktiv.pk, "amount": "60.00"},
            {"member_type": passiv.pk, "amount": "30"},
            {"member_type": frei.pk, "amount": None},
        ],
        content_type=JSON,
    )
    assert resp.status_code == 200, resp.json()
    resp = c.post(
        f"{base}/age-rates/",
        {"name": "Jugend", "max_age": 17, "discount_percent": "50"},
        content_type=JSON,
    )
    assert resp.status_code == 201, resp.json()
    return {"bank": bank, "cash": cash, "cat": cat, "aktiv": aktiv, "passiv": passiv, "frei": frei}


@pytest.fixture
def members(club, setup, zug):
    erika = make_member(club, "Erika", "Muster", "erika@example.org")
    jung = make_member(club, "Jan", "Jung", birth_date=datetime.date(2010, 3, 1))
    passiv = make_member(club, "Paul", "Passiv", member_type=setup["passiv"])
    z1 = make_member(club, "Zacharias", "Zug", departments=[zug])
    z2 = make_member(club, "Zita", "Zug", departments=[zug], member_type=setup["passiv"])
    selbst = make_member(club, "Sven", "Selbst", departments=[zug])
    selbst.pays_fee_self = True
    selbst.save()
    ehren = make_member(club, "Emil", "Ehre", member_type=setup["frei"])
    neu = make_member(club, "Nina", "Neu", entry_date=datetime.date(2025, 7, 15))
    alt = make_member(club, "Otto", "Alt")
    with tenant_context(club.pk):
        MembershipPeriod.objects.filter(membership=alt).update(
            exit_date=datetime.date(2024, 12, 31), exit_reason="exit"
        )
    return locals()


def start_run(c, base, **extra):
    return c.post(
        f"{base}/runs/",
        {"year": 2025, "period": 1, "invoice_date": "2025-02-01", **extra},
        content_type=JSON,
    )
