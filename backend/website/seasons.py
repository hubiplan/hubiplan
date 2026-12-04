"""Festzeit-Gestaltung (Konzept webseite-individueller W8, Ralf 04.12.2026).

Eine Festzeit ist eine Gestaltung mit Zeitraum, etwa die Schützenfest-Woche: In dieser Zeit
zeigt die Webseite ein anderes Design, andere Stilregler, andere Kopfbilder und auf Wunsch einen
Hinweis oben, danach von selbst wieder die normale Gestaltung. Gespeichert wird eine Liste in
``Website.seasons`` (gehört zum Entwurf der Gestaltung, also mit Vorschau und Veröffentlichen).

Jede Festzeit: ``id``, ``name``, ``start`` und ``end`` (Tage, beide eingeschlossen, Ortszeit),
``design`` (leer = wie die Webseite), ``style`` (nur die abweichenden Regler, über die normalen
gelegt), ``header_image`` (Kopfbilder, leer = wie die Webseite), ``notice`` (kurzer Hinweis) und
``preview`` (in der Vorschau zeigen, auch außerhalb des Zeitraums). Zeiträume überschneiden
sich nicht; höchstens fünf Festzeiten.
"""

from __future__ import annotations

import datetime
import re

from django.utils import timezone
from django.utils.translation import gettext as _

from . import style as style_mod

MAX_SEASONS = 5
NAME_MAX = 60
NOTICE_MAX = 160
MAX_DAYS = 62  # eine Festzeit dauert höchstens gut zwei Monate
ID = re.compile(r"^[a-z0-9]{1,16}$")


def _date(value, label: str) -> datetime.date:
    if isinstance(value, datetime.date):
        return value
    if isinstance(value, str):
        try:
            return datetime.date.fromisoformat(value[:10])
        except ValueError:
            pass
    raise ValueError(_("Bitte für „{x}“ ein Datum angeben.").format(x=label))


def _images(value) -> list[int]:
    items = value if isinstance(value, list) else [value]
    return sorted({v for v in items if isinstance(v, int) and not isinstance(v, bool) and v > 0})


def validate(value, design_choices: set[str], image_ids: set[int] | None = None) -> list[dict]:
    """Prüft die Liste aus der Verwaltung; wirft ValueError mit lesbarer Meldung."""
    if value in (None, ""):
        return []
    if not isinstance(value, list) or not all(isinstance(v, dict) for v in value):
        raise ValueError(_("Festzeiten bitte als Liste angeben."))
    if len(value) > MAX_SEASONS:
        raise ValueError(_("Höchstens {n} Festzeiten.").format(n=MAX_SEASONS))
    result = []
    for number, item in enumerate(value):
        name = " ".join(str(item.get("name") or "").split())[:NAME_MAX]
        if not name:
            raise ValueError(_("Bitte jeder Festzeit einen Namen geben."))
        start = _date(item.get("start"), _("von"))
        end = _date(item.get("end"), _("bis"))
        if end < start:
            raise ValueError(_("„{x}“ endet vor dem Anfang.").format(x=name))
        if (end - start).days >= MAX_DAYS:
            raise ValueError(_("„{x}“ dauert länger als {n} Tage.").format(x=name, n=MAX_DAYS))
        key = item.get("id") if isinstance(item.get("id"), str) else ""
        if not ID.match(key):
            key = f"f{number + 1}"
        design = item.get("design") or ""
        if design and design not in design_choices:
            raise ValueError(_("Unbekanntes Design: {x}").format(x=design))
        try:
            look = style_mod.validate(item.get("style") or {})
        except ValueError as exc:
            raise ValueError(f"{name}: {exc}") from exc
        images = _images(item.get("header_image"))
        if image_ids is not None:
            images = [i for i in images if i in image_ids]
        notice = " ".join(str(item.get("notice") or "").split())[:NOTICE_MAX]
        entry = {
            "id": key,
            "name": name,
            "start": start.isoformat(),
            "end": end.isoformat(),
            "design": design,
            "style": look,
            "header_image": images[:10],
            "notice": notice,
            "preview": bool(item.get("preview")),
        }
        result.append(entry)
    ids = [s["id"] for s in result]
    if len(set(ids)) != len(ids):
        # doppelte Kennungen neu vergeben (etwa nach Kopieren)
        for number, entry in enumerate(result):
            entry["id"] = f"f{number + 1}"
    spans = sorted((s["start"], s["end"], s["name"]) for s in result)
    for (_s1, e1, n1), (s2, _e2, n2) in zip(spans, spans[1:], strict=False):
        if s2 <= e1:
            raise ValueError(_("„{a}“ und „{b}“ überschneiden sich.").format(a=n1, b=n2))
    return result


def normalize(value) -> list[dict]:
    """Gespeicherte Liste ohne Fehler (alte oder kaputte Einträge fallen weg)."""
    if not isinstance(value, list):
        return []
    result = []
    for item in value:
        try:
            result.extend(validate([item], {item.get("design") or ""} - {""} | _known()))
        except (ValueError, AttributeError):
            continue
    return result


def _known() -> set[str]:
    from .designs import DESIGNS

    return set(DESIGNS)


def active(value, today: datetime.date | None = None, preview: bool = False) -> dict | None:
    """Die heute gültige Festzeit; in der Vorschau zuerst eine mit „in der Vorschau zeigen“."""
    seasons = normalize(value)
    if preview:
        shown = next((s for s in seasons if s["preview"]), None)
        if shown:
            return shown
    day = (today or timezone.localdate()).isoformat()
    return next((s for s in seasons if s["start"] <= day <= s["end"]), None)


def apply(website, today: datetime.date | None = None, preview: bool = False) -> dict | None:
    """Festzeit nur im Speicher über die Gestaltung legen (wie ``apply_draft``); nie danach
    speichern. Gibt die angewendete Festzeit zurück."""
    season = active(getattr(website, "seasons", None), today, preview)
    if season is None:
        return None
    if season["design"] and season["design"] in website.design_choices():
        website.design = season["design"]
    if season["style"]:
        base = website.style if isinstance(website.style, dict) else {}
        website.style = {**base, **season["style"]}
    if season["header_image"]:
        website.draft_header_image = season["header_image"]
    website.season_shown = season
    return season


def notice(website) -> dict | None:
    """Hinweis der gerade gezeigten Festzeit für die Hinweisleiste, sonst None."""
    season = getattr(website, "season_shown", None)
    if not season or not season.get("notice"):
        return None
    return {
        "text": season["notice"],
        "target": None,
        "style": "accent",
        "place": "below",
        "icon": "",
        "button": "",
        "date": None,
    }
