"""Gemeinsame Testvoraussetzungen, vorher in test_music_guests.py."""

import datetime
from types import SimpleNamespace

import pytest
from django.core.cache import cache
from django.test import Client
from django.utils import timezone

from core.tenancy import tenant_context
from music.models import Assignment, Musician, Performance, Position
from tests.vorrat.music import club, music  # noqa: F401


@pytest.fixture
def guest(club, music):
    cache.clear()
    base, event = music
    with tenant_context(club.pk):
        event.starts_at = timezone.now() + datetime.timedelta(days=10)
        event.ends_at = event.starts_at + datetime.timedelta(hours=2)
        event.save()
        musician = Musician.objects.create(
            organization=club, name="Muster Gast", guest_email="gast@example.org"
        )
        performance = Performance.objects.create(
            organization=club, event=event, uniform="Vereinshemd"
        )
        position = Position.objects.create(
            organization=club, performance=performance, instrument="Tuba"
        )
        row = Assignment.objects.create(
            organization=club, performance=performance, position=position, musician=musician
        )
    return SimpleNamespace(
        org=club,
        base=base,
        event=event,
        musician=musician,
        performance=performance,
        row=row,
        url=f"{base}/assignments/{row.pk}/guest-access/",
        client=Client(),
    )
