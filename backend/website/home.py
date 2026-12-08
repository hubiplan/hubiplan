"""Abschnitte der Startseite (Konzept webseite-baukasten G3, Ralf 10.11.2026).

Die Startseite besteht aus den festen Bausteinen (je einmal, ``HOME_SECTIONS``) und aus
eigenen Abschnitten, die sich mehrfach einsetzen lassen (Text, Text mit Bild, Banner,
Knopfleiste, Kacheln, Termin, Album-Auszug, Zitat, Ansprechpartner). Alle stehen in
``Website.home_sections`` und laufen damit über den Entwurf der Gestaltung (G2).

Jeder Eintrag: ``key``, ``on`` und die Gestaltung ``bg`` (Hintergrund), ``width``
(Breite) und ``column`` (Spalte im Design „Zeitung“). Eigene Abschnitte haben einen
Schlüssel ``c:<kennung>``, ihre Art ``kind`` und ihren Inhalt ``data``.
"""

from __future__ import annotations

import datetime
import re
from dataclasses import dataclass
from functools import partial

from django.utils import timezone
from django.utils.translation import gettext, gettext_noop

from competitions.models import Competition
from events import maps
from events.models import Event, EventCategory
from events.recurrence import occurrences
from members.models import Membership
from onlinepay import donations
from onlinepay.models import ProviderConfig
from places.models import Place
from teams import public as teams_public

from . import symbols


@dataclass(frozen=True)
class Art:
    """Eine Art eigener Abschnitte. Prüfen und Zeigen stehen als ``_pruefe_<art>`` und
    ``_zeige_<art>`` weiter unten (``PRUEFEN``, ``ZEIGEN``)."""

    name: str  # in der Verwaltung
    hinweis: str = ""  # Erklärung unter dem Namen
    bereich: str = ""  # Bereich der Webseite, der eingeschaltet sein muss
    felder: str = ""  # Felder in ``data``, als Hilfe für den Assistenten (KI-Verbindung)
    nur_seite: bool = False  # nur auf Textseiten (G6), nicht auf der Startseite


# Eigene Abschnitte: Art → Beschreibung. Eine neue Art beginnt hier.
ARTEN: dict[str, Art] = {
    "text": Art("Text", hinweis="Überschrift und Text", felder="title, text (Markdown)"),
    "text_image": Art(
        "Text mit Bild",
        hinweis="Überschrift, Text und ein Bild daneben, darüber oder darunter",
        felder=(
            "title, text (Markdown), image (Bildnummer), side (left|right|top|bottom: Bild links, "
            "rechts, über oder unter dem Text), size (small|half; bei top/bottom: klein oder ganze "
            "Breite)"
        ),
    ),
    "banner": Art(
        "Banner",
        hinweis="ein breites Bild, auf Wunsch mit einer Zeile darauf",
        felder="image (Bildnummer), line, height (low|high)",
    ),
    "buttons": Art(
        "Knopfleiste",
        hinweis="ein bis drei Knöpfe zu Seiten, zum Kontakt oder nach außen",
        felder=(
            "title, buttons [{label, target, icon}] (höchstens 3), align (left|center|right); "
            "icon: Symbol aus website/symbols.py oder leer"
        ),
    ),
    "tiles": Art(
        "Kacheln",
        hinweis="zwei bis sechs Kacheln mit Bild, Titel, Ziel und auf Wunsch einem Knopf",
        felder=(
            "title, tiles [{title, text, image, target, button, icon}] (2–6), columns (2|3); "
            "button: Knopftext unten in der Kachel, nur mit target (dann ist der Titel kein "
            "Link); icon: Symbol oder leer"
        ),
    ),
    "event": Art(
        "Hervorgehobener Termin",
        hinweis=(
            "ein Termin groß mit „noch N Tage“, bei öffentlicher Anmeldung mit Preisen und "
            "Anmeldeknopf; verschwindet danach"
        ),
        bereich="events",
        felder="title, event (Terminnummer aus auswahl.events)",
    ),
    "album": Art(
        "Album-Auszug",
        hinweis="vier bis acht Bilder aus einem Album der Galerie",
        bereich="gallery",
        felder="title, album (Albumnummer), count (4–8)",
    ),
    "quote": Art("Zitat", hinweis="ein kurzer Text mit Namen", felder="text, name"),
    "contacts": Art(
        "Ansprechpartner",
        hinweis="ein bis vier Rollen mit Foto, Name und „Nachricht schreiben“",
        felder="title, roles [Rollennummern] (höchstens 4)",
    ),
    "faq": Art(
        "Häufige Fragen",
        hinweis="Fragen mit Antworten zum Aufklappen",
        felder="title, items [{question, answer}] (höchstens 12)",
    ),
    "partners": Art(
        "Partner und Sponsoren",
        hinweis="Logos mit Link, z. B. Unterstützer und Sponsoren",
        felder="title, items [{name, image, url}] (höchstens 12)",
    ),
    "directions": Art(
        "Anfahrt",
        hinweis="Anschrift eines Orts mit „Route planen“",
        felder="title, place (Ortsnummer), text",
    ),
    "event_list": Art(
        "Termine einer Art",
        hinweis="die nächsten Termine einer Kategorie",
        bereich="events",
        felder="title, category (Kategorienummer), count (2–10)",
    ),
    "document": Art(
        "Dokument zum Herunterladen",
        hinweis="eine Datei aus Webseite › Dokumente als Knopf",
        felder="title, document (Dokumentnummer), label",
    ),
    "video": Art(
        "Video als Link",
        hinweis="Vorschaubild mit Link zum Video, ohne Einbettung",
        felder="title, url, image (Bildnummer), text",
    ),
    "chronicle": Art(
        "Auszug aus der Chronik",
        hinweis="die neuesten Einträge der Zeitleiste",
        bereich="history",
        felder="title, count (2–6)",
    ),
    "facts": Art(
        "Zahlen auf einen Blick",
        hinweis="zwei bis sechs Zahlen mit kurzem Text",
        felder="title, items [{value, label, icon}] (2–6); icon: Symbol oder leer",
    ),
    "divider": Art(
        "Trenner",
        hinweis="Linie oder Abstand zwischen Abschnitten",
        felder="style (line|space), size (small|large)",
    ),
    "countdown": Art(
        "Countdown",
        hinweis="Tage, Stunden, Minuten und Sekunden bis zu einem Termin oder Zeitpunkt",
        felder=(
            "title, mode (event|date), event (Terminnummer aus auswahl.events, bei mode event), at "
            "(Ortszeit JJJJ-MM-TTTHH:MM, bei mode date), text, after (hide|text), after_text"
        ),
    ),
    "join": Art(
        "Mitglied werden",
        hinweis="kurzer Werbetext mit Knopf zum Online-Mitgliedsantrag",
        bereich="join",
        felder="title, text (Markdown), label (Knopf zum Online-Antrag; Bereich join muss an sein)",
    ),
    "donation": Art(
        "Spendenaufruf",
        hinweis="Spendenzweck, Bankverbindung und auf Wunsch ein Fortschrittsbalken",
        felder=(
            "title, text (Markdown), holder, iban, bic, purpose, goal (Euro, ganze Zahl), raised "
            "(Euro), label, url (https://…, z. B. Spendenseite); sind Online-Spenden eingerichtet, "
            "erscheint der Knopf „Online spenden“ von selbst"
        ),
    ),
    "hours": Art(
        "Öffnungs- und Trainingszeiten",
        hinweis="Wochentage mit Uhrzeiten, z. B. für Training oder Probe",
        felder="title, items [{day, time, note}] (höchstens 14), text",
    ),
    "columns": Art(
        "Zwei Spalten",
        hinweis="zwei Textblöcke nebeneinander",
        felder="title, items [{title, text (Markdown)}] (genau 2)",
    ),
    "table": Art(
        "Tabelle",
        hinweis="eine einfache Tabelle mit Kopfzeile",
        felder="title, head [Spaltenköpfe] (1–6), rows [[Zellen]] (höchstens 40), text",
    ),
    "timeline": Art(
        "Zeitstrahl",
        hinweis="eigene Stationen mit Zeitangabe und Text",
        felder="title, items [{when, title, text}] (höchstens 12)",
    ),
    "program": Art(
        "Programm",
        hinweis="Ablauf einer Veranstaltung mit Tagen und Uhrzeiten",
        felder="title, items [{day, time, text}] (höchstens 40, gleiche Tage hintereinander), text",
    ),
    "callout": Art(
        "Hinweis-Kasten",
        hinweis="farbiger Kasten für Info, Achtung oder Erfolg",
        felder="title, text (Markdown), style (info|warning|success)",
    ),
    "accordion": Art(
        "Aufklappbare Abschnitte",
        hinweis="Überschriften mit Text zum Aufklappen",
        felder="title, items [{title, text (Markdown)}] (höchstens 12)",
    ),
    "images": Art(
        "Bilder",
        hinweis="ein bis acht eigene Bilder mit Bildunterschrift",
        felder=(
            "title, items [{image (Bildnummer), caption}] (1–8; ein einzelnes Bild steht groß über "
            "die ganze Breite), columns (2|3|4)"
        ),
    ),
    "downloads": Art(
        "Download-Liste",
        hinweis="mehrere Dateien aus Webseite › Dokumente als Liste",
        felder="title, documents [Dokumentnummern] (höchstens 10)",
    ),
    "unit_honors": Art(
        "Würdenträger einer Untereinheit",
        hinweis="die aktuellen Würdenträger einer Untereinheit",
        bereich="honors",
        felder="title, unit (Nummer aus auswahl.units)",
    ),
    "competition": Art(
        "Ergebnisse eines Wettbewerbs",
        hinweis="Sieger und Stand eines bestimmten Wettbewerbs",
        felder="title, competition (Nummer aus auswahl.competitions), days (Frist)",
    ),
    "team": Art(
        "Mannschaft",
        hinweis="Liga, Trainingszeiten, nächste Spiele und letzte Ergebnisse einer Mannschaft",
        felder="title, team (Nummer aus auswahl.teams)",
    ),
    "matches": Art(
        "Spiele am Wochenende",
        hinweis="alle Spiele der Mannschaften von Freitag bis Sonntag, mit Ergebnis",
        felder="title",
    ),
    "albums": Art(
        "Galerie-Übersicht",
        hinweis="die ersten Alben der Galerie als Kacheln",
        bereich="gallery",
        felder="title, count (2–8), days (Frist)",
    ),
    "posts": Art(
        "Neueste Beiträge",
        hinweis="die neuesten eigenen Beiträge und die aus Instagram und Facebook",
        bereich="posts",
        felder="title, count (1–6), channel (all|instagram|facebook), days (Frist)",
    ),
    "app": Art(
        "Mitgliederbereich und App",
        hinweis="Knopf zum Mitgliederbereich, QR-Code und Hinweis auf die App",
        felder="title, text (Markdown), qr (true|false), store (true|false)",
    ),
    "live_facts": Art(
        "Zahlen aus HUBIplan",
        hinweis="Mitgliederzahl, Jahre seit der Gründung und Untereinheiten, immer aktuell",
        felder="title, items [{fact (members|years|units), label (optional)}]",
    ),
    "cover": Art(
        "Titelbild",
        hinweis="ein schmales Bild über der Überschrift der Seite",
        nur_seite=True,
    ),
}
KINDS = {k: a.name for k, a in ARTEN.items() if not a.nur_seite}
KIND_HINTS = {k: a.hinweis for k, a in ARTEN.items() if a.hinweis and not a.nur_seite}
PAGE_KINDS = {k: a.name for k, a in ARTEN.items() if a.nur_seite}
PAGE_KIND_HINTS = {k: a.hinweis for k, a in ARTEN.items() if a.hinweis and a.nur_seite}
ALL_KINDS = {**KINDS, **PAGE_KINDS}
# Welcher Bereich der Webseite eingeschaltet sein muss
KIND_NEEDS_BLOCK = {k: a.bereich for k, a in ARTEN.items() if a.bereich}

