"""Beitrag der Aufnahme zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump

from .models import Application


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    """Online-Anträge der Person (Gesamtaudit 13.11. K-02)."""
    membership = anfrage.membership
    files: dict[str, str | bytes] = {}
    rows = []
    for app in Application.objects.filter(membership=membership).order_by("pk"):
        rows.append(
            {
                "nummer": app.number,
                "stand": app.get_status_display(),
                "herkunft": app.get_source_display(),
                "gestellt": app.created_at,
                "bestaetigt": app.confirmed_at,
                "unterschrieben": app.signed_at,
                "entschieden": app.decided_at,
                "vermerk": app.decision_note,
                "wunsch_eintritt": app.entry_wish,
                "angaben": app.data,
                "angaben_entfernt": app.data_purged_at,
                "einwilligungen": app.consents,
                "erziehungsberechtigte": app.guardians,
                "mandat": app.mandate,
                # ohne Namen der Entscheidenden
                "zustimmungen": [
                    {"rollen": a.role_names, "entscheidung": a.decision, "am": a.created_at}
                    for a in app.approvals.all()
                ],
                "verlauf": [
                    {"ereignis": e.kind, "vermerk": e.note, "am": e.created_at}
                    for e in app.events.all()
                ],
            }
        )
        if app.pdf:
            try:
                with app.pdf.open("rb") as fh:
                    files[f"antrag-{app.number}.pdf"] = fh.read()
            except OSError:
                pass
    files["antrag.json"] = dump(rows)
    return files


def register() -> None:
    auskunft.register_part("admission", teil)
