"""Füllt den Demoverein für den Feldabgleich der Rechnungen (tests/feldabgleich.py).

Hier kommt dazu, was sonst kein Beispiel zeigt: Umsatzsteuer und Lastschrift in den
Einstellungen, eine Altersstufe, eine Mahnstufe, Arbeitsstunden, ein Haushalt mit Zahler, ein
festgeschriebener und verschickter Beitragslauf, Rechnungen an eine Untereinheit mit
Veranstaltung und Steuersatz, eine Zahlung, ein Storno, eine Mahnung, eine Anzahlungs- und
eine Schlussrechnung an einen Geschäftspartner, ein widerrufenes Mandat und zwei
Lastschriftläufe (gebucht und offen). Alles geht über die Schnittstelle, wie es die Kasse täte.
"""

from __future__ import annotations

import datetime
import uuid
from unittest import mock

from django.test import Client
from django.utils import timezone

JSON = "application/json"
GLAEUBIGER = "DE98ZZZ09999999999"
IBAN = "DE02120300000000202051"


def _partei(name: str) -> dict:
    return {
        "name": name,
        "street": "Musterstraße 1",
        "postcode": "12345",
        "city": "Musterstadt",
        "country": "DE",
        "email": "rechnung@example.org",
        "vat_id": "DE123456789",
        "tax_number": "",
        "contact": "Alex Beispiel",
        "phone": "+49 30 123456",
    }


