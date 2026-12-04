"""Stilregler der Webseite (Webseite › Gestaltung › Feinabstimmung, Konzept webseite-baukasten G1).

Jeder Regler hat 2 oder 3 feste Stufen (Kopfhöhe, Titelbild, Seitentitel, Bilderkarussell 4)
oder ist ein Schalter.
Gespeichert werden nur verstellte Regler (``Website.style``); fehlt ein Regler, gilt die
Vorgabe des Designs. Die Webseite (hubiplan-website, ``seite/stil.py``) hat dieselbe Liste
und für jede Stufe feste CSS-Regeln; niemand schreibt CSS. Die Namen der Regler und Stufen
stehen in der Oberfläche (StyleTuning.tsx).
"""

from __future__ import annotations

import re

from django.utils.translation import gettext as _

# Regler → Stufen; ``bool`` = Schalter
OPTIONS: dict[str, tuple[str, ...] | type] = {
    # Schrift
    "font": ("system", "modern", "festive", "clear", "elegant", "readable"),
    "size": ("normal", "large", "xlarge"),
    "leading": ("tight", "normal", "airy"),
    "headings": ("plain", "line", "color", "short"),
    "heading_align": ("left", "center"),
    # Webseite #89: Seiten- und Abschnittstitel etwas größer
    "heading_size": ("normal", "large"),
    # Webseite #96: Seitentitel eigens einstellbar, auch kleiner als die Grundstellung, damit er
    # nicht größer wirkt als der Name im Kopf; unverstellt gilt für ihn weiter ``heading_size``
    "title_size": ("small", "medium", "normal", "large"),
    "script_greeting": bool,
    # Seite
    "width": ("narrow", "normal", "wide"),
    "background": ("light", "tinted", "grey"),
    "spacing": ("compact", "normal", "generous"),
    "corners": ("square", "slight", "round"),
    # Webseite #89: Farbe der hellen Abschnittsflächen (Abschnitt mit Hintergrund „hell“)
    "section_bg": ("tinted", "warm", "grey"),
    # Dunkle Darstellung nach Einstellung des Geräts (Ralf 13.11.2026, Dunkelmodus D2)
    "dark": ("off", "auto"),
    "contrast": bool,
    "to_top": bool,
    # Karten, Bilder, Knöpfe
    "cards": ("border", "shadow", "flat", "accent"),
    "images": ("cards", "square"),
    # Seitenverhältnis der Bilder in Kacheln: 3:2, 4:3, quadratisch
    "tile_ratio": ("wide", "classic", "square"),
    "image_frame": bool,
    # webseite-individueller W10: Fotos im Vereinston (Titelbild, Kacheln, Text mit Bild,
    # Galerie-Vorschau; nie Großfenster, Wappen, Logos), nur per CSS, Bild bleibt unverändert
    "photos": ("original", "bw", "warm", "duo"),
    # W13: Muster auf farbigen Flächen (Kopf, Band, Abschnitte mit Farbe, Fuß): Wappen klein
    # wiederholt oder groß angeschnitten, oder ein festes Muster; Stärke kaum sichtbar/dezent
    "pattern": ("none", "crest", "crest_large", "diamond", "lines", "dots"),
    "pattern_strength": ("faint", "subtle"),
    "buttons": ("filled", "outline", "label"),
    # Webseite #124: „Karten“ zeigt die nächsten Termine als Karten nebeneinander mit großem Datum
    "date": ("tile", "strip", "card"),
    # Kopf und Menü
    "header_bg": ("white", "color", "image"),
    "logo": bool,
    "logo_pos": ("left", "center", "right"),
    "name": bool,
    "header_height": ("low", "medium", "normal", "high"),
    "line": ("none", "thin", "strong"),
    "nav": ("bar", "buttons", "text"),
    "nav_active": ("underline", "filled"),
    "sticky": bool,
    # Menü auf dem Handy: hinter „Menü“ aufklappen oder als Leiste zum Wischen
    "nav_mobile": ("toggle", "scroll"),
    # Webseite #75: „Start“ in der Menüleiste am Bildschirm (Logo und Kopfbild führen zur
    # Startseite, im Handymenü bleibt er) und Lage der Suche (aus: Baustein „Suche“)
    "nav_start": bool,
    # UX-Evaluation 04.12.2026: ab acht Punkten die hinteren am Bildschirm unter „Verein ▾“
    # (nur auf Wunsch; im Handymenü bleibt alles wie angeordnet)
    "nav_group": bool,
    "search": ("nav", "header", "footer"),
    # Startseite
    "hero": ("low", "medium", "normal", "high"),
    "hero_name": bool,
    # Karussell: nicht von selbst, langsam (doppelte Zeit je Bild) oder wie eingestellt;
    # #477: „zufällig“ zeigt bei jedem Aufruf ein Bild des Karussells, das fest stehen bleibt
    "carousel": ("off", "slow", "normal", "random"),
    # Ralf 16.11.2026: Knöpfe am Karussell (Anhalten, zurück, weiter, Zähler) immer sichtbar oder
    # nur bei Mauszeiger/Tastaturfokus (auf Touch-Geräten immer). Ohne Regler: auf der Bühne
    # immer (Webseite #130), sonst bei Mauszeiger; die Oberfläche leitet die Markierung daher
    # aus ``hero_width`` ab, ``_BASE_DEFAULTS`` nennt den Regler nicht.
    "carousel_controls": ("always", "hover"),
    # Ralf 14.11.2026: Titelbild abdunkeln oder halb durchsichtig in Vereinsfarbe färben,
    # Bildausschnitt und Lage des Namens auf dem Bild
    "hero_shade": ("none", "light", "strong"),
    "hero_tint": ("dark", "primary", "accent"),
    "hero_focus": ("top", "center", "bottom"),
    "hero_text": ("top", "center", "band"),
    # Webseite #122: Titelfoto randlos über die ganze Breite direkt unter dem Kopf, mit Verlauf
    # und eigener Titelzeile (Felder am Baustein „Bilderkarussell“)
    "hero_width": ("content", "stage", "full"),
    # Webseite #128: Fläche neben der Bühne in Inhaltsbreite (hero_width=stage)
    "hero_side": ("page", "color"),
    # Ralf 15.11.2026: Bühne so breit wie der Inhalt, etwas breiter (+8rem) oder breit (+16rem)
    "hero_stage_width": ("content", "wider", "wide"),
    # Abschnitte der Startseite trennen
    "sections": ("none", "line", "alternate"),
    # Fuß
    "footer": ("dark", "light", "color"),
    "footer_align": ("left", "center", "right"),
    # Webseite #125: ausführlicher Fuß mit Wappen, Vereinsname und Links untereinander;
    # Linie oben über dem Fuß in einer wählbaren Farbe
    "footer_layout": ("simple", "full"),
    "footer_line": ("none", "ornament", "accent", "primary"),
    # Webseite #127: im Fuß „mit Wappen und Name“ Vereinsname und Gründungszeile einzeln ausblenden
    "footer_name": bool,
    "footer_founded": bool,
    # Ralf 14.11.2026: Überschrift der Unterseiten, Schrift der Überschriften, Menüschrift,
    # sanftes Einblenden, gestreifte Tabellen, Datum neben dem Datumsfeld
    "page_title": ("plain", "band", "image"),
    # Webseite #148: Band auf den Seiten der Einheiten in Vereinsfarbe, Kastenfarbe, hell oder
    # schlicht mit Linie, damit es nicht wie ein zweiter Seitenkopf wirkt
    "unit_title": ("primary", "box", "light", "plain"),
    "heading_font": ("text", "modern", "festive", "clear", "elegant", "fraktur", "strong"),
    "nav_case": ("normal", "upper"),
    "nav_size": ("normal", "large"),
    "motion": ("off", "subtle"),
    "stripes": bool,
    "date_text": ("weekday", "short", "long"),
    # Webseite #135–#139 (Ralf 16.11.2026): Würdenträger als Band, Personen ohne Platzhalter,
    # Personenkarten mit Amt als Etikett, Anrede, Chronik-Epochen als Band, Podium
    "honors_layout": ("list", "band"),
    "portrait_placeholder": ("initial", "none"),
    "person_cards": ("normal", "label"),
    "address": ("formal", "informal"),
    "timeline_chapter": ("plain", "band", "slim"),  # #141 flaches Band
    "ranking": ("table", "podium"),
    # Webseite #143: Ehrungen als eigene Karte je Person, Ehrung oder Titel als Etikett
    "honorary_layout": ("list", "cards"),
    # Webseite #145 (Ralf 16.11.2026): lange, schmale Tabellen am Bildschirm in zwei Spalten
    "long_tables": ("rows", "columns"),
    # Anschrift, Telefon und E-Mail aus den Vereinsdaten neben dem Kontaktformular
    # (hubiplan-website, UX-Audit 16.11. WS-13); Vorgabe an
    "contact_details": bool,
}

