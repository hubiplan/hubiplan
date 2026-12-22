"""Füllt den Demoverein so, dass die Antworten für die Apps möglichst jedes Feld zeigen.

Die Termine füllt ``feldabgleich_termine`` (Rückmeldung mit Frist, Anhang, Reihe mit Ausnahme,
fremder Kalender), wie für die Web-Oberfläche. Dazu kommt hier, was nur der Mitgliederbereich
zeigt. Alles geht über die Schnittstelle, wie es Vorstand und Mitglied täten.
"""

from __future__ import annotations

import datetime

from django.test import Client
from django.utils import timezone

from . import feldabgleich_termine

JSON = "application/json"


def fuelle(club, vorstand: Client, mitglied: Client, access) -> None:
    heute = timezone.localdate()
    von = (heute - datetime.timedelta(days=30)).isoformat()
    bis = (heute + datetime.timedelta(days=365)).isoformat()
    feldabgleich_termine.fuelle(vorstand, club, von, bis)

    b = f"/api/orgs/{club.pk}/"
    p = f"/api/portal/{access.pk}/"
    fehler: list[str] = []

    def sende(
        client, methode, pfad, daten=None, erwartet=(200, 201, 204), multipart=False, kopf=None
    ):
        art = {} if multipart or methode == "get" else {"content_type": JSON}
        antwort = getattr(client, methode)(pfad, daten, **art, **(kopf or {}))
        if antwort.status_code not in erwartet:
            fehler.append(f"{methode} {pfad}: {antwort.status_code} {antwort.content[:200]!r}")
            return None
        return antwort.json() if antwort.content else None

    jetzt = timezone.now()

    def in_tagen(tage: int, stunde: int = 19) -> str:
        tag = heute + datetime.timedelta(days=tage)
        zeit = datetime.datetime.combine(tag, datetime.time(stunde))
        return timezone.make_aware(zeit).isoformat()

    # Rückmeldung des Mitglieds zu einem Termin mit Rückmeldung
    termine = sende(mitglied, "get", f"{p}events/?from={heute}&to={bis}") or {"items": []}
    mit_rsvp = next((t for t in termine["items"] if t["rsvp_enabled"]), None)
    if mit_rsvp:
        sende(
            mitglied,
            "put",
            f"{p}events/{mit_rsvp['event_id']}/response/",
            {"status": "yes", "guests": 1, "note": "Kuchen"},
        )
    # Änderung der eigenen Daten melden, Foto hochladen
    sende(mitglied, "post", f"{p}change-requests/", {"phone": "0123 456789", "message": "Neu"})
    # Ein neuer Name gilt erst, wenn der Vorstand ihn übernimmt: Die Meldung bleibt sichtbar
    sende(
        mitglied,
        "post",
        f"{p}change-requests/",
        {"last_name": "Muster-Beispiel", "message": "Heirat"},
    )
    from .feldabgleich_mitglieder import _foto

    sende(mitglied, "post", f"{p}photo/", {"file": _foto(), "consent": "true"}, multipart=True)
    # Der Vorstand gibt das Foto frei: Es erscheint auf dem Ausweis
    sende(
        vorstand,
        "post",
        f"{b}members/{access.membership_id}/photo/approve/",
        {"decision": "approve"},
    )

    # Umfrage, läuft
    umfrage = sende(
        vorstand,
        "post",
        f"{b}surveys/",
        {
            "title": "Ausflug im Sommer",
            "closes_at": (jetzt + datetime.timedelta(days=7)).isoformat(),
            "event": mit_rsvp["event_id"] if mit_rsvp else None,
            "results": "always",
            "names": "open",
            "questions": [
                {
                    "kind": "single",
                    "text": "Wohin?",
                    "options": [{"label": "See"}, {"label": "Berge"}],
                },
                {
                    "kind": "multiple",
                    "text": "Was bringst du mit?",
                    "max_choices": 2,
                    "required": False,
                    "options": [
                        {"label": "Salat", "capacity": 5},
                        {"label": "Kuchen", "capacity": 4},
                        {"label": "Getränke"},
                    ],
                },
                {
                    "kind": "dates",
                    "text": "Wann passt es?",
                    "required": False,
                    "options": [
                        {"starts_at": in_tagen(40, 10), "ends_at": in_tagen(40, 18)},
                        {"starts_at": in_tagen(47, 10), "ends_at": in_tagen(47, 18)},
                    ],
                },
                {"kind": "yesno", "text": "Soll ein Bus fahren?", "required": False},
                {
                    "kind": "quantity",
                    "text": "Wie viele Plätze brauchst du?",
                    "max_choices": 4,
                    "required": False,
                    "options": [{"label": "Erwachsene"}, {"label": "Kinder"}],
                },
                {"kind": "text", "text": "Was sollen wir noch wissen?", "required": False},
            ],
        },
    )
    if umfrage:
        sende(vorstand, "post", f"{b}surveys/{umfrage['id']}/start/")
        # Das Mitglied antwortet: eigene Antwort und Zwischenstand werden sichtbar
        offen = sende(mitglied, "get", f"{p}surveys/{umfrage['id']}/")
        if offen:
            fragen = offen["questions"]
            sende(
                mitglied,
                "post",
                f"{p}surveys/{umfrage['id']}/answer/",
                {
                    "answers": [
                        {"question": fragen[0]["id"], "options": [fragen[0]["options"][0]["id"]]},
                        {"question": fragen[1]["id"], "options": [fragen[1]["options"][1]["id"]]},
                        {
                            "question": fragen[2]["id"],
                            "dates": {str(fragen[2]["options"][0]["id"]): "yes"},
                        },
                        {"question": fragen[3]["id"], "value": "yes"},
                        {
                            "question": fragen[4]["id"],
                            "quantities": {str(fragen[4]["options"][0]["id"]): 2},
                        },
                        {"question": fragen[5]["id"], "text": "Ich komme etwas später."},
                    ]
                },
            )
    # Versammlung: eine kommende mit Einladung, eine mit freigegebenem Protokoll
    arten = sende(vorstand, "get", f"{b}meetings/kinds/") or []
    kommend = None
    if arten:
        kommend = sende(
            vorstand,
            "post",
            f"{b}meetings/",
            {
                "kind": arten[0]["id"],
                "starts_at": in_tagen(30),
                "ends_at": in_tagen(30, 22),
                "location": "Schützenhaus",
            },
        )
        if kommend:
            # eingeladen (der Versand der Einladung selbst gehört nicht hierher)
            from meetings.models import Meeting

            Meeting.objects.filter(pk=kommend["id"]).update(status="invited")
    # Aushang mit Ablauf und Foto, danach geändert
    aushang = sende(
        vorstand,
        "post",
        f"{b}pinboard/",
        {
            "text": "Fundsache: Schlüssel",
            "visible_until": (heute + datetime.timedelta(days=9)).isoformat(),
            "photos": _foto(),
        },
        multipart=True,
    )
    if aushang:
        sende(
            vorstand,
            "patch",
            f"{b}pinboard/{aushang['id']}/",
            {"version": aushang.get("version", 1), "text": "Fundsache: Schlüsselbund"},
        )
    # Aufgabe für das Mitglied, mit Frist und Anhang
    aufgabe = sende(
        vorstand,
        "post",
        f"{b}todos/",
        {
            "title": "Fahne abholen",
            "due_date": (heute + datetime.timedelta(days=5)).isoformat(),
            "due_time": "18:00",
        },
    )
    if aufgabe:
        anhang = sende(
            vorstand,
            "post",
            f"{b}todos/{aufgabe['id']}/attachments/",
            {"version": aufgabe.get("version", 1), "file": _foto()},
            multipart=True,
        )
        if anhang:
            aufgabe = sende(vorstand, "get", f"{b}todos/{aufgabe['id']}/") or aufgabe
        sende(
            vorstand,
            "put",
            f"{b}todos/{aufgabe['id']}/portal/",
            {
                "version": aufgabe.get("version", 1),
                "recipients": [{"access_id": access.pk}],
            },
        )
    # Rechnung an das Mitglied (festgeschrieben), Lastschriftmandat
    rechnung = sende(
        vorstand,
        "post",
        f"{b}billing/invoices/",
        {
            "recipient_kind": "member",
            "membership": access.membership_id,
            "date": heute.isoformat(),
            "subject": "Festkarten",
            "lines": [{"text": "Festkarten", "amount": "25.00"}],
        },
    )
    if rechnung:
        sende(vorstand, "post", f"{b}billing/invoices/{rechnung['id']}/finalize/")
    sende(
        vorstand,
        "post",
        f"{b}billing/mandates/",
        {
            "membership": access.membership_id,
            "holder": "Erika Muster",
            "iban": "DE02 1203 0000 0000 2020 51",
            "signed_on": (heute - datetime.timedelta(days=30)).isoformat(),
        },
    )
    # Auslage des Mitglieds mit Beleg
    import json
    import uuid

    sende(
        mitglied,
        "post",
        f"{p}expenses/",
        {
            "purpose": "Uniformteile für die Jugend",
            "purchase_date": (heute - datetime.timedelta(days=2)).isoformat(),
            "lines": json.dumps([{"amount": "45.90", "text": "Hemden"}]),
            "payout": "bank",
            "payee": json.dumps({"holder": "Erika Muster", "iban": "DE02120300000000202051"}),
            "submit": "true",
            "file": _foto(),
        },
        multipart=True,
        kopf={"HTTP_IDEMPOTENCY_KEY": str(uuid.uuid4())},
    )
    # Der Vorstand gibt die Auslage gekürzt frei und zahlt sie aus
    auslagen = sende(vorstand, "get", f"{b}expenses/") or {}
    liste = auslagen.get("claims", auslagen) if isinstance(auslagen, dict) else auslagen
    offene = next((c for c in liste if c.get("purpose") == "Uniformteile für die Jugend"), None)
    konten = sende(vorstand, "get", f"{b}finance/accounts/") or []
    kategorien = sende(vorstand, "get", f"{b}finance/categories/") or []
    ausgabe = next((k for k in kategorien if k.get("kind") in ("expense", "both")), None)
    if offene and konten and ausgabe:
        frei = sende(
            vorstand,
            "post",
            f"{b}expenses/{offene['id']}/approve/",
            {"version": offene.get("version"), "amount": "40.00", "reason": "Ein Hemd privat"},
        )
        if frei:
            sende(
                vorstand,
                "post",
                f"{b}expenses/{offene['id']}/pay/",
                {
                    "version": frei.get("version"),
                    "account": konten[0]["id"],
                    "date": heute.isoformat(),
                    "categories": {str(z["id"]): ausgabe["id"] for z in frei["lines"]},
                },
                kopf={"HTTP_IDEMPOTENCY_KEY": str(uuid.uuid4())},
            )
    # Sammelbestellung: Das Mitglied bestellt
    bestellungen = sende(mitglied, "get", f"{p}orders/") or {"campaigns": []}
    offen_b = next((c for c in bestellungen["campaigns"] if c["state"] == "open"), None)
    if offen_b:
        einzeln = sende(mitglied, "get", f"{p}orders/{offen_b['id']}/")
        if einzeln and einzeln["articles"]:
            artikel = einzeln["articles"][0]
            sende(
                mitglied,
                "put",
                f"{p}orders/{offen_b['id']}/order/",
                {
                    "lines": [
                        {
                            "article": artikel["id"],
                            "quantity": 1,
                            "variant": (artikel["variants"] or [""])[0],
                        }
                    ],
                    "note": "Bitte zur Versammlung mitbringen",
                },
            )
    # Dienstplan mit Schichten, veröffentlicht; das Mitglied trägt sich ein
    plan = sende(vorstand, "post", f"{b}helpers/", {"title": "Sommerfest", "max_shifts": 2})
    if plan:
        dienst = sende(
            vorstand, "post", f"{b}helpers/{plan['id']}/duties/", {"name": "Theke", "min_age": 16}
        )
        tag = (heute + datetime.timedelta(days=20)).isoformat()
        schichten = dienst and sende(
            vorstand,
            "post",
            f"{b}helpers/duties/{dienst['id']}/shifts/",
            {"day": tag, "quick": "14-18, 18-22", "needed": 3},
        )
        sende(vorstand, "patch", f"{b}helpers/{plan['id']}/", {"status": "published"})
        if schichten:
            sende(mitglied, "post", f"{p}helpers/shifts/{schichten[0]['id']}/signup/", {})
    # Rundschreiben an alle Mitglieder, versandt
    brief = sende(
        vorstand,
        "post",
        f"{b}circulars/",
        {"subject": "Einladung zum Sommerfest", "body": "Hallo {Vorname},\n\nbis bald!"},
    )
    if brief:
        from django.test import override_settings

        with override_settings(CELERY_TASK_ALWAYS_EAGER=True):
            sende(vorstand, "post", f"{b}circulars/{brief['id']}/send/")
        # Das Mitglied öffnet es (Lesebestätigung)
        eingang = sende(mitglied, "get", f"{p}circulars/") or []
        if eingang:
            sende(mitglied, "post", f"{p}circulars/{eingang[0]['id']}/read/", {})
    # Antrag zur kommenden Versammlung
    if arten and kommend:
        sende(
            mitglied,
            "post",
            f"{p}meetings/{kommend['id']}/motions/",
            {"title": "Neue Fahne", "text": "Die alte ist verschlissen."},
        )
    # Kündigung: eingereicht und wieder zurückgenommen
    sende(vorstand, "patch", b, {"member_cancellation_enabled": True})
    gekuendigt = sende(mitglied, "post", f"{p}cancellation/", {"confirm": True, "message": "Umzug"})
    if gekuendigt:
        sende(mitglied, "delete", f"{p}cancellation/{gekuendigt['id']}/")
    # Vergangene Versammlung mit freigegebenem Protokoll
    if arten:
        sende(vorstand, "patch", b, {"minutes_four_eyes": False})
        sende(vorstand, "patch", f"{b}meetings/kinds/{arten[0]['id']}/", {"minutes_for": "voters"})
        alt = sende(
            vorstand,
            "post",
            f"{b}meetings/",
            {"kind": arten[0]["id"], "starts_at": in_tagen(-20), "ends_at": in_tagen(-20, 22)},
        )
        alt = alt and sende(
            vorstand,
            "patch",
            f"{b}meetings/{alt['id']}/",
            {"status": "held", "chair": "Erika Vorsitz", "minute_taker": "Max Schrift"},
        )
        alt = alt and sende(
            vorstand,
            "put",
            f"{b}meetings/{alt['id']}/minutes/",
            {
                "version": alt["version"],
                "items": [{"id": alt["agenda"][0]["id"], "minutes": "Begrüßung."}],
            },
        )
        for rolle in ("chair", "taker"):
            alt = alt and sende(
                vorstand,
                "post",
                f"{b}meetings/{alt['id']}/minutes/confirm/",
                {"version": alt["version"], "role": rolle},
            )
    # Belegung: Raum mit Buchungskalender, das Mitglied fragt an, der Vorstand bestätigt
    raum = sende(
        vorstand,
        "post",
        f"{b}facilities/",
        {
            "title": "Gemeinschaftsraum",
            "description": "Raum im Erdgeschoss mit Küche",
            "location_kind": "address",
            "address": {
                "street": "Musterweg 1",
                "postal_code": "12345",
                "city": "Musterstadt",
                "country": "Deutschland",
            },
            "booking_rules": {"enabled": True, "portal": True, "horizon_days": 90},
        },
    )
    if raum:
        sende(
            mitglied,
            "post",
            f"{p}bookings/",
            {
                "item": raum["id"],
                "title": "Geburtstag",
                "note": "Etwa 20 Gäste",
                "starts_at": in_tagen(2, 10),
                "ends_at": in_tagen(2, 14),
            },
        )
        eigene = sende(mitglied, "get", f"{p}bookings/") or {"own": []}
        reihe = eigene["own"]
        anfrage = next((x for x in reihe if x.get("title") == "Geburtstag"), None)
        if anfrage:
            sende(
                vorstand,
                "post",
                f"{b}bookings/{anfrage['id']}/decision/",
                {"version": anfrage["version"], "action": "confirm"},
            )
        else:
            fehler.append("Belegung: Anfrage des Mitglieds nicht gefunden")
    _beitragsnachweis(sende, vorstand, mitglied, b, p, access)
    _meldung(sende, vorstand, b, access)
    _wettbewerbe(club, access)
    _musik(club, access)
    _fahrten(club, access)
    _mannschaft(club, access)
    assert not fehler, "\n".join(fehler)


