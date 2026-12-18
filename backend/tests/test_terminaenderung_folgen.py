"""Folgen einer Terminänderung an einer Stelle (events/aenderung.py): verschoben und abgesagt
melden sich bei den angemeldeten Bereichen, gleich wer den Termin ändert (Bericht
Entwurfsmuster M-1). Erfundene Daten."""

import datetime

import pytest
from django.utils import timezone

from events import aenderung, anschluesse
from events.models import Event
from tests.vorrat.spiele import JSON, bald, ok, spiel  # noqa: F401 – Fixture

pytestmark = pytest.mark.django_db


@pytest.fixture
def gemeldet(monkeypatch):
    """Fängt die Meldungen an die Bereiche ab, statt echte Folgen auszulösen."""
    seen = []
    monkeypatch.setattr(
        anschluesse, "_on_moved", {"probe": lambda user, event: seen.append(("moved", event.pk))}
    )
    monkeypatch.setattr(
        anschluesse,
        "_on_cancelled",
        {"probe": lambda event, user: seen.append(("cancelled", event.pk))},
    )
    return seen


def _termin(org, **extra):
    start = timezone.now() + datetime.timedelta(days=5)
    return Event.objects.create(
        organization=org,
        title="Sommerfest",
        starts_at=start,
        ends_at=start + datetime.timedelta(hours=2),
        **extra,
    )


def test_verschoben_meldet_und_erinnert_neu(orgs, gemeldet):
    event = _termin(orgs["a"], reminded_at=timezone.now())
    vorher = aenderung.merke(event)
    event.starts_at += datetime.timedelta(days=1)
    event.save()
    folgen = aenderung.geaendert(event, vorher)
    assert folgen == aenderung.Folgen(verschoben=True, abgesagt=False)
    assert gemeldet == [("moved", event.pk)]
    assert Event.objects.get(pk=event.pk).reminded_at is None


def test_abgesagt_meldet_einmal(orgs, gemeldet):
    event = _termin(orgs["a"])
    vorher = aenderung.merke(event)
    event.is_cancelled = True
    event.save()
    aenderung.geaendert(event, vorher)
    # Schon abgesagt: kein zweites Mal
    aenderung.geaendert(event, aenderung.merke(event))
    assert gemeldet == [("cancelled", event.pk)]


def test_unveraendert_meldet_nichts(orgs, gemeldet):
    event = _termin(orgs["a"])
    event.title = "Herbstfest"
    event.save()
    assert aenderung.geaendert(event, aenderung.merke(event)) == aenderung.Folgen(False, False)
    assert gemeldet == []


def test_serie_meldet_nicht_an_die_bereiche(orgs, gemeldet):
    event = _termin(orgs["a"], repeat="weekly", reminded_at=timezone.now())
    vorher = aenderung.merke(event)
    event.starts_at += datetime.timedelta(hours=1)
    event.is_cancelled = True
    event.save()
    aenderung.geaendert(event, vorher)
    assert gemeldet == []
    # Die Erinnerung gilt trotzdem neu
    assert Event.objects.get(pk=event.pk).reminded_at is None


def test_abgesagtes_spiel_meldet_sich_bei_den_bereichen(spiel, gemeldet):
    """Früher erfuhren Anmeldungen und Wettbewerbe nur Änderungen aus der Terminansicht."""
    s = spiel
    data = ok(
        s["wart"].post(
            f"{s['url']}{s['team'].pk}/matches/",
            {"opponent": "TV Beispielhausen", "venue": "home", "starts_at": bald()},
            content_type=JSON,
        )
    )
    ok(
        s["wart"].patch(
            f"{s['url']}matches/{data['id']}/", {"status": "cancelled"}, content_type=JSON
        )
    )
    assert ("cancelled", data["event"]) in gemeldet
