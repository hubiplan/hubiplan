"""Datenschutz-Steckbrief: Mitgliederbereich.

Angemeldet in ``apps.py``, gesammelt in ``core/datenschutz.py`` (Verzeichnis nach Art. 30
DSGVO, Empfänger in den Datenschutzhinweisen).
"""

from __future__ import annotations

from core.datenschutz import register_no_data


def register() -> None:
    register_no_data("portal", "Benutzerkonten und Mitgliederverwaltung")
