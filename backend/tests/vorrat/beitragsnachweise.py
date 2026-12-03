"""Gemeinsame Testvoraussetzungen, vorher in test_beitragsnachweise.py."""

import datetime
import io

import pytest
from django.test import Client

from core.tenancy import tenant_context
from memberaccess.models import PortalAccess
from tests.factories import make_member, make_user
from tests.vorrat.m9_billing import JSON, c, club, setup  # noqa: F401


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


def pdf(*lines: str) -> bytes:
    from reportlab.pdfgen import canvas

    buf = io.BytesIO()
    page = canvas.Canvas(buf)
    y = 800
    for line in lines:
        page.drawString(50, y, line)
        y -= 20
    page.save()
    return buf.getvalue()


# Fester Stichtag: Fristen hängen am Datum (Januar 2026, Frist 28.02. läuft noch)
TAG = datetime.date(2026, 1, 20)


JAHR = 2026


@pytest.fixture
def stichtag(monkeypatch):
    import feeproofs.views
    import members.models

    monkeypatch.setattr(members.models, "today", lambda: TAG)
    monkeypatch.setattr(feeproofs.views, "today", lambda: TAG)
    return TAG


def bescheinigung(first="Anna", last="Muster", birth="17.05.1980") -> bytes:
    return pdf(
        "Universitaet Musterstadt",
        "Immatrikulationsbescheinigung",
        f"{first} {last}, geboren am {birth}",
        "ist im Wintersemester 2025/26 immatrikuliert.",
    )


@pytest.fixture
def rabatt(club, c, setup):  # noqa: F811
    data = ok(
        c.post(
            f"/api/orgs/{club.pk}/fee-proofs/discounts/",
            {"name": "Studierende", "discount_percent": "50"},
            content_type=JSON,
        )
    )
    return data


def zuordnen(c, club, membership, discount_id, valid_from="2015-01-01"):  # noqa: F811
    return ok(
        c.post(
            f"/api/orgs/{club.pk}/members/{membership.pk}/fee-discounts/",
            {"discount": discount_id, "valid_from": valid_from},
            content_type=JSON,
        )
    )


@pytest.fixture
def anna_portal(club, c, setup, rabatt, settings, tmp_path, stichtag):  # noqa: F811
    settings.PRIVATE_ROOT = tmp_path / "private"
    anna = make_member(club, "Anna", "Muster", email="anna@example.org")
    zuordnen(c, club, anna, rabatt["id"])
    user = make_user("anna-konto@example.org")
    with tenant_context(club.pk):
        access = PortalAccess.objects.create(organization=club, membership=anna, user=user)
    member = Client()
    member.force_login(user)
    return {"anna": anna, "member": member, "url": f"/api/portal/{access.pk}/fee-proofs/"}
