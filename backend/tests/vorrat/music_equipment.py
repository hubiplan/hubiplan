"""Gemeinsame Testvoraussetzungen, vorher in test_music_equipment.py."""

import datetime
import uuid
from types import SimpleNamespace

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from materials.models import MaterialItem
from music.models import Musician
from tests.vorrat.materials import create
from tests.vorrat.music import JSON, c, club, music  # noqa: F401


@pytest.fixture
def equipment(c, club, music):
    club.enabled_modules.append("material")
    club.save()
    base = f"/api/orgs/{club.pk}/materials/"
    item = create(c, base, title="Vereinstuba")
    with tenant_context(club.pk):
        musician = Musician.objects.create(organization=club, name="Muster Gast")
    return SimpleNamespace(
        org=club,
        item=item,
        musician=musician,
        url=f"{music[0]}/equipment/",
        material_url=f"{base}{item['id']}/",
    )


def post(c, e, action, key=None, **values):
    with tenant_context(e.org.pk):
        version = MaterialItem.objects.get(pk=e.item["id"]).version
    payload = {"action": action, "item": e.item["id"], "version": version, **values}
    return c.post(e.url, payload, content_type=JSON, HTTP_IDEMPOTENCY_KEY=key or str(uuid.uuid4()))


def register(c, e):
    result = post(c, e, "register", kind="instrument", instrument="Tuba", size="B")
    assert result.status_code == 200, result.content
    return result.json()["id"]


def issue(c, e, **values):
    return post(
        c,
        e,
        "issue",
        musician=e.musician.pk,
        due_date=(timezone.localdate() + datetime.timedelta(days=7)).isoformat(),
        **values,
    )
