"""Beitrag der Meldungen zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, rows

from .models import EntryPerson


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    mine = anfrage.mine
    files["meldungen.json"] = dump(rows(EntryPerson.objects.filter(**mine)))
    return files


def register() -> None:
    auskunft.register_part("entries", teil)
