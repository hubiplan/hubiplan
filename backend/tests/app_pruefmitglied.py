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
    assert not fehler, "\n".join(fehler)