# hubiplan #526: eigene Schriftfolge (CSS ``font-family``) aus Schriften, die auf dem Gerät
# installiert sind, etwa die Hausschrift eines Styleguides. Keine Schriftdatei, kein freies CSS:
# nur Namen aus Buchstaben, Ziffern, Leerzeichen und Bindestrich, gespeichert als Text mit Komma.
# Die Webseite setzt die Namen in Anführungszeichen und hängt die Ersatzfamilie an. Leer = Stufe
# des Reglers ``font`` bzw. ``heading_font``. Gleiche Prüfung in hubiplan-website/seite/stil.py.
FONT_STACKS = ("font_family", "heading_font_family")
FONT_NAME = re.compile(r"^[^\W_][\w -]{0,39}$")
GENERIC_FAMILIES = ("sans-serif", "serif")
MAX_FONTS = 6


def font_stack(value) -> str:
    """Schriftfolge geprüft und vereinheitlicht („A, B, serif“); leer bei leerer Eingabe.

    Wirft ValueError mit einem Text für die Oberfläche."""
    if value is None:
        return ""
    if isinstance(value, list | tuple):
        parts = [str(v) for v in value]
    elif isinstance(value, str):
        parts = value.split(",")
    else:
        raise ValueError(_("Bitte die Schriftfolge als Text mit Komma angeben."))
    names: list[str] = []
    generic = None
    for raw in parts:
        name = " ".join(raw.strip().strip("\"'").split())
        if not name:
            continue
        if name.lower() in GENERIC_FAMILIES:
            generic = name.lower()
            continue
        if not FONT_NAME.match(name):
            raise ValueError(
                _(
                    "Schriftnamen bitte nur aus Buchstaben, Ziffern, Leerzeichen und Bindestrich "
                    "(höchstens 40 Zeichen): {name}"
                ).format(name=name[:40])
            )
        if name.lower() not in (n.lower() for n in names):
            names.append(name)
    if len(names) > MAX_FONTS:
        raise ValueError(_("Höchstens {n} Schriften in der Schriftfolge.").format(n=MAX_FONTS))
    if not names:
        return ""
    return ", ".join(names + ([generic] if generic else []))


