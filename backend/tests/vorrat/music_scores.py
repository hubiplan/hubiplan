"""Gemeinsame Testvoraussetzungen, vorher in test_music_scores.py."""

import pytest

from core.tenancy import tenant_context
from music.models import Assignment, Musician, Performance, Position
from tests.vorrat.music import JSON, c, club, music  # noqa: F401


@pytest.fixture
def repertoire(c, club, music):
    base, event = music

    def create(endpoint, **values):
        response = c.post(f"{base}/{endpoint}/", values, content_type=JSON)
        assert response.status_code == 201, response.content
        return response.json()["id"]

    piece = create("pieces", title="=Musterlied", composer="Alex Beispiel")
    arrangement = create("arrangements", piece=piece, name="Konzertfassung", duration_seconds=180)
    create(
        "parts",
        arrangement=arrangement,
        instrument="Trompete",
        register="1",
        kind="part",
        paper_format="concert",
        copies=1,
        required_players=2,
        location="Schrank A",
    )
    create(
        "parts",
        arrangement=arrangement,
        instrument="Trompete",
        register="1",
        kind="part",
        paper_format="march",
        copies=10,
        required_players=2,
    )
    with tenant_context(club.pk):
        performance = Performance.objects.create(organization=club, event=event)
        position = Position.objects.create(
            organization=club,
            performance=performance,
            instrument="Trompete",
            register="1",
            required=2,
        )
        player = Musician.objects.create(organization=club, name="Mika Beispiel")
        Assignment.objects.create(
            organization=club,
            performance=performance,
            position=position,
            musician=player,
            status="accepted",
        )
    return base, performance, arrangement


def add(c, url, arrangement=None, kind="piece", duration=None, **extra):
    return c.post(
        url,
        {
            "arrangement": arrangement,
            "kind": kind,
            "duration_seconds": duration,
            "paper_format": "concert",
            **extra,
        },
        content_type=JSON,
    )
