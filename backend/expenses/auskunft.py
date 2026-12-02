"""Beitrag der Auslagen zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump

from .models import ExpenseClaim, ExpenseLink


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    # Auslagen: eigene Anträge mit Positionen und Verlauf (Bankverbindung nur verkürzt)
    files["auslagen.json"] = dump(
        [
            {
                "nummer": c.number,
                "art": c.kind,
                "stand": c.status,
                "zweck": c.purpose,
                "kaufdatum": c.purchase_date,
                "auszahlung": c.payout,
                "iban": ("…" + c.payee.get("iban", "")[-4:]) if c.payee.get("iban") else "",
                "strecke": c.route,
                "km": c.km,
                "betrag": c.total,
                "freigegeben": c.approved_amount,
                "kuerzung": c.reduce_reason,
                "ablehnung": c.reject_reason,
                "eingereicht": c.submitted_at,
                "ausgezahlt": c.paid_at,
                "positionen": [
                    {"betrag": line.amount, "text": line.text} for line in c.lines.all()
                ],
                "belege": [f.name for f in c.files.all()],
                "verlauf": [
                    {"was": e.kind, "wann": e.created_at, "text": e.text}
                    for e in c.events.order_by("created_at")
                ],
            }
            for c in ExpenseClaim.objects.filter(membership=membership).prefetch_related(
                "lines", "files", "events"
            )
        ]
        + [
            {"link_fuer": link.name, "gueltig_bis": link.valid_until, "erstellt": link.created_at}
            for link in ExpenseLink.objects.filter(membership=membership)
        ]
    )

    return files


def register() -> None:
    auskunft.register_part("expenses", teil)
