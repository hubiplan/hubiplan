"""Beitrag der Würden zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from core.encfields import update_encrypted
from members import loeschung
from members.workflows import NAME_REMOVED

from .models import Companion, Reign, ReignPhoto
from .photos import _remove_photo


def history(membership, org_ids: list[int]) -> dict[str, int]:
    """Namen aus Würden und Begleitungen entfernen, Fotos der Würden löschen; Jahre und Würden
    bleiben als Lücke stehen (Fachfrage FQ12)."""
    person_id = membership.person_id
    reigns = Reign.objects.filter(organization_id__in=org_ids, person_id=person_id)
    for photo in ReignPhoto.objects.filter(reign__in=reigns):
        _remove_photo(photo)
    return {
        "Würden": update_encrypted(reigns, person=None, name=NAME_REMOVED),
        "Begleitungen": update_encrypted(
            Companion.objects.filter(organization_id__in=org_ids, person_id=person_id),
            person=None,
            name=NAME_REMOVED,
        ),
    }


def history_left(rows: list[dict]) -> set[int]:
    """Würden oder Begleitungen tragen die Person wieder (nach dem Einspielen eines Backups)."""
    persons = {row["person_id"] for row in rows}
    hit = set(Reign.objects.filter(person_id__in=persons).values_list("person_id", flat=True))
    hit.update(Companion.objects.filter(person_id__in=persons).values_list("person_id", flat=True))
    return {row["pk"] for row in rows if row["person_id"] in hit}


def register() -> None:
    loeschung.register_history_step("honors", history)
    loeschung.register_history_left("honors", history_left)
