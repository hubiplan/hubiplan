"""Vorschläge für das Verzeichnis der Verarbeitungstätigkeiten (Datenschutzkonzept Stufen 1
und 2): Steckbriefe jedes Moduls, eingestellte Fristen statt fester Zahlen, angebundene Dienste
als Empfänger mit Hinweis auf Drittländer. Alles erfunden."""

import pytest

from access.modules import MODULE_BY_ID
from core import datenschutz
from organizations.models import PlatformSettings
from privacy import catalog, services

pytestmark = pytest.mark.django_db


def test_jedes_modul_steht_im_katalog():
    """Ein neues Modul fällt nicht still aus dem Verzeichnis: Es braucht einen Steckbrief in
    seiner ``datenschutz.py`` oder meldet ``register_no_data`` mit Grund."""
    mit_taetigkeit = {a.module for a in datenschutz.activities() if a.module}
    ohne = datenschutz.no_data()
    assert mit_taetigkeit <= set(MODULE_BY_ID)
    assert set(ohne) <= set(MODULE_BY_ID)
    assert not mit_taetigkeit & set(ohne)
    fehlt = set(MODULE_BY_ID) - mit_taetigkeit - set(ohne)
    assert not fehlt, f"Module ohne Datenschutz-Steckbrief: {sorted(fehlt)}"


def test_dienste_zeigen_auf_bekannte_taetigkeiten():
    keys = {a.key for a in datenschutz.activities()}
    for c in datenschutz.connections():
        assert set(c.activities) <= keys, c.key
    assert {"stripe", "paypal", "mollie", "wallet", "meta", "ai", "push"} <= {
        c.key for c in datenschutz.connections()
    }


def test_schluessel_eindeutig_und_texte_vollstaendig():
    alle = datenschutz.activities()
    assert len(alle) >= 40
    orders = [a.order for a in alle]
    assert len(orders) == len(set(orders))
    facts = {"months": 24, "outbox_days": 30, "backup_days": "30"}
    for a in alle:
        data = catalog.data(a, facts)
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


def test_datenschutzhinweise_nennen_angebundene_dienste(orgs):
    from onlinepay.models import ProviderConfig
    from organizations.imprint_generator import unit_privacy

    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "members", "billing"})
    org.save()
    assert "Stripe" not in unit_privacy(org)
    ProviderConfig.objects.create(organization=org, provider="stripe", active=True)
    text = unit_privacy(org)
    assert "Stripe (Online-Bezahlung), Sitz Irland" in text
    assert "Art. 44 ff. DSGVO" in text


def test_loeschjobs_stehen_im_zeitplan():
    from django.conf import settings

    for a in datenschutz.activities():
        for name in a.jobs:
            assert name in settings.CELERY_BEAT_SCHEDULE, (a.key, name)
