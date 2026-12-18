"""SEPA-Zeichensatz und IBAN-Schreibweise, gemeinsam für Lastschrift (pain.008) und
Überweisung (pain.001)."""

from __future__ import annotations

import re
import unicodedata

_TRANSLIT = str.maketrans(
    {"ä": "ae", "ö": "oe", "ü": "ue", "Ä": "Ae", "Ö": "Oe", "Ü": "Ue", "ß": "ss"}
)
_ALLOWED = re.compile(r"[^A-Za-z0-9/?:().,'+\- ]")


def sepa_text(text: str, length: int) -> str:
    """Auf den SEPA-Zeichensatz bringen (Umlaute umschreiben, Rest weglassen)."""
    text = (text or "").translate(_TRANSLIT)
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    text = _ALLOWED.sub(" ", text.replace("\n", " "))
    return re.sub(r"\s+", " ", text).strip()[:length]


def clean_iban(value: str) -> str:
    return (value or "").replace(" ", "").upper()
