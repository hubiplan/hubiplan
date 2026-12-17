"""Zusammengesetzte Sätze enden mit genau einem Punkt (UI-/UX-Audit X-04)."""

import pytest

from core.satz import satzende


@pytest.mark.parametrize(
    ("text", "erwartet"),
    [
        ("Mitglied im SV Musterstadt e.V..", "Mitglied im SV Musterstadt e.V."),
        ("Bis 31.12. fehlen dir noch 2 Std..", "Bis 31.12. fehlen dir noch 2 Std."),
        ("Es fehlt „Musterstadt e.V.“.", "Es fehlt „Musterstadt e.V.“."),
        ("Warte...", "Warte..."),
        ("Ganz normal.", "Ganz normal."),
        ("Ohne Punkt", "Ohne Punkt"),
    ],
)
def test_satzende(text, erwartet):
    assert satzende(text) == erwartet
