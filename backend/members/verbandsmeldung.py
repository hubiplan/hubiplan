"""Bestandsmeldung an den Landessportbund (Lückenliste 06.12.2026, Verbandsmeldung).

Viele Landessportbünde nehmen die jährliche Bestandserhebung als Datei der DOSB-Schnittstelle
„SV-LSB“ an (DOSB-Bestandsdaten, XML-Schnittstelle Version 1.2): je Geburtsjahrgang die Zahl
männlicher, weiblicher und diverser Mitglieder, einmal insgesamt (Typ A) und einmal je
Fachverband (Typ B). Die Codes der Fachverbände vergibt der DOSB („Funktionscodes“); der Verein
trägt sie je Abteilung ein, wie sein Landessportbund sie nennt.

Gezählt wird wie in der Stichtagsstatistik (``census``): Bestand nach den Austritten des
Stichtags, wahlweise nur bestimmte Mitgliedsarten. Wer in zwei Abteilungen mit verschiedenem
Fachverband ist, zählt bei beiden, insgesamt aber einmal. Mitglieder ohne Geburtsdatum oder
ohne Geschlecht passen in keine Zeile; sie werden gezählt und als Hinweis genannt, damit der
Verein sie vor dem Hochladen nachträgt. Organisationen als Mitglied zählen nicht mit.
"""

from __future__ import annotations

import re
from collections import defaultdict
from xml.sax.saxutils import escape

from django.utils.translation import gettext as _
from rest_framework import serializers

from organizations.models import Department

from .census import _current, _ids, _parse_day
from .models import Gender, Membership, PersonKind

SOFTWARE = "HUBIplan"
CODE = re.compile(r"^\d{1,4}$")
SEXES = {Gender.MALE.value: 0, Gender.FEMALE.value: 1, Gender.DIVERSE.value: 2}


def clean_code(value) -> str:
    code = str(value or "").strip()
    if code and not CODE.match(code):
        raise serializers.ValidationError(
            {"sport_code": _("Der Code des Fachverbands hat höchstens vier Ziffern.")}
        )
    return code


def settings(org) -> dict:
    """Vereinsnummer, Ansprechpartner und Fachverband je Abteilung."""
    departments = Department.objects.filter(organization=org).order_by("sort_order", "name")
    return {
        "lsb_number": org.lsb_number,
        "lsb_contact": org.lsb_contact,
        "sport_code": org.sport_code,
        "departments": [
            {"id": d.pk, "name": d.display_name, "sport_code": d.sport_code, "active": d.is_active}
            for d in departments
        ],
    }


def save_settings(org, data) -> dict[str, list]:
    """Angaben speichern (in einer Transaktion aufrufen); gibt Änderungen fürs Protokoll."""
    changes: dict[str, list] = {}
    fields = {
        "lsb_number": (_("Vereinsnummer beim Landessportbund"), 20),
        "lsb_contact": (_("Ansprechpartner für die Bestandsmeldung"), 100),
    }
    for field, (label, length) in fields.items():
        if field not in data:
            continue
        value = str(data.get(field) or "").strip()
        if len(value) > length:
            raise serializers.ValidationError({field: _("Die Angabe ist zu lang.")})
        if getattr(org, field) != value:
            changes[label] = [getattr(org, field), value]
            setattr(org, field, value)
    if "sport_code" in data:
        code = clean_code(data.get("sport_code"))
        if org.sport_code != code:
            changes[_("Fachverband des Vereins")] = [org.sport_code, code]
            org.sport_code = code
    org.save(update_fields=["lsb_number", "lsb_contact", "sport_code"])
    wanted = data.get("departments") or []
    if not isinstance(wanted, list):
        raise serializers.ValidationError({"departments": _("Ungültige Angabe.")})
    for item in wanted:
        if not isinstance(item, dict):
            raise serializers.ValidationError({"departments": _("Ungültige Angabe.")})
        dept = (
            Department.objects.select_for_update()
            .filter(organization=org, pk=item.get("id"))
            .first()
        )
        if dept is None:
            raise serializers.ValidationError({"departments": _("Nicht gefunden.")})
        code = clean_code(item.get("sport_code"))
        if dept.sport_code != code:
            changes[_("Fachverband von „{name}“").format(name=dept.display_name)] = [
                dept.sport_code,
                code,
            ]
            dept.sport_code = code
            dept.save(update_fields=["sport_code"])
    return changes