# Wie lange etwas als aktuell gilt (Ralf 14.11.2026): Tage nach dem Wettbewerb, Album oder
# Beitrag; ``None`` heißt immer. Gilt für den festen Baustein „Aktuelle Ergebnisse“ und die
# Arten unten. Ist nichts mehr aktuell, verschwindet der Abschnitt.
DAYS_CHOICES = (3, 7, 14, 30, 60, 90, 180, 365)
DAYS_BUILTINS = {"results"}
DAYS_KINDS = {"competition", "albums", "posts"}

# Webseite #122: Titelzeile und kleine Oberzeile auf dem randlosen Titelfoto (Stilregler
# hero_width=full); stehen am festen Baustein „Bilderkarussell“. Mehrere Titelzeilen (eine je
# Zeile im Feld, Nachtrag zu #122) wechseln mit den Bildern des Karussells.
HERO_KEY = "carousel"
HERO_TITLE_MAX = 120
HERO_TITLE_LINES = 6
HERO_KICKER_MAX = 60
# Webseite #123: Wasserzeichen hinter einem Abschnitt mit Hintergrund: Wappen aus dem
# Erscheinungsbild oder ein Bild aus der Bilderverwaltung (Bildnummer); fehlt = keins
MARK_LOGO = "logo"

CUSTOM_KEY = re.compile(r"^c:[a-z0-9]{1,24}$")
MAX_CUSTOM = 30
BACKGROUNDS = ("none", "light")  # dazu ``p0`` … ``p9``: Farbe aus der Palette
PALETTE_BG = re.compile(r"^p[0-9]$")
# Verlauf aus Einstellungen › Erscheinungsbild als Hintergrund (Ralf 10.11.2026)
GRADIENT_BG = re.compile(r"^g[01]$")
WIDTHS = ("content", "text", "full")
# Aussehen eines Abschnitts (Konzept webseite-individueller W1/W2, Ralf 04.12.2026): Galerie
# „Aussehen“ im Abschnittsdialog. ``flat`` ist der bisherige Stand (Hintergrund aus ``bg``);
# ``card`` und ``highlight`` heben den Abschnitt als Karte hervor, ``photo`` legt ein Bild aus
# der Bilderverwaltung hinter den Text (immer abgedunkelt, Kontrast nicht abschaltbar).
# Gespeichert werden nur Abweichungen vom Standard (erste Stufe).
LOOKS = ("flat", "card", "highlight", "photo")
ALIGNS = ("left", "center")
SPACES = ("normal", "compact", "generous")
# Kante zum nächsten Abschnitt: nur bei Farbe, Verlauf oder Bild
EDGES = ("straight", "slant", "wave")
PHOTO_FOCUS = ("center", "top", "bottom")
# Arten, die selbst ein großes Bild sind oder immer oben stehen: kein Bild dahinter
NO_PHOTO = {"carousel", "banner", "cover", "images", "album", "albums"}
# W11: Abschnitte nebeneinander. ``beside`` stellt einen Abschnitt neben den vorigen (Reihe aus
# zwei oder drei); ``split`` am ersten der Reihe teilt zwei Abschnitte 1:1, 2:1 oder 1:2. Diese
# Arten bleiben immer voll breit. Auf schmalen Bildschirmen stehen sie untereinander.
NO_ROW = {"carousel", "banner", "cover", "album", "albums", "table", "columns", "images"}
SPLITS = ("equal", "wide_first", "wide_last")
ROW_MAX = 3
# W10: Fotos dieses Abschnitts in Originalfarben, auch wenn „Fotos“ sie sonst einfärbt
TONES = ("styled", "original")
# Sprungmarke (W6 c): Kurzadresse eines Abschnitts (``#anfahrt``), eindeutig je Seite; nicht
# die festen Marken der Webseite
ANCHOR = re.compile(r"^[a-z0-9](?:[a-z0-9-]{0,28}[a-z0-9])?$")
RESERVED_ANCHORS = {"kopf", "inhalt", "fuss", "menue", "suche", "seite", "start"}
# Aufbau einer Textseite (W6 f), am festen Abschnitt „body“: einspaltig, mit Randspalte
# (Abschnitte mit Spalte „side“) oder mit Inhaltsverzeichnis aus den Überschriften
PAGE_LAYOUTS = ("single", "aside", "toc")
# Gestaltung je Seite (W12, IW-13): nur Regler für den Inhalt; Kopf, Menü und Fuß bleiben wie
# auf der ganzen Webseite, damit Besucher sich nicht verlieren
PAGE_STYLE_KEYS = (
    "font",
    "heading_font",
    "headings",
    "heading_align",
    "page_title",
    "cards",
    "corners",
    "spacing",
    "sections",
    "photos",
)


def page_style(value) -> dict:
    """Abweichende Regler einer Textseite; Unbekanntes fällt weg."""
    from . import style

    if not isinstance(value, dict):
        return {}
    result = {}
    for key in PAGE_STYLE_KEYS:
        if key in value:
            try:
                result.update(style.validate({key: value[key]}))
            except ValueError:
                continue
    return result


LOOK_FIELDS = (
    "look",
    "align",
    "space",
    "edge",
    "photo",
    "focus",
    "tone",
    "beside",
    "split",
    "anchor",
)
COLUMNS = ("main", "side")
# Zeitung: diese Bausteine standen bisher fest in der rechten Spalte
SIDE_DEFAULT = {
    "events",
    "honors",
    "units",
    "event",
    "contacts",
    "quote",
    "directions",
    "event_list",
    "document",
    "countdown",
    "hours",
    "downloads",
    "join",
    "app",
    "unit_honors",
}

# Zahlen aus HUBIplan (nur Summen, keine Personendaten) → Vorgabetext auf der Webseite
LIVE_FACTS = {
    "members": gettext_noop("Mitglieder"),
    "years": gettext_noop("Jahre Vereinsgeschichte"),
    "units": gettext_noop("Untereinheiten"),
}
APP_STORE_URL = "https://play.google.com/store/apps/details?id=de.hubiplan.app"

TITLE_MAX = 150
TEXT_MAX = 10000
SHORT_MAX = 500
LABEL_MAX = 60
URL_MAX = 500
NOTE_MAX = 120
EVENT_DAYS_AHEAD = 400


class Invalid(ValueError):
    pass


def is_custom(key: str) -> bool:
    return isinstance(key, str) and bool(CUSTOM_KEY.match(key))


def _mark(value):
    """Wasserzeichen: ``"logo"``, eine Bildnummer oder ``None``."""
    if value == MARK_LOGO:
        return value
    if isinstance(value, int) and not isinstance(value, bool) and value > 0:
        return value
    return None


def _hero_text(value, limit: int, lines: int = 1) -> str:
    """Text auf dem Titelfoto: je Zeile ohne doppelte Leerzeichen, leere Zeilen fallen weg."""
    if not isinstance(value, str):
        return ""
    rows = [" ".join(r.split())[:limit] for r in value.splitlines()]
    return "\n".join([r for r in rows if r][:lines])


def _hero_rows(value) -> list[str]:
    return [r for r in value.split("\n") if r] if isinstance(value, str) else []


def _layout(item: dict, key_or_kind: str) -> dict:
    """Gestaltung eines Eintrags: unbekannte Werte fallen auf den Standard zurück."""
    bg = item.get("bg")
    width = item.get("width")
    column = item.get("column")
    extra = {"mark": mark} if (mark := _mark(item.get("mark"))) is not None else {}
    bg = (
        bg
        if bg in BACKGROUNDS
        or (isinstance(bg, str) and (PALETTE_BG.match(bg) or GRADIENT_BG.match(bg)))
        else "none"
    )
    extra.update(_look_fields(item, key_or_kind, bg))
    return {
        **extra,
        "bg": bg,
        "width": width if width in WIDTHS else "content",
        "column": column
        if column in COLUMNS
        else ("side" if key_or_kind in SIDE_DEFAULT else "main"),
    }


