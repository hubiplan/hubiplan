"""Gemeinsame Testvoraussetzungen, vorher in test_mitgliedsantrag.py."""

import pytest
from django.core import mail
from django.test import Client

from admission.models import Application
from core import formschutz
from core.tenancy import rls_bypass, tenant_context
from members.models import MemberType


@pytest.fixture(autouse=True)
def leichte_aufgabe(monkeypatch, settings, tmp_path):
    monkeypatch.setattr(formschutz, "MIN_SECONDS", 0)
    monkeypatch.setattr(formschutz, "DIFFICULTY", 4)
    settings.PRIVATE_ROOT = tmp_path / "private"


@pytest.fixture
def club(orgs, board_a, api):
    org = orgs["a"]
    org.enabled_modules = sorted({*(org.enabled_modules or []), "members", "billing", "website"})
    org.save()
    with tenant_context(org.pk):
        aktiv = MemberType.objects.create(organization=org, name="Aktiv", active=True)
        foerder = MemberType.objects.create(organization=org, name="Fördernd", active=False)
        from billing.models import FeeRate
        from billing.services import settings_for

        FeeRate.objects.create(organization=org, member_type=aktiv, amount="36.00")
        cfg = settings_for(org)
        cfg.sepa_enabled = True
        cfg.creditor_id = "DE98ZZZ09999999999"
        cfg.save()
    c = api(board_a)
    res = c.patch(
        f"/api/orgs/{org.pk}/admission/form/",
        {
            "enabled": True,
            "types": [
                {"id": aktiv.pk, "label": {"de": "Aktiv im Zug", "en": "Active"}},
                {"id": foerder.pk, "organizations": True},
            ],
            "fields": {"phone": "optional", "birth_date": "optional", "note": "optional"},
            "consents": ["club_photo", "club_photo", "photo"],
            "texts": {"intro": {"de": "Willkommen!", "en": "Welcome!"}},
        },
        "application/json",
    )
    assert res.status_code == 200, res.content
    key = res.json()["public_key"]
    return {"org": org, "aktiv": aktiv, "foerder": foerder, "key": key, "client": c}


def schema(key, **params):
    res = Client().get(f"/api/public/join/{key}/", params)
    assert res.status_code == 200, res.content
    return res.json()


def submit(key, **extra):
    data = schema(key)
    ch = data["challenge"]
    body = {
        "member_type": data["types"][0]["id"],
        "last_name": "Muster",
        "first_name": "Max",
        "email": "max.muster@example.org",
        "street": "Beispielweg 5",
        "postal_code": "12345",
        "city": "Musterstadt",
        "birth_date": "1990-05-01",
        "confirmations": ["privacy", "mandate"],
        "challenge": ch["token"],
        "nonce": formschutz.solve(ch["salt"], ch["difficulty"]),
        **extra,
    }
    return Client().post(f"/api/public/join/{key}/", body, "application/json")


def token_from_mail(message) -> str:
    for word in message.body.split():
        if "/antrag/" in word:
            return word.split("/antrag/")[1].split("?")[0]
    raise AssertionError("kein Link")


def app_of(org) -> Application:
    with rls_bypass():
        return Application.objects.filter(organization=org).latest("pk")


def submit_and_confirm(club, **extra) -> tuple[Application, str]:
    mail.outbox.clear()
    res = submit(club["key"], **extra)
    assert res.status_code == 201, res.content
    token = token_from_mail(mail.outbox[-1])
    res = Client().post(f"/api/public/join/application/{token}/confirm/")
    assert res.status_code == 200, res.content
    return app_of(club["org"]), token
