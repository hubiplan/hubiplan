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
    assert not fehler, "\n".join(fehler)


MEHR_RECHTE = ["todos.edit", "bookings.edit", "meetings.edit", "events.edit"]


def fuelle_untereinheit(club, vorstand: Client, access) -> None:
    """Die Untereinheit des Majors (Jägerkorps) so füllen, dass die Verwaltung der
    Untereinheit in der App jede Liste zeigt: Der Vorstand gibt der Rolle die Rechte für
    Aufgaben, Belegung und Versammlungen, der Major legt Aufgabe, Termin mit Rückmeldung und
    Versammlung an."""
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
    assert not fehler, "\n".join(fehler)