# Was ein Design selbst festlegt (ausgegraut in der Oberfläche, die Webseite übergeht es):
# ``None`` = ganzer Regler, sonst nur diese Stufen. Gleiche Liste in hubiplan-website.
LOCKS: dict[str, dict[str, tuple[str, ...] | None]] = {
    "sidebar": {
        "width": ("narrow",),
        "logo_pos": None,
        "header_height": None,
        "line": None,
        "nav": None,
        "sticky": None,
        "nav_mobile": None,
    },
    # Die Bühne zeigt ihr Titelbild ohnehin randlos mit dem Namen
    "stage": {
        "width": ("narrow",),
        "hero_name": None,
        "hero_width": None,
        "hero_side": None,
        "hero_stage_width": None,
    },
    # In der Zeitung steht das Titelbild in der Hauptspalte
    "newspaper": {"nav": None, "hero_width": None, "hero_side": None, "hero_stage_width": None},
}


# Was jedes Design ohne verstellten Regler zeigt (Ralf 14.11.2026): HUBIplan markiert die
# Stufe als „Design“. Fehlt ein Regler, liegt das Design zwischen den Stufen (z. B. Ecken mit
# 10 px) oder hat eine eigene Form; dann bleibt die Markierung weg. Abgelesen aus seite.css
# und design-<name>.css in hubiplan-website; Designpakete haben keine Vorgaben.
_BASE_DEFAULTS: dict[str, str | bool] = {
    "font": "system",
    "size": "normal",
    "leading": "normal",
    "headings": "plain",
    "heading_align": "left",
    "heading_size": "normal",
    "title_size": "normal",
    "script_greeting": False,
    "width": "normal",
    "background": "light",
    "spacing": "normal",
    "section_bg": "tinted",
    "dark": "off",
    "contrast": False,
    "to_top": False,
    "cards": "border",
    "images": "cards",
    "tile_ratio": "wide",
    "image_frame": False,
    "photos": "original",
    "pattern": "none",
    "pattern_strength": "faint",
    "buttons": "filled",
    "date": "tile",
    "header_bg": "color",
    "logo": True,
    "logo_pos": "left",
    "name": True,
    "header_height": "normal",
    "line": "none",
    "nav": "text",
    "nav_active": "underline",
    "sticky": False,
    "nav_mobile": "toggle",
    "nav_start": True,
    "nav_group": False,
    "search": "nav",
    "hero": "normal",
    "hero_name": False,
    "carousel": "normal",
    "hero_shade": "none",
    "hero_tint": "dark",
    "hero_focus": "center",
    "hero_text": "top",
    "hero_width": "content",
    "hero_side": "page",
    "hero_stage_width": "content",
    "sections": "none",
    "footer": "dark",
    "footer_layout": "simple",
    "footer_name": True,
    "footer_founded": True,
    "page_title": "plain",
    "unit_title": "primary",
    "heading_font": "text",
    "nav_case": "normal",
    "nav_size": "normal",
    "motion": "off",
    "stripes": False,
    "date_text": "weekday",
    "honors_layout": "list",
    "portrait_placeholder": "initial",
    "person_cards": "normal",
    "address": "formal",
    "timeline_chapter": "plain",
    "ranking": "table",
    "honorary_layout": "list",
    "long_tables": "rows",
    "contact_details": True,
}
# Weitere Standarddesigns (webseite-individueller W14): Aufbau aus wenig eigenem CSS, dazu Stufen
# vorhandener Regler als Vorgabe; die Webseite legt sie unter die verstellten Regler. Gleiche
# Liste in hubiplan-website (seite/stil.py, DESIGN_STYLE).
DESIGN_STYLE: dict[str, dict[str, str]] = {
    "simple": {
        "font": "modern",
        "heading_font": "modern",
        "heading_size": "large",
        "spacing": "generous",
        "corners": "slight",
        "cards": "flat",
        "header_bg": "white",
        "line": "none",
        "nav": "text",
        "nav_active": "underline",
        "hero": "high",
        "footer": "light",
    },
    "bold": {
        "heading_font": "strong",
        "headings": "plain",
        "nav_case": "upper",
        "corners": "square",
        "cards": "shadow",
        "sections": "alternate",
        "page_title": "band",
        "hero_shade": "light",
        "hero_text": "band",
    },
    "club": {
        "heading_font": "elegant",
        "headings": "line",
        "header_bg": "white",
        "logo_pos": "left",
        "line": "thin",
        "nav": "bar",
        "nav_active": "filled",
        "footer_layout": "full",
    },
}
_DESIGN_DEFAULTS: dict[str, dict[str, str | bool | None]] = {
    "classic": {
        "header_bg": "white",
        "line": None,
        "nav": "buttons",
        "nav_active": "filled",
        "headings": "color",
        "cards": "shadow",
        "footer": "color",
    },
    "festive": {
        "heading_font": "festive",
        "logo_pos": "center",
        "header_height": "high",
        "heading_align": "center",
        "headings": None,
        "corners": "slight",
        "footer_align": "center",
        "line": None,
    },
    "newspaper": {
        "header_bg": "white",
        "heading_font": "festive",
        "headings": "line",
        "nav": "bar",
        "nav_active": "filled",
        "line": None,
        "hero_width": None,
        "hero_side": None,
        "hero_stage_width": None,
    },
    "sidebar": {"logo_pos": "center", "nav": None, "header_height": None},
    # Fuß in der Farbe der Rolle, nicht als Stufe des Reglers „Fuß“
    "bold": {**DESIGN_STYLE["bold"], "footer": None},
    "club": {**DESIGN_STYLE["club"], "footer": None},
    "simple": DESIGN_STYLE["simple"],
    "stage": {
        "sticky": True,
        "hero_name": True,
        "hero_text": "band",
        "hero": None,
        "hero_width": None,
        "hero_side": None,
        "hero_stage_width": None,
        "sections": "alternate",
        "line": None,
    },
}


