"""Symbole für Kacheln, Knöpfe und Zahlen (Konzept webseite-individueller W6 d).

Ein eigener, selbst gezeichneter Satz (kein Fremdsatz). Gespeichert wird nur der Schlüssel; die
Zeichnungen liegen in der Oberfläche (``symbols.ts``) und auf der Webseite (``seite/symbole.py``).
"""

SYMBOLS = (
    "termin",
    "uhr",
    "ort",
    "telefon",
    "mail",
    "welt",
    "musik",
    "scheibe",
    "pokal",
    "fahne",
    "herz",
    "stern",
    "person",
    "gruppe",
    "haus",
    "info",
    "frage",
    "dokument",
    "download",
    "kamera",
    "bild",
    "zeitung",
    "glocke",
    "euro",
    "geschenk",
    "krone",
    "medaille",
    "ball",
    "trommel",
    "trompete",
    "baum",
    "sonne",
    "auto",
    "wegweiser",
    "essen",
    "getraenk",
    "zelt",
    "wappen",
    "pfeil",
    "haken",
)


def clean(value) -> str:
    """Bekannter Schlüssel oder leer (kein Symbol)."""
    return value if value in SYMBOLS else ""
