"""Sprungmarken, Symbole und Aufbau von Textseiten (Konzept webseite-individueller W6 c, d, f).
Alle Daten erfunden."""

from website import home, symbols
from website.models import DEFAULT_HOME_OFF, HOME_SECTIONS


def eigen(key, **extra):
    return {"key": key, "kind": "text", "on": True, "data": {"title": key}, **extra}


def test_sprungmarken_eindeutig_und_geprueft():
    sections = home.normalize(
        [
            eigen("c:a", anchor="anfahrt"),
            eigen("c:b", anchor="anfahrt"),
            eigen("c:c", anchor="Mit Leerzeichen"),
            eigen("c:d", anchor="kopf"),
            eigen("c:e", anchor="-x"),
            eigen("c:f", anchor="kontakt-2"),
        ],
        HOME_SECTIONS,
        DEFAULT_HOME_OFF,
    )
    marken = {s["key"]: s.get("anchor") for s in sections if s["key"].startswith("c:")}
    assert marken == {
        "c:a": "anfahrt",
        "c:b": None,
        "c:c": None,
        "c:d": None,
        "c:e": None,
        "c:f": "kontakt-2",
    }


def test_ziel_mit_sprungmarke():
    refs = {"pages": {"events"}, "units": set(), "events": set()}
    assert home._target({"anchor": "anfahrt"}, refs) == {"anchor": "anfahrt"}
    assert home._target({"page": "events", "anchor": "x1"}, refs) == {
        "page": "events",
        "anchor": "x1",
    }
    assert home._target({"page": "events", "anchor": "X 1"}, refs) == {"page": "events"}
    assert home._target({"anchor": "!"}, refs) is None


def test_symbole():
    assert len(symbols.SYMBOLS) == 40 and len(set(symbols.SYMBOLS)) == 40
    assert symbols.clean("pokal") == "pokal"
    assert symbols.clean("<svg>") == ""


def test_aufbau_der_textseite():
    pages = home.normalize_page([{"key": "body", "on": True, "page_layout": "toc"}])
    assert pages[0]["page_layout"] == "toc"
    assert "page_layout" not in home.normalize_page([{"key": "body", "page_layout": "x"}])[0]


def test_gestaltung_je_seite():
    """W12: nur Regler für den Inhalt, Kopf und Menü bleiben wie auf der ganzen Webseite."""
    body = home.normalize_page(
        [{"key": "body", "page_style": {"heading_font": "fraktur", "nav": "bar", "font": "x"}}]
    )[0]
    assert body["page_style"] == {"heading_font": "fraktur"}
