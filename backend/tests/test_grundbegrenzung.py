"""Grundbegrenzung für Anfragen ohne Anmeldung (core/grundbegrenzung.py)."""

import pytest
from rest_framework.test import APIClient

FREMD = "203.0.113.7"


@pytest.fixture
def grenze(settings):
    settings.OFFENE_ANFRAGEN_JE_MINUTE = 3
    settings.TRUSTED_PROXY_HOSTS = []
    settings.PROXY_TRUST_ALL = False
    return 3


@pytest.mark.django_db
def test_offene_anfragen_sind_je_adresse_begrenzt(grenze):
    client = APIClient(REMOTE_ADDR=FREMD)
    for _ in range(grenze):
        assert client.get("/api/health/").status_code == 200
    antwort = client.get("/api/health/")
    assert antwort.status_code == 429
    assert int(antwort["Retry-After"]) > 0
    # Eine andere Adresse zählt für sich
    assert APIClient(REMOTE_ADDR="203.0.113.8").get("/api/health/").status_code == 200


@pytest.mark.django_db
def test_eigener_container_und_angemeldete_zaehlen_nicht(grenze, user):
    lokal = APIClient(REMOTE_ADDR="127.0.0.1")
    for _ in range(grenze + 2):
        assert lokal.get("/api/health/").status_code == 200
    angemeldet = APIClient(REMOTE_ADDR=FREMD)
    angemeldet.force_authenticate(user)
    for _ in range(grenze + 2):
        assert angemeldet.get("/api/health/").status_code == 200


@pytest.mark.django_db
def test_null_schaltet_die_grundbegrenzung_ab(grenze, settings):
    settings.OFFENE_ANFRAGEN_JE_MINUTE = 0
    client = APIClient(REMOTE_ADDR=FREMD)
    for _ in range(grenze + 2):
        assert client.get("/api/health/").status_code == 200