def _meldung(sende, vorstand, b, access) -> None:
    """Fremde Ausschreibung: Der Verein meldet eine Mannschaft mit dem Mitglied als
    Mannschaftsführer und gibt die Meldung ab. Das Mitglied sieht sie unter „Meldungen“."""
    heute = timezone.localdate()
    ruf = sende(
        vorstand,
        "post",
        f"{b}entries/calls/",
        {
            "title": "Kreisvergleichsschießen",
            "organizer": "Kreisverband Musterland e. V.",
            "organizer_email": "meldung@kreis-musterland.example",
            "date": (heute + datetime.timedelta(days=60)).isoformat(),
            "deadline": (heute + datetime.timedelta(days=40)).isoformat(),
            "location": "Beispielhausen",
            "template": "mannschaften",
        },
    )
    if not ruf:
        return
    nr, block = ruf["id"], ruf["blocks"][0]["id"]
    sende(
        vorstand,
        "patch",
        f"{b}entries/calls/{nr}/blocks/{block}/",
        {
            "settings": {
                "min_teams": 1,
                "max_teams": 2,
                "min_size": 1,
                "max_size": 5,
                "substitutes": 1,
                "positions": ["Mannschaftsführer"],
            }
        },
    )
    meldung = sende(vorstand, "post", f"{b}entries/calls/{nr}/entry/teams/", {"block": block})
    if not meldung:
        return
    sende(
        vorstand,
        "post",
        f"{b}entries/calls/{nr}/entry/persons/",
        {
            "block": block,
            "team": meldung["teams"][0]["id"],
            "membership": access.membership_id,
            "position": "Mannschaftsführer",
        },
    )
    sende(vorstand, "post", f"{b}entries/calls/{nr}/entry/submit/", {"channel": "brief"})


