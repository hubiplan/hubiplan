"""Mitglieder › Änderungen und Wechsel: Wechselanfragen nur mit Dachverband.

Ohne Dachverband gibt es keine Parallelvereine, zwischen denen ein Mitglied wechseln könnte;
die Oberfläche blendet den Reiter dann aus (``transfers_enabled`` in der Einheitenübersicht).
"""

import datetime
import uuid

from core.tenancy import rls_bypass
from members.models import MemberType, TransferRequest
from organizations.models import Organization

from .factories import make_member


def _summary(api, user, org):
    mine = {o["id"]: o for o in api(user).get("/api/me/organizations/").json()}
    return mine[org.pk]


def test_mit_dachverband_gibt_es_wechselanfragen(api, orgs, board_a):
    assert _summary(api, board_a, orgs["a"])["transfers_enabled"] is True


def test_ohne_dachverband_keine_wechselanfragen(api, orgs, board_c):
    assert _summary(api, board_c, orgs["c"])["transfers_enabled"] is False


def test_fruehere_anfragen_bleiben_nachlesbar(api, orgs, board_c):
    c = orgs["c"]
    erika = make_member(c, "Erika", "Muster")
    art = MemberType.objects.create(organization=orgs["a"], name="aktiv", active=True)
    TransferRequest.objects.create(
        scope=c,
        person=erika.person,
        from_org=c,
        to_org=orgs["a"],
        member_type=art,
        entry_date=datetime.date(2026, 1, 1),
    )
    assert _summary(api, board_c, c)["transfers_enabled"] is True


def test_gekoppelter_dachverband_zaehlt(api, orgs, board_c):
    from peering import services as peering
    from peering.models import Coupling, Peer

    c = orgs["c"]
    with rls_bypass():
        peer = Peer.objects.create(
            instance_id=uuid.uuid4(),
            base_url="https://verband.example.invalid",
            fingerprint="4" * 40,
            public_key="A" * 43,
            enc_public_key="B" * 43,
        )
        Coupling.objects.create(
            local_unit=c,
            remote_unit=peering._placeholder(
                "Ferner Musterverband", parent=Organization.platform(), type_="federation"
            ),
            remote_uuid=uuid.uuid4(),
            peer=peer,
            direction=Coupling.Direction.PARENT,
            state=Coupling.State.ACTIVE,
        )
    assert _summary(api, board_c, c)["transfers_enabled"] is True
