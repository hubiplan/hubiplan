"""Vorschläge für das Verzeichnis der Verarbeitungstätigkeiten (Datenschutzkonzept Stufe 1):
jedes Modul erfasst, eingestellte Fristen statt fester Zahlen, angebundene Dienste als Empfänger
mit Hinweis auf Drittländer. Alles erfunden."""

import pytest

from access.modules import MODULE_BY_ID
from organizations.models import PlatformSettings
from privacy import catalog, services

pytestmark = pytest.mark.django_db


def test_jedes_modul_steht_im_katalog():
    """Ein neues Modul fällt nicht still aus dem Verzeichnis: Es braucht eine Tätigkeit oder
    einen Grund in ``COVERED_BY``."""
    mit_taetigkeit = {a.module for a in catalog.ACTIVITIES if a.module}
    assert mit_taetigkeit <= set(MODULE_BY_ID)
    assert set(catalog.COVERED_BY) <= set(MODULE_BY_ID)
    assert not mit_taetigkeit & set(catalog.COVERED_BY)
    fehlt = set(MODULE_BY_ID) - mit_taetigkeit - set(catalog.COVERED_BY)
    assert not fehlt, f"Module ohne Eintrag im Datenschutz-Katalog: {sorted(fehlt)}"


def test_schluessel_eindeutig_und_texte_vollstaendig():
    keys = [a.key for a in catalog.ACTIVITIES]
    assert len(keys) == len(set(keys))
    facts = {"months": 24, "outbox_days": 30, "backup_days": "30"}
    for a in catalog.ACTIVITIES:
        data = a.data(facts)
        assert all(data[f] for f in ("title", "purpose", "legal_basis", "retention")), a.key
        assert "{" not in data["retention"], a.key


def _rows(org):
    settings = services.settings_for(org)
    return {r["key"]: r for r in services.activities(org, settings, with_hidden=False)}


def test_loeschfrist_wie_eingestellt(orgs):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "members", "circulars"})
    org.save()
    ps = PlatformSettings.load()
    ps.deletion_period_months = 36
    ps.save()
    rows = _rows(org)
    assert "36 Monate" in rows["members"]["retention"]
    assert "24 Monate" not in rows["members"]["retention"]
    assert "{" not in rows["circulars"]["retention"]


def test_drittland_aus_angebundenen_diensten(orgs):
    from onlinepay.models import ProviderConfig

    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "members", "billing", "finance"})
    org.save()
    rows = _rows(org)
    assert rows["fees"]["third_country"] == "keine"
    assert "Stripe" not in rows["fees"]["recipients"]

    ProviderConfig.objects.create(organization=org, provider="stripe", active=True)
    rows = _rows(org)
    assert "Stripe" in rows["fees"]["recipients"]
    assert "Stripe" in rows["fees"]["third_country"]
    assert "bitte prüfen" in rows["fees"]["third_country"]
    # Andere Tätigkeiten bleiben unberührt
    assert rows["finance"]["third_country"] == "keine"


def test_anbieter_in_der_eu_ohne_drittland(orgs):
    from onlinepay.models import ProviderConfig

    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "members", "billing"})
    org.save()
    ProviderConfig.objects.create(organization=org, provider="mollie", active=True)
    rows = _rows(org)
    assert "Mollie" in rows["fees"]["recipients"]
    assert rows["fees"]["third_country"] == "keine"


def test_ki_assistent_nur_mit_modul(orgs):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "website", "mcp"})
    org.save()
    rows = _rows(org)
    assert "KI-Assistenten" in rows["mcp"]["recipients"]
    assert "bitte prüfen" in rows["mcp"]["third_country"]
