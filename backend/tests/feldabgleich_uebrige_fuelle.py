"""Füllt den Demoverein für die letzten Bereiche des Feldabgleichs (tests/feldabgleich_uebrige.py).

Je Bereich kommt dazu, was der Demoverein und ``app_pruefmitglied`` nicht zeigen. Alles geht
über die Schnittstelle, wie es der Vorstand oder das Mitglied täte.
"""

from __future__ import annotations

import datetime

from django.test import Client
from django.utils import timezone

from . import feldabgleich_finanzen
from .feldabgleich_weitere_fuelle import Sender


def _bald(tage: float) -> str:
    return (timezone.now() + datetime.timedelta(days=tage)).isoformat()


def webseite(vorstand: Client, club) -> None:
    """Der Demoverein bringt die Webseite mit; nichts weiter nötig."""


def anmeldungen(vorstand: Client, mitglied: Client, club, access) -> int:
    """Veranstaltung mit Anmeldung, Preisen und Scanlink; das Prüfmitglied meldet sich an."""
    sende = Sender(vorstand, club)
    termin = sende(
        "post",
        "events/",
        {"title": "Vereinsausflug", "starts_at": _bald(40), "ends_at": _bald(40.3)},
    )
    url = f"events/{termin['id']}/registration/"
    sende(
        "put",
        url,
        {
            "opens_at": _bald(-1),
            "closes_at": _bald(30),
            "capacity": 50,
            "expire_unpaid_days": 14,
            "cancel_rules": [{"days": 10, "percent": 50}],
            "cancel_fee_fixed": "5.00",
            "prices": [
                {
                    "name": "Erwachsene",
                    "applies": "all",
                    "age_from": 15,
                    "capacity": 40,
                    "steps": [
                        {"name": "Frühbucher", "amount": "25.00", "until_date": _bald(10)[:10]},
                        {"name": "Kontingent", "amount": "27.00", "until_count": 30},
                        {"name": "Normal", "amount": "29.00"},
                    ],
                },
                {"name": "Kinder bis 14", "age_to": 14, "steps": [{"amount": "0"}]},
                {"name": "Gäste", "applies": "guests", "steps": [{"amount": "35.00"}]},
            ],
            "addons": [
                {
                    "name": "Busfahrt",
                    "per": "person",
                    "choices": [{"name": "Busfahrt", "amount": "12.00", "capacity": 20}],
                },
            ],
            "questions": [{"text": "Tischwunsch", "kind": "text", "per": "registration"}],
        },
    )
    sende("post", f"{url}scan-links/", {"label": "Eingang Nord"})
    eigene = Sender(mitglied, club)
    portal = f"/api/portal/{access.pk}/events/{termin['id']}/registration/"
    angebot = eigene("get", portal)
    if angebot:
        person = {
            "membership_id": access.membership_id,
            "price_id": angebot["offer"]["prices"][0]["id"],
        }
        eigene("post", portal, {"persons": [person]})
    sende.fehler += eigene.fehler
    sende.fertig()
    return termin["id"]


def spenden(vorstand: Client, club) -> int:
    """Buchungen und Zweckbindung wie im Bereich Finanzen, dazu Einstellungen mit Bescheid,
    eine bestätigte und eine offene Spende; liefert das Jahr."""
    feldabgleich_finanzen.fuelle(vorstand, club)
    sende = Sender(vorstand, club)
    heute = timezone.localdate()
    sende(
        "put",
        "finance/donation-settings/",
        {
            "enabled": True,
            "purposes": "des traditionellen Brauchtums einschließlich des Schützenwesens",
            "notice": "exemption",
            "notice_date": (heute - datetime.timedelta(days=400)).isoformat(),
            "tax_office": "Musterstadt",
            "tax_number": "122/5701/0000",
            "assessment_period": "2022 bis 2024",
            "place": "Musterstadt",
        },
    )
    spende = {
        "date": heute.replace(day=1).isoformat(),
        "amount": "100.00",
        "donor_name": "Max Muster",
        "donor_address": "Musterweg 1\n12345 Musterstadt",
    }
    bestaetigt = sende("post", "finance/donations/", spende)
    sende("post", "finance/donations/", {**spende, "donor_name": "Erika Beispiel"})
    sende("post", "finance/donation-statements/", {"donations": [bestaetigt["id"]]})
    sende.fertig()
    return heute.year