def report(org, src, params) -> dict:
    """Zahlen je Jahrgang und Geschlecht, insgesamt und je Fachverband, mit Hinweisen."""
    day = _parse_day(params.get("stichtag"))
    current = _current(src.base, day)
    chosen = _ids(params.get("arten"))
    if chosen is not None:
        in_types: set[int] = set()
        for key, _name, pieces in src.types:
            if key in chosen:
                in_types |= _current(pieces, day)
        current &= in_types
    info = {
        mid: (kind, gender)
        for mid, kind, gender in Membership.objects.filter(pk__in=current).values_list(
            "pk", "person__kind", "person__gender"
        )
    }
    organizations = {m for m, (kind, _g) in info.items() if kind == PersonKind.ORGANIZATION}
    people = current - organizations
    no_birth = {m for m in people if src.birth.get(m) is None or src.birth[m] > day}
    no_gender = {m for m in people if info[m][1] not in SEXES}
    counted = people - no_birth - no_gender

    def table(members) -> dict[int, list[int]]:
        out: dict[int, list[int]] = defaultdict(lambda: [0, 0, 0])
        for mid in members:
            out[src.birth[mid].year][SEXES[info[mid][1]]] += 1
        return dict(sorted(out.items()))

    codes = dict(Department.objects.filter(organization=org).values_list("pk", "sport_code"))
    by_code: dict[str, set[int]] = defaultdict(set)
    without_code = []
    for key, name, pieces in src.groups:
        members = _current(pieces, day) & counted
        if not members:
            continue
        code = codes.get(key, "")
        if code:
            by_code[code] |= members
        else:
            without_code.append({"name": name, "count": len(members)})
    in_any = {m for _k, _n, pieces in src.groups for m in _current(pieces, day)}
    rest = counted - in_any
    if org.sport_code and rest:
        by_code[org.sport_code] |= rest
        rest = set()
    warnings = []
    if no_birth:
        warnings.append(
            _("{n} Mitglieder ohne Geburtsdatum fehlen in der Meldung.").format(n=len(no_birth))
        )
    if no_gender:
        warnings.append(
            _("{n} Mitglieder ohne Angabe zum Geschlecht fehlen in der Meldung.").format(
                n=len(no_gender)
            )
        )
    for d in without_code:
        warnings.append(
            _("„{name}“ hat keinen Fachverband ({n} Mitglieder).").format(
                name=d["name"], n=d["count"]
            )
        )
    if rest:
        warnings.append(
            _(
                "{n} Mitglieder sind in keiner Abteilung mit Fachverband. Trag den Fachverband "
                "des Vereins ein, wenn sie dort zählen sollen."
            ).format(n=len(rest))
        )
    if not org.lsb_number:
        warnings.append(_("Die Vereinsnummer beim Landessportbund fehlt."))
    total = table(counted)
    return {
        "stichtag": day,
        "persons": len(people),
        "counted": len(counted),
        "organizations": len(organizations),
        "no_birth": len(no_birth),
        "no_gender": len(no_gender),
        "total": [{"year": y, "counts": c} for y, c in total.items()],
        "sums": [sum(c[i] for c in total.values()) for i in range(3)],
        "federations": [
            {
                "code": code,
                "count": len(members),
                "years": [{"year": y, "counts": c} for y, c in table(members).items()],
            }
            for code, members in sorted(by_code.items(), key=lambda kv: kv[0].zfill(4))
        ],
        "warnings": warnings,
    }


def _element(name: str, value) -> str:
    return f"<{name}>{escape(str(value))}</{name}>"


def render_xml(org, data: dict) -> bytes:
    """Datei der DOSB-Schnittstelle „SV-LSB“ (UTF-8)."""
    lines = [
        '<?xml version="1.0" encoding="utf-8" ?>',
        "<Mitglieder>",
        f"  <Software>{_element('Schluessel', SOFTWARE)}</Software>",
        "  <Verein>",
        f"    {_element('Nummer', org.lsb_number)}",
        f"    {_element('Bezeichnung', org.name)}",
        f"    {_element('Ansprechpartner', org.lsb_contact)}",
        "  </Verein>",
    ]

    def rows(kind: str, code: str, years: list[dict]):
        for entry in years:
            m, w, d = entry["counts"]
            lines.append(
                "  <Zahlen>"
                + _element("Typ", kind)
                + _element("Fachverband", code)
                + _element("Jahrgang", entry["year"])
                + _element("AnzahlM", m)
                + _element("AnzahlW", w)
                + _element("AnzahlD", d)
                + "</Zahlen>"
            )

    rows("A", "", data["total"])
    for fed in data["federations"]:
        rows("B", fed["code"], fed["years"])
    lines.append("</Mitglieder>")
    return ("\n".join(lines) + "\n").encode("utf-8")