def _wettbewerbe(club, access) -> None:
    """Das Mitglied startet im jüngsten abgeschlossenen Wettbewerb, trägt einen Titel mit
    Wanderpokal und hat beim laufenden Vogelschießen ein Pfand geschossen; die Webseite zeigt
    Ergebnisse. Wie ``webseite_pruefverein.ergebnisse`` unmittelbar in der Datenbank: Ein
    festgeschriebener Wettbewerb nimmt über die Schnittstelle keine Starter mehr an."""
    from decimal import Decimal

    from competitions.models import (
        AwardGrant,
        Competition,
        Prize,
        Score,
        Starter,
        Trophy,
    )
    from core.tenancy import rls_bypass
    from website.models import Website

    with rls_bypass():
        mitglied = access.membership
        name = f"{mitglied.person.first_name} {mitglied.person.last_name}"
        fertig = (
            Competition.objects.filter(organization=club, status=Competition.Status.FINAL)
            .order_by("-date")
            .first()
        )
        starter = Starter.objects.create(
            organization=club, competition=fertig, membership=mitglied, name=name
        )
        Score.objects.create(
            organization=club,
            scoring=fertig.scorings.order_by("sort_order", "pk").first(),
            starter=starter,
            value=Decimal(100),
        )
        pokal = Trophy.objects.create(organization=club, name="Korpspokal", description="Silber")
        AwardGrant.objects.create(
            organization=club,
            competition=fertig,
            series=fertig.series,
            year=fertig.date.year,
            title="Korpspokalsieger",
            membership=mitglied,
            name=name,
            trophy=pokal,
        )
        vogel = Competition.objects.create(
            organization=club,
            title="Vogelschießen",
            form=Competition.Form.BIRD,
            date=timezone.localdate(),
            status=Competition.Status.RUNNING,
            website=Competition.Website.LIVE,
            website_depth=Competition.WebsiteDepth.ALL,
        )
        schuetze = Starter.objects.create(
            organization=club, competition=vogel, membership=mitglied, name=name
        )
        Prize.objects.create(
            organization=club,
            competition=vogel,
            name="Kopf",
            award="Orden",
            winner=schuetze,
            shot_number=12,
            fallen_at=timezone.now(),
        )
        Prize.objects.create(organization=club, competition=vogel, name="Rumpf")
        seite = Website.objects.filter(organization=club).first()
        if seite is None:
            seite = Website(organization=club, public_key=Website.new_key())
        seite.blocks = {**(seite.blocks or {}), "results": True}
        seite.save()


