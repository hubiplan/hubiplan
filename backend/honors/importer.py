"""Königsliste aus Excel oder CSV übernehmen.

Erwartete Spalten (Reihenfolge egal, Groß-/Kleinschreibung egal):
Jahr, Würde, Name, optional Endjahr, Begleitung, Bemerkung, Ordnungszahl, Aus.

„Aus“ nennt die Einheit, aus der der Würdenträger kam (z. B. Zug oder Verein). Passt der
Text zu einer Einheit darunter, wird sie zugeordnet, sonst bleibt er als freier Text.

„Endjahr“ für Würden über mehrere Jahre (z. B. 2019 bis 2022); leer = nur ein Jahr.

„Ordnungszahl“ nimmt die Zahl aus einer alten Liste unverändert mit, römisch
(„IV“, „IV.“) oder als Ziffer („4“). Leer heißt: HUBIplan zählt selbst.

„Begleitung“ enthält Einträge der Form „Funktion: Name“, getrennt durch
Semikolon oder Zeilenumbruch, z. B. „Königin: Erika Muster; Minister: Max Beispiel“.

Der Import läuft in zwei Schritten: Die Vorschau liest die Datei und schlägt zu
jedem Namen passende Mitglieder vor. Der Vorstand prüft die Zuordnung und
übernimmt erst dann. Echte Listen gehören nie ins Repository.
"""

from __future__ import annotations

import re

from django.utils.translation import gettext

from core.tabellen import ReadError, map_columns, read_table
from members.name_matching import Matcher, plain, too_long, year_of

from .models import Dignity, Reign
from .numbering import roman

MAX_ROWS = 3000
COLUMNS = {
    "year": ("jahr", "startjahr", "von", "schützenfest", "schuetzenfest", "festjahr"),
    "end_year": ("endjahr", "bis", "bis jahr"),
    "dignity": ("würde", "wuerde", "titel", "majestät", "majestaet"),
    "name": ("name", "regent", "majestät name", "könig", "koenig", "person"),
    "companions": ("begleitung", "begleitpersonen", "gefolge", "hofstaat"),
    "note": ("bemerkung", "notiz", "hinweis"),
    "ordinal": ("ordnungszahl", "zahl"),
    "origin": ("aus", "herkunft", "zug", "verein", "einheit"),
}
DEFAULT_COMPANION = "Begleitung"


def parse_companions(text) -> list[dict]:
    result = []
    for part in re.split(r"[;\n]+", str(text or "")):
        part = part.strip()
        if not part:
            continue
        if ":" in part:
            label, name = (x.strip() for x in part.split(":", 1))
        else:
            label, name = DEFAULT_COMPANION, part
        if name:
            result.append({"label": label or DEFAULT_COMPANION, "name": name})
    return result


# Feldlängen wie in den Modellen; längere Angaben werden gemeldet, nie still gekürzt
LIMITS = {"dignity": (100, "Würde"), "name": (200, "Name"), "note": (200, "Bemerkung")}
COMPANION_LIMITS = {"label": (60, "Begleitung (Bezeichnung)"), "name": (200, "Begleitung")}


ROMAN_VALUES = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}


def parse_ordinal(value) -> tuple[int | None, str]:
    """(Zahl, Fehlermeldung) aus „IV“, „iv.“, „4“ oder leer."""
    text = str(value if value is not None else "").strip().rstrip(".").strip()
    if not text:
        return None, ""
    if isinstance(value, float) and value.is_integer():
        text = str(int(value))
    if text.isdigit():
        number = int(text)
    elif re.fullmatch(r"[IVXLCDM]+", text.upper()):
        letters = text.upper()
        number = 0
        for i, letter in enumerate(letters):
            v = ROMAN_VALUES[letter]
            nxt = ROMAN_VALUES[letters[i + 1]] if i + 1 < len(letters) else 0
            number += -v if v < nxt else v
        if number < 1 or roman(number) != letters:  # z. B. „IIII“ oder „VX“
            return None, f"Ordnungszahl „{text}“ ist keine gültige römische Zahl."
    else:
        return None, f"Ordnungszahl „{text}“ ist weder römisch noch eine Ziffer."
    if not 1 <= number <= 3999:
        return None, "Ordnungszahl muss zwischen 1 und 3999 liegen."
    return number, ""


