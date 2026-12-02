"""Beitrag der Qualifikationen zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from members import loeschung

from .models import Qualification


def traces(fall: loeschung.Loeschung) -> None:
    """Qualifikationen und Einsichtsvermerke (z. B. Führungszeugnis) braucht nach dem Austritt
    niemand mehr."""
    Qualification.objects.filter(
        organization_id__in=fall.org_ids, person_id=fall.membership.person_id
    ).delete()


def history(membership, org_ids: list[int]) -> dict[str, int]:
    return {
        "Qualifikationen": Qualification.objects.filter(
            organization_id__in=org_ids, person_id=membership.person_id
        ).delete()[0]
    }


def history_left(rows: list[dict]) -> set[int]:
    """Qualifikationen nennen die Person wieder (nach dem Einspielen eines Backups)."""
    persons = {row["person_id"] for row in rows}
    hit = set(
        Qualification.objects.filter(person_id__in=persons).values_list("person_id", flat=True)
    )
    return {row["pk"] for row in rows if row["person_id"] in hit}


def register() -> None:
    loeschung.register_trace_step("qualifications", traces)
    loeschung.register_history_step("qualifications", history)
    loeschung.register_history_left("qualifications", history_left)
