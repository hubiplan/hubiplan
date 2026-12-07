"""Füllt den Demoverein so, dass die Antworten des Bereichs Finanzen jedes Feld zeigen.

Alles geht über die Schnittstelle, wie es die Web-Oberfläche täte: Festschreibung, Buchungen
mit Partner, Zweckbindung, Beleg, Split und Storno, Anlagen, Rücklage, Veranstaltung mit Plan,
Kassenprüfung bis zum Abschluss, Quittungen mit Unterschrift, Barzahlung einer Rechnung und
der Freistellungsbescheid. Nur das Kassenprüferrecht und die Frist des Zugangs setzt der Füller
direkt, weil dafür ein zweites Konto nötig ist, und das Alter eines Belegs.
"""

from __future__ import annotations

import datetime

from django.test import Client
from django.utils import timezone

from .feldabgleich_mitglieder import _foto

JSON = "application/json"


def fuelle(client: Client, club) -> None:
    basis = f"/api/orgs/{club.pk}/"
    heute = timezone.localdate()
    jahr = heute.year

    def sende(methode: str, pfad: str, daten=None, erwartet=(200, 201), **mehr):
        art = (
            {} if mehr.get("format") == "multipart" or methode == "get" else {"content_type": JSON}
        )
        antwort = getattr(client, methode)(basis + pfad, daten, **art)
        assert antwort.status_code in erwartet, (pfad, antwort.status_code, antwort.content[:300])
        return antwort.json() if antwort.content else None

    konten = sende("get", "finance/accounts/")
    giro = next(k for k in konten if k["kind"] == "bank")
    kategorien = sende("get", "finance/categories/")
    ausgabe = next(k for k in kategorien if k["kind"] == "expense")
    ausgabe2 = [k for k in kategorien if k["kind"] == "expense"][1]
    projekte = sende("get", "finance/projects/")

    # Steuernummer für die Datei an Mein ELSTER (erfunden)
    club.vat_tax_number = "133/8150/8159"
    club.vat_state = "NW"
    club.save(update_fields=["vat_tax_number", "vat_state"])
    # Festschreibung bis Ende des Vormonats
    sende(
        "patch",
        "finance/settings/",
        {"locked_until": (heute.replace(day=1) - datetime.timedelta(days=1)).isoformat()},
    )
    # Geschäftspartner und Zweckbindung an einer Buchung, dazu ein Beleg
    partner = sende("post", "billing/partners/", {"details": {"name": "Musterdruck GmbH"}})
    zweck = sende("post", "finance/earmarks/", {"name": "Jugendarbeit"})
    buchung = sende(
        "post",
        "finance/bookings/",
        {
            "date": heute.isoformat(),
            "kind": "expense",
            "amount": "120.00",
            "account": giro["id"],
            "category": ausgabe["id"],
            "text": "Festschrift",
            "partner": partner and partner["id"],
            "earmark": zweck and zweck["id"],
        },
    )
    # Zuschuss mit Auszahlung, damit Buchungen grant und grant_name zeigen
    if "grants" not in club.enabled_modules:
        club.enabled_modules = [*club.enabled_modules, "grants"]
        club.save(update_fields=["enabled_modules"])
    zuschuss = sende(
        "post",
        "finance/grants/",
        {
            "name": "Flutlicht",
            "funder": "Stadt Musterstadt",
            "status": "granted",
            "amount_granted": "5000.00",
        },
    )
    if zuschuss:
        sende(
            "post",
            "finance/bookings/",
            {
                "date": heute.isoformat(),
                "kind": "expense",
                "amount": "80.00",
                "account": giro["id"],
                "category": ausgabe["id"],
                "text": "Leuchtmittel aus dem Zuschuss",
                "grant": zuschuss["id"],
            },
        )
    if buchung:
        sende(
            "post",
            f"finance/bookings/{buchung['id']}/receipts/",
            {"file": _foto()},
            format="multipart",
        )
        # Ein zweiter Beleg vom Vortag ist falsch: Er wird nur ausgeblendet, nicht gelöscht
        from finance.models import Receipt

        beleg = sende(
            "post",
            f"finance/bookings/{buchung['id']}/receipts/",
            {"file": _foto()},
            format="multipart",
        )
        Receipt.objects.filter(pk=beleg["id"]).update(
            created_at=timezone.now() - datetime.timedelta(days=1)
        )
        sende(
            "delete",
            f"finance/receipts/{beleg['id']}/",
            {"reason": "falsche Datei, richtiger Beleg folgt"},
            erwartet=(200, 204),
        )
        # Splitbuchung
        sende(
            "post",
            f"finance/bookings/{buchung['id']}/split/",
            {
                "parts": [
                    {"category": ausgabe["id"], "amount": "100.00", "text": "Druck"},
                    {"category": ausgabe2["id"], "amount": "20.00", "text": "Versand"},
                ]
            },
        )
    # Vorgemerkte Buchung (Datum in der Zukunft), Honorar mit Künstlersozialabgabe und
    # eine Ehrenamtspauschale über dem Freibetrag
    mitglied = sende("get", "members/?page=1")["results"][0]["id"]
    for mehr in (
        {"date": (heute + datetime.timedelta(days=5)).isoformat(), "text": "Miete Festzelt"},
        {"text": "Honorar Tanzkapelle", "artist_fee": True, "counterparty": "Kapelle Beispiel"},
        {
            "text": "Aufwand Platzwart",
            "allowance": "volunteer",
            "membership": mitglied,
            "amount": "1000.00",
        },
    ):
        sende(
            "post",
            "finance/bookings/",
            {
                "date": heute.isoformat(),
                "kind": "expense",
                "account": giro["id"],
                "category": ausgabe["id"],
                "amount": "300.00",
                **mehr,
            },
        )
    # Ausgabe in einer Kategorie ohne Haushaltsansatz; der Plan des Folgejahrs übernimmt den
    # Plan dieses Jahres
    neu = sende("post", "finance/categories/", {"name": "Sonderausgaben", "kind": "expense"})
    if neu:
        sende(
            "post",
            "finance/bookings/",
            {
                "date": heute.isoformat(),
                "kind": "expense",
                "amount": "75.00",
                "account": giro["id"],
                "category": neu["id"],
                "text": "Kranz",
            },
        )
        sende(
            "post",
            "finance/bookings/",
            {
                "date": heute.isoformat(),
                "kind": "expense",
                "amount": "40.00",
                "account": giro["id"],
                "category": neu["id"],
                "department": sende("get", "departments/")[0]["id"],
                "text": "Blumen",
            },
        )
    sende("post", f"finance/budget/copy/?jahr={jahr + 1}", {"source": "plan"})
    # Eine gelöschte Buchung hinterlässt eine Lücke in den Nummern
    weg = sende(
        "post",
        "finance/bookings/",
        {
            "date": heute.isoformat(),
            "kind": "expense",
            "amount": "1.00",
            "account": giro["id"],
            "category": ausgabe["id"],
            "text": "Tippfehler",
        },
    )
    # Storno
    falsch = sende(
        "post",
        "finance/bookings/",
        {
            "date": heute.isoformat(),
            "kind": "expense",
            "amount": "15.00",
            "account": giro["id"],
            "category": ausgabe["id"],
            "text": "doppelt erfasst",
        },
    )
    if falsch:
        sende("post", f"finance/bookings/{falsch['id']}/storno/", {"reason": "doppelt erfasst"})
    if weg:
        sende("delete", f"finance/bookings/{weg['id']}/", erwartet=(200, 204))

    # Anlagen: eine aus einer Buchung mit Gegenstand aus dem Inventar, eine schon abgegangene
    kauf = sende(
        "post",
        "finance/bookings/",
        {
            "date": heute.isoformat(),
            "kind": "expense",
            "amount": "4800.00",
            "account": giro["id"],
            "category": ausgabe["id"],
            "text": "Schießstand-Elektronik",
        },
    )
    inventar = sende("get", "finance/assets/materials/")
    sende(
        "post",
        "finance/assets/",
        {
            "name": "Schießstand-Elektronik",
            "acquired_on": heute.isoformat(),
            "cost": "4800.00",
            "net_cost": "4033.61",
            "tax_area": "purpose",
            "method": "linear",
            "useful_life": 8,
            "booking": kauf and kauf["id"],
            "material_item": inventar[0]["id"] if inventar else None,
        },
    )
    sende(
        "post",
        "finance/assets/",
        {
            "name": "Alter Rasenmäher",
            "acquired_on": f"{jahr - 4}-03-01",
            "cost": "900.00",
            "tax_area": "ideal",
            "method": "linear",
            "useful_life": 5,
            "disposal": "sold",
            "disposed_on": heute.isoformat(),
        },
    )
    # Rücklage mit Zuführung
    ruecklage = sende(
        "post",
        "finance/reserves/",
        {"name": "Dach Schützenhaus", "kind": "purpose", "purpose": "Neues Dach 2028"},
    )
    if ruecklage:
        sende(
            "post",
            f"finance/reserves/{ruecklage['id']}/movements/",
            {"direction": "add", "date": heute.isoformat(), "amount": "2000.00", "note": ""},
        )
    # Veranstaltung mit Plan und Untereinheit
    if projekte:
        sende(
            "patch",
            f"finance/projects/{projekte[0]['id']}/",
            {"plan_income": "13000.00", "plan_expense": "12500.00"},
        )
        einheiten = sende("get", "departments/")
        sende(
            "post",
            "finance/projects/",
            {
                "name": "Zugfahrt",
                "department": einheiten[0]["id"],
                "starts_on": heute.isoformat(),
                "ends_on": heute.isoformat(),
            },
        )
        termine = sende("get", f"finance/projects/{projekte[0]['id']}/event-candidates/")
        if termine:
            sende(
                "post",
                f"finance/projects/{projekte[0]['id']}/link-events/",
                {"events": [termine[0]["id"]]},
            )
    # Kassenprüfung mit Frist, Versammlung und Stichproben
    versammlungen = sende("get", "finance/audits/meetings/")
    pruefung = sende(
        "post",
        "finance/audits/",
        {
            "year": jahr,
            "auditors": "Petra Prüfer, Karl Kasse",
            "due_on": (heute + datetime.timedelta(days=30)).isoformat(),
            "meeting": versammlungen[0]["id"] if versammlungen else None,
        },
    )
    if pruefung:
        # alle Buchungen in die Stichprobe, damit das Ergebnis nicht vom Zufall abhängt
        for _runde in range(6):
            sende("post", f"finance/audits/{pruefung['id']}/draw/", {"count": 50}, (200, 400))
        _pruefe(club, basis, pruefung["id"])
    # Quittungen: eine abgeschlossen und verschickt, eine storniert, ein Entwurf
    kasse = next((k for k in konten if k["kind"] == "cash"), None)
    einnahme = next(k for k in kategorien if k["kind"] == "income")
    form = {"width": 300, "height": 100, "strokes": [[[10, 10], [80, 60], [150, 20]]]}

    def quittung(**mehr):
        return sende(
            "post",
            "finance/cash-receipts/",
            {
                "direction": "in",
                "counterparty_name": "Erika Muster",
                "counterparty_address": "Musterweg 1, 12345 Musterstadt",
                "membership": None,
                "email": "erika.muster@example.org",
                "amount": "25.00",
                "account": kasse["id"],
                "category": einnahme["id"],
                "purpose": "Standgebühr",
                "date": heute.isoformat(),
                **mehr,
            },
        )

    def abschliessen(q, schluessel):
        for rolle in ("treasurer", "counterparty"):
            sende("put", f"finance/cash-receipts/{q['id']}/signatures/{rolle}/", form)
        return client.post(
            f"{basis}finance/cash-receipts/{q['id']}/finalize/",
            {"confirmed": True, "send": False},
            content_type=JSON,
            headers={"Idempotency-Key": schluessel},
        )

    fertig = quittung(
        membership=mitglied,
        project=projekte[0]["id"] if projekte else None,
        vat_rate="19",
        receipt_date=heute.isoformat(),
    )
    if fertig:
        antwort = abschliessen(fertig, "7b0c4a4e-1111-4c1e-9a55-000000000001")
        assert antwort.status_code == 200, antwort.content[:300]
        sende("post", f"finance/cash-receipts/{fertig['id']}/send/", {})
    storniert = quittung(purpose="Pfand")
    if storniert:
        abschliessen(storniert, "7b0c4a4e-1111-4c1e-9a55-000000000002")
        sende("post", f"finance/cash-receipts/{storniert['id']}/cancel/", {"reason": "Irrtum"})
    quittung(purpose="Spende Tombola")
    # Barzahlung einer offenen Rechnung
    rechnung = sende(
        "post",
        "billing/invoices/",
        {
            "recipient_kind": "member",
            "membership": mitglied,
            "lines": [{"text": "Leihgebühr Uniform", "amount": "10.00"}],
        },
    )
    if rechnung:
        sende("post", f"billing/invoices/{rechnung['id']}/finalize/", {})
    bar = rechnung and sende(
        "post",
        f"finance/cash-receipts/from-invoice/{rechnung['id']}/",
        {"account": kasse["id"]},
    )
    if bar:
        antwort = abschliessen(bar, "7b0c4a4e-1111-4c1e-9a55-000000000003")
        assert antwort.status_code == 200, antwort.content[:300]
    # Freistellungsbescheid: daraus folgt der Hinweis auf die nächste Steuererklärung
    spenden = sende("get", "finance/donation-settings/")
    sende(
        "put",
        "finance/donation-settings/",
        {
            **spenden,
            "enabled": True,
            "purposes": "Förderung des Schützenbrauchtums",
            "tax_office": "Finanzamt Musterstadt",
            "tax_number": "123/456/78901",
            "notice": "exemption",
            "notice_date": f"{jahr - 1}-03-01",
            "assessment_period": f"{jahr - 4} bis {jahr - 2}",
        },
    )