def preview(org, path, file_name: str) -> dict:
    try:
        headers, rows = read_table(path, file_name)
    except ReadError as exc:
        return {"error": str(exc), "rows": []}
    columns = map_columns(headers, COLUMNS)
    missing = [
        label
        for key, label in (("year", "Jahr"), ("dignity", "Würde"), ("name", "Name"))
        if key not in columns
    ]
    if missing:
        return {
            "error": f"Es fehlen die Spalten: {', '.join(missing)}. "
            f"Gefunden: {', '.join(headers)}.",
            "rows": [],
        }
    if len(rows) > MAX_ROWS:
        return {"error": f"Höchstens {MAX_ROWS} Zeilen je Datei.", "rows": []}
    matcher = Matcher(org)
    from .origins import origin_choices

    origins = {plain(o.name): o for o in origin_choices(org)}
    dignities = {
        d.name.strip().lower(): d for d in Dignity.objects.filter(organization=org, unit=None)
    }
    existing = {
        (r.dignity_id, r.year, plain(r.display_name))
        for r in Reign.objects.filter(organization=org).select_related("person")
    }

    def cell(row, key):
        index = columns.get(key)
        value = row[index] if index is not None else None
        return "" if value is None else value

    result = []
    for line, row in enumerate(rows, start=2):
        errors = []
        year = year_of(cell(row, "year"))
        if year is None or not (1000 <= year <= 2999):
            errors.append(gettext("Jahr fehlt oder ist ungültig."))
        end_raw = cell(row, "end_year")
        end_year = year_of(end_raw)
        if str(end_raw).strip() and end_year is None:
            errors.append(gettext("Endjahr ist ungültig."))
        elif end_year is not None and not (1000 <= end_year <= 2999):
            errors.append(gettext("Endjahr ist ungültig."))
            end_year = None
        elif end_year is not None and year is not None and end_year < year:
            errors.append(gettext("Das Endjahr liegt vor dem Startjahr."))
        if end_year == year:
            end_year = None
        dignity_name = str(cell(row, "dignity")).strip()
        if not dignity_name:
            errors.append(gettext("Würde fehlt."))
        name = str(cell(row, "name")).strip()
        if not name:
            errors.append(gettext("Name fehlt."))
        note = str(cell(row, "note")).strip()
        origin_raw = str(cell(row, "origin")).strip()
        origin = origins.get(plain(origin_raw)) if origin_raw else None
        if not origin and (message := too_long(origin_raw, 200, "Aus")):
            errors.append(message)
        ordinal, ordinal_error = parse_ordinal(cell(row, "ordinal"))
        if ordinal_error:
            errors.append(ordinal_error)
        for key, value in (("dignity", dignity_name), ("name", name), ("note", note)):
            if message := too_long(value, *LIMITS[key]):
                errors.append(message)
        dignity = dignities.get(dignity_name.lower())
        person_id, candidates = matcher.candidates(name) if name else (None, [])
        companions = []
        for c in parse_companions(cell(row, "companions")):
            for key in ("label", "name"):
                if message := too_long(c[key], *COMPANION_LIMITS[key]):
                    errors.append(message)
            cid, ccands = matcher.candidates(c["name"])
            companions.append({**c, "person_id": cid, "candidates": ccands})
        duplicate = bool(dignity and year and (dignity.pk, year, plain(name)) in existing) or any(
            r["year"] == year
            and r["dignity"].lower() == dignity_name.lower()
            and plain(r["name"]) == plain(name)
            for r in result
        )
        result.append(
            {
                "line": line,
                "year": year,
                "end_year": end_year,
                "dignity": dignity_name,
                "dignity_id": dignity.pk if dignity else None,
                "name": name,
                "person_id": person_id,
                "candidates": candidates,
                "companions": companions,
                "note": note,
                "origin": origin.pk if origin else None,
                "origin_name": "" if origin else origin_raw,
                "origin_text": origin.name if origin else origin_raw,
                "ordinal": ordinal,
                "ordinal_text": roman(ordinal) if ordinal else "",
                "duplicate": duplicate,
                "errors": errors,
            }
        )
    new_dignities = sorted(
        {r["dignity"] for r in result if r["dignity"] and r["dignity_id"] is None},
        key=str.lower,
    )
    return {"error": "", "rows": result, "new_dignities": new_dignities}


