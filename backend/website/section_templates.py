"""Abschnitts- und Seitenvorlagen, Startvorlagen je Vereinsart (Konzept webseite-individueller
W9, Ralf 04.12.2026).

- **Eigene Vorlagen** (``SectionTemplate``): ein Abschnitt („section“), die ganze Startseite
  („home“) oder die Abschnitte einer Textseite („page“), mit Aussehen. Verweise (Bilder,
  Termine, Alben, Ansprechpartner) bleiben Verweise der Einheit, nichts wird kopiert.
- **Für alle**: Plattformverwalter geben eine Vorlage für alle Einheiten frei; dann fallen alle
  Verweise weg, weil sie in anderen Einheiten nichts bedeuten.
- **Startvorlagen** je Vereinsart (Schützen, Musik, Sport, allgemein) stehen hier im Code, mit
  Platzhaltertexten in der Sprache der Anfrage. Sie bauen die Startseite neu auf.

Angewendet wird in der Verwaltung: Die Oberfläche fügt die Abschnitte in den Entwurf ein, der
Server prüft sie dort wie eine Änderung von Hand.
"""

from __future__ import annotations

from django.utils.translation import gettext as _

from access.modules import active_modules

from . import home
from .models import DEFAULT_HOME_OFF, HOME_SECTIONS

KINDS = ("section", "home", "page")
NAME_MAX = 60
MAX_TEMPLATES = 30  # je Einheit


def clean(kind: str, sections, website, for_all: bool = False) -> list[dict]:
    """Prüft die Abschnitte einer Vorlage wie eine Änderung von Hand; wirft ``home.Invalid``."""
    if kind not in KINDS:
        raise home.Invalid(_("Unbekannte Art der Vorlage."))
    if not isinstance(sections, list) or not sections:
        raise home.Invalid(_("Die Vorlage hat keine Abschnitte."))
    if kind == "section":
        if len(sections) != 1:
            raise home.Invalid(_("Eine Abschnittsvorlage hat genau einen Abschnitt."))
        result = home.validate(sections, website, (), set(), home.ALL_KINDS)
    elif kind == "home":
        result = home.validate(sections, website, HOME_SECTIONS, DEFAULT_HOME_OFF)
    else:
        result = home.validate_page(sections, website)
    if for_all:
        # In anderen Einheiten bedeuten Nummern nichts: Bilder, Termine, Alben fallen weg
        result = home.remap(result, lambda _table, _old: None)
        for item in result:
            item.pop("mark", None)
            item.pop("photo", None)
    return result


def suggested(org) -> str:
    """Startvorlage, die zu den eingeschalteten Modulen passt."""
    modules = active_modules(org)
    if "music" in modules:
        return "music"
    if "shooting" in modules:
        return "shooting"
    if {"training", "competitions"} & modules:
        return "sport"
    return "general"


def _text(key: str, title: str, text: str, **look) -> dict:
    return {
        "key": key,
        "kind": "text",
        "on": True,
        "data": {"title": title, "text": text},
        **look,
    }


def _tiles(key: str, title: str, tiles: list[tuple[str, str]], **look) -> dict:
    return {
        "key": key,
        "kind": "tiles",
        "on": True,
        "data": {
            "title": title,
            "columns": 3,
            "tiles": [{"title": a, "text": b, "button": "", "target": None} for a, b in tiles],
        },
        **look,
    }


def _join(key: str, text: str) -> dict:
    return {
        "key": key,
        "kind": "join",
        "on": True,
        "look": "highlight",
        "data": {"title": _("Mitmachen"), "text": text, "label": _("Mitglied werden")},
    }


def _facts(key: str, items: list[tuple[str, str]]) -> dict:
    return {
        "key": key,
        "kind": "facts",
        "on": True,
        "bg": "p0",
        "data": {"title": "", "items": [{"value": v, "label": label} for v, label in items]},
    }


def _faq(key: str, items: list[tuple[str, str]]) -> dict:
    return {
        "key": key,
        "kind": "faq",
        "on": True,
        "data": {
            "title": _("Häufige Fragen"),
            "items": [{"question": q, "answer": a} for q, a in items],
        },
    }


def _builtin(*keys: str) -> list[dict]:
    return [{"key": k, "on": True} for k in keys]


