"""Ein Ortsbegriff: Anlagen, Termine und Heimspiele zeigen auf gespeicherte Orte.

Räume und Anlagen wählen ihren Ort aus Einstellungen › Orte; Termine zeigen auf den Ort
gleichen Namens (places/services.py); Heimspiele bekommen den Ort der Heimspielstätte.
"""

import datetime
import importlib

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from events.models import Event
from materials.models import MaterialItem
from places.models import Place
from teams.models import Team
from tests.vorrat.spiele import JSON, bald, ok, spiel  # noqa: F401

from .factories import give_role, make_user

pytestmark = pytest.mark.django_db

ADDRESS = {
    "street": "Musterweg 1",
    "postal_code": "12345",
    "city": "Musterstadt",
    "country": "Deutschland",
}


@pytest.fixture
def anlagen(orgs, api, settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "material", "infrastructure"})
    org.save()
    user = make_user("anlagen@example.org")
    give_role(user, org, permissions=["infrastructure.edit", "events.edit", "events.view"])
    haus = Place.objects.create(organization=org, name="Schützenhaus", address="Musterweg 1")
    saal = Place.objects.create(organization=org, parent=haus, name="Saal")
    fremd = Place.objects.create(organization=orgs["b"], name="Fremdes Haus")
    bund = Place.objects.create(organization=orgs["federation"], name="Landesleistungszentrum")
    return {
        "org": org,
        "client": api(user),
        "facilities": f"/api/orgs/{org.pk}/facilities/",
        "places": f"/api/orgs/{org.pk}/places/",
        "haus": haus,
        "saal": saal,
        "fremd": fremd,
        "bund": bund,
    }


def _anlage(s, **extra):
    data = {
        "title": "Schützenhaus",
        "description": "Vereinsheim",
        "location_kind": "address",
        "address": ADDRESS,
        "facility_type": "building",
        **extra,
    }
    return s["client"].post(s["facilities"], data, content_type=JSON)


def test_anlage_waehlt_ihren_ort(anlagen):
    s = anlagen
    item = ok(_anlage(s, place=s["haus"].pk))
    assert item["place"] == s["haus"].pk and item["place_name"] == "Schützenhaus"
    # Orte anderer Vereine gibt es nicht zur Auswahl, die des Dachverbands schon
    assert _anlage(s, title="X", place=s["fremd"].pk).status_code == 400
    assert ok(_anlage(s, title="LLZ", place=s["bund"].pk))["place_name"] == (
        "Landesleistungszentrum"
    )
    # Unter dem Ort steht, welche Anlagen dort liegen
    rows = {p["id"]: p for p in ok(s["client"].get(s["places"]))["places"]}
    assert rows[s["haus"].pk]["facilities"] == [{"id": item["id"], "title": "Schützenhaus"}]
    assert rows[s["saal"].pk]["facilities"] == []
    # Ändern und wieder lösen
    url = f"{s['facilities']}{item['id']}/"
    item = ok(
        s["client"].patch(
            url, {"place": s["saal"].pk, "version": item["version"]}, content_type=JSON
        )
    )
    assert item["place_name"] == "Schützenhaus, Saal"
    item = ok(
        s["client"].patch(url, {"place": None, "version": item["version"]}, content_type=JSON)
    )
    assert item["place"] is None and item["place_name"] == ""


def test_material_hat_keinen_ort(anlagen):
    s = anlagen
    response = s["client"].post(
        f"/api/orgs/{s['org'].pk}/materials/",
        {
            "title": "Fahne",
            "description": "Vereinsfahne",
            "purpose": "Umzüge",
            "location_kind": "address",
            "address": ADDRESS,
            "place": s["haus"].pk,
        },
        content_type=JSON,
    )
    assert response.status_code in (400, 403)


def _termin(org, location, **extra):
    start = timezone.now() + datetime.timedelta(days=3)
    return Event.objects.create(
        organization=org,
        title="Übungsabend",
        location=location,
        starts_at=start,
        ends_at=start + datetime.timedelta(hours=2),
        **extra,
    )