def _bescheinigung() -> bytes:
    import io

    from reportlab.pdfgen import canvas

    puffer = io.BytesIO()
    seite = canvas.Canvas(puffer)
    for nr, zeile in enumerate(
        ("Universität Musterstadt", "Immatrikulationsbescheinigung", "Wintersemester")
    ):
        seite.drawString(50, 800 - 20 * nr, zeile)
    seite.save()
    return puffer.getvalue()


def _beitragsnachweis(sende, vorstand, mitglied, b, p, access) -> None:
    """Ermäßigung mit Nachweis: Das Mitglied reicht für das offene Jahr eine Bescheinigung ein."""
    from django.core.files.uploadedfile import SimpleUploadedFile

    rabatt = sende(
        vorstand,
        "post",
        f"{b}fee-proofs/discounts/",
        {"name": "Studierende", "discount_percent": "50"},
    )
    if not rabatt:
        return
    sende(
        vorstand,
        "post",
        f"{b}members/{access.membership_id}/fee-discounts/",
        {"discount": rabatt["id"], "valid_from": "2015-01-01"},
    )
    stand = sende(mitglied, "get", f"{p}fee-proofs/") or {"states": []}
    for jahr in [zeile["year"] for zeile in stand["states"]][:1]:
        sende(
            mitglied,
            "post",
            f"{p}fee-proofs/",
            {
                "discount": rabatt["id"],
                "year": jahr,
                "file": SimpleUploadedFile(
                    "bescheinigung.pdf", _bescheinigung(), content_type="application/pdf"
                ),
            },
            multipart=True,
        )


