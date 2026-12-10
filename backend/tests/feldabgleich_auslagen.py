"""Füllt den Demoverein für den Feldabgleich der Auslagen (tests/feldabgleich.py).

Vorher hat ``app_pruefmitglied`` eine Auslage des Mitglieds eingereicht, gekürzt freigegeben
und ausgezahlt. Hier kommt dazu, was sonst kein Beispiel zeigt: Einstellungen mit zweiter
Freigabe, sachlicher Bestätigung und Spende statt Erstattung, ein ausgezahlter Vorschuss und
seine Abrechnung mit Untereinheit, Veranstaltung, Kategorie, Bankverbindung, altem Kaufdatum,
doppeltem Beleg und E-Rechnung, Fahrtkosten, eine Sammelüberweisung und eine weitere
freigegebene Auslage, die auf die nächste Sammelüberweisung wartet. Alles geht über die
Schnittstelle, wie es die Kasse täte.
"""

from __future__ import annotations

import datetime
import uuid
from pathlib import Path

from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import Client
from django.utils import timezone

from .feldabgleich_mitglieder import _foto

JSON = "application/json"
IBAN = "DE02120300000000202051"
XML = Path(__file__).parent / "data" / "einvoice-en16931.xml"


def fuelle(vorstand: Client, club, access) -> None:
    b = f"/api/orgs/{club.pk}/"
    e = f"{b}expenses/"
    heute = timezone.localdate()
    fehler: list[str] = []

    def sende(methode, pfad, daten=None, erwartet=(200, 201, 204), multipart=False, neu=False):
        art = {} if multipart or methode == "get" else {"content_type": JSON}
        kopf = {"HTTP_IDEMPOTENCY_KEY": str(uuid.uuid4())} if neu else {}
        antwort = getattr(vorstand, methode)(pfad, daten, **art, **kopf)
        if antwort.status_code not in erwartet:
            fehler.append(f"{methode} {pfad}: {antwort.status_code} {antwort.content[:300]!r}")
            return None
        return antwort.json() if antwort.content else None

    einstellungen = sende("get", f"{e}settings/") or {"departments": []}
    abteilungen = [d["id"] for d in einstellungen["departments"]]
    konten = sende("get", f"{b}finance/accounts/") or []
    kasse = next((k for k in konten if k.get("kind") == "cash"), konten[0] if konten else None)
    bank = next((k for k in konten if k.get("kind") == "bank" and k.get("iban")), None)
    if bank is None:
        bank = sende(
            "post",
            f"{b}finance/accounts/",
            {
                "name": "Girokonto Auslagen",
                "kind": "bank",
                "iban": "DE89370400440532013000",
                "bic": "COBADEFFXXX",
                "opening_balance": "1000",
                "opening_date": f"{heute.year}-01-01",
            },
        )
    # Kategorie mit Ansatz im Haushaltsplan: Die Prüfung zeigt den Stand des Haushalts
    haushalt = sende("get", f"{b}finance/budget/?jahr={heute.year}") or {"lines": []}
    zeilen = [
        z for z in haushalt.get("lines", []) if z.get("kind") == "expense" and z.get("category")
    ]
    # Am liebsten ein Ansatz für eine Untereinheit: Dann zeigt der Hinweis auch die Untereinheit
    ansatz = next((z for z in zeilen if z.get("department")), zeilen[0] if zeilen else None)
    geplant = ansatz["category"] if ansatz else None
    if ansatz and ansatz.get("department"):
        abteilungen = [ansatz["department"], *(a for a in abteilungen if a != ansatz["department"])]
    sende(
        "patch",
        f"{e}settings/",
        {
            "second_from": "500.00",
            "hint_months": 3,
            "confirm_departments": abteilungen[1:2],
            "mileage_enabled": True,
            "advances_enabled": True,
            "waiver_basis": "Vorstandsbeschluss über Spenden statt Erstattung",
            "waiver_basis_date": (heute - datetime.timedelta(days=100)).isoformat(),
        },
    )
    kategorien = sende("get", f"{b}finance/categories/") or []
    kategorie = geplant or next(
        (k["id"] for k in kategorien if k.get("kind") in ("expense", "both")), None
    )
    projekte = sende("get", f"{b}finance/projects/") or []

    def anlegen(daten: dict):
        return sende("post", e, {"membership": access.membership_id, **daten}, neu=True)

    def weiter(auslage, schritt: str, daten: dict | None = None):
        if not auslage:
            return None
        return sende(
            "post",
            f"{e}{auslage['id']}/{schritt}/",
            {"version": auslage["version"], **(daten or {})},
            neu=schritt == "pay",
        )

    def auszahlen(auslage):
        return weiter(
            auslage,
            "pay",
            {
                "account": kasse["id"] if kasse else None,
                "date": heute.isoformat(),
                "categories": {str(z["id"]): kategorie for z in auslage["lines"]},
            },
        )

    # Vorschuss, ausgezahlt
    vorschuss = anlegen(
        {
            "kind": "advance",
            "purpose": "Vorschuss für das Sommerfest",
            "lines": [{"amount": "100.00", "text": "Einkauf"}],
            "payout": "cash",
        }
    )
    vorschuss = weiter(vorschuss, "submit")
    vorschuss = weiter(vorschuss, "approve")
    vorschuss = vorschuss and auszahlen(vorschuss)

    # Abrechnung des Vorschusses mit allem, was eine Auslage tragen kann
    abrechnung = anlegen(
        {
            "kind": "expense",
            "purpose": "Einkauf Sommerfest",
            "purchase_date": (heute - datetime.timedelta(days=150)).isoformat(),
            "department": abteilungen[0] if abteilungen else None,
            "project": projekte[0]["id"] if projekte else None,
            "advance": vorschuss["id"] if vorschuss else None,
            "lines": [{"amount": "180.00", "text": "Getränke", "category": kategorie}],
            "payout": "bank",
            "payee": {"holder": "Erika Muster", "iban": IBAN},
        }
    )
    if abrechnung:
        sende("post", f"{e}{abrechnung['id']}/files/", {"file": _foto()}, multipart=True)
        sende(
            "post",
            f"{e}{abrechnung['id']}/files/",
            {"file": SimpleUploadedFile("rechnung.xml", XML.read_bytes(), "application/xml")},
            multipart=True,
        )
        abrechnung = sende("get", f"{e}{abrechnung['id']}/")
    abrechnung = weiter(abrechnung, "submit")
    abrechnung = weiter(abrechnung, "approve")

    # Zweite Auslage mit demselben Foto (Hinweis auf doppelten Beleg), freigegeben
    zweite = anlegen(
        {
            "kind": "expense",
            "purpose": "Blumen für die Jubilare",
            "purchase_date": heute.isoformat(),
            "lines": [{"amount": "35.00", "text": "Blumen", "category": kategorie}],
            "payout": "bank",
            "payee": {"holder": "Erika Muster", "iban": IBAN},
        }
    )
    if zweite:
        sende("post", f"{e}{zweite['id']}/files/", {"file": _foto()}, multipart=True)
        zweite = sende("get", f"{e}{zweite['id']}/")
    zweite = weiter(zweite, "submit")
    zweite = weiter(zweite, "approve")

    # Fahrtkosten, eingereicht
    fahrt = anlegen(
        {
            "kind": "mileage",
            "purpose": "Fahrt zum Bezirksschießen",
            "purchase_date": heute.isoformat(),
            "route": "Musterstadt – Beispielhausen und zurück",
            "km": "42",
            "payout": "bank",
            "payee": {"holder": "Erika Muster", "iban": IBAN},
        }
    )
    weiter(fahrt, "submit")

    # Sammelüberweisung für die Abrechnung; die zweite Auslage wartet auf die nächste
    if abrechnung and bank:
        sende(
            "post",
            f"{e}transfers/",
            {
                "bank_account": bank["id"],
                "execution_date": (heute + datetime.timedelta(days=2)).isoformat(),
                "claims": [abrechnung["id"]],
            },
            neu=True,
        )
        _bei_der_bank(club)
    assert not fehler, "\n".join(fehler)


def _bei_der_bank(club) -> None:
    """Die Sammelüberweisung als bei der Bank eingereicht kennzeichnen, wie es
    ``expenses/sepa_bank.py`` nach der TAN tut (ohne nachgebaute Bank)."""
    from django.utils import timezone

    from expenses.models import TransferRun

    run = TransferRun.objects.filter(organization=club).order_by("-pk").first()
    if run is None:
        return
    jetzt = timezone.now()
    run.bank_orders = [
        {
            "block": "1",
            "order": "AUFTRAG-1",
            "count": run.items.count(),
            "at": jetzt.isoformat(),
            "task": None,
            "instant": True,
            "vop": [{"name": "Erika Muster", "status": "RCVC"}],
        }
    ]
    run.bank_submitted_at = jetzt
    run.save(update_fields=["bank_orders", "bank_submitted_at"])
