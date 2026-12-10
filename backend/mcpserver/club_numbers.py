"""Vereinszahlen über die KI-Schnittstelle: Fragen an die eigenen Daten, nur mit Zahlen.

Eigener Bereich ``verein.zahlen`` (nur mit eigenem Haken beim Verbinden). Die Werkzeuge rufen
dieselben Auswertungen wie die Oberfläche auf (Mitglieder › Entwicklung, Stichtagsstatistik,
Finanzen › Übersicht und Entwicklung) und damit auch dieselben Rechte: Wer Mitglieder oder
Kasse nicht sehen darf, bekommt auch keine Zahlen dazu.

Hinaus gehen nur Anzahlen und Summen, nie Namen, Anschriften, Geburtsdaten oder einzelne
Buchungen. Damit sich aus kleinen Gruppen niemand herauslesen lässt, fallen Wohnorte weg und
Zellen aus Altersgruppe × Geschlecht mit 1 oder 2 Personen erscheinen als „unter 3“
(docs/mcp.md, „Vereinszahlen“).
"""

from __future__ import annotations

import re

from django.utils.translation import gettext as _
from django.utils.translation import gettext_lazy

from finance import report_views
from members import statistics_views

from .club import ClubContext, _dump, _schema
from .oauth import SCOPE_NUMBERS
from .tools import Tool, ToolError

MONTH = re.compile(r"\d{4}-\d{2}")
DAY = re.compile(r"\d{4}-\d{2}-\d{2}")
# Kleinste Zelle, die genau genannt wird
SMALL = 3
AGE_SCHEMES = ["sport", "jugend", "zehn"]


def _small(value):
    return _("unter 3") if isinstance(value, int) and 0 < value < SMALL else value


def _cells(table: dict) -> dict:
    """Altersgruppe × Geschlecht mit verdeckten kleinen Zellen; Summen bleiben genau."""
    return {
        "zeilen": [
            {
                "alter": r["label"],
                "je_geschlecht": [_small(c) for c in r["counts"]],
                "summe": r["total"],
            }
            for r in table.get("rows", [])
        ],
        "je_geschlecht": table.get("genders", []),
        "summe": table.get("total", 0),
    }


def _period(args: dict) -> dict:
    query = {}
    for name in ("von", "bis"):
        value = args.get(name)
        if value is None:
            continue
        if not isinstance(value, str) or not MONTH.fullmatch(value):
            raise ToolError(_("„%(name)s“ muss ein Monat wie 2026-01 sein.") % {"name": name})
        query[name] = value
    raster = args.get("raster")
    if raster is not None:
        if raster not in ("monat", "jahr"):
            raise ToolError(_("„raster“ ist monat oder jahr."))
        query["raster"] = raster
    return query


def _series(rows) -> list[dict]:
    return [{"name": r["name"], "werte": r["values"]} for r in rows or []]


def _members(args: dict, ctx: ClubContext) -> str:
    data = ctx.call(
        statistics_views.ClubStatisticsView,
        "GET",
        "members/statistics/",
        query=_period(args),
    )
    ages = data.get("ages") or {}
    return _dump(
        {
            "hinweis": _(
                "Mitgliederentwicklung des Vereins. „abschnitte“ nennt je Zeitabschnitt den "
                "Bestand am Ende sowie Ein- und Austritte darin; „mitgliedsarten“ und "
                "„gruppen“ nennen den Bestand am Ende jedes Abschnitts."
            ),
            "zusammenfassung": {
                "bestand_anfang": data["summary"]["start"],
                "bestand_ende": data["summary"]["end"],
                "eintritte": data["summary"]["entries"],
                "austritte": data["summary"]["exits"],
            },
            "abschnitte": [
                {
                    "von": b["start"],
                    "bis": b["end"],
                    "bestand": b["count"],
                    "eintritte": b["entries"],
                    "austritte": b["exits"],
                }
                for b in data.get("buckets", [])
            ],
            "mitgliedsarten": _series(data.get("types")),
            "gruppen_titel": data.get("groups_title", ""),
            "gruppen": _series(data.get("groups")),
            "austrittsgruende": [
                {"grund": r["label"], "anzahl": r["count"]} for r in data.get("exit_reasons", [])
            ],
            "alter": {
                "gruppen": ages.get("groups", []),
                "anfang_am": ages.get("start_on"),
                "anfang": ages.get("start", []),
                "ende": ages.get("end", []),
                "durchschnitt_anfang": ages.get("start_summary"),
                "durchschnitt_ende": ages.get("end_summary"),
            },
        }
    )


