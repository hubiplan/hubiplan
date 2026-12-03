"""Gemeinsame Testvoraussetzungen, vorher in test_music_settlement.py."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from music.models import Assignment, Musician, Performance, Position
from tests.vorrat.m9_billing import base  # noqa: F401
from tests.vorrat.music import JSON, c, club, music  # noqa: F401


@pytest.fixture
def settlement(c, club, music):
    _, event = music
    with tenant_context(club.pk):
        event.starts_at = timezone.now() - datetime.timedelta(days=2)
        event.ends_at = timezone.now() - datetime.timedelta(days=1)
        event.save()
        musician = Musician.objects.create(organization=club, name="Alex Beispiel")
        performance = Performance.objects.create(organization=club, event=event)
        position = Position.objects.create(
            organization=club, performance=performance, instrument="Tuba"
        )
        assignment = Assignment.objects.create(
            organization=club, performance=performance, position=position, musician=musician
        )
    return f"/api/orgs/{club.pk}/music/performances/{performance.pk}/settlement/", assignment


def post(c, url, **data):
    return c.post(url, data, content_type=JSON)


def expense(c, club, amount):
    base = f"/api/orgs/{club.pk}/finance"
    account = post(
        c,
        f"{base}/accounts/",
        name="Musterkonto",
        kind="cash",
        opening_date="2025-01-01",
        opening_balance="1000",
    ).json()["id"]
    category = post(c, f"{base}/categories/", name="Musikvergütungen", kind="expense").json()["id"]
    result = post(
        c,
        f"{base}/bookings/",
        kind="expense",
        account=account,
        category=category,
        date=timezone.localdate().isoformat(),
        amount=amount,
        text="Auszahlung Beispiel",
    )
    assert result.status_code == 201, result.content
    return result.json()["id"]