MEHR_RECHTE = ["todos.edit", "bookings.edit", "meetings.edit", "events.edit", "training.edit"]


def fuelle_untereinheit(club, vorstand: Client, access) -> None:
    """Die Untereinheit des Majors (Jägerkorps) so füllen, dass die Verwaltung der
    Untereinheit in der App jede Liste zeigt: Der Vorstand gibt der Rolle die Rechte für
    Aufgaben, Belegung, Versammlungen und Training, der Major legt Aufgabe, Termin mit
    Rückmeldung, Versammlung und ein Training mit offenem Einchecken an."""
    from members.models import DepartmentRoleHolder

    heute = timezone.localdate()
    fehler: list[str] = []

    def sende(client, methode, pfad, daten=None, erwartet=(200, 201, 204)):
        art = {} if methode == "get" else {"content_type": JSON}
        antwort = getattr(client, methode)(pfad, daten, **art)
        if antwort.status_code not in erwartet:
            fehler.append(f"{methode} {pfad}: {antwort.status_code} {antwort.content[:200]!r}")
            return None
        return antwort.json() if antwort.content else None

    def in_tagen(tage: int, stunde: int = 19) -> str:
        tag = heute + datetime.timedelta(days=tage)
        return timezone.make_aware(
            datetime.datetime.combine(tag, datetime.time(stunde))
        ).isoformat()

    amt = DepartmentRoleHolder.objects.select_related("role").get(
        membership_id=access.membership_id, role__name="Major"
    )
    b = f"/api/orgs/{club.pk}/"
    rolle = sende(vorstand, "get", f"{b}department-roles/{amt.role_id}/")
    if rolle:
        sende(
            vorstand,
            "patch",
            f"{b}department-roles/{amt.role_id}/",
            {
                "version": rolle["version"],
                "permissions": sorted({*rolle["permissions"], *MEHR_RECHTE}),
            },
        )
    major = Client()
    major.force_login(access.user)
    d = f"/api/depts/{amt.role.department_id}/"
    sende(
        major,
        "post",
        f"{d}todos/",
        {
            "title": "Korpsfahne reinigen lassen",
            "due_date": (heute + datetime.timedelta(days=9)).isoformat(),
        },
    )
    termin = sende(
        major,
        "post",
        f"{d}events/",
        {
            "title": "Korpsabend",
            "starts_at": in_tagen(12),
            "ends_at": in_tagen(12, 22),
            "location": "Vereinsheim",
            "rsvp_enabled": True,
            "rsvp_deadline": in_tagen(10),
            "rsvp_capacity": 30,
            "rsvp_guests": True,
            "rsvp_maybe": True,
            "rsvp_note": True,
            "rsvp_note_question": "Was bringst du mit?",
        },
    )
    if termin:
        offen = (sende(major, "get", f"{d}events/{termin['id']}/responses/") or {}).get("open")
        if offen:
            sende(
                major,
                "put",
                f"{d}events/{termin['id']}/responses/",
                {
                    "membership_id": offen[0]["membership_id"],
                    "status": "yes",
                    "guests": 1,
                    "note": "Salat",
                },
            )
    arten = sende(major, "get", f"{d}meetings/kinds/") or []
    if not arten:
        art = sende(major, "post", f"{d}meetings/kinds/", {"name": "Korpsversammlung"})
        arten = [art] if art else []
    if arten:
        sende(
            major,
            "post",
            f"{d}meetings/",
            {
                "kind": arten[0]["id"],
                "starts_at": in_tagen(40),
                "ends_at": in_tagen(40, 22),
                "location": "Vereinsheim",
            },
        )
    # Punktekarte des Mitglieds (Modul Punktekarten): das Training unten stempelt sie
    club.enabled_modules = sorted({*(club.enabled_modules or []), "punchcards"})
    club.save(update_fields=["enabled_modules"])
    kartenart = sende(
        vorstand,
        "post",
        f"{b}punch-cards/types/",
        {"name": "Zehnerkarte Schießstand", "price": "45", "units": 10, "valid_months": 12},
    )
    if kartenart:
        sende(
            vorstand,
            "post",
            f"{b}punch-cards/",
            {"type": kartenart["id"], "membership": access.membership_id, "payment": "free"},
        )
    # Verzehrkonto (Modul Verzehrkonto): zwei Pils am Fest, abgerechnet; danach eine Bratwurst
    # offen, damit die App offene Striche und eine Rechnung zeigt
    club.enabled_modules = sorted({*(club.enabled_modules or []), "tabs"})
    club.save(update_fields=["enabled_modules"])
    pils = sende(vorstand, "post", f"{b}tabs/items/", {"name": "Pils 0,3 l", "price": "2.20"})
    wurst = sende(
        vorstand, "post", f"{b}tabs/items/", {"name": "Bratwurst", "price": "3.50", "vat_rate": "7"}
    )
    if pils and wurst:
        fest = sende(
            vorstand,
            "post",
            f"{b}events/",
            {"title": "Sommerfest", "starts_at": in_tagen(0, 15), "ends_at": in_tagen(0, 23)},
        )
        sende(
            vorstand,
            "post",
            f"{b}tabs/entries/",
            {"membership": access.membership_id, "lines": [{"item": pils["id"], "quantity": 2}]},
        )
        sende(vorstand, "post", f"{b}tabs/settle/", {"members": [access.membership_id]})
        sende(
            vorstand,
            "post",
            f"{b}tabs/entries/",
            {
                "membership": access.membership_id,
                "lines": [{"item": wurst["id"], "quantity": 1}],
                "event": fest["id"] if fest else None,
            },
        )
    # Training der Untereinheit heute: Der Major hakt sich an und öffnet das Einchecken; im
    # Mitgliederbereich erscheint es unter „Einchecken“ und in „Anwesenheit erfassen“
    einheit = sende(
        major,
        "post",
        f"{d}training/",
        {
            "date": heute.isoformat(),
            "title": "Korpstraining",
            "kind": "training",
            "starts_at": "19:00",
            "ends_at": "21:00",
        },
    )
    if einheit:
        sende(
            major,
            "post",
            f"{d}training/{einheit['id']}/attendance/",
            {"membership": access.membership_id, "present": True},
        )
        sende(major, "post", f"{d}training/{einheit['id']}/checkin/", {"open": True})
    # Schießnachweis mit eigener Waffe, vom Vorstand eingetragen
    sende(
        vorstand,
        "post",
        f"{b}members/{access.membership_id}/shooting-log/",
        {
            "date": heute.isoformat(),
            "discipline": "KK-Pistole",
            "weapon_class": "short",
            "caliber": ".22 lfB",
            "place": "Schießstand am Schützenhaus",
            "permit_required": True,
            "own_weapon": True,
        },
    )
    # Übungsleiter einer Gruppe (Meine Gruppen, Trainings ohne Recht leiten)
    from training.models import TrainingGroup

    gruppe = TrainingGroup.objects.filter(organization=club, name="Jugend Luftgewehr").first()
    if gruppe is not None:
        sende(
            vorstand,
            "post",
            f"{b}training/groups/{gruppe.pk}/members/",
            {"membership": access.membership_id, "role": "leader"},
        )
    assert not fehler, "\n".join(fehler)