def _off(order: list[dict]) -> list[dict]:
    """Nicht genannte feste Abschnitte ausgeschaltet ans Ende."""
    named = {s["key"] for s in order}
    return order + [{"key": k, "on": False} for k in HOME_SECTIONS if k not in named]


def starters() -> list[dict]:
    """Startvorlagen je Vereinsart, Texte in der Sprache der Anfrage (Platzhalter zum Ersetzen)."""
    since = _("Seit vielen Jahren")
    return [
        {
            "key": "shooting",
            "label": _("Schützenverein"),
            "hint": _("Begrüßung, Schützenfest, Termine, Würdenträger und Mitmachen"),
            "sections": _off(
                [
                    *_builtin("carousel", "greeting"),
                    _tiles(
                        "c:vorlage1",
                        _("Bei uns"),
                        [
                            (_("Schützenfest"), _("Unser Fest im Sommer mit Umzug und Festball.")),
                            (_("Schießsport"), _("Training für Jung und Alt, jede Woche.")),
                            (_("Gemeinschaft"), _("Geselliges Vereinsleben das ganze Jahr.")),
                        ],
                        look="card",
                    ),
                    *_builtin("events", "honors"),
                    _facts("c:vorlage2", [("1920", since), ("120", _("Mitglieder"))]),
                    _join("c:vorlage3", _("Neue Mitglieder sind herzlich willkommen.")),
                ]
            ),
        },
        {
            "key": "music",
            "label": _("Musikverein"),
            "hint": _("Begrüßung, Auftritte, Ensembles, Termine und Mitspielen"),
            "sections": _off(
                [
                    *_builtin("carousel", "greeting"),
                    _text(
                        "c:vorlage1",
                        _("Nächster Auftritt"),
                        _("Hier steht, wann und wo wir als Nächstes spielen."),
                        look="highlight",
                    ),
                    _tiles(
                        "c:vorlage2",
                        _("Unsere Ensembles"),
                        [
                            (_("Orchester"), _("Probe jeden Freitag.")),
                            (_("Jugend"), _("Ausbildung ab acht Jahren.")),
                            (_("Kleine Besetzung"), _("Für Feiern und Ständchen.")),
                        ],
                    ),
                    *_builtin("events"),
                    _join("c:vorlage3", _("Du spielst ein Instrument? Komm zur Probe vorbei.")),
                ]
            ),
        },
        {
            "key": "sport",
            "label": _("Sportverein"),
            "hint": _("Begrüßung, Angebote, Trainingszeiten, Termine und Mitmachen"),
            "sections": _off(
                [
                    *_builtin("carousel", "greeting"),
                    _tiles(
                        "c:vorlage1",
                        _("Unsere Angebote"),
                        [
                            (_("Training"), _("Für alle Altersgruppen.")),
                            (_("Wettkämpfe"), _("Mannschaften in mehreren Ligen.")),
                            (_("Kurse"), _("Auch für Nichtmitglieder.")),
                        ],
                        look="card",
                    ),
                    _text(
                        "c:vorlage2",
                        _("Trainingszeiten"),
                        _("Hier stehen die Zeiten und Orte des Trainings."),
                        bg="light",
                    ),
                    *_builtin("events", "results"),
                    _join("c:vorlage3", _("Ein Probetraining ist jederzeit möglich.")),
                ]
            ),
        },
        {
            "key": "general",
            "label": _("Allgemeiner Verein"),
            "hint": _("Begrüßung, Über uns, Termine, häufige Fragen und Mitmachen"),
            "sections": _off(
                [
                    *_builtin("carousel", "greeting"),
                    _text(
                        "c:vorlage1",
                        _("Über uns"),
                        _("Hier stellt sich der Verein in ein paar Sätzen vor."),
                        align="center",
                    ),
                    *_builtin("events"),
                    _faq(
                        "c:vorlage2",
                        [
                            (
                                _("Wer kann mitmachen?"),
                                _("Alle, die Freude an unserem Verein haben."),
                            ),
                            (_("Was kostet die Mitgliedschaft?"), _("Hier steht der Beitrag.")),
                        ],
                    ),
                    _join("c:vorlage3", _("Wir freuen uns auf dich.")),
                ]
            ),
        },
    ]