def take_over(org, user, rows: list[dict]) -> dict:
    """Geprüfte Zeilen der Vorschau als Regentschaften anlegen; fehlende Würden entstehen intern."""
    from rest_framework.exceptions import ValidationError

    from audit.log import record
    from members.models import Person

    from .models import Companion
    from .origins import origin_choices
    from .people import member_person_ids

    people = member_person_ids(org)
    persons = {p.pk: p for p in Person.objects.filter(pk__in=people)}
    dignities = {d.name.lower(): d for d in Dignity.objects.filter(organization=org, unit=None)}
    created_dignities = []
    created = 0
    origins = {o.pk: o for o in origin_choices(org)}

    def person_of(pid, line):
        if pid is None:
            return None
        if pid not in persons:
            raise ValidationError(
                gettext("Zeile {line}: Das Mitglied gehört nicht zu dieser Einheit.").format(
                    line=line
                )
            )
        return persons[pid]

    for line, row in enumerate(rows, start=1):
        if row.get("end_year") and row["end_year"] < row["year"]:
            raise ValidationError(
                gettext("Zeile {line}: Das Endjahr liegt vor dem Startjahr.").format(line=line)
            )
        person = person_of(row.get("person_id"), line)
        if row.get("origin") and row["origin"] not in origins:
            raise ValidationError(
                gettext("Zeile {line}: Unbekannte Einheit bei „aus“.").format(line=line)
            )
        name = (row.get("name") or "").strip()
        if person is None and not name:
            raise ValidationError(gettext("Zeile {line}: Name fehlt.").format(line=line))
        key = row["dignity"].strip().lower()
        dignity = dignities.get(key)
        if dignity is None:
            dignity = Dignity.objects.create(
                organization=org,
                name=row["dignity"].strip(),
                sort_order=len(dignities),
                # Erst intern: veröffentlicht wird nach bewusster Freigabe (UI-Audit NMF-11)
                is_public=False,
            )
            dignities[key] = dignity
            created_dignities.append(dignity.name)
        reign = Reign.objects.create(
            organization=org,
            dignity=dignity,
            year=row["year"],
            end_year=row.get("end_year") if (row.get("end_year") or 0) > row["year"] else None,
            person=person,
            name=f"{person.first_name} {person.last_name}".strip() if person else name,
            note=(row.get("note") or "").strip(),
            ordinal=row.get("ordinal"),
            origin=origins.get(row.get("origin")),
            origin_name=""
            if origins.get(row.get("origin"))
            else (row.get("origin_name") or "").strip(),
        )
        for index, c in enumerate(row.get("companions") or []):
            cperson = person_of(c.get("person_id"), line)
            cname = (c.get("name") or "").strip()
            if cperson is None and not cname:
                continue
            Companion.objects.create(
                organization=org,
                reign=reign,
                label=(c.get("label") or DEFAULT_COMPANION).strip(),
                person=cperson,
                name=f"{cperson.first_name} {cperson.last_name}".strip() if cperson else cname,
                sort_order=index,
            )
        created += 1
    record(org, user, "create", org, {"Chronik (Import)": [None, f"{created} Regentschaften"]})
    return {"created": created, "dignities_created": created_dignities}