def fuelle(vorstand: Client, club, access) -> None:
    b = f"/api/orgs/{club.pk}/"
    r = f"{b}billing/"
    heute = timezone.localdate()
    fehler: list[str] = []

    def sende(methode, pfad, daten=None, erwartet=(200, 201, 204), neu=False):
        art = {} if methode == "get" else {"content_type": JSON}
        kopf = {"HTTP_IDEMPOTENCY_KEY": str(uuid.uuid4())} if neu else {}
        antwort = getattr(vorstand, methode)(pfad, daten, **art, **kopf)
        if antwort.status_code not in erwartet:
            fehler.append(f"{methode} {pfad}: {antwort.status_code} {antwort.content[:300]!r}")
            return None
        return antwort.json() if antwort.content else None

    def tag(tage: int) -> str:
        return (heute + datetime.timedelta(days=tage)).isoformat()

    # Konto mit IBAN für Beiträge und Lastschrift
    konten = sende("get", f"{b}finance/accounts/") or []
    bank = next((k for k in konten if k.get("kind") == "bank" and k.get("iban")), None)
    if bank is None:
        bank = sende(
            "post",
            f"{b}finance/accounts/",
            {
                "name": "Girokonto Beiträge",
                "kind": "bank",
                "iban": "DE89370400440532013000",
                "bic": "COBADEFFXXX",
                "opening_balance": "1000",
                "opening_date": f"{heute.year}-01-01",
            },
        )
    sende(
        "patch",
        f"{r}settings/",
        {
            "account": bank["id"] if bank else None,
            "vat_enabled": True,
            "vat_rate": "19.00",
            "tax_number": "123/456/78901",
            "sepa_enabled": True,
            "creditor_id": GLAEUBIGER,
            "prenotification_days": 2,
        },
    )

    # Altersstufe, Mahnstufe, Arbeitsstunden
    arten = sende("get", f"{b}member-types/") or []
    sende(
        "post",
        f"{r}age-rates/",
        {
            "name": "Senioren",
            "member_type": arten[0]["id"] if arten else None,
            "min_age": 80,
            "max_age": 120,
            "amount": "20.00",
            "discount_percent": None,
        },
    )
    sende(
        "post",
        f"{r}age-rates/",
        {
            "name": "Schüler",
            "member_type": arten[-1]["id"] if arten else None,
            "min_age": 6,
            "max_age": 17,
            "amount": None,
            "discount_percent": "50",
        },
    )
    sende(
        "post",
        f"{r}dunning-levels/",
        {
            "level": 1,
            "name": "Zahlungserinnerung",
            "days": 7,
            "fee": "2.50",
            "text": "Bitte zahlen.",
        },
    )
    sende(
        "put",
        f"{r}work-hours/",
        {
            "min_age": 16,
            "max_age": 70,
            "rows": [{"member_type": a["id"], "hours": "10", "rate": "15"} for a in arten],
        },
    )

    # Haushalt mit Zahler: Der Beitragslauf schreibt ihm eine Rechnung
    liste = sende("get", f"{b}members/?status=aktiv&page_size=20") or {"results": []}
    leute = [m["id"] for m in liste["results"] if m["id"] != access.membership_id]
    if len(leute) >= 2:
        haushalt = sende("post", f"{b}households/", {"kind": "family", "name": "Familie Beispiel"})
        if haushalt:
            sende(
                "post",
                f"{r}mandates/",
                {
                    "household": haushalt["id"],
                    "holder": "Familie Beispiel",
                    "iban": IBAN,
                    "signed_on": tag(-30),
                },
            )
        if haushalt:
            for pk in leute[:2]:
                sende(
                    "post",
                    f"{b}households/{haushalt['id']}/members/",
                    {"membership": pk, "valid_from": f"{heute.year - 1}-01-01", "pays_via": True},
                )
            sende(
                "put",
                f"{r}households/{haushalt['id']}/payer/",
                {"kind": "member", "membership": leute[0]},
            )
    else:
        fehler.append("Rechnungen: zu wenige Mitglieder für einen Haushalt")

    # Beitragslauf, festgeschrieben und verschickt
    lauf = sende("post", f"{r}runs/", {"year": heute.year, "period": 1, "invoice_date": tag(0)})
    if lauf:
        sende("post", f"{r}runs/{lauf['id']}/finalize/")
        sende("post", f"{r}runs/{lauf['id']}/send/")
        sende("post", f"{r}runs/{lauf['id']}/postversand/", {"done": True})

    # Rechnung an eine Untereinheit mit Veranstaltung und Steuersatz, bezahlt
    abteilungen = [d["id"] for d in (sende("get", f"{b}departments/") or [])]
    projekte = sende("get", f"{b}finance/projects/") or []
    an_abteilung = sende(
        "post",
        f"{r}invoices/",
        {
            "recipient_kind": "department",
            "department": abteilungen[0] if abteilungen else None,
            "project": projekte[0]["id"] if projekte else None,
            "subject": "Hallenmiete",
            "lines": [
                {"text": "Hallenmiete", "amount": "119.00", "vat_rate": "19"},
                {"text": "Getränke", "amount": "10.70", "vat_rate": "7"},
            ],
        },
    )
    if an_abteilung:
        an_abteilung = sende("post", f"{r}invoices/{an_abteilung['id']}/finalize/")
    if an_abteilung and bank:
        sende(
            "post",
            f"{r}invoices/{an_abteilung['id']}/payments/",
            {"date": tag(0), "amount": "50.00", "method": "transfer", "account": bank["id"]},
            neu=True,
        )

    def an_mitglied(betreff: str, datum: int = 0, faellig: int = 14):
        rechnung = sende(
            "post",
            f"{r}invoices/",
            {
                "recipient_kind": "member",
                "membership": access.membership_id,
                "date": tag(datum),
                "due_date": tag(datum + faellig),
                "subject": betreff,
                "lines": [{"text": betreff, "amount": "25.00"}],
            },
        )
        return rechnung and sende("post", f"{r}invoices/{rechnung['id']}/finalize/")

    # Storno
    storniert = an_mitglied("Startgeld Pokalschießen")
    if storniert:
        sende("post", f"{r}invoices/{storniert['id']}/cancel/", {"reason": "Doppelt gestellt"})
        sende("post", f"{r}invoices/{storniert['id']}/send-cancellation/")

    # Überfällig und gemahnt
    ueberfaellig = an_mitglied("Schießstandmiete", datum=-60)
    if ueberfaellig:
        sende("post", f"{r}dunnings/", {"invoices": [ueberfaellig["id"]], "send": True})

    # Anzahlung und Schlussrechnung an einen Geschäftspartner (E-Rechnung)
    kunde = _partei("Veranstalter Beispiel")
    partner = sende("post", f"{r}partners/", {"name": kunde["name"], "details": kunde})
    kategorien = sende("get", f"{b}finance/categories/") or []
    einnahme = next((k["id"] for k in kategorien if k.get("kind") in ("income", "both")), None)
    if partner and einnahme:
        auftrag = {
            "partner": partner["id"],
            "payment_category": einnahme,
            "project": projekte[0]["id"] if projekte else None,
            "date": tag(-20),
            "due_date": tag(-6),
            "subject": "Festzeltbewirtung",
            "seller": _partei("Schützenverein Musterstadt"),
            "buyer": kunde,
            "buyer_reference": "AUFTRAG-1",
            "service_start": tag(-21),
            "service_end": tag(-21),
            "iban": "DE89370400440532013000",
            "lines": [
                {
                    "text": "Bewirtung",
                    "quantity": "2",
                    "unit_price": "100.00",
                    "tax_category": "S",
                    "tax_rate": "19",
                }
            ],
        }

        def e_rechnung(daten: dict):
            from billing import einvoice_validator

            # Die echte Prüfung (Java) ist nicht überall eingerichtet und prüft hier nichts
            # Neues; der Abgleich braucht nur die festgeschriebene Rechnung.
            gueltig = (
                {"status": "valid", "validator": einvoice_validator.VERSION, "messages": []},
                b"",
            )
            entwurf = sende("post", f"{r}electronic/", daten, neu=True)
            with mock.patch.object(einvoice_validator, "validate", return_value=gueltig):
                return entwurf and sende("post", f"{r}electronic/{entwurf['id']}/finalize/", {})

        anzahlung = e_rechnung({**auftrag, "document_kind": "advance"})
        if anzahlung and bank:
            sende(
                "post",
                f"{r}invoices/{anzahlung['id']}/payments/",
                {"date": tag(-10), "amount": "100.00", "method": "transfer", "account": bank["id"]},
                neu=True,
            )
            e_rechnung(
                {
                    **auftrag,
                    "date": tag(-5),
                    "due_date": tag(9),
                    "document_kind": "final",
                    "advance_invoices": [anzahlung["id"]],
                }
            )
    else:
        fehler.append("Rechnungen: kein Geschäftspartner oder keine Einnahmenkategorie")

    # Mandate: eines widerrufen, eines für zwei Lastschriftläufe
    mandat = {"holder": "Erika Muster", "iban": IBAN, "signed_on": tag(-30)}
    alt = sende("post", f"{r}mandates/", {"membership": leute[0] if leute else None, **mandat})
    if alt:
        sende("post", f"{r}mandates/{alt['id']}/revoke/")
    sende("post", f"{r}mandates/", {"membership": access.membership_id, **mandat})
    frueh = sende("get", f"{r}debits/proposals/") or {"invoices": [], "earliest": tag(3)}
    vorschlaege = [z["id"] for z in frueh["invoices"]]
    if len(vorschlaege) >= 2:
        gebucht = sende(
            "post",
            f"{r}debits/",
            {"invoices": vorschlaege[:1], "collection_date": frueh["earliest"]},
        )
        if gebucht:
            sende("post", f"{r}debits/{gebucht['id']}/book/")
        sende(
            "post",
            f"{r}debits/",
            {"invoices": vorschlaege[1:2], "collection_date": frueh["earliest"]},
        )
    else:
        fehler.append(f"Lastschrift: {len(vorschlaege)} Vorschläge statt zwei")
    assert not fehler, "\n".join(fehler)
