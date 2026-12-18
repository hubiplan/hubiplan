"""Umsatzsteuer-Voranmeldung als Datei für Mein ELSTER (Stufe 1, ohne ERiC).

Mein ELSTER übernimmt im Formular „Umsatzsteuer-Voranmeldung“ die Werte aus einer Datei mit
dem Nutzdatenteil ``Anmeldungssteuern`` (ohne Transferkopf, ohne Hersteller-ID). Der Verein
prüft die übernommenen Werte dort und sendet selbst mit seinem eigenen ELSTER-Zugang. HUBIplan
sendet nichts und speichert kein Zertifikat.

Aufbau (Schema ``elsteranmeldung/ustva/v<Jahr>``, Reihenfolge fest): Erstellungsdatum,
DatenLieferant, Steuerfall › Umsatzsteuervoranmeldung mit Jahr, Zeitraum, Steuernummer im
13-stelligen Bundesschema, Kz09 und den Kennzahlen. Bemessungsgrundlagen (81, 86, 48) in
ganzen Euro, Steuerbeträge (63/66, 83) mit Cent. Kz09 verlangt das Schema; Mein ELSTER
übernimmt sie nicht, deshalb steht dort ein Platzhalter. Kennzahlen mit 0 fallen weg, Kz83
steht immer. Zeichensatz ISO-8859-15.

Die Steuernummer steht im Bescheid im Format des Landes (z. B. „123/4567/8901“) und wird hier
in das bundeseinheitliche Format umgerechnet: Landesnummer, Finanzamt, eine 0, Bezirk,
Unterscheidungsnummer und Prüfziffer (13 Stellen).
"""

from __future__ import annotations

import datetime
import re
from decimal import Decimal
from xml.sax.saxutils import escape

from django.utils import timezone
from django.utils.translation import gettext, gettext_lazy

# Länder: (Name, Stellen im Format des Bescheids, Vorsatz im Bundesschema, Ziffern, die vorne
# im Format des Bescheids wegfallen)
STATES: dict[str, tuple] = {
    "BW": (gettext_lazy("Baden-Württemberg"), 10, "28", ""),
    "BY": (gettext_lazy("Bayern"), 11, "9", ""),
    "BE": (gettext_lazy("Berlin"), 10, "11", ""),
    "BB": (gettext_lazy("Brandenburg"), 11, "3", ""),
    "HB": (gettext_lazy("Bremen"), 10, "24", ""),
    "HH": (gettext_lazy("Hamburg"), 10, "22", ""),
    "HE": (gettext_lazy("Hessen"), 11, "26", "0"),
    "MV": (gettext_lazy("Mecklenburg-Vorpommern"), 11, "4", ""),
    "NI": (gettext_lazy("Niedersachsen"), 10, "23", ""),
    "NW": (gettext_lazy("Nordrhein-Westfalen"), 11, "5", ""),
    "RP": (gettext_lazy("Rheinland-Pfalz"), 10, "27", ""),
    "SL": (gettext_lazy("Saarland"), 11, "1", ""),
    "SN": (gettext_lazy("Sachsen"), 11, "3", ""),
    "ST": (gettext_lazy("Sachsen-Anhalt"), 11, "3", ""),
    "SH": (gettext_lazy("Schleswig-Holstein"), 10, "21", ""),
    "TH": (gettext_lazy("Thüringen"), 11, "4", ""),
}

# Kz09 verlangt das Schema, Mein ELSTER übernimmt sie beim Hochladen nicht
NO_MANUFACTURER = "00000"
ENCODING = "iso-8859-15"


def state_choices() -> list[dict]:
    return [{"value": k, "label": str(v[0])} for k, v in STATES.items()]