def defaults(design: str) -> dict[str, str | bool]:
    """Stufe, die ein Standarddesign ohne verstellten Regler zeigt (ohne Zwischenstufen)."""
    if design not in _DESIGN_DEFAULTS:
        return {}
    merged = {**_BASE_DEFAULTS, **_DESIGN_DEFAULTS[design]}
    return {k: v for k, v in merged.items() if v is not None and k in OPTIONS}


# Voreinstellungen mit einem Klick (Ralf 14.11.2026): setzen mehrere Regler auf einmal, alles
# bleibt danach einzeln änderbar. Namen stehen in der Oberfläche (StyleTuning.tsx).
PRESETS: dict[str, dict[str, str | bool]] = {
    "calm": {
        "font": "system",
        "headings": "plain",
        "spacing": "generous",
        "corners": "slight",
        "cards": "border",
        "line": "none",
        "nav": "text",
        "hero_shade": "none",
        "sections": "line",
        "page_title": "plain",
        "motion": "off",
    },
    "festive": {
        "font": "festive",
        "heading_font": "festive",
        "headings": "color",
        "heading_align": "center",
        "script_greeting": True,
        "line": "strong",
        "nav_case": "upper",
        "hero_shade": "light",
        "hero_tint": "primary",
        "hero_text": "center",
        "page_title": "image",
        "sections": "alternate",
    },
    "modern": {
        "font": "modern",
        "heading_font": "modern",
        "corners": "round",
        "cards": "shadow",
        "buttons": "filled",
        "nav": "buttons",
        "nav_active": "filled",
        "hero_shade": "light",
        "hero_tint": "dark",
        "hero_text": "band",
        "page_title": "band",
        "motion": "subtle",
    },
    "readable": {
        "font": "readable",
        "size": "large",
        "leading": "airy",
        "contrast": True,
        "cards": "border",
        "buttons": "filled",
        "nav_size": "large",
        "stripes": True,
        "date_text": "long",
        "motion": "off",
        "to_top": True,
    },
}


