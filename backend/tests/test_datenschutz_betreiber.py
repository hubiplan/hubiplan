"""Datenschutzkonzept Stufe 5: Betreiber als Auftragsverarbeiter (Verzeichnis nach Art. 30
Abs. 2 DSGVO, Vertragsmuster nach Art. 28 Abs. 3). Alles erfunden."""

import pytest

from core.tenancy import rls_bypass
from organizations.models import Imprint, Organization

from .factories import give_role, make_user

pytestmark = pytest.mark.django_db
JSON = "application/json"
URL = "/api/platform/privacy/"


@pytest.fixture
def platform_admin(db, django_user_model):
    return django_user_model.objects.create_superuser(
        email="plattform-admin@example.org", password="Erfunden-Passwort-1"
    )


def test_betreiber_verzeichnis_und_vertragsmuster(api, orgs, platform_admin):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "members", "finance"})
    org.save()
    admin = api(platform_admin)
    # Ohne Impressum der Plattform ein Platzhalter statt des Instanznamens
    data = admin.get(URL).json()
    assert data["operator"]["missing"] is True
    names = {c["name"] for c in data["clubs"]}
    assert org.name in names
    club = next(c for c in data["clubs"] if c["id"] == org.pk)
    assert "Mitgliederverwaltung" in " ".join(club["activities"])
    with rls_bypass():
        Imprint.objects.update_or_create(
            organization=Organization.platform(),
            defaults={
                "name": "Muster-Betrieb GmbH",
                "street": "Musterweg 1",
                "city": "Musterstadt",
                "mode": "own",
            },
        )
    assert admin.get(URL).json()["operator"]["name"] == "Muster-Betrieb GmbH"
    resp = admin.put(
        URL,
        {"subprocessors": "Muster-Rechenzentrum, Musterstadt", "version": 1},
        content_type=JSON,
    )
    assert resp.status_code == 200, resp.content
    assert admin.get(URL).json()["settings"]["subprocessors"].startswith("Muster-Rechenzentrum")
    for als in ("pdf", "avv"):
        pdf = admin.get(f"{URL}?als={als}")
        assert pdf.status_code == 200 and pdf["Content-Type"] == "application/pdf"
    # Vereine sehen die Plattform-Seite nicht, bekommen aber ihr Vertragsmuster
    chef = make_user("vorsitz-avv@example.org")
    give_role(chef, org, permissions=["privacy.view"], name="Vorsitz")
    assert api(chef).get(URL).status_code in (401, 403)
    avv = api(chef).get(f"/api/orgs/{org.pk}/privacy/avv/")
    assert avv.status_code == 200 and avv["Content-Type"] == "application/pdf"
    overview = api(chef).get(f"/api/orgs/{org.pk}/privacy/").json()
    assert overview["operator"]["name"] == "Muster-Betrieb GmbH"