def geschaeftspartner(vorstand: Client, club, access) -> int:
    """Ein Sponsor mit eigenem Feld, Wert und Vertrag; liefert seine Nummer."""
    sende = Sender(vorstand, club)
    partner = sende(
        "post",
        "billing/partners/",
        {
            "details": {"name": "Musterbrauerei GmbH", "email": "info@musterbrauerei.example"},
            "roles": ["supplier", "customer"],
            "payment_terms_days": 14,
            "first_contact_on": timezone.localdate().replace(month=1, day=1).isoformat(),
            "membership": access.membership_id,
            "liaison": access.membership_id,
        },
    )
    sende(
        "post",
        f"billing/partners/{partner['id']}/contacts/",
        {"first_name": "Bea", "last_name": "Brauer", "email": "bea@musterbrauerei.example"},
    )
    feld = sende(
        "post",
        "billing/partner-fields/",
        {"label": "Sponsorstufe", "field_type": "choice", "choices": ["Gold", "Silber"]},
    )
    sende("put", f"billing/partners/{partner['id']}/fields/", {"values": {str(feld["id"]): "Gold"}})
    sende(
        "post",
        f"billing/partners/{partner['id']}/agreements/",
        {
            "kind": "contract",
            "title": "Bandenwerbung",
            "start": timezone.localdate().replace(month=1, day=1).isoformat(),
            "end": timezone.localdate().replace(month=12, day=31).isoformat(),
            "notice_days": 90,
            "auto_renew": True,
            "remind_days": 30,
        },
    )
    sende.fertig()
    return partner["id"]


def bank(vorstand: Client, club) -> None:
    """Der Demoverein bringt Konten mit; Auszüge folgen im nächsten Schritt."""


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


def erechnungen(vorstand: Client, club) -> int:
    """Zwei Entwürfe elektronischer Rechnungen an einen Geschäftspartner; liefert die Nummer
    des ersten. Festschreiben braucht die E-Rechnungsprüfung (nur im Docker-Abbild)."""
    sende = Sender(vorstand, club)
    kaeufer = _partei("Veranstalter Beispiel")
    partner = sende("post", "billing/partners/", {"name": kaeufer["name"], "details": kaeufer})
    einnahme = next(k for k in sende("get", "finance/categories/") if k["kind"] == "income")
    heute = timezone.localdate()
    daten = {
        "partner": partner["id"],
        "payment_category": einnahme["id"],
        "date": heute.isoformat(),
        "due_date": (heute + datetime.timedelta(days=14)).isoformat(),
        "subject": "Musikalische Begleitung",
        "seller": _partei("Schützenverein Musterstadt"),
        "buyer": kaeufer,
        "buyer_reference": "AUFTRAG-1",
        "service_start": heute.isoformat(),
        "service_end": heute.isoformat(),
        "iban": "DE89370400440532013000",
        "lines": [
            {
                "text": "Musikalische Begleitung",
                "quantity": "3",
                "unit_price": "100.00",
                "tax_category": "S",
                "tax_rate": "19",
                "allowance": "10.00",
                "charge": "5.00",
                "adjustment_reason": "Vereinbarter Nachlass und Anfahrt",
            },
        ],
    }
    rechnung = sende("post", "billing/electronic/", daten)
    sende("post", "billing/electronic/", {**daten, "subject": "Entwurf"})
    sende.fertig()
    return rechnung["id"]


def qualifikationen(vorstand: Client, club, access) -> None:
    """Eine Befähigung mit Ablauf beim Prüfmitglied."""
    sende = Sender(vorstand, club)
    art = sende("post", "qualification-types/", {"name": "Erste Hilfe"})
    sende(
        "post",
        f"members/{access.membership_id}/qualifications/",
        {
            "kind": art["id"],
            "acquired_on": (timezone.localdate() - datetime.timedelta(days=60)).isoformat(),
        },
    )
    sende.fertig()


def fotos(vorstand: Client, club, access) -> None:
    """Ein Link, über den das Mitglied sein Foto hochladen kann."""
    sende = Sender(vorstand, club)
    sende("post", f"members/{access.membership_id}/photo-links/", {})
    sende.fertig()


def austausch(vorstand: Client, club) -> None:
    """Eine gespeicherte Vorlage für den Export."""
    sende = Sender(vorstand, club)
    sende(
        "post",
        "export-templates/",
        {"name": "Geburtstagsliste", "columns": ["last_name", "birth_date"]},
    )
    sende.fertig()


def datenuebernahme(vorstand: Client, club) -> None:
    """Ein Export des ganzen Vereins zur Übernahme in eine andere Instanz."""
    sende = Sender(vorstand, club)
    sende("post", "datatransfer/exports/", {})
    sende.fertig()
