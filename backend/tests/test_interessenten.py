"""Interessenten und Probetraining (Lückenliste 09.12.2026, Punkt 4). Alles erfunden."""

import datetime

import pytest
from django.core import mail

from admission import prospects
from admission.models import Prospect
from core.tenancy import rls_bypass, tenant_context
from tests.vorrat.mitgliedsantrag import club  # noqa: F401
from tests.vorrat.rls import as_app_role

from .factories import give_role, make_user

pytestmark = pytest.mark.django_db
JSON = "application/json"


@pytest.fixture
def s(club, orgs, board_a, api):  # noqa: F811
    org = orgs["a"]
    return {"org": org, "c": api(board_a), "url": f"/api/orgs/{org.pk}/prospects/"}


def anlegen(s, **extra):
    data = {
        "first_name": "Lea",
        "last_name": "Probe",
        "email": "lea.probe@example.org",
        "interest": "Jugend Luftgewehr",
        "consent": True,
        **extra,
    }
    return s["c"].post(s["url"], data, content_type=JSON)


def test_anlegen_nur_mit_einwilligung_und_kontakt(s):
    r = anlegen(s, consent=False)
    assert r.status_code == 400 and "consent" in r.json()
    r = anlegen(s, email="", phone="")
    assert r.status_code == 400
    p = anlegen(s).json()
    assert p["status"] == "new"
    assert "Probetraining" in p["consent"]["text"]
    today = datetime.date.today()
    assert p["purge_after"] >= (today + datetime.timedelta(days=170)).isoformat()
    rows = s["c"].get(s["url"]).json()
    assert [r["name"] for r in rows["results"]] == ["Lea Probe"]
    assert rows["join_url"].endswith(rows["join_url"].rsplit("/", 1)[-1])


def test_probetermin_erinnerung_einladung_und_loeschen(s):
    p = anlegen(s).json()
    base = f"{s['url']}{p['id']}/"
    tomorrow = prospects._today() + datetime.timedelta(days=1)
    p = (
        s["c"]
        .post(base + "trials/", {"date": tomorrow.isoformat(), "time": "18:30"}, content_type=JSON)
        .json()
    )
    assert p["status"] == "trial" and p["next_trial"] == tomorrow.isoformat()
    mail.outbox.clear()
    assert prospects.remind() == 1
    assert "Probetraining" in mail.outbox[0].subject
    assert "18:30" in mail.outbox[0].body
    # nur einmal je Termin
    assert prospects.remind() == 0
    r = s["c"].patch(base + "trials/0/", {"done": True}, content_type=JSON)
    assert r.json()["trials"][0]["done"] is True

    mail.outbox.clear()
    p = s["c"].post(base + "invite/", {}, content_type=JSON).json()
    assert p["status"] == "invited"
    assert "/mitglied-werden/" in mail.outbox[0].body

    # Frist abgelaufen: weg
    with tenant_context(s["org"].pk):
        Prospect.objects.filter(pk=p["id"]).update(
            purge_after=prospects._today() - datetime.timedelta(days=1)
        )
    assert prospects.purge() == 1
    with rls_bypass():
        assert not Prospect.objects.exists()


def test_abschluss_verkuerzt_frist_und_rechte(s, api):
    p = anlegen(s).json()
    base = f"{s['url']}{p['id']}/"
    p = s["c"].patch(base, {"status": "joined", "version": p["version"]}, content_type=JSON).json()
    assert (
        p["purge_after"]
        == (prospects._today() + datetime.timedelta(days=prospects.DONE_DAYS)).isoformat()
    )
    # nur lesen: keine Änderungen
    leser = make_user("leser-interessenten@example.org")
    give_role(leser, s["org"], permissions=["members.view"], name="Lesen")
    c = api(leser)
    assert c.get(s["url"]).status_code == 200
    assert c.patch(base, {"interest": "x"}, content_type=JSON).status_code == 403
    assert s["c"].delete(base).status_code == 204


def test_zeilenschutz(s, orgs):
    anlegen(s)
    with as_app_role(), tenant_context(orgs["b"].pk):
        assert not Prospect.objects.exists()
