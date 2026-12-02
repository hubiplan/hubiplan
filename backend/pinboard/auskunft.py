"""Beitrag der Pinnwand zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump

from .models import NoticeSeen


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    # Pinnwand: nur der Zeitpunkt, wann sie zuletzt geöffnet wurde (für den Zähler „neu“);
    # Beiträge schreibt der Verein, sie stehen nicht bei der Person
    files["pinnwand.json"] = dump(
        [{"zuletzt_gelesen": s.seen_at} for s in NoticeSeen.objects.filter(membership=membership)]
    )

    return files


def register() -> None:
    auskunft.register_part("pinboard", teil)
