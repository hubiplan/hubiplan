"""Gemeinsame Testvoraussetzungen, vorher in test_platform_erasure.py."""

import datetime

import pytest
from django.utils import timezone

from organizations import deletion
from organizations.models import Organization

JSON = "application/json"


@pytest.fixture
def admin(django_user_model):
    return django_user_model.objects.create_superuser(email="erase@example.org", password="x")


def erase(api, admin, org, confirmation=None, *, prepare=True, **extra):
    """Zweistufig: vormerken, Wartezeit und Fristen überspringen, endgültig löschen."""
    if prepare:
        mark(api, admin, org)
    data = {
        "confirmation": org.name if confirmation is None else confirmation,
        "confirmed_by": "Kassenprüfer Muster",
        **extra,
    }
    return api(admin).post(f"/api/platform/orgs/{org.pk}/erase/", data, content_type=JSON)


def mark(api, admin, org, days_ago=60):
    resp = api(admin).post(
        f"/api/platform/orgs/{org.pk}/erase-request/", {"confirmation": org.name}, content_type=JSON
    )
    if resp.status_code == 204:
        Organization.objects.filter(pk=org.pk).update(
            erase_requested_at=timezone.now() - datetime.timedelta(days=days_ago)
        )
    return resp


@pytest.fixture(autouse=True)
def later(monkeypatch):
    """Standard: alle Fristen abgelaufen (einzelne Tests setzen einen anderen Tag)."""
    monkeypatch.setattr(deletion, "_today", lambda: datetime.date(2040, 1, 1))