def _census(args: dict, ctx: ClubContext) -> str:
    query = {}
    day = args.get("stichtag")
    if day is not None:
        if not isinstance(day, str) or not DAY.fullmatch(day):
            raise ToolError(_("„stichtag“ muss ein Datum wie 2026-12-31 sein."))
        query["stichtag"] = day
    scheme = args.get("altersgruppen")
    if scheme is not None:
        if scheme not in AGE_SCHEMES:
            raise ToolError(_("Unbekannte Altersgruppen."))
        query["alter"] = scheme
    if args.get("nach_jahrgang"):
        query["zaehlung"] = "jahrgang"
    data = ctx.call(
        statistics_views.ClubCensusView, "GET", "members/statistics/stichtag/", query=query
    )
    return _dump(
        {
            "hinweis": _(
                "Mitglieder am Stichtag nach Altersgruppe und Geschlecht. Zellen mit 1 oder 2 "
                "Personen stehen als „unter 3“, die Summen sind genau. Wohnorte gibt es hier "
                "nicht."
            ),
            "stichtag": data["stichtag"],
            "alter_nach": _("Jahrgang") if data["zaehlung"] == "jahrgang" else _("Stichtag"),
            "geschlechter": data.get("gender_labels", []),
            "mitglieder": data["total"],
            "personen": data["persons"],
            "organisationen": data["organizations"],
            "mitgliedsarten": [{"name": t["name"], "anzahl": t["count"]} for t in data["types"]],
            "personen_nach_alter_und_geschlecht": _cells(data),
            "gruppen_titel": data.get("groups_title", ""),
            "gruppen": [
                {"name": g["name"], "organisationen": g["organizations"], **_cells(g)}
                for g in data.get("groups", [])
            ],
        }
    )


def _year(args: dict) -> dict:
    year = args.get("jahr")
    if year is None:
        return {}
    if isinstance(year, bool) or not isinstance(year, int) or not 1900 <= year <= 2200:
        raise ToolError(_("„jahr“ muss eine Jahreszahl sein."))
    return {"jahr": str(year)}


def _finance(args: dict, ctx: ClubContext) -> str:
    data = ctx.call(report_views.OverviewView, "GET", "finance/overview/", query=_year(args))
    return _dump(
        {
            "hinweis": _(
                "Kasse im Geschäftsjahr: Einnahmen und Ausgaben je Kategorie und je Konto, in "
                "Euro. Umbuchungen zwischen eigenen Konten zählen nicht als Einnahme oder Ausgabe."
            ),
            "geschaeftsjahr": data["label"],
            "von": data["start_date"],
            "bis": data["end_date"],
            "summen": {
                "einnahmen": data["totals"]["income"],
                "ausgaben": data["totals"]["expense"],
                "ergebnis": data["totals"]["result"],
                "bestand_anfang": data["totals"]["start"],
                "bestand_ende": data["totals"]["end"],
            },
            "buchungen": data["booking_count"],
            "konten": [
                {
                    "name": a["name"],
                    "art": a["kind_label"],
                    "anfang": a["start"],
                    "einnahmen": a["income"],
                    "ausgaben": a["expense"],
                    "ende": a["end"],
                }
                for a in data["accounts"]
            ],
            "kategorien": [
                {"name": c["name"], "einnahmen": c["income"], "ausgaben": c["expense"]}
                for c in data["categories"]
            ],
            "steuerliche_bereiche": [
                {"bereich": t["label"], "einnahmen": t["income"], "ausgaben": t["expense"]}
                for t in data.get("tax_areas") or []
            ]
            if data.get("tax_areas_enabled")
            else None,
            "jahre": [y["label"] for y in data.get("years", [])],
        }
    )


def _finance_trend(args: dict, ctx: ClubContext) -> str:
    data = ctx.call(report_views.StatisticsView, "GET", "finance/statistics/", query=_period(args))
    return _dump(
        {
            "hinweis": _(
                "Entwicklung der Kasse über die Zeit, in Euro: je Abschnitt Einnahmen, "
                "Ausgaben, Ergebnis und Bestand aller Konten am Ende; je Kategorie die Summen "
                "im Zeitraum und im gleich langen Zeitraum davor."
            ),
            "von": data.get("von"),
            "bis": data.get("bis"),
            "raster": data.get("raster"),
            "vergleichszeitraum": data.get("previous"),
            "summen": {
                "einnahmen": data["summary"]["income"],
                "ausgaben": data["summary"]["expense"],
                "ergebnis": data["summary"]["result"],
                "einnahmen_vorher": data["summary"]["previous_income"],
                "ausgaben_vorher": data["summary"]["previous_expense"],
                "bestand_anfang": data["summary"]["balance_start"],
                "bestand_ende": data["summary"]["balance_end"],
            },
            "abschnitte": [
                {
                    "von": b["start"],
                    "bis": b["end"],
                    "einnahmen": b["income"],
                    "ausgaben": b["expense"],
                    "ergebnis": b["result"],
                    "bestand": b["balance"],
                }
                for b in data.get("buckets", [])
            ],
            "konten": [
                {"name": a["name"], "art": a["kind_label"], "bestand": a["values"]}
                for a in data.get("accounts", [])
            ],
            "kategorien": [
                {
                    "name": c["name"],
                    "einnahmen": c["income"],
                    "ausgaben": c["expense"],
                    "einnahmen_vorher": c["previous_income"],
                    "ausgaben_vorher": c["previous_expense"],
                }
                for c in data.get("categories", [])
            ],
        }
    )


