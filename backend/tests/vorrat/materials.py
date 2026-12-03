"""Gemeinsame Testvoraussetzungen, vorher in test_materials.py."""

import pytest

from tests.factories import give_role, make_user

JSON = "application/json"


@pytest.fixture
def material_setup(orgs, api, settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"
    org = orgs["a"]
    org.enabled_modules = sorted(set(org.enabled_modules) | {"material", "events"})
    org.save()
    user = make_user("material@example.org")
    give_role(
        user,
        org,
        permissions=[
            "material.edit",
            "members.view",
            "events.edit",
            "docs.edit",
            "todos.edit",
            "export.full",
        ],
    )
    return org, user, api(user), f"/api/orgs/{org.pk}/materials/"


def payload(**kwargs):
    return {
        "title": "Beamer",
        "description": "Schwarzer Beamer mit Koffer",
        "purpose": "Präsentationen",
        "location_kind": "address",
        "address": {
            "street": "Musterweg 1",
            "postal_code": "12345",
            "city": "Musterstadt",
            "country": "Deutschland",
        },
        **kwargs,
    }


def create(client, base, **kwargs):
    response = client.post(base, payload(**kwargs), content_type=JSON)
    assert response.status_code == 201, response.content
    return response.json()
