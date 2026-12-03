"""Gemeinsame Testvoraussetzungen, vorher in test_auslagen.py."""

import datetime
import json
import uuid

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile
from django.utils import timezone

from core.tenancy import tenant_context
from finance.models import Account, Category
from tests.factories import give_role, make_member, make_user

IBAN = "DE89370400440532013000"


PNG = (
    b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x06\x00\x00\x00"
    b"\x1f\x15\xc4\x89\x00\x00\x00\rIDATx\x9cc\xf8\xff\xff?\x00\x05\xfe\x02\xfe\xa7\x35\x81\x84"
    b"\x00\x00\x00\x00IEND\xaeB`\x82"
)


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


def key():
    return {"HTTP_IDEMPOTENCY_KEY": str(uuid.uuid4())}


def beleg(name="beleg.png"):
    return SimpleUploadedFile(name, PNG, content_type="image/png")


@pytest.fixture
def s(orgs, api):
    from memberaccess.models import PortalAccess

    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "expenses", "finance", "portal"})
    org.member_portal_enabled = True
    org.save()
    with tenant_context(org.pk):
        bank = Account.objects.create(
            organization=org,
            name="Girokonto",
            kind="bank",
            iban="DE02120300000000202051",
            bic="BYLADEM1001",
            opening_date=datetime.date(2020, 1, 1),
        )
        cat = Category.objects.create(organization=org, name="Jugendarbeit", kind="expense")
    kasse = make_user("kasse@example.org")
    give_role(
        kasse,
        org,
        permissions=["finance.view", "finance.edit", "expenses.view", "expenses.edit"],
        name="Kasse",
    )
    zweite = make_user("zweite@example.org")
    give_role(zweite, org, permissions=["expenses.view", "expenses.edit"], name="Prüfung")
    anna = make_member(org, "Anna", "Muster", email="anna@example.org")
    user = make_user("anna-konto@example.org")
    access = PortalAccess.objects.create(organization=org, membership=anna, user=user)
    give_role(user, org, permissions=["members.view"], name="Jugendwartin")
    return {
        "org": org,
        "bank": bank,
        "cat": cat,
        "kasse_user": kasse,
        "kasse": api(kasse),
        "zweite": api(zweite),
        "anna": api(user),
        "anna_user": user,
        "portal": f"/api/portal/{access.pk}/expenses/",
        "url": f"/api/orgs/{org.pk}/expenses/",
    }


def einreichen(s, amount="45.90", **extra):
    data = {
        "purpose": "Uniformteile für die Jugend",
        "purchase_date": (timezone.localdate() - datetime.timedelta(days=2)).isoformat(),
        "lines": json.dumps([{"amount": amount, "text": "Hemden"}]),
        "payout": "bank",
        "payee": json.dumps({"holder": "Anna Muster", "iban": IBAN}),
        "submit": "true",
        "file": beleg(),
        **extra,
    }
    return ok(s["anna"].post(s["portal"], data, **key()), 201)