def tax_number_13(number: str, state: str) -> str:
    """Steuernummer im 13-stelligen Bundesschema; ``ValueError`` mit Begründung, wenn sie nicht
    zum Land passt. Eine schon 13-stellige Nummer muss mit dem Vorsatz des Landes beginnen."""
    if state not in STATES:
        raise ValueError(gettext("Bitte das Bundesland des Finanzamts wählen."))
    _name, length, prefix, drop = STATES[state]
    digits = re.sub(r"[\s/.\-]", "", number or "")
    if not digits.isdigit():
        raise ValueError(
            gettext("Die Steuernummer darf nur Ziffern, Schrägstriche und Leerzeichen enthalten.")
        )
    if len(digits) == 13:
        if not digits.startswith(prefix) or digits[4] != "0":
            raise ValueError(
                gettext("Die 13-stellige Steuernummer passt nicht zum gewählten Bundesland.")
            )
        return digits
    if len(digits) != length:
        raise ValueError(
            gettext("Eine Steuernummer aus {state} hat {n} Ziffern (wie im Bescheid).").format(
                state=_name, n=length
            )
        )
    if drop:
        if not digits.startswith(drop):
            raise ValueError(gettext("Die Steuernummer passt nicht zum gewählten Bundesland."))
        digits = digits[len(drop) :]
    if prefix in ("3", "4") and len(digits) == 11:
        # Brandenburg, Sachsen, Sachsen-Anhalt, Mecklenburg-Vorpommern, Thüringen: die erste
        # Ziffer gehört zur Finanzamtsnummer (z. B. 3 + 048 für ein Finanzamt in Brandenburg)
        lead = {"BB": "0", "SN": "2", "ST": "1", "MV": "0", "TH": "1"}[state]
        if digits[0] != lead:
            raise ValueError(gettext("Die Steuernummer passt nicht zum gewählten Bundesland."))
    if state == "SL" and digits[0] != "0":
        raise ValueError(gettext("Die Steuernummer passt nicht zum gewählten Bundesland."))
    full = prefix + digits
    return full[:4] + "0" + full[4:]


def period_code(period: str, index: int) -> str:
    """Zeitraum der Voranmeldung: Monat 01–12, Quartal 41–44. Jährlich gibt es keine
    Voranmeldung (dafür ist die Jahreserklärung da)."""
    if period == "month" and 1 <= index <= 12:
        return f"{index:02d}"
    if period == "quarter" and 1 <= index <= 4:
        return str(40 + index)
    raise ValueError(
        gettext("Eine Voranmeldung gibt es nur monatlich oder vierteljährlich, nicht jährlich.")
    )


def _cents(value: Decimal) -> str:
    return f"{Decimal(value).quantize(Decimal('0.01')):.2f}"


def _text(value: str) -> str:
    # Zeichen außerhalb von ISO-8859-15 schreibt ``encode`` als Zeichenverweis
    return escape((value or "").strip())


def ustva_xml(org, report: dict, number13: str, today: datetime.date | None = None) -> bytes:
    """Nutzdaten ``Anmeldungssteuern`` für den Import in Mein ELSTER. ``report`` ist das
    Ergebnis von ``vat.report``; ``org`` liefert Name und Anschrift für den DatenLieferant."""
    today = today or timezone.localdate()
    year = report["year"]
    code = period_code(report["period"], report["index"])
    lines = {line["code"]: line for line in report["lines"]}
    kz: list[tuple[str, str]] = []
    for c in ("81", "86", "48"):
        euros = lines[c]["base_euros"] or 0
        if euros:
            kz.append((c, str(euros)))
    input_code = "63" if "63" in lines else "66"
    if lines[input_code]["tax"]:
        kz.append((input_code, _cents(lines[input_code]["tax"])))
    kz.sort(key=lambda x: int(x[0]))
    kz.append(("83", _cents(lines["83"]["tax"])))
    supplier = [
        ("Name", org.name),
        ("Strasse", org.street),
        ("PLZ", org.postal_code),
        ("Ort", org.city),
    ]
    out = [
        f'<?xml version="1.0" encoding="{ENCODING.upper()}" standalone="no"?>',
        f'<Anmeldungssteuern xmlns="http://finkonsens.de/elster/elsteranmeldung/ustva/v{year}"'
        f' version="{year}">',
        f"  <Erstellungsdatum>{today:%Y%m%d}</Erstellungsdatum>",
        "  <DatenLieferant>",
        *(f"    <{tag}>{_text(value)}</{tag}>" for tag, value in supplier if (value or "").strip()),
        "  </DatenLieferant>",
        "  <Steuerfall>",
        "    <Umsatzsteuervoranmeldung>",
        f"      <Jahr>{year}</Jahr>",
        f"      <Zeitraum>{code}</Zeitraum>",
        f"      <Steuernummer>{number13}</Steuernummer>",
        f"      <Kz09>{NO_MANUFACTURER}</Kz09>",
        *(f"      <Kz{c}>{v}</Kz{c}>" for c, v in kz),
        "    </Umsatzsteuervoranmeldung>",
        "  </Steuerfall>",
        "</Anmeldungssteuern>",
        "",
    ]
    return "\n".join(out).encode(ENCODING, errors="xmlcharrefreplace")


def file_name(report: dict) -> str:
    if report["period"] == "quarter":
        return f"UStVA_{report['year']}-Q{report['index']}_ELSTER.xml"
    return f"UStVA_{report['year']}-{report['index']:02d}_ELSTER.xml"