def test_termin_zeigt_auf_den_ort_gleichen_namens(anlagen):
    s = anlagen
    org = s["org"]
    with tenant_context(org.pk):
        assert _termin(org, " schützenhaus ").place_id == s["haus"].pk
        assert _termin(org, "Schützenhaus, Saal").place_id == s["saal"].pk
        assert _termin(org, "Landesleistungszentrum").place_id == s["bund"].pk
        assert _termin(org, "Fremdes Haus").place_id is None
        event = _termin(org, "Wiese")
        assert event.place_id is None
        # Ortsname geändert: Verweis folgt, auch beim Speichern einzelner Felder
        event.location = "Schützenhaus"
        event.save(update_fields=["location"])
        event.refresh_from_db()
        assert event.place_id == s["haus"].pk
        # Archivierte Orte zählen nicht
        s["haus"].is_active = False
        s["haus"].save()
        assert _termin(org, "Schützenhaus").place_id is None


def test_heimspiel_bekommt_den_ort_der_heimspielstaette(spiel):
    s = spiel
    org = s["org"]
    org.enabled_modules = sorted({*org.enabled_modules, "infrastructure", "bookings"})
    org.save()
    with tenant_context(org.pk):
        halle = Place.objects.create(
            organization=org,
            name="Sporthalle Musterstadt",
            address="Beispielweg 1, 12345 Musterstadt",
            directions="Eingang an der Rückseite",
        )
        anlage = MaterialItem.objects.create(
            organization=org,
            kind="facility",
            title="Dreifachhalle",
            description="Halle",
            location_kind="address",
            place=halle,
            booking_rules={"enabled": True},
        )
    team = Team.objects.get(pk=s["team"].pk)
    ok(
        s["wart"].patch(
            f"{s['url']}{team.pk}/",
            {"version": team.version, "home_venue": anlage.pk},
            content_type=JSON,
        )
    )
    data = ok(
        s["wart"].post(
            f"{s['url']}{team.pk}/matches/",
            {"opponent": "TV Beispielhausen", "venue": "home", "starts_at": bald()},
            content_type=JSON,
        )
    )
    assert data["location"] == "Sporthalle Musterstadt"
    event = Event.objects.get(pk=data["event"])
    assert event.place_id == halle.pk
    assert event.address == "Beispielweg 1, 12345 Musterstadt"
    assert event.directions == "Eingang an der Rückseite"
    assert data["booking"]["item"] == "Dreifachhalle"


def test_umzug_verbindet_anlagen_und_termine(anlagen):
    s = anlagen
    org = s["org"]
    mig_m = importlib.import_module("materials.migrations.0006_anlage_am_ort")
    mig_e = importlib.import_module("events.migrations.0025_termin_am_ort")
    from django.apps import apps

    with tenant_context(org.pk):
        haus = MaterialItem.objects.create(
            organization=org,
            kind="facility",
            title="schützenhaus",
            description="x",
            location_kind="address",
            address=ADDRESS,
        )
        stand = MaterialItem.objects.create(
            organization=org,
            kind="facility",
            title="Luftgewehrstand",
            description="x",
            location_kind="facility",
            facility=haus,
        )
        platz = MaterialItem.objects.create(
            organization=org,
            kind="facility",
            title="Festplatz",
            description="x",
            location_kind="address",
            address=ADDRESS,
        )
        event = _termin(org, "Festplatz")
    assert event.place_id is None
    mig_m.link_places(apps, None)
    mig_e.link_places(apps, None)
    haus.refresh_from_db()
    stand.refresh_from_db()
    platz.refresh_from_db()
    event.refresh_from_db()
    # Gleichnamiger Ort wird verwendet, Bereiche werden seine Räume, sonst neuer Ort
    assert haus.place_id == s["haus"].pk
    assert stand.place.parent_id == s["haus"].pk and stand.place.name == "Luftgewehrstand"
    assert platz.place.name == "Festplatz"
    assert platz.place.address == "Musterweg 1, 12345 Musterstadt"
    assert event.place_id == platz.place_id
