"""Kurse: Anmeldung an einer Terminserie mit Kurstagen, Anwesenheit je Kurstag,
Teilnahmebescheinigung und Löschfrist nach dem letzten Kurstag. Daten erfunden."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import rls_bypass, tenant_context
from registrations import course, notify, onsite, public
from registrations.models import Participant, Registration, RegistrationSetup
from registrations.services import purge_due
from tests.vorrat.anmeldungen import JSON, einrichten, fest, ok  # noqa: F401
from tests.vorrat.m9_billing import base, c, club, setup, zug  # noqa: F401

pytestmark = pytest.mark.django_db


def _als_kurs(c, fest, wochen=5):
    """Den Termin zur wöchentlichen Serie mit ``wochen`` Terminen machen."""
    event = fest["event"]
    # Kalendertag in Ortszeit wie der Server (sonst zwischen 0 und 1 Uhr ein Tag zu früh)
    begins = datetime.datetime.fromisoformat(event["starts_at"].replace("Z", "+00:00"))
    start = timezone.localtime(begins).date() if timezone.is_aware(begins) else begins.date()
    until = start + datetime.timedelta(weeks=wochen - 1)
    ok(
        c.patch(
            f"{fest['org']}/events/{event['id']}/",
            {"repeat": "weekly", "repeat_until": until.isoformat()},
            content_type=JSON,
        )
    )
    return start


def _anmelden(fest, who):
    client, url = fest["portals"][who]
    price = ok(client.get(f"{url}registration/"))["offer"]["prices"][0]["id"]
    member = fest[who.lower()]
    return ok(
        client.post(
            f"{url}registration/",
            {"persons": [{"membership_id": member.pk, "price_id": price}]},
            content_type=JSON,
        )
    )


def test_kurstage_und_anwesenheit(c, fest, club, monkeypatch):
    start = _als_kurs(c, fest)
    einrichten(c, fest)
    _anmelden(fest, "Anna")
    _anmelden(fest, "Bernd")
    data = ok(c.get(f"{fest['url']}course/"))
    assert data["course"] is True and data["can_edit"] is True
    assert len(data["days"]) == 5 and data["days"][0] == start.isoformat()
    names = {p["name"]: p["id"] for p in data["participants"]}
    assert len(names) == 2 and all(p["count"] == 0 for p in data["participants"])
    # Vor dem Kurstag keine Anwesenheit
    first = data["days"][0]
    resp = c.put(f"{fest['url']}course/", {"day": first, "present": []}, content_type=JSON)
    assert resp.status_code == 400
    # Nach dem Kurs: zwei Kurstage für Anna, einer für Bernd
    monkeypatch.setattr(course, "_today", lambda: start + datetime.timedelta(weeks=6))
    anna = next(i for n, i in names.items() if "Anna" in n)
    bernd = next(i for n, i in names.items() if "Bernd" in n)
    ok(c.put(f"{fest['url']}course/", {"day": first, "present": [anna, bernd]}, content_type=JSON))
    second = data["days"][1]
    done = ok(c.put(f"{fest['url']}course/", {"day": second, "present": [anna]}, content_type=JSON))
    counts = {p["id"]: p["count"] for p in done["participants"]}
    assert counts == {anna: 2, bernd: 1}
    # Wieder abhaken geht auch
    done = ok(c.put(f"{fest['url']}course/", {"day": second, "present": []}, content_type=JSON))
    assert {p["id"]: p["count"] for p in done["participants"]} == {anna: 1, bernd: 1}
    # Fremder Tag oder fremde Person: nein
    bad = c.put(
        f"{fest['url']}course/",
        {"day": (start + datetime.timedelta(days=1)).isoformat(), "present": []},
        content_type=JSON,
    )
    assert bad.status_code == 400
    bad = c.put(f"{fest['url']}course/", {"day": first, "present": [999999]}, content_type=JSON)
    assert bad.status_code == 400
    # Mitglieder ohne Rechte sehen die Kursliste nicht
    member, _url = fest["portals"]["Anna"]
    assert member.get(f"{fest['url']}course/").status_code in (403, 404)
    # Bescheinigung: nur wer da war, mit Zahl der Kurstage
    with tenant_context(club.pk):
        setup_row = RegistrationSetup.objects.get(event_id=fest["event"]["id"])
        rows, filtered = onsite.present(setup_row)
        assert filtered and {p.pk for p in rows} == {anna, bernd}
        p = Participant.objects.get(pk=anna)
        assert course.present_count(p, course.days(setup_row.event)) == 1
    certs = c.get(f"{fest['url']}certificates/")
    assert certs.status_code == 200 and certs.content.startswith(b"%PDF")


def test_formular_nennt_kurstage(c, fest):
    _als_kurs(c, fest, wochen=3)
    einrichten(c, fest)
    with rls_bypass():
        setup_row = RegistrationSetup.objects.get(event_id=fest["event"]["id"])
        assert len(public.course_days(setup_row)) == 3
    reg = _anmelden(fest, "Anna")["mine"][0]
    with rls_bypass():
        row = Registration.objects.select_related("setup__event").get(pk=reg["id"])
        assert "3 Kurstage" in "\n".join(notify.event_lines(row))


def test_einzeltermin_ist_kein_kurs(c, fest):
    einrichten(c, fest)
    data = ok(c.get(f"{fest['url']}course/"))
    assert data["course"] is False and len(data["days"]) == 1


def test_loeschfrist_nach_dem_letzten_kurstag(c, fest, club):
    start = _als_kurs(c, fest, wochen=40)
    einrichten(c, fest)
    _anmelden(fest, "Anna")
    with rls_bypass():
        reg = Registration.objects.get(setup__event_id=fest["event"]["id"])
    last = start + datetime.timedelta(weeks=39)
    # Ein halbes Jahr nach dem ersten Termin: noch mitten im Kurs, nichts löschen
    mitte = timezone.make_aware(
        datetime.datetime.combine(start + datetime.timedelta(days=200), datetime.time(12))
    )
    purge_due(mitte)
    with rls_bypass():
        reg.refresh_from_db()
        assert reg.purged_at is None
    spaeter = timezone.make_aware(
        datetime.datetime.combine(last + datetime.timedelta(days=200), datetime.time(12))
    )
    purge_due(spaeter)
    with rls_bypass():
        reg.refresh_from_db()
        assert reg.purged_at is not None
