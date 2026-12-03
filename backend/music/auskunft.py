"""Beitrag der Musik zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, rows

from .models import Musician, MusicReminderPreference


def konto(user, org_ids: list[int]) -> list[dict]:
    """Erinnerungseinstellungen der Musik in diesen Einheiten."""
    return rows(MusicReminderPreference.objects.filter(user=user, organization_id__in=org_ids))


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    mine = anfrage.mine
    files["musik.json"] = dump(rows(Musician.objects.filter(**mine)))
    return files


def register() -> None:
    auskunft.register_part("music", teil)
    auskunft.register_account_part("musik_erinnerungen", konto)
