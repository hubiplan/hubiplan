"""Beitrag der Anmeldungen zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from django.db.models import Q

from members import auskunft
from members.auskunft import Anfrage, dump

from .models import CourseLeader, Registration


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership

    # Anmeldungen zu Terminen (mit Participant): eigene und solche, in denen die Person steht.
    # Wer nur mitangemeldet ist, bekommt die eigene Zeile, nicht die Angaben der buchenden
    # Person und der übrigen Teilnehmenden (deren Daten gehören nicht in diese Auskunft).
    def _anmeldung(r) -> dict:
        own = r.membership_id == membership.pk
        return {
            "anmeldung": r.display_number,
            "termin": r.setup.event.title,
            "beginn": r.setup.event.starts_at,
            "stand": r.status,
            "angemeldet_von": r.name if own else "",
            "email": r.email if own else "",
            "telefon": r.phone if own else "",
            "anschrift": r.address if own else "",
            "bemerkung": r.note if own else "",
            "summe": r.total if own else None,
            "rechnung": r.invoice.display_number if own and r.invoice_id else "",
            "angemeldet_am": r.created_at,
            "abgemeldet_am": r.cancelled_at,
            "personen": [
                {
                    "name": p.name,
                    "tarif": p.price_name,
                    "betrag": p.amount,
                    "stand": p.status,
                    "anwesend_an": p.attended,
                }
                for p in r.participants.all()
                if own or p.membership_id == membership.pk
            ],
        }

    files["anmeldungen.json"] = dump(
        [
            _anmeldung(r)
            for r in Registration.objects.filter(
                Q(membership=membership) | Q(participants__membership=membership)
            )
            .distinct()
            .select_related("setup__event", "invoice")
            .prefetch_related("participants")
        ]
    )
    # Kurse, die das Mitglied leitet (Mitarbeitende: Teil „beschaeftigung“ am Konto)
    files["kursleitungen.json"] = dump(
        [
            {"kurs": c.setup.event.title, "beginn": c.setup.event.starts_at}
            for c in CourseLeader.objects.filter(membership=membership).select_related(
                "setup__event"
            )
        ]
    )

    return files


def register() -> None:
    auskunft.register_part("registrations", teil)