PERIOD = {
    "von": {
        "type": "string",
        "description": gettext_lazy("Erster Monat, z. B. 2025-01 (ohne: die letzten Jahre)."),
    },
    "bis": {"type": "string", "description": gettext_lazy("Letzter Monat, z. B. 2026-12.")},
    "raster": {
        "type": "string",
        "enum": ["monat", "jahr"],
        "description": gettext_lazy("Abschnitte je Monat oder je Jahr."),
    },
}

NUMBER_TOOLS: tuple[Tool, ...] = (
    Tool(
        name="vereinszahlen_mitglieder",
        title=gettext_lazy("Mitgliederentwicklung"),
        description=gettext_lazy(
            "Zahlen zur Mitgliederentwicklung des Vereins: Bestand, Eintritte und Austritte je "
            "Monat oder Jahr, Bestand je Mitgliedsart und Abteilung, Austrittsgründe, "
            "Altersverteilung. Nur Anzahlen, keine Namen. Beispiel: „Wie viele Mitglieder sind "
            "2026 eingetreten?“"
        ),
        schema=_schema(PERIOD),
        run=_members,
        scope=SCOPE_NUMBERS,
    ),
    Tool(
        name="vereinszahlen_stichtag",
        title=gettext_lazy("Mitglieder am Stichtag"),
        description=gettext_lazy(
            "Mitglieder an einem Stichtag nach Altersgruppe und Geschlecht, auch je Abteilung "
            "und Mitgliedsart. Kleine Zellen (1 oder 2) stehen als „unter 3“. Beispiel: „Wie "
            "viele Jugendliche unter 18 hatten wir am 31.12.2025?“"
        ),
        schema=_schema(
            {
                "stichtag": {
                    "type": "string",
                    "description": gettext_lazy("Datum, z. B. 2025-12-31 (ohne: heute)."),
                },
                "altersgruppen": {
                    "type": "string",
                    "enum": AGE_SCHEMES,
                    "description": gettext_lazy(
                        "Einteilung: sport (wie bei der Bestandsmeldung), jugend "
                        "(Jugendgruppen bis 26) oder zehn (Zehnerschritte)."
                    ),
                },
                "nach_jahrgang": {
                    "type": "boolean",
                    "description": gettext_lazy("Alter nach Jahrgang statt am Stichtag."),
                },
            }
        ),
        run=_census,
        scope=SCOPE_NUMBERS,
    ),
    Tool(
        name="vereinszahlen_kasse",
        title=gettext_lazy("Kasse im Geschäftsjahr"),
        description=gettext_lazy(
            "Einnahmen, Ausgaben und Ergebnis eines Geschäftsjahrs, je Kategorie, je Konto und "
            "je steuerlichem Bereich, mit Anfangs- und Endbestand. Keine einzelnen Buchungen. "
            "Beispiel: „Was hat uns das Sommerfest 2026 gebracht?“"
        ),
        schema=_schema(
            {
                "jahr": {
                    "type": "integer",
                    "description": gettext_lazy("Geschäftsjahr (ohne: das laufende)."),
                }
            }
        ),
        run=_finance,
        scope=SCOPE_NUMBERS,
    ),
    Tool(
        name="vereinszahlen_kasse_entwicklung",
        title=gettext_lazy("Entwicklung der Kasse"),
        description=gettext_lazy(
            "Einnahmen, Ausgaben und Bestand je Monat oder Jahr über einen Zeitraum, je "
            "Kategorie mit Vergleich zum Zeitraum davor. Keine einzelnen Buchungen."
        ),
        schema=_schema(PERIOD),
        run=_finance_trend,
        scope=SCOPE_NUMBERS,
    ),
)