def _look_fields(item: dict, key_or_kind: str, bg: str) -> dict:
    """Aussehen aus der Galerie (W1/W2): nur bekannte, vom Standard abweichende Stufen."""
    result = {}
    look = item.get("look")
    if look in LOOKS[1:] and not (look == "photo" and key_or_kind in NO_PHOTO):
        result["look"] = look
    for field, choices in (("align", ALIGNS), ("space", SPACES), ("tone", TONES)):
        if item.get(field) in choices[1:]:
            result[field] = item[field]
    if is_anchor(item.get("anchor")):
        result["anchor"] = item["anchor"]
    if result.get("look") == "photo":
        photo = item.get("photo")
        if isinstance(photo, int) and not isinstance(photo, bool) and photo > 0:
            result["photo"] = photo
        if item.get("focus") in PHOTO_FOCUS[1:]:
            result["focus"] = item["focus"]
    # Eine Kante gibt es nur an einer Fläche in Farbe, Verlauf oder mit Bild
    colored = result.get("look") == "photo" or (
        result.get("look") is None and bg not in BACKGROUNDS
    )
    if colored and item.get("edge") in EDGES[1:]:
        result["edge"] = item["edge"]
    return result


def is_anchor(value) -> bool:
    return isinstance(value, str) and bool(ANCHOR.match(value)) and value not in RESERVED_ANCHORS


def _anchors(result: list[dict]) -> None:
    """Jede Sprungmarke nur einmal je Seite: die erste behält sie."""
    seen = set()
    for entry in result:
        anchor = entry.get("anchor")
        if anchor in seen:
            del entry["anchor"]
        elif anchor:
            seen.add(anchor)


def clean_days(value) -> int | None:
    """Frist in Tagen aus gespeicherten Daten; Unbekanntes heißt „immer“."""
    if isinstance(value, bool) or not isinstance(value, int):
        return None
    return value if value in DAYS_CHOICES else None


def cutoff(days_value: int | None) -> datetime.date | None:
    """Ältester Tag, der bei dieser Frist noch als aktuell gilt (Ortszeit)."""
    if days_value is None:
        return None
    return timezone.localdate() - datetime.timedelta(days=days_value)


def builtin_days(sections: list[dict], key: str) -> int | None:
    """Frist eines festen Bausteins aus der (normalisierten) Liste."""
    return next((s.get("days") for s in sections if s.get("key") == key and "kind" not in s), None)


def normalize(value, builtin_keys, default_off, kinds=KINDS) -> list[dict]:
    """Gespeicherte Liste → vollständige Liste in Reihenfolge (neue Bausteine hinten)."""
    result, seen = [], set()
    for item in value or []:
        key = item.get("key") if isinstance(item, dict) else None
        if not isinstance(key, str) or key in seen:
            continue
        if key in builtin_keys:
            seen.add(key)
            entry = {"key": key, "on": bool(item.get("on", True)), **_layout(item, key)}
            if key in DAYS_BUILTINS:
                entry["days"] = clean_days(item.get("days"))
            if key == "body" and item.get("page_layout") in PAGE_LAYOUTS[1:]:
                entry["page_layout"] = item["page_layout"]
            if key == "body" and (chosen := page_style(item.get("page_style"))):
                entry["page_style"] = chosen
            if key == HERO_KEY:
                for field, limit, lines in (
                    ("title", HERO_TITLE_MAX, HERO_TITLE_LINES),
                    ("kicker", HERO_KICKER_MAX, 1),
                ):
                    if text := _hero_text(item.get(field), limit, lines):
                        entry[field] = text
            result.append(entry)
        elif is_custom(key) and item.get("kind") in kinds:
            seen.add(key)
            data = item.get("data")
            result.append(
                {
                    "key": key,
                    "kind": item["kind"],
                    "on": bool(item.get("on", True)),
                    **_layout(item, item["kind"]),
                    "data": data if isinstance(data, dict) else {},
                }
            )
    for key in builtin_keys:
        if key not in seen:
            entry = {"key": key, "on": key not in default_off, **_layout({}, key)}
            if key in DAYS_BUILTINS:
                entry["days"] = None
            result.append(entry)
    _rows(result, value or [])
    _anchors(result)
    return result


def _rows(result: list[dict], given: list) -> None:
    """Reihen (W11): ``beside`` nur, wenn beide Arten in eine Reihe dürfen, in derselben Spalte
    und höchstens drei nebeneinander; ``split`` nur am ersten einer Zweierreihe."""
    wanted = {
        item.get("key"): item
        for item in given
        if isinstance(item, dict) and isinstance(item.get("key"), str)
    }
    size = 1
    for i, entry in enumerate(result):
        item = wanted.get(entry["key"], {})
        prev = result[i - 1] if i else None
        ok = (
            item.get("beside") is True
            and prev is not None
            and entry.get("kind", entry["key"]) not in NO_ROW
            and prev.get("kind", prev["key"]) not in NO_ROW
            and prev["column"] == entry["column"]
            and size < ROW_MAX
        )
        if ok:
            entry["beside"] = True
            size += 1
        else:
            size = 1
    for i, entry in enumerate(result):
        item = wanted.get(entry["key"], {})
        nxt = result[i + 1] if i + 1 < len(result) else None
        two = (
            nxt is not None
            and nxt.get("beside")
            and not entry.get("beside")
            and not (i + 2 < len(result) and result[i + 2].get("beside"))
        )
        if two and item.get("split") in SPLITS[1:]:
            entry["split"] = item["split"]


# --- Prüfen beim Speichern ---


def _text(value, limit: int, label: str) -> str:
    if value is None:
        return ""
    if not isinstance(value, str):
        raise Invalid(gettext("{x0}: bitte als Text angeben.").format(x0=label))
    value = value.strip()
    if len(value) > limit:
        raise Invalid(gettext("{x0}: höchstens {x1} Zeichen.").format(x0=label, x1=limit))
    return value


def _choice(value, choices, default):
    return value if value in choices else default


def _ref(value, known: set[int]) -> int | None:
    """Verweis auf ein Bild, Album, Termin oder eine Rolle; Gelöschtes fällt weg."""
    return (
        value if isinstance(value, int) and not isinstance(value, bool) and value in known else None
    )


def _target(value, refs: dict) -> dict | None:
    """Ziel eines Knopfs oder einer Kachel: Menüpunkt (Seite, Kontakt …), Untereinheit (Webseite
    #111), Termin oder Link."""
    if not isinstance(value, dict):
        return None
    # Sprungmarke (W6 c): Abschnitt einer Seite; ohne Seite die Startseite
    anchor = {"anchor": value["anchor"]} if is_anchor(value.get("anchor")) else {}
    page = value.get("page")
    if isinstance(page, str) and page:
        return {"page": page, **anchor} if page in refs["pages"] else None
    if anchor:
        return anchor
    if "unit" in value:
        unit = _ref(value.get("unit"), refs["units"])
        return {"unit": unit} if unit is not None else None
    event = _ref(value.get("event"), refs["events"])
    if event is not None:
        return {"event": event}
    url = value.get("url")
    if isinstance(url, str) and url.strip():
        url = url.strip()
        if len(url) > URL_MAX or not re.match(r"^https?://[^\s/]+\.[^\s]+$", url):
            raise Invalid(gettext("Bitte eine Adresse mit https:// angeben."))
        return {"url": url}
    return None


