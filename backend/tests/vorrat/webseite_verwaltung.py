"""Gemeinsame Testvoraussetzungen, vorher in test_webseite_verwaltung.py."""

import pytest

from website.models import Website


def enable(org):
    org.enabled_modules = [*org.enabled_modules, "website"]
    org.save(update_fields=["enabled_modules"])


def url(org, rest=""):
    return f"/api/orgs/{org.pk}/website/{rest}"


def ready(org, site):
    """Prüfliste erfüllen: eigenes Impressum (Link), Datenschutzhinweise, Domain."""
    from organizations import imprint as imprint_service

    imprint = imprint_service.ensure(org)
    imprint.mode = "link"
    imprint.external_url = "https://beispiel.example/impressum"
    imprint.save()
    site.privacy_text = "Datenschutzhinweise (erfunden)"
    site.privacy_published_text = site.privacy_text
    site.save()
    site.domains.create(organization=org, hostname=f"www.verein-{org.pk}.example", is_primary=True)


@pytest.fixture
def site(orgs, board_a, api):
    enable(orgs["a"])
    resp = api(board_a).post(url(orgs["a"]))
    assert resp.status_code == 201, resp.content
    return Website.objects.get(organization=orgs["a"])