def _fahrten(club, access) -> None:
    """Fahrgemeinschaft zum nächsten Termin des Vereins: Ein anderes Mitglied fährt, das
    Prüfmitglied fährt mit, ein drittes sucht eine Mitfahrt."""
    from core.tenancy import rls_bypass
    from events.models import Event, Ride, RidePassenger, RideRequest
    from members.models import Membership

    with rls_bypass():
        club.enabled_modules = sorted({*club.enabled_modules, "rides"})
        club.save(update_fields=["enabled_modules"])
        termin = (
            Event.objects.filter(
                organization=club, starts_at__gt=timezone.now(), is_cancelled=False
            )
            .exclude(repeat__in=["weekly", "monthly", "yearly"])
            .order_by("starts_at")
            .first()
        )
        andere = list(
            Membership.objects.filter(organization=club).exclude(pk=access.membership_id)[:2]
        )
        if termin is None or len(andere) < 2:
            return
        tag = timezone.localdate(termin.starts_at)
        fahrt = Ride.objects.create(
            organization=club,
            event=termin,
            date=tag,
            driver=andere[0],
            seats=3,
            meeting_point="Parkplatz am Vereinsheim",
            departs_at=datetime.time(17, 30),
            note="Rückfahrt gegen 23 Uhr",
        )
        RidePassenger.objects.create(organization=club, ride=fahrt, membership=access.membership)
        RideRequest.objects.create(
            organization=club,
            event=termin,
            date=tag,
            membership=andere[1],
            place="Nordstadt",
            note="Mit Rollstuhl",
        )


