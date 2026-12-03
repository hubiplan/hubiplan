"""Sicherheitsprüfung 29.11.2026, M-15 (3): Check-in per QR-Code bestätigt kein Schießbuch.

Ralf 30.11.: Ein abfotografierter Code ist kein Nachweis nach § 14 WaffG. Der Eintrag aus dem
Check-in ist nur gemeldet; die Aufsicht bestätigt ihn in der Anwesenheitsliste (einzeln oder
alle). Trägt die Aufsicht selbst ein, ist er wie bisher gleich bestätigt. Erfundene Daten.
"""

import pytest

from tests.vorrat.training import JSON, ok, setup  # noqa: F401
from training import services
from training.models import ShootingEntry

pytestmark = pytest.mark.django_db


def _schiesstraining(s):
    created = ok(
        s["chef"].post(
            s["url"],
            {
                "date": services.today().isoformat(),
                "title": "Übungsabend Kurzwaffe",
                "shooting": True,
                "discipline": "Sportpistole",
                "weapon_class": "short",
            },
            content_type=JSON,
        )
    )
    sid = created["id"]
    ok(s["chef"].post(f"{s['url']}{sid}/checkin/", {"open": True}, content_type=JSON))
    return sid, ok(s["chef"].get(f"{s['url']}{sid}/checkin/"))["code"]


def _einchecken(s, name, sid, code):
    client, url, _access, _user = s["portals"][name]
    ok(client.post(f"{url}{sid}/checkin/", {"code": code}, content_type=JSON))
    return client, url


def test_checkin_meldet_nur_und_aufsicht_bestaetigt(setup):  # noqa: F811
    s = setup
    anna, bernd, carla = (s["people"][n] for n in ("Anna", "Bernd", "Carla"))
    sid, code = _schiesstraining(s)
    client, url = _einchecken(s, "Carla", sid, code)
    _einchecken(s, "Bernd", sid, code)
    eintrag = ShootingEntry.objects.get(membership=carla)
    assert eintrag.status == ShootingEntry.Status.REPORTED
    assert eintrag.confirmed_by is None and eintrag.confirmed_at is None
    # Das Mitglied kann den Eintrag aus dem Check-in nicht selbst löschen
    eigenes = ok(client.get(url))["shooting"]["entries"][0]
    assert client.delete(f"{url}shooting/{eigenes['id']}/").status_code == 403
    # Von Hand eingetragen: gleich bestätigt
    detail = ok(
        s["chef"].post(
            f"{s['url']}{sid}/attendance/",
            {"membership": anna.pk, "present": True},
            content_type=JSON,
        )
    )
    assert ShootingEntry.objects.get(membership=anna).status == ShootingEntry.Status.CONFIRMED
    offen = {r["membership"] for r in detail["attendance"] if r["shooting_open"]}
    assert offen == {bernd.pk, carla.pk}
    # Einzeln bestätigen
    detail = ok(
        s["chef"].post(
            f"{s['url']}{sid}/attendance/", {"confirm_shooting": carla.pk}, content_type=JSON
        )
    )
    eintrag.refresh_from_db()
    assert eintrag.status == ShootingEntry.Status.CONFIRMED and eintrag.confirmed_by_name
    assert {r["membership"] for r in detail["attendance"] if r["shooting_open"]} == {bernd.pk}
    # Alle bestätigen
    detail = ok(
        s["chef"].post(
            f"{s['url']}{sid}/attendance/", {"confirm_shooting": "all"}, content_type=JSON
        )
    )
    assert not any(r["shooting_open"] for r in detail["attendance"])
    assert set(
        ShootingEntry.objects.filter(attendance__session_id=sid).values_list("status", flat=True)
    ) == {ShootingEntry.Status.CONFIRMED}


def test_ohne_bestaetigung_zaehlt_der_eintrag_nicht(setup):  # noqa: F811
    s = setup
    carla = s["people"]["Carla"]
    sid, code = _schiesstraining(s)
    _einchecken(s, "Carla", sid, code)
    heute = services.today()
    assert not services.entries_for(carla, heute, heute).exists()


def test_bestaetigen_nur_mit_recht(setup):  # noqa: F811
    s = setup
    carla = s["people"]["Carla"]
    sid, code = _schiesstraining(s)
    _einchecken(s, "Carla", sid, code)
    resp = s["leser"].post(
        f"{s['url']}{sid}/attendance/", {"confirm_shooting": "all"}, content_type=JSON
    )
    assert resp.status_code == 403
    assert ShootingEntry.objects.get(membership=carla).status == ShootingEntry.Status.REPORTED
