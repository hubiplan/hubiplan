"""Sicherheitsprüfung 13.12.2026 (sechste Fremdprüfung). Nur erfundene Daten."""

from __future__ import annotations

import smtplib
from decimal import Decimal

import pytest
from django.core.exceptions import ValidationError
from django.utils import timezone

from core.tenancy import rls_bypass, tenant_context
from memberaccess.models import PortalAccess
from members.models import ContactPerson
from organizations.models import Department
from tests.vorrat.auslagen import einreichen, s  # noqa: F401
from tests.vorrat.nextcloud_anmeldung import _key, make_client  # noqa: F401
from tests.vorrat.nextcloud_gruppen import groups_of
from tests.vorrat.versammlungen import new_meeting, ok, setup  # noqa: F401
from tests.vorrat.wettbewerbe import club, url  # noqa: F401

from .factories import give_role, make_member, make_user

pytestmark = pytest.mark.django_db
JSON = "application/json"


# --- H-01: Eine Untereinheit „Kassierer“ ergibt nicht die Gruppe des Kassenordners ---


def test_untereinheit_ergibt_keine_ordnergruppe(api, orgs):
    org = orgs["a"]
    with tenant_context(org.pk):
        kasse = Department.objects.create(organization=org, name="Kassierer", founding_year=1950)
        jugend = Department.objects.create(organization=org, name="Jugend", founding_year=1950)
    membership = make_member(org, "Erika", "Muster", departments=[kasse, jugend])
    user = make_user("erika-h01@example.org")
    with tenant_context(org.pk):
        PortalAccess.objects.create(organization=org, membership=membership, user=user)
    client, secret = make_client(org, audience="members", groups_units=True)
    groups = groups_of(api, client, secret, user)
    assert "Kassierer" not in groups
    assert "Jugend" in groups


def test_rolle_kassierer_ergibt_weiter_die_gruppe(api, orgs):
    user = make_user("kasse-h01@example.org")
    give_role(user, orgs["a"], [], name="Kassierer")
    client, secret = make_client(orgs["a"], groups_roles=True)
    assert "Kassierer" in groups_of(api, client, secret, user)


# --- H-02, M-04: Rückfrage hebt sachliche Bestätigung und gekürzten Betrag auf ---


def test_rueckfrage_hebt_bestaetigung_und_kuerzung_auf(s):  # noqa: F811
    from expenses import services
    from expenses.models import ExpenseClaim

    claim = einreichen(s)
    with tenant_context(s["org"].pk):
        ExpenseClaim.objects.filter(pk=claim["id"]).update(
            status=ExpenseClaim.Status.CONFIRMED,
            confirmed_by=s["kasse_user"],
            confirmed_at=timezone.now(),
            approved_amount=Decimal("10.00"),
            reduce_reason="Pfand abgezogen",
        )
        row = ExpenseClaim.objects.get(pk=claim["id"])
        services.ask(row, s["kasse_user"], "Bitte den Beleg nachreichen.")
        row.refresh_from_db()
        assert row.status == ExpenseClaim.Status.QUESTION
        assert row.confirmed_at is None and row.confirmed_by_id is None
        assert row.approved_amount is None and row.reduce_reason == ""


def test_freigabe_nie_ueber_der_summe(s):  # noqa: F811
    from expenses import services
    from expenses.models import ExpenseClaim

    claim = einreichen(s)
    with tenant_context(s["org"].pk):
        row = ExpenseClaim.objects.get(pk=claim["id"])
        ExpenseClaim.objects.filter(pk=row.pk).update(approved_amount=row.total + 1)
        row.refresh_from_db()
        with pytest.raises(ValidationError):
            services.approve(row, s["kasse_user"])


def test_untereinheit_wechseln_hebt_bestaetigung_auf(s):  # noqa: F811
    from expenses.models import ExpenseClaim

    org = s["org"]
    with tenant_context(org.pk):
        zug = Department.objects.create(
            self_managed=True, organization=org, name="Jägerzug", short_name="Jäger"
        )
    claim = einreichen(s)
    with tenant_context(org.pk):
        ExpenseClaim.objects.filter(pk=claim["id"]).update(
            status=ExpenseClaim.Status.CONFIRMED,
            confirmed_by=s["kasse_user"],
            confirmed_at=timezone.now(),
        )
    ok(s["kasse"].patch(f"{s['url']}{claim['id']}/", {"department": zug.pk}, content_type=JSON))
    with tenant_context(org.pk):
        row = ExpenseClaim.objects.get(pk=claim["id"])
        assert row.department_id == zug.pk
        assert row.confirmed_at is None and row.status == ExpenseClaim.Status.SUBMITTED


# --- H-03: Termin der Versammlung ändern hebt die Bestätigung des Protokolls auf ---