LOCAL_TIME = re.compile(r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$")


def _local_time(value) -> str:
    """Zeitpunkt als Ortszeit „JJJJ-MM-TTTHH:MM“ (wie ein datetime-local-Feld), leer erlaubt."""
    if value in (None, ""):
        return ""
    if isinstance(value, str) and LOCAL_TIME.match(value[:16]):
        try:
            datetime.datetime.strptime(value[:16], "%Y-%m-%dT%H:%M")
            return value[:16]
        except ValueError:
            pass
    raise Invalid(gettext("Zeitpunkt bitte als Datum mit Uhrzeit angeben."))


def _iban(value) -> str:
    """IBAN ohne Leerzeichen, in Großbuchstaben; leer erlaubt."""
    if value in (None, ""):
        return ""
    iban = re.sub(r"\s", "", value).upper() if isinstance(value, str) else ""
    if not re.match(r"^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$", iban):
        raise Invalid(gettext("Bitte eine gültige IBAN angeben."))
    return iban


def _amount(value) -> int | None:
    """Betrag in ganzen Euro (0 bis 10 Millionen) oder leer."""
    if value in (None, ""):
        return None
    if isinstance(value, bool) or not isinstance(value, int | float) or not 0 <= value <= 10**7:
        raise Invalid(gettext("Beträge bitte in ganzen Euro angeben."))
    return int(value)


def _items(data: dict, limit: int, message: str) -> list[dict]:
    """Einträge einer Liste (Fragen, Partner, Zahlen); höchstens ``limit``."""
    items = data.get("items") if isinstance(data.get("items"), list) else []
    if len(items) > limit:
        raise Invalid(message)
    return [i if isinstance(i, dict) else {} for i in items]


def _url(value) -> str:
    """Adresse nach außen (https://…) oder leer."""
    if not isinstance(value, str) or not value.strip() or value.strip() == "https://":
        return ""
    url = value.strip()
    if len(url) > URL_MAX or not re.match(r"^https?://[^\s/]+\.[^\s]+$", url):
        raise Invalid(gettext("Bitte eine Adresse mit https:// angeben."))
    return url


def _pruefe_text(data: dict, refs: dict, title: str) -> dict:
    return {"title": title, "text": _text(data.get("text"), TEXT_MAX, gettext("Text"))}


def _pruefe_text_image(data: dict, refs: dict, title: str) -> dict:
    return {
        "title": title,
        "text": _text(data.get("text"), TEXT_MAX, gettext("Text")),
        "image": _ref(data.get("image"), refs["images"]),
        "side": _choice(data.get("side"), ("left", "right", "top", "bottom"), "right"),
        "size": _choice(data.get("size"), ("small", "half"), "half"),
        # #491: Bildplatz ohne Bild im Entwurf, mit Notiz für die Vorschau
        "image_note": _text(data.get("image_note"), NOTE_MAX, gettext("Notiz zum Bild")),
    }


def _pruefe_banner(data: dict, refs: dict, title: str) -> dict:
    return {
        "image": _ref(data.get("image"), refs["images"]),
        "line": _text(data.get("line"), TITLE_MAX, gettext("Zeile")),
        "height": _choice(data.get("height"), ("low", "high"), "low"),
    }


def _pruefe_cover(data: dict, refs: dict, title: str) -> dict:
    return {"image": _ref(data.get("image"), refs["images"])}


def _pruefe_buttons(data: dict, refs: dict, title: str) -> dict:
    items = data.get("buttons") if isinstance(data.get("buttons"), list) else []
    if len(items) > 3:
        raise Invalid(gettext("Höchstens drei Knöpfe."))
    buttons = []
    for b in items:
        b = b if isinstance(b, dict) else {}
        buttons.append(
            {
                "label": _text(b.get("label"), LABEL_MAX, gettext("Beschriftung")),
                "target": _target(b.get("target"), refs),
                # Symbol (W6 d): Schlüssel aus symbols.SYMBOLS, leer = keins
                "icon": symbols.clean(b.get("icon")),
            }
        )
    return {
        "title": title,
        "buttons": buttons,
        "align": _choice(data.get("align"), ("left", "center", "right"), "left"),
    }


def _pruefe_tiles(data: dict, refs: dict, title: str) -> dict:
    items = data.get("tiles") if isinstance(data.get("tiles"), list) else []
    if len(items) > 6:
        raise Invalid(gettext("Höchstens sechs Kacheln."))
    tiles = []
    for k in items:
        k = k if isinstance(k, dict) else {}
        tiles.append(
            {
                "title": _text(k.get("title"), TITLE_MAX, gettext("Titel")),
                "text": _text(k.get("text"), SHORT_MAX, gettext("Text")),
                "image": _ref(k.get("image"), refs["images"]),
                "target": _target(k.get("target"), refs),
                # Webseite #115: Knopf unten in der Kachel (nur mit Ziel sichtbar)
                "button": _text(k.get("button"), LABEL_MAX, gettext("Knopftext")),
                "icon": symbols.clean(k.get("icon")),
            }
        )
    columns = data.get("columns")
    return {"title": title, "tiles": tiles, "columns": columns if columns in (2, 3) else 3}


def _pruefe_event(data: dict, refs: dict, title: str) -> dict:
    return {"title": title, "event": _ref(data.get("event"), refs["events"])}


def _pruefe_album(data: dict, refs: dict, title: str) -> dict:
    count = data.get("count")
    return {
        "title": title,
        "album": _ref(data.get("album"), refs["albums"]),
        "count": count if isinstance(count, int) and 4 <= count <= 8 else 4,
    }


def _pruefe_quote(data: dict, refs: dict, title: str) -> dict:
    return {
        "text": _text(data.get("text"), SHORT_MAX * 2, gettext("Zitat")),
        "name": _text(data.get("name"), TITLE_MAX, gettext("Name")),
    }


def _pruefe_faq(data: dict, refs: dict, title: str) -> dict:
    items = _items(data, 12, gettext("Höchstens zwölf Fragen."))
    return {
        "title": title,
        "items": [
            {
                "question": _text(i.get("question"), TITLE_MAX, gettext("Frage")),
                "answer": _text(i.get("answer"), TEXT_MAX // 5, gettext("Antwort")),
            }
            for i in items
        ],
    }


def _pruefe_partners(data: dict, refs: dict, title: str) -> dict:
    items = _items(data, 12, gettext("Höchstens zwölf Partner."))
    return {
        "title": title,
        "items": [
            {
                "name": _text(i.get("name"), LABEL_MAX * 2, gettext("Name")),
                "image": _ref(i.get("image"), refs["images"]),
                "url": _url(i.get("url")),
            }
            for i in items
        ],
    }


def _pruefe_directions(data: dict, refs: dict, title: str) -> dict:
    return {
        "title": title,
        "place": _ref(data.get("place"), refs["places"]),
        "text": _text(data.get("text"), SHORT_MAX * 2, gettext("Text")),
    }


def _pruefe_event_list(data: dict, refs: dict, title: str) -> dict:
    count = data.get("count")
    return {
        "title": title,
        "category": _ref(data.get("category"), refs["categories"]),
        "count": count if isinstance(count, int) and 2 <= count <= 10 else 4,
    }


def _pruefe_document(data: dict, refs: dict, title: str) -> dict:
    return {
        "title": title,
        "document": _ref(data.get("document"), refs["documents"]),
        "label": _text(data.get("label"), LABEL_MAX, gettext("Beschriftung")),
    }


def _pruefe_video(data: dict, refs: dict, title: str) -> dict:
    return {
        "title": title,
        "url": _url(data.get("url")),
        "image": _ref(data.get("image"), refs["images"]),
        "text": _text(data.get("text"), SHORT_MAX, gettext("Text")),
    }


def _pruefe_chronicle(data: dict, refs: dict, title: str) -> dict:
    count = data.get("count")
    return {"title": title, "count": count if isinstance(count, int) and 2 <= count <= 6 else 3}


def _pruefe_facts(data: dict, refs: dict, title: str) -> dict:
    items = _items(data, 6, gettext("Höchstens sechs Zahlen."))
    return {
        "title": title,
        "items": [
            {
                "value": _text(i.get("value"), 20, gettext("Zahl")),
                "label": _text(i.get("label"), LABEL_MAX, gettext("Text")),
                "icon": symbols.clean(i.get("icon")),
            }
            for i in items
        ],
    }


def _pruefe_divider(data: dict, refs: dict, title: str) -> dict:
    return {
        "style": _choice(data.get("style"), ("line", "space"), "line"),
        "size": _choice(data.get("size"), ("small", "large"), "small"),
    }


def _pruefe_countdown(data: dict, refs: dict, title: str) -> dict:
    mode = _choice(data.get("mode"), ("event", "date"), "event")
    return {
        "title": title,
        "mode": mode,
        "event": _ref(data.get("event"), refs["events"]) if mode == "event" else None,
        "at": _local_time(data.get("at")) if mode == "date" else "",
        "text": _text(data.get("text"), SHORT_MAX, gettext("Text")),
        "after": _choice(data.get("after"), ("hide", "text"), "hide"),
        "after_text": _text(data.get("after_text"), SHORT_MAX, gettext("Text nach Ablauf")),
    }


def _pruefe_join(data: dict, refs: dict, title: str) -> dict:
    return {
        "title": title,
        "text": _text(data.get("text"), TEXT_MAX // 5, gettext("Text")),
        "label": _text(data.get("label"), LABEL_MAX, gettext("Beschriftung")),
    }


def _pruefe_donation(data: dict, refs: dict, title: str) -> dict:
    return {
        "title": title,
        "text": _text(data.get("text"), TEXT_MAX // 5, gettext("Text")),
        "holder": _text(data.get("holder"), LABEL_MAX * 2, gettext("Kontoinhaber")),
        "iban": _iban(data.get("iban")),
        "bic": _text(data.get("bic"), 11, gettext("BIC")),
        "purpose": _text(data.get("purpose"), LABEL_MAX * 2, gettext("Verwendungszweck")),
        "goal": _amount(data.get("goal")),
        "raised": _amount(data.get("raised")),
        "label": _text(data.get("label"), LABEL_MAX, gettext("Beschriftung")),
        "url": _url(data.get("url")),
    }


def _pruefe_hours(data: dict, refs: dict, title: str) -> dict:
    items = _items(data, 14, gettext("Höchstens 14 Zeilen."))
    return {
        "title": title,
        "items": [
            {
                "day": _text(i.get("day"), LABEL_MAX, gettext("Tag")),
                "time": _text(i.get("time"), LABEL_MAX, gettext("Uhrzeit")),
                "note": _text(i.get("note"), LABEL_MAX * 2, gettext("Hinweis")),
            }
            for i in items
        ],
        "text": _text(data.get("text"), SHORT_MAX, gettext("Text")),
    }


def _pruefe_columns(data: dict, refs: dict, title: str) -> dict:
    items = _items(data, 2, gettext("Höchstens zwei Spalten."))
    items += [{}] * (2 - len(items))
    return {
        "title": title,
        "items": [
            {
                "title": _text(i.get("title"), TITLE_MAX, gettext("Überschrift")),
                "text": _text(i.get("text"), TEXT_MAX // 2, gettext("Text")),
            }
            for i in items
        ],
    }


def _pruefe_table(data: dict, refs: dict, title: str) -> dict:
    head = data.get("head") if isinstance(data.get("head"), list) else []
    if not 1 <= len(head) <= 6:
        raise Invalid(gettext("Eine Tabelle hat eine bis sechs Spalten."))
    rows = data.get("rows") if isinstance(data.get("rows"), list) else []
    if len(rows) > 40:
        raise Invalid(gettext("Höchstens 40 Zeilen."))
    cell = gettext("Zelle")
    return {
        "title": title,
        "head": [_text(h, LABEL_MAX, cell) for h in head],
        "rows": [
            [
                _text(r[c] if isinstance(r, list) and c < len(r) else "", LABEL_MAX * 2, cell)
                for c in range(len(head))
            ]
            for r in rows
        ],
        "text": _text(data.get("text"), SHORT_MAX, gettext("Text")),
    }


def _pruefe_timeline(data: dict, refs: dict, title: str) -> dict:
    items = _items(data, 12, gettext("Höchstens zwölf Stationen."))
    return {
        "title": title,
        "items": [
            {
                "when": _text(i.get("when"), LABEL_MAX, gettext("Zeitangabe")),
                "title": _text(i.get("title"), TITLE_MAX, gettext("Titel")),
                "text": _text(i.get("text"), SHORT_MAX, gettext("Text")),
            }
            for i in items
        ],
    }


def _pruefe_program(data: dict, refs: dict, title: str) -> dict:
    items = _items(data, 40, gettext("Höchstens 40 Programmpunkte."))
    return {
        "title": title,
        "items": [
            {
                "day": _text(i.get("day"), LABEL_MAX, gettext("Tag")),
                "time": _text(i.get("time"), 20, gettext("Uhrzeit")),
                "text": _text(i.get("text"), SHORT_MAX, gettext("Programmpunkt")),
            }
            for i in items
        ],
        "text": _text(data.get("text"), SHORT_MAX, gettext("Text")),
    }


def _pruefe_callout(data: dict, refs: dict, title: str) -> dict:
    return {
        "title": title,
        "text": _text(data.get("text"), TEXT_MAX // 5, gettext("Text")),
        "style": _choice(data.get("style"), ("info", "warning", "success"), "info"),
    }


def _pruefe_accordion(data: dict, refs: dict, title: str) -> dict:
    items = _items(data, 12, gettext("Höchstens zwölf Abschnitte."))
    return {
        "title": title,
        "items": [
            {
                "title": _text(i.get("title"), TITLE_MAX, gettext("Überschrift")),
                "text": _text(i.get("text"), TEXT_MAX // 2, gettext("Text")),
            }
            for i in items
        ],
    }


def _pruefe_images(data: dict, refs: dict, title: str) -> dict:
    items = _items(data, 8, gettext("Höchstens acht Bilder."))
    columns = data.get("columns")
    return {
        "title": title,
        "items": [
            {
                "image": _ref(i.get("image"), refs["images"]),
                "caption": _text(i.get("caption"), SHORT_MAX // 2, gettext("Bildunterschrift")),
                "note": _text(i.get("note"), NOTE_MAX, gettext("Notiz zum Bild")),
            }
            for i in items
        ],
        "columns": columns if columns in (2, 3, 4) else 3,
    }


def _pruefe_downloads(data: dict, refs: dict, title: str) -> dict:
    docs = data.get("documents") if isinstance(data.get("documents"), list) else []
    if len(docs) > 10:
        raise Invalid(gettext("Höchstens zehn Dokumente."))
    result = []
    for d in docs:
        d = _ref(d, refs["documents"])
        if d is not None and d not in result:
            result.append(d)
    return {"title": title, "documents": result}


def _pruefe_unit_honors(data: dict, refs: dict, title: str) -> dict:
    return {"title": title, "unit": _ref(data.get("unit"), refs["units"])}


def _pruefe_competition(data: dict, refs: dict, title: str) -> dict:
    return {
        "title": title,
        "competition": _ref(data.get("competition"), refs["competitions"]),
        "days": clean_days(data.get("days")),
    }


def _pruefe_team(data: dict, refs: dict, title: str) -> dict:
    return {"title": title, "team": _ref(data.get("team"), refs["teams"])}


def _pruefe_matches(data: dict, refs: dict, title: str) -> dict:
    return {"title": title}


def _pruefe_albums(data: dict, refs: dict, title: str) -> dict:
    count = data.get("count")
    return {
        "title": title,
        "count": count if isinstance(count, int) and 2 <= count <= 8 else 4,
        "days": clean_days(data.get("days")),
    }


def _pruefe_posts(data: dict, refs: dict, title: str) -> dict:
    count = data.get("count")
    return {
        "title": title,
        "count": count if isinstance(count, int) and 1 <= count <= 6 else 3,
        "channel": _choice(data.get("channel"), ("all", "own", "instagram", "facebook"), "all"),
        "days": clean_days(data.get("days")),
    }


def _pruefe_app(data: dict, refs: dict, title: str) -> dict:
    return {
        "title": title,
        "text": _text(data.get("text"), TEXT_MAX // 5, gettext("Text")),
        "qr": data.get("qr") is not False,
        "store": data.get("store") is not False,
    }


def _pruefe_live_facts(data: dict, refs: dict, title: str) -> dict:
    items = data.get("items") if isinstance(data.get("items"), list) else []
    if len(items) > len(LIVE_FACTS):
        raise Invalid(gettext("Jede Zahl nur einmal."))
    result = []
    for i in items:
        i = i if isinstance(i, dict) else {}
        fact = i.get("fact")
        if fact not in LIVE_FACTS or any(r["fact"] == fact for r in result):
            raise Invalid(gettext("Unbekannte Zahl."))
        result.append({"fact": fact, "label": _text(i.get("label"), LABEL_MAX, gettext("Text"))})
    return {"title": title, "items": result}


def _pruefe_contacts(data: dict, refs: dict, title: str) -> dict:
    items = data.get("roles") if isinstance(data.get("roles"), list) else []
    if len(items) > 4:
        raise Invalid(gettext("Höchstens vier Ansprechpartner."))
    roles = []
    for r in items:
        r = _ref(r, refs["roles"])
        if r is not None and r not in roles:
            roles.append(r)
    return {"title": title, "roles": roles}


def _clean_data(kind: str, data: dict, refs: dict) -> dict:
    if kind not in PRUEFEN:
        raise Invalid(gettext("Unbekannte Abschnittsart."))
    title = _text(data.get("title"), TITLE_MAX, gettext("Überschrift"))
    return PRUEFEN[kind](data, refs, title)


def references(website) -> dict:
    """Was ein Abschnitt verwenden darf: Bilder, Alben, Termine, Rollen und Menüpunkte."""

    from . import menu
    from .content_models import GalleryAlbum, WebsiteDocument, WebsiteImage
    from .public import SiteView

    site = SiteView(website)
    return {
        "places": set(
            Place.objects.filter(organization=site.area, is_active=True).values_list(
                "pk", flat=True
            )
        ),
        "categories": set(
            EventCategory.objects.filter(organization=site.area, is_active=True).values_list(
                "pk", flat=True
            )
        ),
        "documents": set(
            WebsiteDocument.objects.filter(website=website, published=True).values_list(
                "pk", flat=True
            )
        ),
        "images": set(WebsiteImage.objects.filter(website=website).values_list("pk", flat=True)),
        "albums": set(GalleryAlbum.objects.filter(website=website).values_list("pk", flat=True)),
        "events": set(
            Event.objects.filter(
                organization=site.area, visibility=Event.Visibility.PUBLIC
            ).values_list("pk", flat=True)
        ),
        "roles": set(site.own_roles().filter(on_website=True).values_list("pk", flat=True)),
        "units": {u.pk for u in site.units},
        "competitions": set(competition_choices(site).values_list("pk", flat=True)),
        "teams": set(teams_public.teams(site.org).values_list("pk", flat=True)),
        "pages": {
            key
            for key, item in menu.items(website).items()
            if not item["heading"] and not key.startswith("link:")
        },
    }


def competition_choices(site):
    """Wettbewerbe, die eine Webseite zeigen darf (ohne „nicht auf der Webseite“)."""

    return Competition.objects.filter(organization=site.org).exclude(
        website=Competition.Website.OFF
    )


def validate(value, website, builtin_keys, default_off, kinds=KINDS) -> list[dict]:
    """Prüft die Liste aus der Verwaltung; wirft Invalid mit einer lesbaren Meldung."""
    if not isinstance(value, list) or not all(
        isinstance(v, dict) and isinstance(v.get("key"), str) and isinstance(v.get("on"), bool)
        for v in value
    ):
        raise Invalid(gettext("Bausteine der Startseite bitte als Liste angeben."))
    custom = [v for v in value if v["key"] not in builtin_keys]
    for v in custom:
        if not is_custom(v["key"]) or v.get("kind") not in kinds:
            raise Invalid(gettext("Unbekannter Baustein: {x0}").format(x0=v["key"]))
        if v.get("data") is not None and not isinstance(v.get("data"), dict):
            raise Invalid(gettext("Unbekannter Baustein: {x0}").format(x0=v["key"]))
    if len(custom) > MAX_CUSTOM:
        raise Invalid(gettext("Höchstens {x0} eigene Abschnitte.").format(x0=MAX_CUSTOM))
    if sum(1 for v in custom if v.get("kind") == "cover") > 1:
        raise Invalid(gettext("Eine Seite hat höchstens ein Titelbild."))
    for v in value:
        if v["key"] != HERO_KEY:
            continue
        for field, limit, lines in (
            ("title", HERO_TITLE_MAX, HERO_TITLE_LINES),
            ("kicker", HERO_KICKER_MAX, 1),
        ):
            given = v.get(field)
            if given is None:
                continue
            if not isinstance(given, str):
                raise Invalid(gettext("Bitte einen Text angeben."))
            rows = [r.strip() for r in given.splitlines() if r.strip()]
            if len(rows) > lines:
                raise Invalid(
                    gettext("Höchstens {x0} Titelzeilen auf dem Titelfoto.").format(x0=lines)
                )
            if any(len(r) > limit for r in rows):
                raise Invalid(
                    gettext(
                        "Der Text auf dem Titelfoto ist zu lang (höchstens {x0} Zeichen)."
                    ).format(x0=limit)
                )
    marks = {m for v in value if isinstance(m := _mark(v.get("mark")), int)}
    marks |= {v["photo"] for v in value if isinstance(v.get("photo"), int)}
    refs = references(website) if (custom or marks) and website is not None else None
    result = normalize(value, builtin_keys, default_off, kinds)
    for item in result:
        # Unbekannte Bilder fallen weg wie andere Verweise (Webseite #123)
        if isinstance(item.get("mark"), int) and (
            refs is None or item["mark"] not in refs["images"]
        ):
            del item["mark"]
        if isinstance(item.get("photo"), int) and (
            refs is None or item["photo"] not in refs["images"]
        ):
            del item["photo"]
    for item in result:
        if "kind" in item:
            if refs is None:
                raise Invalid(gettext("Unbekannter Baustein: {x0}").format(x0=item["key"]))
            item["data"] = _clean_data(item["kind"], item["data"], refs)
    return result


# --- Öffentliche Schnittstelle ---


def image_ids(sections: list[dict]) -> set[int]:
    """Bilder eingeschalteter Abschnitte (dürfen öffentlich ausgeliefert werden)."""
    ids = set()
    for s in sections:
        if s.get("on") and isinstance(s.get("mark"), int):
            ids.add(s["mark"])
        if s.get("on") and isinstance(s.get("photo"), int):
            ids.add(s["photo"])
        if not s.get("on") or "kind" not in s:
            continue
        data = s["data"]
        if isinstance(data.get("image"), int):
            ids.add(data["image"])
        for tile in [*(data.get("tiles") or []), *(data.get("items") or [])]:
            if isinstance(tile, dict) and isinstance(tile.get("image"), int):
                ids.add(tile["image"])
    return ids


def text_image_keys(sections: list[dict]) -> set[str]:
    """Schlüssel der Bilder, die als ``![…](bild:<key>)`` im Text eingeschalteter Abschnitte
    stehen (#415). Sie dürfen wie Bilder mit eigener Bildnummer öffentlich ausgeliefert werden."""
    from .content import _IMAGE_KEY

    keys: set[str] = set()

    def walk(value):
        if isinstance(value, str):
            if "bild:" in value:
                keys.update(_IMAGE_KEY.findall(value))
        elif isinstance(value, dict):
            for v in value.values():
                walk(v)
        elif isinstance(value, list):
            for v in value:
                walk(v)

    for s in sections:
        if s.get("on") and "kind" in s:
            walk(s.get("data"))
    return keys


def public(site, home_keys: list[str], event_entry) -> list[dict]:
    """Eingeschaltete Abschnitte mit Inhalt für die Webseite, in Reihenfolge.

    Feste Bausteine erscheinen nur, wenn sie in ``home_keys`` stehen (an und Bereich an);
    eigene Abschnitte ohne Inhalt fallen weg. ``event_entry`` macht aus einem Einzeltermin
    die Angaben wie unter ``events/``."""
    from .models import normalize_home_sections

    return resolve(site, normalize_home_sections(site.site.home_sections), home_keys, event_entry)


def resolve(
    site, sections: list[dict], builtin_keys, event_entry, builtin_on: bool = False
) -> list[dict]:
    """Abschnitte (Startseite oder Textseite) mit aufgelöstem Inhalt für die Webseite.

    ``builtin_on``: ausgeschaltete feste Abschnitte weglassen (Seiten der Untereinheiten)."""
    from . import menu

    images = _images(site, image_ids(sections))
    known = None
    result = []
    for s in sections:
        layout = {"key": s["key"], "bg": s["bg"], "width": s["width"], "column": s["column"]}
        for field in LOOK_FIELDS + ("page_layout", "page_style"):
            if field in s and field != "photo":
                layout[field] = s[field]
        if s.get("look") == "photo" and isinstance(s.get("photo"), int) and s["photo"] in images:
            layout["photo"] = images[s["photo"]]
        mark = s.get("mark")
        if mark == MARK_LOGO:
            layout["mark"] = MARK_LOGO
        elif isinstance(mark, int) and mark in images:
            layout["mark"] = images[mark]
        if "kind" not in s:
            if s["key"] in builtin_keys and (s["on"] or not builtin_on):
                extra = {}
                if titles := _hero_rows(s.get("title")):
                    extra["hero_titles"] = titles
                if s.get("kicker"):
                    extra["hero_kicker"] = s["kicker"]
                result.append({**layout, "kind": s["key"], **extra})
            continue
        needs = KIND_NEEDS_BLOCK.get(s["kind"])
        if not s["on"] or (needs and not site.site.block_on(needs)):
            continue
        if known is None:
            known = menu.items(site.site, public_site=site)
        content = _content(site, s["kind"], s["data"], images, known, event_entry)
        if content is not None:
            result.append({**layout, "kind": s["kind"], **content})
    return result


# --- Textseiten (G4) ---


# Der bisherige Inhalt einer Textseite (Bild oben und Text) ist ein fester Abschnitt; ohne
# eigene Abschnitte sieht die Seite aus wie vorher.
def skeleton(sections) -> list[tuple]:
    """Aufbau der Abschnitte ohne Inhalt: Reihenfolge, Art, an/aus, Aussehen (F7).
    Wer nur Inhalte bearbeiten darf, darf daran nichts ändern."""
    return [
        (
            s.get("key"),
            s.get("kind"),
            s.get("on"),
            s.get("bg"),
            s.get("width"),
            s.get("column"),
            s.get("mark"),
            s.get("page_layout"),
            str(s.get("page_style")),
            *(s.get(f) for f in LOOK_FIELDS),
        )
        for s in sections
        if isinstance(s, dict)
    ]


class Clash(ValueError):
    """Zwei Personen haben denselben Abschnitt geändert; ``key`` nennt ihn."""

    def __init__(self, key: str):
        super().__init__(key)
        self.key = key


def merge(base: list[dict], current: list[dict], mine: list[dict]) -> list[dict]:
    """Gleichzeitiges Bearbeiten der Startseite: Abgleich je Abschnitt.

    Die Abschnitte werden als ganze Liste gespeichert. ``base`` ist der Stand, den die Person
    geladen hat, ``mine`` ihr neuer Stand, ``current`` der gespeicherte. Übernommen wird aus
    ``mine`` nur, was die Person selbst geändert hat; alles andere bleibt, wie es inzwischen
    gespeichert ist. Haben beide denselben Abschnitt verschieden geändert, wirft das ``Clash``.

    Reihenfolge: Hat die Person nichts umgestellt, hinzugefügt oder entfernt, gilt die
    gespeicherte; sonst ihre, mit inzwischen von anderen ergänzten Abschnitten am Ende.
    Alle drei Listen müssen gleich aufbereitet sein (``validate`` oder ``normalize``).
    """
    b = {s["key"]: s for s in base}
    c = {s["key"]: s for s in current}
    m = {s["key"]: s for s in mine}
    if list(m) == list(b):
        order = list(c)
    else:
        order = [*m, *(k for k in c if k not in b and k not in m)]
    result = []
    for key in order:
        was, now, own = b.get(key), c.get(key), m.get(key)
        if own is None and was is not None:
            continue  # von dieser Person entfernt (Prüfung unten)
        if was is None:
            # Neu: von dieser Person oder inzwischen von jemand anderem
            if own is not None and now is not None and own != now:
                raise Clash(key)
            result.append(own if own is not None else now)
        elif now is None:
            continue  # inzwischen von jemand anderem entfernt (Prüfung unten)
        elif own == was or own == now:
            result.append(now)
        elif now == was:
            result.append(own)
        else:
            raise Clash(key)
    # Eine Seite hat den Abschnitt entfernt, die andere hat ihn inzwischen geändert
    for key, was in b.items():
        if key not in m and key in c and c[key] != was:
            raise Clash(key)
        if key not in c and key in m and m[key] != was:
            raise Clash(key)
    return result


PAGE_BUILTINS = ("body",)


def normalize_page(value) -> list[dict]:
    return normalize(value, PAGE_BUILTINS, set(), ALL_KINDS)


def validate_page(value, website) -> list[dict]:
    return validate(value, website, PAGE_BUILTINS, set(), ALL_KINDS)


def has_custom(sections) -> bool:
    return any(isinstance(s, dict) and "kind" in s for s in normalize_page(sections))


# --- Seiten der Untereinheiten (#491) ---

# Feste Abschnitte der Seite einer Untereinheit in der bisherigen Reihenfolge: Text der Seite
# (Bild oben, Text, Bilderkarussell), Kontakt, eigene Homepage, Majestäten, nächste Termine,
# Beiträge und „Folgt …“. Ohne eigene Abschnitte und Änderungen sieht die Seite aus wie vorher.
UNIT_BUILTINS = ("body", "contact", "homepage", "honors", "events", "news", "follow")
# Ein Titelbild hat die Seite einer Untereinheit schon (Bild der Untereinheit)
UNIT_KINDS = KINDS


def normalize_unit(value) -> list[dict]:
    return normalize(value, UNIT_BUILTINS, set(), UNIT_KINDS)


def validate_unit(value, website) -> list[dict]:
    return validate(value, website, UNIT_BUILTINS, set(), UNIT_KINDS)


# --- Datenumzug: Nummern im Inhalt auf die des neuen Servers umstellen ---

REF_TABLES = {
    "image": "website.websiteimage",
    "album": "website.galleryalbum",
    "event": "events.event",
    "place": "places.place",
    "category": "events.eventcategory",
    "document": "website.websitedocument",
    "unit": "organizations.department",
    "competition": "competitions.competition",
    "team": "teams.team",
}


def remap(value, get) -> list:
    """Verweise in eigenen Abschnitten umstellen; ``get(tabelle, alt)`` liefert die neue
    Nummer oder None (dann fällt der Verweis weg, der Abschnitt bleibt)."""
    if not isinstance(value, list):
        return value

    def one(table, old):
        try:
            return get(table, old) if isinstance(old, int) else None
        except (TypeError, ValueError):
            return None

    def target(t):
        if isinstance(t, dict) and "event" in t:
            new = one("events.event", t["event"])
            return {"event": new} if new is not None else None
        if isinstance(t, dict) and "unit" in t:
            new = one("organizations.department", t["unit"])
            return {"unit": new} if new is not None else None
        return t

    result = []
    for item in value:
        if isinstance(item, dict) and isinstance(item.get("mark"), int):
            item = {**item, "mark": one("website.websiteimage", item["mark"])}
        if isinstance(item, dict) and isinstance(item.get("photo"), int):
            item = {**item, "photo": one("website.websiteimage", item["photo"])}
        if not isinstance(item, dict) or not isinstance(item.get("data"), dict):
            result.append(item)
            continue
        data = dict(item["data"])
        for field, table in REF_TABLES.items():
            if field in data:
                data[field] = one(table, data[field])
        if isinstance(data.get("documents"), list):
            data["documents"] = [
                d
                for d in (one("website.websitedocument", d) for d in data["documents"])
                if d is not None
            ]
        if isinstance(data.get("roles"), list):
            data["roles"] = [
                r for r in (one("access.role", r) for r in data["roles"]) if r is not None
            ]
        for list_field in ("buttons", "tiles", "items"):
            if isinstance(data.get(list_field), list):
                data[list_field] = [
                    {
                        **x,
                        **(
                            {"image": one("website.websiteimage", x.get("image"))}
                            if "image" in x
                            else {}
                        ),
                        **({"target": target(x.get("target"))} if "target" in x else {}),
                    }
                    if isinstance(x, dict)
                    else x
                    for x in data[list_field]
                ]
        result.append({**item, "data": data})
    return result


def _images(site, ids: set[int]) -> dict[int, dict]:
    from .content_models import WebsiteImage

    if not ids:
        return {}
    return {i.pk: site.image(i) for i in WebsiteImage.objects.filter(website=site.site, pk__in=ids)}


def _public_target(site, target, known, event_entry) -> dict | None:
    from . import menu

    if not isinstance(target, dict):
        return None
    if "url" in target:
        return {"key": "link", "url": target["url"]}
    anchor = {"anchor": target["anchor"]} if is_anchor(target.get("anchor")) else {}
    if "page" in target:
        found = menu.public_target(site, target["page"], known)
        return {**found, **anchor} if found else None
    if anchor:
        # Abschnitt der Startseite (W6 c); ältere Webseiten übergehen die Marke
        return {"key": "home", **anchor}
    if "unit" in target:
        # Seite einer Untereinheit (Webseite #111), nur wenn sie auf der Webseite steht
        slug = site.unit_slugs.get(target["unit"])
        return {"key": "unit", "slug": slug} if slug else None
    if "event" in target:
        if not site.site.block_on("events"):
            return None
        return {"key": "events"}
    return None


def next_occurrence(site, event_pk: int):
    """Nächster Einzeltermin eines Termins (noch nicht vorbei), sonst None."""

    event = (
        Event.objects.filter(
            pk=event_pk, organization=site.area, visibility=Event.Visibility.PUBLIC
        )
        .select_related("category", "department", "organization")
        .first()
    )
    if event is None or event.source_stale:
        return None
    now = timezone.now()
    found = occurrences([event], now, now + datetime.timedelta(days=EVENT_DAYS_AHEAD))
    return found[0] if found else None


def _placeholder(site, image, note) -> str:
    """Bildplatz ohne Bild (#491): in der Vorschau die Notiz (oder „Bild folgt“), auf der
    veröffentlichten Seite nichts."""
    if image is not None or not getattr(site.site, "draft_shown", False):
        return ""
    if not isinstance(note, str):
        return ""
    return note.strip() or ""


def _zeige_text(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return {"title": title, "text": data.get("text") or ""} if title or data.get("text") else None


def _zeige_text_image(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    image = images.get(data.get("image"))
    placeholder = _placeholder(site, image, data.get("image_note"))
    if not (title or data.get("text") or image or placeholder):
        return None
    result = {
        "title": title,
        "text": data.get("text") or "",
        "image": image,
        "side": data.get("side", "right"),
        "size": data.get("size", "half"),
    }
    if placeholder:
        result["placeholder"] = placeholder
    return result


def _zeige_cover(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    image = images.get(data.get("image"))
    return {"image": image} if image is not None else None


def _zeige_banner(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    image = images.get(data.get("image"))
    if image is None:
        return None
    return {"image": image, "line": data.get("line") or "", "height": data.get("height", "low")}


def _zeige_buttons(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    buttons = []
    for b in data.get("buttons") or []:
        target = _public_target(site, b.get("target"), known, event_entry)
        if b.get("label") and target:
            buttons.append(
                {"label": b["label"], "target": target, "icon": symbols.clean(b.get("icon"))}
            )
    if not buttons:
        return None
    return {"title": title, "buttons": buttons, "align": data.get("align", "left")}


def _zeige_tiles(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    tiles = [
        {
            "title": k.get("title") or "",
            "text": k.get("text") or "",
            "image": images.get(k.get("image")),
            "target": _public_target(site, k.get("target"), known, event_entry),
            "button": k.get("button") or "",
            "icon": symbols.clean(k.get("icon")),
        }
        for k in data.get("tiles") or []
        if k.get("title")
    ]
    if not tiles:
        return None
    return {"title": title, "tiles": tiles, "columns": data.get("columns", 3)}


def _zeige_event(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    if not data.get("event"):
        return None
    occurrence = next_occurrence(site, data["event"])
    if occurrence is None:
        return None
    return {"title": title, "event": event_entry(site, occurrence)}


def _zeige_album(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return _album(site, title, data)


def _zeige_quote(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    if not data.get("text"):
        return None
    return {"text": data["text"], "name": data.get("name") or ""}


def _zeige_contacts(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    roles = site.role_cards(data.get("roles") or [])
    return {"title": title, "roles": roles} if roles else None


def _zeige_faq(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    items = [
        {"question": i["question"], "answer": i.get("answer") or ""}
        for i in data.get("items") or []
        if isinstance(i, dict) and i.get("question")
    ]
    return {"title": title, "items": items} if items else None


def _zeige_partners(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    items = [
        {"name": i["name"], "image": images.get(i.get("image")), "url": i.get("url") or ""}
        for i in data.get("items") or []
        if isinstance(i, dict) and i.get("name")
    ]
    return {"title": title, "items": items} if items else None


def _zeige_directions(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return _directions(site, title, data)


def _zeige_event_list(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return _event_list(site, title, data, event_entry)


def _zeige_document(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return _document(site, title, data)


def _zeige_video(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    if not data.get("url"):
        return None
    return {
        "title": title,
        "url": data["url"],
        "image": images.get(data.get("image")),
        "text": data.get("text") or "",
    }


def _zeige_chronicle(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return _chronicle(site, title, data)


def _zeige_facts(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    items = [
        {"value": i["value"], "label": i.get("label") or "", "icon": symbols.clean(i.get("icon"))}
        for i in data.get("items") or []
        if isinstance(i, dict) and i.get("value")
    ]
    return {"title": title, "items": items} if items else None


def _zeige_divider(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return {"style": data.get("style", "line"), "size": data.get("size", "small")}


def _zeige_countdown(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return _countdown(site, title, data)


def _zeige_join(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    target = _public_target(site, {"page": "join"}, known, event_entry)
    if target is None:
        return None
    return {
        "title": title,
        "text": data.get("text") or "",
        "label": data.get("label") or "",
        "target": target,
    }


def _online_spende(site) -> str:
    """Adresse der Spendenseite in HUBIplan, wenn die Einheit Online-Spenden eingerichtet hat."""
    cfg = ProviderConfig.objects.filter(organization=site.area).first()
    return donations.page_url(cfg) if donations.ready(cfg) else ""


def _zeige_donation(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    form_url = _online_spende(site)
    if not (title or data.get("text") or data.get("iban") or data.get("url") or form_url):
        return None
    goal = data.get("goal")
    raised = data.get("raised")
    return {
        "title": title,
        "text": data.get("text") or "",
        "holder": data.get("holder") or "",
        "iban": data.get("iban") or "",
        "bic": data.get("bic") or "",
        "purpose": data.get("purpose") or "",
        "goal": goal or None,
        "raised": raised if goal else None,
        "percent": min(100, round(100 * (raised or 0) / goal)) if goal else None,
        "label": data.get("label") or "",
        "url": data.get("url") or "",
        "form_url": form_url,
    }


def _zeige_hours(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    items = [
        {"day": i["day"], "time": i.get("time") or "", "note": i.get("note") or ""}
        for i in data.get("items") or []
        if isinstance(i, dict) and i.get("day")
    ]
    return {"title": title, "items": items, "text": data.get("text") or ""} if items else None


# Spalten und Aufklapper: Einträge mit Titel und Text; Aufklapper brauchen einen Titel
def _zeige_eintraege(
    kind: str, site, data: dict, title: str, images, known, event_entry
) -> dict | None:
    items = [
        {"title": i.get("title") or "", "text": i.get("text") or ""}
        for i in data.get("items") or []
        if isinstance(i, dict)
        and (i.get("title") or i.get("text"))
        and (kind == "columns" or i.get("title"))
    ]
    return {"title": title, "items": items} if items else None


def _zeige_table(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    rows = [r for r in data.get("rows") or [] if isinstance(r, list) and any(r)]
    if not rows:
        return None
    return {
        "title": title,
        "head": data.get("head") or [],
        "rows": rows,
        "text": data.get("text") or "",
    }


def _zeige_timeline(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    items = [
        {"when": i.get("when") or "", "title": i["title"], "text": i.get("text") or ""}
        for i in data.get("items") or []
        if isinstance(i, dict) and i.get("title")
    ]
    return {"title": title, "items": items} if items else None


def _zeige_program(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    days: list[dict] = []
    for i in data.get("items") or []:
        if not isinstance(i, dict) or not i.get("text"):
            continue
        day = i.get("day") or ""
        if not days or days[-1]["day"] != day:
            days.append({"day": day, "items": []})
        days[-1]["items"].append({"time": i.get("time") or "", "text": i["text"]})
    if not days:
        return None
    return {"title": title, "days": days, "text": data.get("text") or ""}


def _zeige_callout(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    if not (title or data.get("text")):
        return None
    return {"title": title, "text": data.get("text") or "", "style": data.get("style", "info")}


def _zeige_images(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    items = []
    for i in data.get("items") or []:
        if not isinstance(i, dict):
            continue
        image = images.get(i.get("image"))
        if image:
            items.append({"image": image, "caption": i.get("caption") or ""})
        elif placeholder := _placeholder(site, None, i.get("note")):
            # Bildplatz ohne Bild (#491), nur in der Vorschau
            items.append(
                {"image": None, "caption": i.get("caption") or "", "placeholder": placeholder}
            )
    if not items:
        return None
    return {"title": title, "items": items, "columns": data.get("columns", 3)}


def _zeige_downloads(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return _downloads(site, title, data)


def _zeige_unit_honors(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return _unit_honors(site, title, data)


def _zeige_competition(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    return _competition(site, title, data)


def _zeige_team(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    team = teams_public.team_block(site.org, data.get("team"))
    return {"title": title, "team": team} if team else None


def _zeige_matches(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    weekend = teams_public.weekend_block(site.org)
    return {"title": title, **weekend} if weekend else None


def _zeige_albums(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    from . import gallery

    albums = gallery.public_list(site.site, site.image)
    since = cutoff(clean_days(data.get("days")))
    if since is not None:
        # Alben ohne Datum lassen sich nicht einordnen und gelten dann nicht als aktuell
        albums = [a for a in albums if a.get("date") and a["date"] >= since.isoformat()]
    albums = albums[: data.get("count", 4)]
    return {"title": title, "albums": albums} if albums else None


def _zeige_posts(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    if not site.site.block_on("posts"):
        return None
    channel = data.get("channel", "all")
    posts = site.posts(
        None if channel == "all" else channel,
        None,
        data.get("count", 3),
        days=clean_days(data.get("days")),
    )
    return {"title": title, "posts": posts, "channel": channel} if posts else None


def _zeige_app(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    from organizations.addresses import base_url

    return {
        "title": title,
        "text": data.get("text") or "",
        "login_url": f"{base_url(site.org)}/anmelden",
        "qr": data.get("qr", True),
        "store_url": APP_STORE_URL if data.get("store", True) else "",
    }


def _zeige_live_facts(site, data: dict, title: str, images, known, event_entry) -> dict | None:
    values = _live_values(site, {i.get("fact") for i in data.get("items") or []})
    items = [
        {
            "value": str(values[i["fact"]]),
            "label": i.get("label")
            or (
                site.org.department_label_plural
                if i["fact"] == "units" and site.org.department_label_plural
                else gettext(LIVE_FACTS[i["fact"]])
            ),
        }
        for i in data.get("items") or []
        if values.get(i.get("fact")) is not None
    ]
    return {"title": title, "items": items} if items else None


def _content(site, kind, data, images, known, event_entry) -> dict | None:
    zeigen = ZEIGEN.get(kind)
    if zeigen is None:
        return None
    return zeigen(site, data, data.get("title") or "", images, known, event_entry)


# Prüfen und Zeigen je Art (Codequalität Punkt 3): Eine neue Art braucht einen Eintrag in
# ``ARTEN`` oben und hier je eine Funktion; der Test prüft, dass zu jeder Art beide da sind.
PRUEFEN = {kind: globals()[f"_pruefe_{kind}"] for kind in ARTEN}
ZEIGEN = {
    "text": _zeige_text,
    "text_image": _zeige_text_image,
    "banner": _zeige_banner,
    "cover": _zeige_cover,
    "buttons": _zeige_buttons,
    "tiles": _zeige_tiles,
    "event": _zeige_event,
    "album": _zeige_album,
    "quote": _zeige_quote,
    "faq": _zeige_faq,
    "partners": _zeige_partners,
    "directions": _zeige_directions,
    "event_list": _zeige_event_list,
    "document": _zeige_document,
    "video": _zeige_video,
    "chronicle": _zeige_chronicle,
    "facts": _zeige_facts,
    "divider": _zeige_divider,
    "countdown": _zeige_countdown,
    "join": _zeige_join,
    "donation": _zeige_donation,
    "hours": _zeige_hours,
    "columns": partial(_zeige_eintraege, "columns"),
    "table": _zeige_table,
    "timeline": _zeige_timeline,
    "program": _zeige_program,
    "callout": _zeige_callout,
    "accordion": partial(_zeige_eintraege, "accordion"),
    "images": _zeige_images,
    "downloads": _zeige_downloads,
    "unit_honors": _zeige_unit_honors,
    "competition": _zeige_competition,
    "team": _zeige_team,
    "matches": _zeige_matches,
    "albums": _zeige_albums,
    "posts": _zeige_posts,
    "app": _zeige_app,
    "live_facts": _zeige_live_facts,
    "contacts": _zeige_contacts,
}


def _live_values(site, wanted: set) -> dict:
    """Summen für „Zahlen aus HUBIplan“; keine Angaben zu einzelnen Personen."""
    from django.db.models import Q

    result: dict = {}
    if "members" in wanted:
        on = timezone.localdate()
        result["members"] = (
            Membership.objects.filter(
                organization=site.area,
                periods__entry_date__lte=on,
            )
            .filter(Q(periods__exit_date__isnull=True) | Q(periods__exit_date__gte=on))
            .distinct()
            .count()
        ) or None
    if "years" in wanted:
        year = getattr(site.org, "founding_year", None)
        result["years"] = timezone.localdate().year - year if year else None
    if "units" in wanted:
        result["units"] = len(site.units) or None
    return result


def _unit_honors(site, title, data) -> dict | None:
    unit = next((u for u in site.units if u.pk == data.get("unit")), None)
    if unit is None:
        return None
    honors = site.honors(unit)
    if not honors:
        return None
    return {
        "title": title,
        "unit": {"name": unit.name, "slug": site.unit_slugs.get(unit.pk, "")},
        "honors": honors,
    }


def _competition(site, title, data) -> dict | None:
    from . import results

    comp = next((c for c in results.published(site) if c.pk == data.get("competition")), None)
    if comp is None or not results.current(comp, clean_days(data.get("days"))):
        return None
    entry = results.home_entry(site, comp)
    return {"title": title, "competition": entry}


def _downloads(site, title, data) -> dict | None:
    from . import documents
    from .content_models import WebsiteDocument

    ids = [d for d in data.get("documents") or [] if isinstance(d, int)]
    if not ids:
        return None
    found = {d.pk: d for d in WebsiteDocument.objects.filter(pk__in=ids, website=site.site)}
    items = []
    for pk in ids:
        doc = found.get(pk)
        if doc is None or documents.find(site, doc.key) is None:
            continue
        items.append(
            {
                "label": doc.title,
                "url": site.url(f"files/{doc.key}/"),
                "file_type": "pdf" if doc.content_type == "application/pdf" else "image",
                "size": doc.size,
            }
        )
    return {"title": title, "items": items} if items else None


def _countdown(site, title, data) -> dict | None:
    """Ziel als Zeitpunkt mit Zeitzone; die Webseite zählt im Browser weiter herunter.
    Nach Ablauf (auch wenn der Termin begonnen hat oder nicht mehr öffentlich ist)
    verschwindet der Abschnitt, außer es ist ein Text dafür gewählt."""
    after_text = (data.get("after_text") or "") if data.get("after") == "text" else ""
    name = ""
    target = None
    if data.get("mode") == "date":
        if not data.get("at"):
            return None
        try:
            target = timezone.make_aware(datetime.datetime.strptime(data["at"], "%Y-%m-%dT%H:%M"))
        except ValueError:
            return None
    else:
        if not data.get("event"):
            return None
        occurrence = next_occurrence(site, data["event"])
        if occurrence is not None and not occurrence.is_cancelled:
            target = occurrence.starts_at
            name = occurrence.event.title
    if target is None or target <= timezone.now():
        if not after_text:
            return None
        return {"title": title, "target": "", "name": "", "text": "", "after_text": after_text}
    return {
        "title": title,
        "target": target.isoformat(),
        "name": name,
        "text": data.get("text") or "",
        "after_text": after_text,
    }


def _directions(site, title, data) -> dict | None:

    if not data.get("place"):
        return None
    place = (
        Place.objects.filter(pk=data["place"], organization=site.area, is_active=True)
        .exclude(parent__is_active=False)
        .select_related("parent")
        .first()
    )
    if place is None:
        return None
    # Raum: Anschrift, Anfahrt und Kartenpunkt vom Gebäude
    shown = place.effective()
    route = maps.links(shown["name"], shown["address"], shown["latitude"], shown["longitude"])
    return {
        "title": title or shown["name"],
        "name": shown["name"],
        "address": shown["address"],
        "directions": shown["directions"],
        "text": data.get("text") or "",
        "route_url": route.get("osm"),
    }


def _event_list(site, title, data, event_entry) -> dict | None:

    from .public_data import _events

    if not data.get("category"):
        return None
    category = EventCategory.objects.filter(pk=data["category"], organization=site.area).first()
    if category is None:
        return None
    now = timezone.now()
    found = sorted(
        (
            o
            for o in _events(site, None)
            if o.event.category_id == category.pk and (o.ends_at or o.starts_at) >= now
        ),
        key=lambda o: o.starts_at,
    )[: data.get("count", 4)]
    return {
        "title": title or category.name,
        "category": category.name,
        "events": [event_entry(site, o) for o in found],
    }


def _document(site, title, data) -> dict | None:
    from . import documents
    from .content_models import WebsiteDocument

    if not data.get("document"):
        return None
    doc = WebsiteDocument.objects.filter(pk=data["document"], website=site.site).first()
    if doc is None or documents.find(site, doc.key) is None:
        return None
    return {
        "title": title,
        "label": data.get("label") or doc.title,
        "url": site.url(f"files/{doc.key}/"),
        "file_type": "pdf" if doc.content_type == "application/pdf" else "image",
        "size": doc.size,
    }


def _chronicle(site, title, data) -> dict | None:
    from .content_models import WebsiteText

    if not site.chronicle_on:
        return None
    t = site.published_texts().filter(kind=WebsiteText.Kind.PAGE, slug="geschichte").first()
    if t is None:
        return None
    entries = [e for e in site.timeline(t) if e["kind"] != "chapter" and e["title"]]
    entries.sort(key=lambda e: (e.get("until") or e["year"], e["year"]), reverse=True)
    entries = entries[: data.get("count", 3)]
    if not entries:
        return None
    return {
        "title": title,
        "entries": [
            {"year": e["year"], "until": e.get("until"), "title": e["title"], "text": e["text"]}
            for e in entries
        ],
    }


def _album(site, title, data) -> dict | None:
    from . import gallery

    if not data.get("album"):
        return None
    album = gallery.visible_albums(site.site).filter(pk=data["album"]).first()
    if album is None:
        return None
    items = gallery.sort_items(list(album.items.select_related("image")), album.image_order)[
        : data.get("count", 4)
    ]
    images = [gallery._image(site.image, i.image, captions=False) for i in items]
    images = [i for i in images if i]
    if not images:
        return None
    return {
        "title": title or album.title,
        "album": {"slug": album.slug, "title": album.title},
        "images": images,
    }
