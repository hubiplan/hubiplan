"""Sicherheitsprüfung 29.11.2026, kleine Restpunkte (L-08, L-09). Erfundene Daten."""

import json
from types import SimpleNamespace

import pytest
from django.test import Client
from rest_framework.exceptions import ValidationError

from core import safehttp
from surveys import services as surveys
from surveys.models import SurveyQuestion

pytestmark = pytest.mark.django_db


@pytest.mark.parametrize(
    "url", ["https://beispiel.example:99999/", "https://beispiel.example:abc/"]
)
def test_unsinniger_port_ist_kein_absturz(url):
    with pytest.raises(safehttp.SafeHTTPError):
        safehttp.request("GET", url)


def test_verbund_zeit_ohne_zone(settings):
    from organizations.models import PlatformSettings
    from peering import transport

    ps = PlatformSettings.load()
    ps.peering_enabled = True
    ps.save()
    headers = {
        "HTTP_" + h.upper().replace("-", "_"): v
        for h, v in {
            transport.H_INSTANCE: "00000000-0000-4000-8000-000000000001",
            transport.H_DATE: "2026-11-30T08:00:00",
            transport.H_NONCE: "abc",
            transport.H_SIGNATURE: "x",
        }.items()
    }
    body = json.dumps({"from": "00000000-0000-4000-8000-000000000001"})
    resp = Client().post(
        "/api/peering/v1/inbox/", body, content_type="application/json", **headers
    )
    assert resp.status_code == 400


@pytest.mark.parametrize(
    "kind, row",
    [
        (SurveyQuestion.Kind.MULTIPLE, {"options": [{}]}),
        (SurveyQuestion.Kind.SINGLE, {"options": [[1]]}),
        (SurveyQuestion.Kind.DATES, {"dates": {"1": {}}}),
    ],
)
def test_umfrage_antwort_nicht_hashbar(kind, row):
    q = SimpleNamespace(kind=kind, allow_maybe=False, max_choices=0)
    with pytest.raises(ValidationError):
        surveys._parse_one(q, row, {1: object()}, None, None)


def test_mcp_rueckleitung_ohne_fragment_und_zugangsdaten():
    """L-10: wechselnder Port am eigenen Rechner, aber kein Fragment und keine Zugangsdaten."""
    from mcpserver.oauth import redirect_ok

    client = SimpleNamespace(redirect_uris=["http://127.0.0.1:3000/cb"])
    assert redirect_ok(client, "http://127.0.0.1:4711/cb")
    assert not redirect_ok(client, "http://127.0.0.1:4711/cb#x")
    assert not redirect_ok(client, "http://nutzer:pw@127.0.0.1:4711/cb")
