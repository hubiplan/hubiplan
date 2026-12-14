"""Briefversand über einen Dienstleister (LetterXpress): Zugang, Kosten, Einreichen."""

import json

import pytest

from audit.models import AuditEntry
from circulars import lettershop
from circulars.lettershop_models import LetterJob, LetterService
from tests.vorrat.m12_events import (
    JSON,
    cal,  # noqa: F401
    zug,  # noqa: F401
    zug2,  # noqa: F401
)
from tests.vorrat.rundschreiben import (
    base,
    draft,
    members,  # noqa: F401
    send,
    without_email,
)

pytestmark = pytest.mark.django_db


class FakeResponse:
    def __init__(self, data: dict):
        self.raw = json.dumps(data).encode()

    def read(self):
        return self.raw

    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False


@pytest.fixture
def anbieter(monkeypatch):
    """Ersetzt den Dienstleister: merkt sich die Aufrufe und antwortet wie LetterXpress."""
    calls: list[dict] = []

    def urlopen(req, timeout=None):
        body = json.loads(req.data)
        calls.append({"method": req.get_method(), "url": req.full_url, "body": body})
        if req.full_url.endswith("/price"):
            return FakeResponse({"status": 200, "data": {"price": 1.05}})
        return FakeResponse(
            {"status": 200, "data": {"id": 4711 + len(calls), "items": [{"amount": 1.05}]}}
        )

    monkeypatch.setattr(lettershop.urllib.request, "urlopen", urlopen)
    return calls


def zugang(org) -> str:
    return f"/api/orgs/{org.pk}/circulars/lettershop/"


class TestZugang:
    def test_schluessel_geht_nie_hinaus(self, cal, board_a, api):
        c = api(board_a)
        url = zugang(cal["a"])
        assert c.get(url).json()["configured"] is False
        resp = c.put(
            url,
            {"username": "verein", "api_key": "geheim-123", "duplex": False},
            content_type=JSON,
        )
        assert resp.status_code == 200, resp.json()
        data = resp.json()
        assert data["configured"] and data["has_key"] and data["live"] is False
        assert "api_key" not in data and "geheim-123" not in json.dumps(data)
        # Leerer Schlüssel lässt den alten stehen
        c.put(url, {"username": "verein", "api_key": ""}, content_type=JSON)
        assert LetterService.objects.get(organization=cal["a"]).api_key == "geheim-123"
        entry = AuditEntry.objects.filter(organization=cal["a"]).order_by("-pk").first()
        assert "geheim-123" not in json.dumps(entry.changes)
        assert c.delete(url).status_code == 204
        assert not LetterService.objects.filter(organization=cal["a"]).exists()


class TestEinreichen:
    def test_kosten_und_einreichen(
        self, cal, board_a, members, api, anbieter, settings, django_capture_on_commit_callbacks
    ):
        without_email(members["bernd"])
        c = api(board_a)
        url = base(cal["a"])
        data = draft(c, url)
        shop = f"{url}{data['id']}/lettershop/"
        # Entwurf: noch nichts einzureichen
        assert c.post(shop, {"confirm": True}, content_type=JSON).status_code == 400
        send(c, url, data["id"], django_capture_on_commit_callbacks, settings)
        quote = c.get(shop).json()
        assert quote["configured"] is False and quote["open"] == 1
        c.put(zugang(cal["a"]), {"username": "verein", "api_key": "k"}, content_type=JSON)
        quote = c.get(shop).json()
        assert quote["configured"] and quote["price_each"] == "1.05" and quote["pages"] >= 1
        # Ohne Bestätigung nichts
        assert c.post(shop, {}, content_type=JSON).status_code == 400
        resp = c.post(shop, {"confirm": True}, content_type=JSON)
        assert resp.status_code == 200, resp.json()
        result = resp.json()
        assert result["submitted"] == 1 and result["open"] == 0 and result["sent"] == 1
        job = LetterJob.objects.get()
        assert job.live is False and job.recipient.membership_id == members["bernd"].pk
        printjob = next(x for x in anbieter if x["url"].endswith("/printjobs"))
        assert printjob["method"] == "POST"
        assert printjob["body"]["auth"] == {"username": "verein", "apikey": "k", "mode": "test"}
        letter = printjob["body"]["letter"]
        assert letter["specification"]["shipping"] == "national"
        # Zweites Einreichen schickt nichts mehr
        before = len(anbieter)
        assert c.post(shop, {"confirm": True}, content_type=JSON).json()["submitted"] == 0
        assert len([x for x in anbieter[before:] if x["url"].endswith("/printjobs")]) == 0

    def test_abgelehnter_zugang(
        self, cal, board_a, members, api, monkeypatch, settings, django_capture_on_commit_callbacks
    ):
        import urllib.error

        def urlopen(req, timeout=None):
            raise urllib.error.HTTPError(req.full_url, 401, "no", {}, None)

        monkeypatch.setattr(lettershop.urllib.request, "urlopen", urlopen)
        without_email(members["bernd"])
        c = api(board_a)
        url = base(cal["a"])
        data = draft(c, url)
        send(c, url, data["id"], django_capture_on_commit_callbacks, settings)
        c.put(zugang(cal["a"]), {"username": "verein", "api_key": "falsch"}, content_type=JSON)
        resp = c.post(f"{url}{data['id']}/lettershop/", {"confirm": True}, content_type=JSON)
        assert resp.status_code == 400
        assert "falsch" not in resp.content.decode()
        assert not LetterJob.objects.exists()

    def test_ausland(self):
        assert lettershop._international("Anna Muster\nRue 1\n1000 Bruxelles\nBelgien")
        assert not lettershop._international("Anna Muster\nWeg 1\n12345 Musterstadt")
        assert not lettershop._international("Anna Muster\nWeg 1\n12345 Musterstadt\nDeutschland")
