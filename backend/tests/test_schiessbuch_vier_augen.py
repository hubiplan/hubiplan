"""Schießbuch: Die eigene Teilnahme bestätigt eine zweite Person (Vier-Augen-Prinzip).

Ralf 13.12.2026 (Fachfrage aus der Sicherheitsprüfung, § 14 WaffG): Wer sich selbst als
anwesend einträgt oder im eigenen Schießbuch einen Termin ergänzt, steht nur als gemeldet da;
„Alle bestätigen“ lässt den eigenen Eintrag aus. Einzeln darf man selbst bestätigen, der Eintrag
heißt dann „selbst bestätigt“ (auch im PDF). Erfundene Daten.
"""

import pytest
from django.contrib.auth import get_user_model

from tests.factories import make_user
from tests.vorrat.training import JSON, ok, setup  # noqa: F401
from training import services
from training.models import ShootingEntry

pytestmark = pytest.mark.django_db


def _chef_ist(s, name):
    """Die Sportleitung ist selbst Mitglied ``name`` (eigener Mitgliederzugang)."""
    from memberaccess.models import PortalAccess

    chef = get_user_model().objects.get(email="trainer@example.org")
    m = s["people"][name]
    PortalAccess.objects.filter(membership=m).update(user=chef)
    return m


def _training(s):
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
    return created["id"]


def _anwesend(s, sid, m):
    return ok(
        s["chef"].post(
            f"{s['url']}{sid}/attendance/", {"membership": m.pk, "present": True}, content_type=JSON
        )
    )


def test_eigene_teilnahme_ist_nur_gemeldet(setup):  # noqa: F811
    s = setup
    anna = _chef_ist(s, "Anna")
    bernd = s["people"]["Bernd"]
    sid = _training(s)
    _anwesend(s, sid, anna)
    detail = _anwesend(s, sid, bernd)
    assert ShootingEntry.objects.get(membership=anna).status == ShootingEntry.Status.REPORTED
    assert ShootingEntry.objects.get(membership=bernd).status == ShootingEntry.Status.CONFIRMED
    assert {r["membership"] for r in detail["attendance"] if r["shooting_open"]} == {anna.pk}


def test_alle_bestaetigen_laesst_den_eigenen_eintrag_aus(setup):  # noqa: F811
    s = setup
    anna = _chef_ist(s, "Anna")
    sid = _training(s)
    _anwesend(s, sid, anna)
    ok(
        s["chef"].post(
            f"{s['url']}{sid}/attendance/", {"confirm_shooting": "all"}, content_type=JSON
        )
    )
    assert ShootingEntry.objects.get(membership=anna).status == ShootingEntry.Status.REPORTED


def test_einzeln_selbst_bestaetigt_ist_gekennzeichnet(setup):  # noqa: F811
    s = setup
    anna = _chef_ist(s, "Anna")
    sid = _training(s)
    _anwesend(s, sid, anna)
    ok(
        s["chef"].post(
            f"{s['url']}{sid}/attendance/", {"confirm_shooting": anna.pk}, content_type=JSON
        )
    )
    eintrag = ShootingEntry.objects.get(membership=anna)
    assert eintrag.status == ShootingEntry.Status.CONFIRMED and eintrag.self_confirmed
    assert services.entry_data(eintrag)["self_confirmed"] is True


def test_zweite_person_bestaetigt_ohne_kennzeichen(setup):  # noqa: F811
    s = setup
    anna = _chef_ist(s, "Anna")
    sid = _training(s)
    _anwesend(s, sid, anna)
    eintrag = ShootingEntry.objects.get(membership=anna)
    zweite = make_user("aufsicht@example.org")
    services.decide_entry(eintrag, zweite, True)
    eintrag.refresh_from_db()
    assert eintrag.status == ShootingEntry.Status.CONFIRMED and not eintrag.self_confirmed


def test_von_hand_fuer_sich_selbst_eingetragen_ist_nur_gemeldet(setup):  # noqa: F811
    s = setup
    anna = _chef_ist(s, "Anna")
    bernd = s["people"]["Bernd"]
    daten = {
        "date": services.today().isoformat(),
        "discipline": "Sportpistole",
        "weapon_class": "short",
    }
    for m in (anna, bernd):
        ok(s["chef"].post(s["member_log"](m), daten, content_type=JSON))
    assert ShootingEntry.objects.get(membership=anna).status == ShootingEntry.Status.REPORTED
    assert ShootingEntry.objects.get(membership=bernd).status == ShootingEntry.Status.CONFIRMED
