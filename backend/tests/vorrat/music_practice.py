"""Gemeinsame Testvoraussetzungen, vorher in test_music_practice.py."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from events.models import Event
from memberaccess.models import PortalAccess
from music.models import (
    Arrangement,
    Musician,
    Piece,
    Rehearsal,
    RehearsalInvitation,
    RehearsalItem,
    ScorePart,
    Skill,
)
from tests.factories import make_member, make_user
from tests.vorrat.music import club, music  # noqa: F401


@pytest.fixture
def practice(club, music):
    user = make_user("probe@example.org")
    member = make_member(club, "Mika", "Beispiel")
    start = (timezone.now() + datetime.timedelta(days=1)).replace(microsecond=0)
    with tenant_context(club.pk):
        access = PortalAccess.objects.create(organization=club, membership=member, user=user)
        musician = Musician.objects.create(organization=club, membership=member)
        Skill.objects.create(organization=club, musician=musician, instrument="Tuba", register="1")
        event = Event.objects.create(
            organization=club,
            title="Musterprobe",
            starts_at=start,
            ends_at=start + datetime.timedelta(hours=2),
            repeat="weekly",
        )
        rehearsal = Rehearsal.objects.create(
            organization=club, event=event, remind_days=2, focus="Rhythmus"
        )
        invite = RehearsalInvitation.objects.create(
            organization=club, rehearsal=rehearsal, musician=musician
        )
        piece = Piece.objects.create(organization=club, title="Musterlied")
        arr = Arrangement.objects.create(organization=club, piece=piece, name="Musterfassung")
        RehearsalItem.objects.create(
            organization=club, rehearsal=rehearsal, arrangement=arr, focus="Takte 1 bis 8"
        )
        part = ScorePart.objects.create(
            organization=club, arrangement=arr, instrument="Tuba", register="1", copies=2
        )
    return user, access, musician, event, invite, part
