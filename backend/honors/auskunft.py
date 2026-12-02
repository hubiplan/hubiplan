"""Beitrag der Würden zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from django.db.models import Q

from members import auskunft
from members.auskunft import Anfrage, dump, file_of, row, rows

from .models import Companion, Reign, ReignPhoto


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    person = anfrage.person
    org_ids = anfrage.org_ids
    files["wuerden.json"] = dump(
        {
            "wuerden": [
                {"wuerde": str(r.dignity), **row(r, {"organization", "person"})}
                for r in Reign.objects.filter(
                    person=person, organization_id__in=org_ids
                ).select_related("dignity")
            ],
            "begleitung": rows(
                Companion.objects.filter(person=person, organization_id__in=org_ids)
            ),
        }
    )
    # Fotos von Würden, auf denen die Person genannt ist (Gesamtaudit 15.11., PF-20)
    for rp in ReignPhoto.objects.filter(
        Q(reign__person_id=person.pk) | Q(reign__companions__person_id=person.pk),
        organization_id__in=org_ids,
    ).distinct():
        files.update(file_of(f"wuerde-{rp.reign_id}", rp.file))
    return files


def register() -> None:
    auskunft.register_part("honors", teil)
