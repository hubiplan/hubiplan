"""Ermäßigung mit Nachweis im Online-Mitgliedsantrag (Fachfrage F10)."""

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import Client

from core.tenancy import rls_bypass, tenant_context
from feeproofs.models import ApplicationProof, DiscountAssignment, FeeProof, ProofDiscount
from tests.vorrat.beitragsnachweise import bescheinigung
from tests.vorrat.mitgliedsantrag import (
    club,  # noqa: F401
    leichte_aufgabe,  # noqa: F401
    schema,
    submit_and_confirm,
)

pytestmark = pytest.mark.django_db(transaction=True)


def test_antrag_mit_ermaessigung_und_nachweis(club):
    org = club["org"]
    with tenant_context(org.pk):
        rabatt = ProofDiscount.objects.create(
            organization=org, name="Studierende", discount_percent=50
        )
    offered = schema(club["key"])["discounts"]
    assert [d["name"] for d in offered] == ["Studierende"]
    # 50 % von 36 €: der ermäßigte Beitrag steht gleich im Formular (Ralf 09.12.)
    assert offered[0]["fees"] == {str(club["aktiv"].pk): "18,00"}
    app, token = submit_and_confirm(club, discount=rabatt.pk)
    status = Client().get(f"/api/public/join/application/{token}/").json()
    assert status["fee_proof"]["name"] == "Studierende" and status["fee_proof"]["can_upload"]
    res = Client().post(
        f"/api/public/join/application/{token}/fee-proof/",
        {"file": SimpleUploadedFile("b.pdf", bescheinigung("Max"), content_type="application/pdf")},
    )
    assert res.status_code == 201, res.content
    assert res.json()["fee_proof"]["files"] == ["b.pdf"]
    c = club["client"]
    base = f"/api/orgs/{org.pk}/admission/{app.pk}/"
    detail = c.get(base).json()
    datei = detail["fee_proof"]["files"][0]
    assert datei["precheck"]["level"] in ("green", "yellow", "red")
    res = c.get(f"{base}proofs/{datei['id']}/")
    assert res.status_code == 200, res.content
    assert b"".join(res.streaming_content).startswith(b"%PDF")
    assert res["Cache-Control"] == "private, no-store"
    assert c.get(f"{base}proofs/{datei['id'] + 999}/").status_code == 404
    assert Client().get(f"{base}proofs/{datei['id']}/").status_code in (401, 403)
    res = c.post(f"{base}accept/", {"invite": False}, "application/json")
    assert res.status_code == 200, res.content
    app.refresh_from_db()
    with rls_bypass():
        assert DiscountAssignment.objects.filter(membership_id=app.membership_id).count() == 1
        proof = FeeProof.objects.get(membership_id=app.membership_id)
        assert proof.channel == "application" and proof.file
        assert not ApplicationProof.objects.exists()


def test_ermaessigung_nur_passend(club):
    org = club["org"]
    with tenant_context(org.pk):
        rabatt = ProofDiscount.objects.create(
            organization=org, name="Nur Fördernde", amount=10, member_type=club["foerder"]
        )
    from tests.vorrat.mitgliedsantrag import submit

    res = submit(club["key"], discount=rabatt.pk)
    assert res.status_code == 400 and "discount" in res.json()


def test_ermaessigung_nicht_bei_schon_ermaessigter_art(club):
    """Senkt die Ermäßigung den Beitrag der Art nicht, wird sie dort nicht angeboten."""
    org = club["org"]
    with tenant_context(org.pk):
        rabatt = ProofDiscount.objects.create(organization=org, name="Studierende", amount=40)
    eintrag = schema(club["key"])["discounts"][0]
    # Aktiv kostet 36 €: 40 € senkt nichts; Fördernd ohne Beitragssatz bleibt offen
    assert eintrag["not_for"] == [club["aktiv"].pk]
    from tests.vorrat.mitgliedsantrag import submit

    res = submit(club["key"], discount=rabatt.pk)
    assert res.status_code == 400 and "discount" in res.json()
