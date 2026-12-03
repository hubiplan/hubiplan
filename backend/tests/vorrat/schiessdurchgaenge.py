"""Gemeinsame Testvoraussetzungen, vorher in test_schiessdurchgaenge.py."""

import pytest

from tests.vorrat.wettbewerbe import url


@pytest.fixture
def shooting_org(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "competitions", "shooting"]
    org.save()
    return org


def setup_competition(client, org):
    response = client.post(
        url(org),
        {
            "title": "Vereinsprobe",
            "date": "2027-05-01",
            "template": "schiessen",
        },
        "application/json",
    )
    assert response.status_code == 201, response.content
    comp_id = response.json()["id"]
    data = client.get(url(org, f"{comp_id}/")).json()
    program = data["programs"][0]
    response = client.patch(
        url(org, f"{comp_id}/programs/{program['id']}/"),
        {
            "target": "lg10_kyf",
            "shots": 5,
        },
        "application/json",
    )
    assert response.status_code == 200, response.content
    return comp_id, data["scorings"][0]["id"], program["id"]
