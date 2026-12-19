"""Anlasskarten in „Zu tun“ der App: was heute ansteht, mit den Schritten der Rechte."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from events.models import Event
from meetings.models import Meeting, MeetingKind
from tests.factories import give_role
from tests.vorrat.app_devices import app
from tests.vorrat.app_verwaltung import (
    ADMIN,
    admin_token,  # noqa: F401
    board,  # noqa: F401
)
from tests.vorrat.m12_events import cal  # noqa: F401

pytestmark = pytest.mark.django_db


def heute(token, org):
    resp = app(token).get(f"{ADMIN}u/{org.pk}/today/")
    assert resp.status_code == 200, resp.content
    return resp.json()["items"]


def termin(org, title, beginn, dauer=2, **extra):
    with tenant_context(org.pk):
        return Event.objects.create(
            organization=org,
            title=title,
            starts_at=beginn,
            ends_at=beginn + datetime.timedelta(hours=dauer),
            **extra,
        )


def rechte(board, org, perms, modules=()):
    org.enabled_modules = sorted({*org.enabled_modules, *modules})
    org.save()
    give_role(board["user"], org, perms, name="Festwart")


def test_ohne_terminrechte_leer(board, admin_token, cal):
    org = cal["a"]
    termin(org, "Sommerfest", timezone.now() - datetime.timedelta(hours=1))
    assert heute(admin_token, org) == []


def test_heute_laufend_und_kommend(board, admin_token, cal):
    org = cal["a"]
    rechte(board, org, ["events.view"])
    jetzt = timezone.now()
    termin(org, "Sommerfest", jetzt - datetime.timedelta(hours=1), dauer=3)
    termin(org, "Vorbei", jetzt - datetime.timedelta(hours=3), dauer=1)
    morgen = timezone.localtime(jetzt).date() + datetime.timedelta(days=1)
    termin(org, "Morgen", timezone.make_aware(datetime.datetime.combine(morgen, datetime.time(1))))
    termin(org, "Abgesagt", jetzt + datetime.timedelta(minutes=10), is_cancelled=True)
    items = heute(admin_token, org)
    titel = [i["title"] for i in items]
    assert "Sommerfest" in titel
    assert not {"Vorbei", "Abgesagt"} & set(titel)
    assert "Morgen" not in titel
    fest = next(i for i in items if i["title"] == "Sommerfest")
    assert fest["running"] is True and fest["kind"] == "event"
    assert fest["checkin"] is False and fest["till"] is False and fest["meeting_id"] is None


def test_kasse_nur_bei_oeffentlichem_termin(board, admin_token, cal):
    org = cal["a"]
    rechte(board, org, ["events.view", "finance.edit"], modules=["finance"])
    jetzt = timezone.now()
    termin(org, "Fest", jetzt, visibility="public")
    termin(org, "Training", jetzt)
    items = {i["title"]: i for i in heute(admin_token, org)}
    assert items["Fest"]["till"] is True
    assert items["Training"]["till"] is False


def test_versammlung_leiten(board, admin_token, cal):
    org = cal["a"]
    rechte(board, org, ["events.view", "meetings.edit"], modules=["meetings"])
    ev = termin(org, "Jahreshauptversammlung", timezone.now())
    with tenant_context(org.pk):
        kind = MeetingKind.objects.create(organization=org, name="Jahreshauptversammlung")
        m = Meeting.objects.create(organization=org, kind=kind, event=ev)
    (item,) = heute(admin_token, org)
    assert item["kind"] == "meeting" and item["meeting_id"] == m.pk


def test_hoechstens_drei(board, admin_token, cal):
    org = cal["a"]
    rechte(board, org, ["events.view"])
    jetzt = timezone.now()
    for n in range(5):
        termin(org, f"Termin {n}", jetzt - datetime.timedelta(minutes=n + 1))
    assert len(heute(admin_token, org)) == 3


def test_fremde_einheit_404(board, admin_token, cal):
    assert app(admin_token).get(f"{ADMIN}u/{cal['b'].pk}/today/").status_code == 404