def _mannschaft(club, access) -> None:
    """Das Prüfmitglied trainiert eine Mannschaft: ein Spiel in drei Tagen mit Treffpunkt,
    laufender Abfrage, Zu- und Absagen, bekanntgegebener Aufstellung und einem Spieler ohne
    Spielberechtigung (Modul „teams“)."""
    from core.tenancy import rls_bypass
    from members.models import Membership
    from qualifications.models import QualificationType
    from teams import matches
    from teams.models import MatchReply, MatchSquad, Team, TeamMember

    with rls_bypass():
        club.enabled_modules = sorted({*club.enabled_modules, "teams"})
        club.save(update_fields=["enabled_modules"])
        andere = list(
            Membership.objects.filter(organization=club).exclude(pk=access.membership_id)[:3]
        )
        if len(andere) < 3:
            return
        heute = timezone.localdate()
        pass_kind = QualificationType.objects.create(organization=club, name="Spielerpass")
        team = Team.objects.create(
            organization=club,
            name="Luftgewehr Jugend",
            short_name="LG J",
            sport="Sportschießen",
            league="Kreisliga",
            season_start=heute - datetime.timedelta(days=60),
            season_end=heute + datetime.timedelta(days=300),
            min_players=3,
            pass_kind=pass_kind,
            birth_year_from=2008,
            birth_year_to=2012,
        )
        TeamMember.objects.create(
            organization=club, team=team, membership=access.membership, role="coach"
        )
        for nr, m in enumerate(andere, start=1):
            TeamMember.objects.create(
                organization=club, team=team, membership=m, number=str(nr), position="Stand"
            )
        tag = heute + datetime.timedelta(days=3)
        spiel = matches.create_match(
            team,
            None,
            {
                "opponent": "SV Beispielhausen",
                "venue": "away",
                "kind": "league",
                "number": "R3-12",
                "starts_at": f"{tag.isoformat()}T18:00",
                "location": "Schützenhaus Beispielhausen",
                "address": "Am Stand 1, 12345 Beispielhausen",
                "meeting_at": "17:00",
                "meeting_point": "Parkplatz am Vereinsheim",
                "note": "Ausweis mitbringen",
            },
        )
        spiel.asked_at = timezone.now()
        spiel.save(update_fields=["asked_at"])
        MatchReply.objects.create(
            organization=club, match=spiel, membership=andere[0], answer="yes", note="komme später"
        )
        MatchReply.objects.create(
            organization=club, match=spiel, membership=andere[1], answer="no", by="guardian"
        )
        MatchReply.objects.create(
            organization=club,
            match=spiel,
            membership=access.membership,
            answer="yes",
            note="fahre selbst",
        )
        MatchSquad.objects.create(
            organization=club,
            match=spiel,
            membership=andere[0],
            starting=True,
            number="1",
            position="Stand",
        )
        MatchSquad.objects.create(
            organization=club, match=spiel, membership=andere[2], status="reserve"
        )
        spiel.squad_sent_at = timezone.now()
        spiel.save(update_fields=["squad_sent_at"])
        # Laufende Verfügbarkeitsabfrage mit zwei Terminen und Antworten
        from teams import polls

        abfrage = polls.create_poll(
            team,
            None,
            {
                "title": "Hallenturnier",
                "note": "Bitte bis Freitag antworten",
                "deadline": f"{(heute + datetime.timedelta(days=5)).isoformat()}T20:00",
                "options": [
                    {"starts_at": f"{(heute + datetime.timedelta(days=10)).isoformat()}T10:00"},
                    {
                        "starts_at": f"{(heute + datetime.timedelta(days=17)).isoformat()}T10:00",
                        "label": "Ausweichtermin",
                    },
                ],
                "notify": False,
            },
        )
        erster, zweiter = abfrage.options.order_by("starts_at")
        polls.set_answers(
            abfrage, andere[0].pk, {str(erster.pk): "yes", str(zweiter.pk): "no"}, by="self"
        )
        polls.set_answers(abfrage, access.membership_id, {str(erster.pk): "maybe"}, by="self")
        # Spieler des Spiels: ein laufendes Spiel mit offener Abstimmung (eigene Stimme als
        # Trainer) und ein Spiel von letzter Woche mit Ergebnis der Abstimmung
        from teams.models import MatchVote

        Team.objects.filter(pk=team.pk).update(player_vote=True)
        jetzt = timezone.localtime()
        for tage, stunden, stimmen in (
            (0, 1, [(andere[0], andere[2]), (access.membership, andere[0])]),
            (5, 0, [(andere[1], andere[0]), (andere[2], andere[0])]),
        ):
            anpfiff = jetzt - datetime.timedelta(days=tage, hours=stunden)
            gespielt = matches.create_match(
                team,
                None,
                {
                    "opponent": "TV Beispieldorf",
                    "venue": "home",
                    "kind": "friendly",
                    "starts_at": (jetzt + datetime.timedelta(days=1)).strftime("%Y-%m-%dT%H:%M"),
                    "location": "Schützenhaus Musterstadt",
                },
            )
            gespielt.event.starts_at = anpfiff
            gespielt.event.ends_at = anpfiff + datetime.timedelta(hours=2)
            gespielt.event.save(update_fields=["starts_at", "ends_at"])
            for wer, wen in stimmen:
                MatchVote.objects.create(organization=club, match=gespielt, voter=wer, player=wen)


def _musik(club, access) -> None:
    """Das Mitglied spielt Tenorhorn: Marschbuch mit eigener Stimme, ein Auftritt in drei
    Wochen mit Programm (Stück und Pause) und eine gemeldete Abwesenheit. Unmittelbar in der
    Datenbank wie in ``test_music_score_folders``: Noten sind hochgeladene Dokumente."""
    from django.core.files.base import ContentFile

    from core.tenancy import rls_bypass
    from documents.models import Document, DocumentVersion, Folder
    from events.models import Event
    from music.models import (
        Arrangement,
        Assignment,
        Musician,
        MusicianAbsence,
        Performance,
        Piece,
        Position,
        ProgramEntry,
        ScoreDocument,
        ScoreFolder,
        ScoreFolderItem,
        ScorePart,
        Skill,
    )

    pdf = b"%PDF-1.4\n%Musterseite\n"
    jetzt = timezone.now()
    with rls_bypass():
        musiker = Musician.objects.create(organization=club, membership=access.membership)
        Skill.objects.create(
            organization=club, musician=musiker, instrument="Tenorhorn", primary=True
        )
        noten = Folder.objects.create(
            organization=club, name="Noten", visibility="members", public_key=Folder.new_key()
        )
        fassungen = []
        for titel, komponist in (("Alte Kameraden", "Carl Teike"), ("Florentiner Marsch", "")):
            stueck = Piece.objects.create(organization=club, title=titel, composer=komponist)
            fassung = Arrangement.objects.create(
                organization=club, piece=stueck, name=f"{titel} (Blasorchester)"
            )
            stimme = ScorePart.objects.create(
                organization=club,
                arrangement=fassung,
                instrument="Tenorhorn",
                paper_format="march",
            )
            dokument = Document.objects.create(
                organization=club, folder=noten, title=f"{titel} Tenorhorn"
            )
            DocumentVersion.objects.create(
                organization=club,
                document=dokument,
                name=f"{titel}.pdf",
                size=len(pdf),
                content_type="application/pdf",
                file=ContentFile(pdf, name=f"{titel}.pdf"),
            )
            ScoreDocument.objects.create(
                organization=club, arrangement=fassung, part=stimme, document=dokument
            )
            fassungen.append(fassung)
        buch = ScoreFolder.objects.create(
            organization=club, name="Marschbuch", kind="marchbook", note="Blaue Mappe"
        )
        for nr, fassung in enumerate(fassungen, start=1):
            ScoreFolderItem.objects.create(
                organization=club,
                folder=buch,
                arrangement=fassung,
                position=nr,
                number=str(11 + nr),
            )
        termin = Event.objects.create(
            organization=club,
            title="Platzkonzert",
            starts_at=jetzt + datetime.timedelta(days=21),
            ends_at=jetzt + datetime.timedelta(days=21, hours=2),
            location="Marktplatz Musterstadt",
        )
        auftritt = Performance.objects.create(organization=club, event=termin)
        platz = Position.objects.create(
            organization=club, performance=auftritt, instrument="Tenorhorn"
        )
        Assignment.objects.create(
            organization=club,
            performance=auftritt,
            position=platz,
            musician=musiker,
            status="accepted",
        )
        ProgramEntry.objects.create(
            organization=club,
            performance=auftritt,
            arrangement=fassungen[0],
            position=1,
            note="Auftakt",
        )
        ProgramEntry.objects.create(
            organization=club, performance=auftritt, position=2, kind="pause", note="Pause"
        )
        MusicianAbsence.objects.create(
            organization=club,
            musician=musiker,
            starts_at=jetzt + datetime.timedelta(days=40),
            ends_at=jetzt + datetime.timedelta(days=47),
        )


