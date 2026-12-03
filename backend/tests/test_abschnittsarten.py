"""Eine Art eigener Abschnitte ist eine Beschreibung (``website.home.ARTEN``) und je eine
Funktion zum Prüfen und Zeigen (Codequalität, Punkt 3)."""

import pytest

from website import home


def test_jede_art_kann_pruefen_und_zeigen():
    assert set(home.PRUEFEN) == set(home.ARTEN)
    assert set(home.ZEIGEN) == set(home.ARTEN)


def test_tabellen_kommen_aus_der_beschreibung():
    assert home.ALL_KINDS == {k: a.name for k, a in home.ARTEN.items()}
    assert set(home.PAGE_KINDS) == {k for k, a in home.ARTEN.items() if a.nur_seite}
    assert set(home.KIND_NEEDS_BLOCK.values()) <= {
        "events",
        "gallery",
        "history",
        "join",
        "honors",
        "posts",
    }


def test_jede_art_nennt_ihre_felder_fuer_den_assistenten():
    ohne = [k for k, a in home.ARTEN.items() if not a.felder and not a.nur_seite]
    assert ohne == []


def test_unbekannte_art():
    with pytest.raises(home.Invalid):
        home._clean_data("gibt_es_nicht", {}, {})