def _pruefe(club, basis: str, pk: int) -> None:
    """Die Schriftführerin prüft die Kasse: Sie darf die Kasse lesen, aber nicht führen."""
    from access.models import RoleAssignment
    from accounts.models import User
    from demodaten import korps

    pruefer = User.objects.get(email=korps.USERS[2][0])
    rolle = RoleAssignment.objects.active().filter(organization=club, user=pruefer).first().role
    rolle.permissions = sorted({*(rolle.permissions or []), "finance.view"})
    rolle.save(update_fields=["permissions"])
    client = Client()
    client.force_login(pruefer)
    # der Zugang ist befristet
    RoleAssignment.objects.active().filter(organization=club, user=pruefer).update(
        valid_until=timezone.localdate() + datetime.timedelta(days=90)
    )
    adresse = f"{basis}finance/audits/{pk}/"
    stand = client.get(adresse).json()
    schritte = [
        *[{"sample": s["id"], "result": "ok", "note": ""} for s in stand["samples"]],
        *[
            {"account": k["id"], "statement_balance": "100.00", "note": "Auszug fehlt"}
            for k in stand["accounts"]
        ],
    ]
    for daten in schritte:
        antwort = client.post(f"{adresse}check/", daten, content_type=JSON)
        assert antwort.status_code == 200, antwort.content[:300]
    punkte = {p["key"]: {"result": "ok", "note": ""} for p in stand["checks"]}
    antwort = client.patch(
        adresse, {"checks": punkte, "recommendation": "notes"}, content_type=JSON
    )
    assert antwort.status_code == 200, antwort.content[:300]
    antwort = client.post(f"{adresse}close/", {}, content_type=JSON)
    assert antwort.status_code == 200, antwort.content[:300]
