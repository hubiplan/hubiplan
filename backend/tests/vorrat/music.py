"""Gemeinsame Testvoraussetzungen, vorher in test_music.py."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from events.models import Event
from tests.vorrat.m9_billing import JSON, c, club  # noqa: F401

# Das Musterkonzert liegt immer in der Zukunft: Ein festes Datum ließe die Tests kippen,
# sobald es vorbei ist (die Übersicht meldet vergangene Auftritte anders).
KONZERT = (timezone.now() + datetime.timedelta(days=30)).replace(
    hour=18, minute=0, second=0, microsecond=0
)


@pytest.fixture
def music(club):
    club.enabled_modules += ["music", "performances", "events", "scores"]
    club.save()
    with tenant_context(club.pk):
        event = Event.objects.create(
            organization=club,
            title="Musterkonzert",
            starts_at=KONZERT,
            ends_at=KONZERT + datetime.timedelta(hours=2),
        )
    return f"/api/orgs/{club.pk}/music", event