def fuelle_leitung(club):
    """Eine Honorarkraft ohne Mitgliedschaft, die alles leitet, was die Apps zeigen: Gruppe mit
    Training heute, Mannschaft, Kurs mit Anwesenheit und eine Helferschicht."""
    from access.models import Employment
    from accounts.models import User
    from core.tenancy import rls_bypass
    from events.models import Event
    from helpers.models import Duty, HelperPlan, Shift, ShiftAssignment
    from registrations.models import (
        CourseLeader,
        Participant,
        PriceOption,
        Registration,
        RegistrationSetup,
    )
    from teams.models import Team, TeamMember
    from training.models import GroupMember, SessionLeader, TrainingGroup, TrainingSession

    heute = timezone.localdate()
    beginn = timezone.make_aware(
        datetime.datetime.combine(heute - datetime.timedelta(days=7), datetime.time(18))
    )
    with rls_bypass():
        an = {"staff", "training", "teams", "registrations", "helpers"}
        club.enabled_modules = sorted({*club.enabled_modules, *an})
        club.save(update_fields=["enabled_modules"])
        user = User.objects.create_user("petra.beispiel@example.org", "Test-Passwort-123")
        petra = Employment.objects.create(
            organization=club,
            user=user,
            first_name="Petra",
            last_name="Beispiel",
            activity="Übungsleiterin",
            kind=Employment.Kind.FEE,
            valid_from=heute - datetime.timedelta(days=90),
        )
        gemeinsam = {"organization": club, "employment": petra}
        gruppe = TrainingGroup.objects.create(
            organization=club,
            name="Rückenkurs",
            weekday=heute.weekday(),
            starts_at=datetime.time(18),
            ends_at=datetime.time(19, 30),
            location="Turnhalle",
            season_start=heute - datetime.timedelta(days=30),
            season_end=heute + datetime.timedelta(days=90),
        )
        GroupMember.objects.create(group=gruppe, role="leader", **gemeinsam)
        training = TrainingSession.objects.create(
            organization=club,
            group=gruppe,
            date=heute,
            starts_at=datetime.time(18),
            ends_at=datetime.time(19, 30),
            title="Rückenkurs",
            kind="training",
            location="Turnhalle",
        )
        SessionLeader.objects.create(session=training, **gemeinsam)
        team = Team.objects.filter(organization=club).order_by("pk").first()
        if team is not None:
            TeamMember.objects.create(team=team, role="assistant", **gemeinsam)
        kurs = Event.objects.create(
            organization=club,
            title="Yoga am Abend",
            starts_at=beginn,
            ends_at=beginn + datetime.timedelta(hours=1),
            location="Vereinsheim",
            repeat="weekly",
            repeat_until=heute + datetime.timedelta(days=60),
        )
        setup = RegistrationSetup.objects.create(organization=club, event=kurs, closes_at=beginn)
        CourseLeader.objects.create(setup=setup, **gemeinsam)
        preis = PriceOption.objects.create(organization=club, setup=setup, name="Teilnahme")
        anmeldung = Registration.objects.create(
            organization=club,
            setup=setup,
            year=beginn.year,
            number=9001,
            name="Gerd Gast",
            email="gast@example.org",
        )
        Participant.objects.create(
            organization=club,
            registration=anmeldung,
            name="Gerd Gast",
            amount=0,
            price=preis,
            attended=[beginn.date().isoformat()],
        )
        plan = HelperPlan.objects.create(
            organization=club, title="Sommerfest", status=HelperPlan.Status.PUBLISHED
        )
        dienst = Duty.objects.create(
            organization=club, plan=plan, name="Theke", location="Festzelt"
        )
        schicht = Shift.objects.create(
            organization=club,
            duty=dienst,
            starts_at=beginn + datetime.timedelta(days=20),
            ends_at=beginn + datetime.timedelta(days=20, hours=4),
            needed=2,
        )
        ShiftAssignment.objects.create(shift=schicht, **gemeinsam)
    return petra
