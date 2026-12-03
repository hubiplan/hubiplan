"""Gemeinsame Testvoraussetzungen, vorher in test_music_staffing.py."""

import uuid

import pytest

from core.tenancy import tenant_context
from music.models import Musician, Performance, Position, Skill
from tests.factories import make_member
from tests.vorrat.music import JSON, c, club, music  # noqa: F401


@pytest.fixture
def staffing(club, music):
    base, event = music
    member = make_member(club, "Mika", "Beispiel")
    with tenant_context(club.pk):
        performance = Performance.objects.create(organization=club, event=event)
        tuba = Position.objects.create(
            organization=club, performance=performance, instrument="Tuba", required=2
        )
        flute = Position.objects.create(
            organization=club, performance=performance, instrument="Flöte", required=1
        )
        musicians = []
        for i, instruments in enumerate(
            (["Tuba"], ["Tuba"], ["Tuba", "Flöte"], ["Flöte"], ["Tuba"])
        ):
            m = Musician.objects.create(
                organization=club,
                membership=member if i == 0 else None,
                name="" if i == 0 else f"Muster Gast {i}",
                active=i != 4,
            )
            for instrument in instruments:
                Skill.objects.create(organization=club, musician=m, instrument=instrument)
            musicians.append(m)
    return base, performance, tuba, flute, musicians


def post(c, url, data, key=None):
    return c.post(url, data, content_type=JSON, HTTP_IDEMPOTENCY_KEY=key or str(uuid.uuid4()))


def endpoint(staffing):
    return f"{staffing[0]}/performances/{staffing[1].pk}/staffing/"


def assign(c, staffing, pairs, **kwargs):
    return post(
        c,
        endpoint(staffing),
        {
            "action": "assign",
            "assignments": [{"musician": m.pk, "position": p.pk} for m, p in pairs],
        },
        **kwargs,
    )