def catalog() -> dict:
    """Für die Oberfläche: Stufen je Regler, Sperren und Vorgaben je Design, Voreinstellungen."""
    from .designs import DESIGNS

    return {
        "options": {
            **{k: "switch" if v is bool else list(v) for k, v in OPTIONS.items()},
            **dict.fromkeys(FONT_STACKS, "fonts"),
        },
        "locks": {
            design: {k: None if v is None else list(v) for k, v in locks.items()}
            for design, locks in LOCKS.items()
        },
        "defaults": {design: defaults(design) for design in DESIGNS},
        "presets": PRESETS,
    }


def validate(value) -> dict:
    """Nur bekannte Regler mit bekannten Stufen; ``None`` heißt „wie das Design“.

    Wirft ValueError mit einem Text für die Oberfläche.
    """
    if not isinstance(value, dict):
        raise ValueError(_("Bitte die Stilregler als Zuordnung angeben."))
    result = {}
    for key, given in value.items():
        if key in FONT_STACKS:
            stack = font_stack(given)
            if stack:
                result[key] = stack
            continue
        if key not in OPTIONS:
            raise ValueError(_("Unbekannter Stilregler: {key}").format(key=key))
        if given is None:
            continue
        allowed = OPTIONS[key]
        if allowed is bool:
            if not isinstance(given, bool):
                raise ValueError(_("Bitte {key} als Schalter angeben.").format(key=key))
        elif given not in allowed:
            raise ValueError(_("Unbekannte Stufe für {key}: {value}").format(key=key, value=given))
        result[key] = given
    if result.get("logo") is False and result.get("name") is False:
        raise ValueError(_("Wappen und Vereinsname lassen sich nicht beide ausblenden."))
    return {k: result[k] for k in (*OPTIONS, *FONT_STACKS) if k in result}


def public(value) -> dict:
    """Für die öffentliche Schnittstelle: nur gültige Regler (alte Stände ohne Fehler)."""
    try:
        return validate(value or {})
    except ValueError:
        return {}