def test_termin_aendern_hebt_protokollbestaetigung_auf(setup, api):  # noqa: F811
    from meetings.models import Meeting

    s = setup
    meeting = new_meeting(s)
    murl = f"{s['url']}{meeting['id']}/"
    meeting = ok(s["chef"].patch(murl, {"status": "held"}, content_type=JSON))
    items = meeting["agenda"]
    payload = {"version": meeting["version"], "items": [{"id": items[1]["id"], "minutes": "x"}]}
    meeting = ok(s["chef"].put(murl + "minutes/", payload, content_type=JSON))
    meeting = ok(
        s["chef"].patch(
            murl, {"chair": "Erika Vorsitz", "minute_taker": "Max Schrift"}, content_type=JSON
        )
    )
    meeting = ok(
        s["chef"].post(
            murl + "minutes/confirm/",
            {"version": meeting["version"], "role": "chair"},
            content_type=JSON,
        )
    )
    assert meeting["chair_confirmed"]
    # Über die Versammlung: Ort geändert
    meeting = ok(s["chef"].patch(murl, {"location": "Schützenhalle"}, content_type=JSON))
    assert meeting["chair_confirmed"] is None
    meeting = ok(
        s["chef"].post(
            murl + "minutes/confirm/",
            {"version": meeting["version"], "role": "chair"},
            content_type=JSON,
        )
    )
    assert meeting["chair_confirmed"]
    # Über den Termin: Titel geändert
    row = Meeting.objects.get(pk=meeting["id"])
    termine = make_user("termine-h03@example.org")
    give_role(termine, s["org"], permissions=["events.view", "events.edit"], name="Termine")
    resp = api(termine).patch(
        f"/api/orgs/{s['org'].pk}/events/{row.event_id}/",
        {"title": "Andere Versammlung"},
        content_type=JSON,
    )
    assert resp.status_code == 200, resp.content
    row.refresh_from_db()
    assert row.chair_confirmed_at is None


# --- M-01: Foto im Portal nur, wer das Mitglied vertritt ---


@pytest.mark.parametrize("represents", [False, True])
def test_portalfoto_nur_mit_vertretungsrecht(orgs, api, represents):
    org = orgs["a"]
    org.member_portal_enabled = True
    org.save(update_fields=["member_portal_enabled"])
    with rls_bypass(), tenant_context(org.pk):
        firma = make_member(org, "Fritz", "Firma")
        kontakt = ContactPerson.objects.create(
            organization=org,
            membership=firma,
            last_name="Kontakt",
            first_name="Karl",
            represents=represents,
            member_access=True,
        )
        user = make_user(f"foto-{int(represents)}@example.org")
        access = PortalAccess.objects.create(
            organization=org, membership=firma, contact_person=kontakt, user=user
        )
    resp = api(user).delete(f"/api/portal/{access.pk}/photo/")
    assert resp.status_code == (200 if represents else 403), resp.content


# --- M-06: Fehlgeschlagene Umfrage-Erinnerung nennt die Adresse nicht ---


def test_smtp_fehler_bei_anonymer_umfrage_ohne_adresse(settings, monkeypatch):
    from django.core.mail import EmailMessage

    from outbox.backend import KIND_HEADER, OutboxBackend
    from outbox.models import OutgoingMail

    settings.EMAIL_HOST = "smtp.example.org"

    def refuse(self, message):
        raise smtplib.SMTPRecipientsRefused({"nichtwaehler@example.org": (550, b"unbekannt")})

    monkeypatch.setattr(OutboxBackend, "_send_smtp", refuse)
    message = EmailMessage(
        "Erinnerung",
        "Bitte abstimmen.",
        to=["nichtwaehler@example.org"],
        headers={KIND_HEADER: "umfrage_anonym"},
    )
    assert OutboxBackend(fail_silently=True).send_messages([message]) == 0
    with rls_bypass():
        mail = OutgoingMail.objects.get()
    assert mail.status == OutgoingMail.Status.FAILED
    assert "nichtwaehler" not in mail.error and "nichtwaehler" not in mail.to


# --- M-08: Ohne Modul „Schießsport“ auch über /sync/ keine Schüsse ---


def test_sync_ohne_schiesssport(club, board_a, api):  # noqa: F811
    from tests.vorrat.wettbewerbe_vogel import _vogel

    c = api(board_a)
    comp_id, _detail = _vogel(c, club)
    club.enabled_modules = ["members", "competitions"]
    club.save()
    resp = c.post(
        url(club, f"{comp_id}/sync/"), {"ops": [{"op": "shot", "starter": 1, "hits": []}]}, JSON
    )
    assert resp.status_code == 200, resp.content
    result = resp.json()["results"][0]
    assert result["ok"] is False and "Schießsport" in result["error"]


# --- L-6: Doppelte Zeilen umgehen die Höchstmenge nicht ---


def test_doppelte_zeilen_ueber_hoechstmenge(monkeypatch):
    from types import SimpleNamespace

    from rest_framework.exceptions import ValidationError as DrfError

    from orders import services

    article = SimpleNamespace(pk=1, name="Mütze", variants=[], variant_label="")
    campaign = SimpleNamespace(articles=SimpleNamespace(all=lambda: [article]))
    rows = [{"article": 1, "quantity": services.MAX_QUANTITY}] * 2
    with pytest.raises(DrfError):
        services.clean_lines(campaign, rows)
    # Einzeln bis zur Grenze bleibt erlaubt
    assert services.clean_lines(campaign, rows[:1])[0][2] == services.MAX_QUANTITY


# --- L-9: Nullbyte im Rundschreibentext ---


def test_nullbyte_im_rundschreiben():
    from circulars.text import inline_html

    assert "<a" not in inline_html("Text \x000\x00 und mehr")
    assert inline_html("[Seite](https://example.org) \x000\x00").count("<a ") == 1


def test_versammlung_meldet_sich_fuer_terminaenderungen_an():
    # Fehlte die Anmeldung, fiele die Sperre nach der Freigabe und H-03 still weg
    from events import anschluesse

    assert set(anschluesse._on_changing) == {"meetings"}
