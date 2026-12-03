"""Gemeinsame Testvoraussetzungen, vorher in test_verbund_kopplung.py."""

import pytest
from django.test import Client

from organizations.models import PlatformSettings
from peering import identity
from peering.models import Coupling
from tests.factories import give_role, make_org, make_user
from tests.verbund_netz import install

JSON = "application/json"


VEREIN = "https://verein.example"


VERBAND = "https://verband.example"


@pytest.fixture(autouse=True)
def _setup(settings, tmp_path, monkeypatch):
    settings.PRIVATE_ROOT = tmp_path / "private"
    settings.CELERY_TASK_ALWAYS_EAGER = True
    monkeypatch.setattr("django.db.transaction.on_commit", lambda func, *a, **k: func())
    ps = PlatformSettings.load()
    ps.peering_enabled = True
    ps.save()
    yield
    identity.reset_cache()


@pytest.fixture
def net(monkeypatch, tmp_path):
    n = install(monkeypatch, tmp_path)
    n.add(VEREIN)
    n.add(VERBAND)
    return n


@pytest.fixture
def world(net):
    """Dachverband auf „verband.example“, Verein auf „verein.example“ (erfunden)."""
    with net.on(VERBAND):
        fed = make_org("Bürgerbund Musterstadt", "federation", city="Musterstadt")
        fed_board = make_user("verband@example.org")
        give_role(fed_board, fed)
    with net.on(VEREIN):
        club = make_org(
            "Schützenverein Beispiel", city="Beispielhausen", contact_email="info@verein.example"
        )
        club_board = make_user("verein@example.org")
        give_role(club_board, club)
    return {"fed": fed, "club": club, "fed_board": fed_board, "club_board": club_board}


def api(user) -> Client:
    c = Client()
    c.force_login(user)
    return c


def make_code(net, world) -> str:
    with net.on(VERBAND):
        resp = api(world["fed_board"]).post(f"/api/orgs/{world['fed'].pk}/peering/codes/")
    assert resp.status_code == 201, resp.json()
    return resp.json()["code"]


def couple(net, world, accept=True):
    code = make_code(net, world)
    with net.on(VEREIN):
        resp = api(world["club_board"]).post(
            f"/api/orgs/{world['club'].pk}/peering/couplings/",
            {"code": code, "packets": {"unit": "on", "events": "on", "statute": "on"}},
            content_type=JSON,
        )
    assert resp.status_code == 201, resp.json()
    lower = Coupling.objects.get(local_unit=world["club"])
    upper = Coupling.objects.get(local_unit=world["fed"])
    if accept:
        with net.on(VERBAND):
            resp = api(world["fed_board"]).post(
                f"/api/orgs/{world['fed'].pk}/peering/couplings/{upper.pk}/accept/"
            )
        assert resp.status_code == 200, resp.json()
        lower.refresh_from_db()
        upper.refresh_from_db()
    return lower, upper
