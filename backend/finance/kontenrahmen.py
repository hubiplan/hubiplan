"""Standard-Kontenrahmen für Vereine (SKR 42 und SKR 49) mit Vorschlägen je Kategorie und Konto.

Der Verein wählt den Kontenrahmen seiner Steuerberatung. HUBIplan schlägt dann für jede
Kategorie und jedes Konto ein Sachkonto vor; übernommen wird nur, was der Verein bestätigt.
Die Vorschläge sind ein Anfang, keine Kontierung: Die Steuerberatung prüft sie (Konzept
fehlende-funktionen, Nr. 9; docs/kontenrahmen.md).

- SKR 42 (Vereine, Stiftungen, gGmbH; DATEV, Bilanz nach BilRUG): Aufbau wie der
  Abschlussgliederungsrahmen. Der steuerliche Bereich steht nicht in der Kontonummer, sondern
  als Zusatzangabe; dieselbe Kategorie hat daher in jedem Bereich dasselbe Konto.
- SKR 49 (DATEV-Branchenlösung Vereine): Der Bereich steckt in der Kontenklasse (2 ideeller
  Bereich, 3 ertragsteuerneutrale Posten, 4 Vermögensverwaltung, 5/6 Zweckbetriebe, 7/8
  wirtschaftliche Geschäftsbetriebe).

Kontonummern vierstellig wie in den Kontenrahmen; bei längeren Sachkonten hängt HUBIplan Nullen
an (1800 wird bei fünf Stellen zu 18000).
"""

from __future__ import annotations

from django.utils.translation import gettext, gettext_lazy

from .models import Account, Category, TaxArea

CHARTS = {
    "SKR42": gettext_lazy("SKR 42 (Vereine, Stiftungen, gGmbH)"),
    "SKR49": gettext_lazy("SKR 49 (Vereine, ältere Branchenlösung)"),
}

IDEAL, ASSETS, PURPOSE, BUSINESS = (
    TaxArea.IDEAL.value,
    TaxArea.ASSETS.value,
    TaxArea.PURPOSE.value,
    TaxArea.BUSINESS.value,
)

# Finanzkonten: Kasse und Bank (weitere Konten derselben Art bekommen die nächste Nummer)
MONEY = {
    "SKR42": {Account.Kind.CASH: "1600", Account.Kind.BANK: "1800", Account.Kind.SAVINGS: "1800"},
    "SKR49": {Account.Kind.CASH: "0920", Account.Kind.BANK: "0945", Account.Kind.SAVINGS: "0945"},
}

# Regeln für Kategorien: (Stichwörter im Namen, Richtung, {Kontenrahmen: Konto}).
# Richtung "in" für Einnahmen, "out" für Ausgaben. Ein Konto ist entweder eine Nummer oder je
# Bereich eine Nummer ({"": Vorgabe, Bereich: Nummer}); beim SKR 42 je Steuersatz
# ("19", "7", "": steuerfrei). Die erste passende Regel gilt.
RULES: list[tuple[tuple[str, ...], str, dict]] = [
    (("aufnahme",), "in", {"SKR42": "4010", "SKR49": "2150"}),
    (("mitgliedsbeitr", "beiträge", "beitrag"), "in", {"SKR42": "4000", "SKR49": "2110"}),
    (("spende", "zuwendung"), "in", {"SKR42": "4040", "SKR49": "3220"}),
    (("spende", "zuwendung"), "out", {"SKR49": "3251"}),
    (
        ("zuschuss", "zuschüsse", "fördermittel", "förderung"),
        "in",
        {"SKR42": "4829", "SKR49": "2300"},
    ),
    (("zins",), "in", {"SKR42": "7100", "SKR49": "4150"}),
    (("zins",), "out", {"SKR42": "7300", "SKR49": "4700"}),
    (("miete", "pacht", "vermietung"), "in", {"SKR42": "4860", "SKR49": "4110"}),
    (("werbe", "bande", "anzeige"), "in", {"SKR42": "4400", "SKR49": "8016"}),
    (
        ("festzelt",),
        "in",
        {"SKR42": {"19": "4400", "7": "4300"}, "SKR49": "8036"},
    ),
    (
        ("vereinsheim", "gaststätte", "bewirtung"),
        "in",
        {"SKR42": {"19": "4400", "7": "4300"}, "SKR49": "8032"},
    ),
    (
        ("speise", "getränk", "verzehr", "verkauf"),
        "in",
        {"SKR42": {"19": "4400", "7": "4300"}, "SKR49": {"": "8034", "7": "8028"}},
    ),
    (
        ("eintritt",),
        "in",
        {
            "SKR42": {"19": "4400", "7": "4300", "": "4100"},
            "SKR49": {"": "6010", BUSINESS: "8030"},
        },
    ),
    (
        ("wareneinkauf", "einkauf", "speise", "getränk", "festzelt", "bewirtung", "verzehr"),
        "out",
        {"SKR42": "5200", "SKR49": {"": "8150", PURPOSE: "6170"}},
    ),
    (
        ("versicherung",),
        "out",
        {"SKR42": "6400", "SKR49": {"": "2753", ASSETS: "4752", BUSINESS: "8318"}},
    ),
    (("verband", "abgabe"), "out", {"SKR42": "6420", "SKR49": "2751"}),
    (
        ("bankgebühr", "kontoführung", "geldverkehr", "bankspesen"),
        "out",
        {"SKR42": "6855", "SKR49": {"": "2900", ASSETS: "4712", BUSINESS: "8314"}},
    ),
    (("telefon", "internet"), "out", {"SKR42": "6805", "SKR49": {"": "2702", BUSINESS: "8312"}}),
    (("büro",), "out", {"SKR42": "6815", "SKR49": {"": "2701", BUSINESS: "8310"}}),
    (("porto",), "out", {"SKR42": "6800", "SKR49": {"": "2702", BUSINESS: "8312"}}),
    (("ehrung", "geschenk", "orden", "jubiläum"), "out", {"SKR49": "2802"}),
    (("jugend",), "out", {"SKR49": "2804"}),
    (
        ("übungsleiter", "trainer", "ausbilder", "dirigent"),
        "out",
        {"SKR42": "6004", "SKR49": "2554"},
    ),
    (("reise", "fahrt"), "out", {"SKR42": "6650", "SKR49": "2563"}),
    (
        ("miete", "pacht", "raum", "halle", "nebenkosten"),
        "out",
        {"SKR42": "6310", "SKR49": {"": "2661", ASSETS: "4750", BUSINESS: "8302"}},
    ),
    (("reparatur", "instandhaltung"), "out", {"SKR42": "6450", "SKR49": "2664"}),
    (("steuerberat", "beratung", "rechts"), "out", {"SKR42": "6825", "SKR49": "2894"}),
    (("abschreibung",), "out", {"SKR42": "6220", "SKR49": "2500"}),
]

# Ohne passende Regel: je Richtung und Bereich (fehlt ein Eintrag, gibt es keinen Vorschlag)
FALLBACK = {
    "SKR42": {
        "in": {"": {"19": "4400", "7": "4300"}},
        "out": {"": "6300"},
    },
    "SKR49": {
        "in": {PURPOSE: "6000", BUSINESS: {"19": "8030", "7": "8026"}},
        "out": {IDEAL: "2900", ASSETS: "4900", BUSINESS: "8308"},
    },
}


def chart_of(org) -> str:
    """Kontenrahmen aus der Angabe des Vereins (z. B. „SKR 49“); leer, wenn keiner der beiden."""
    text = "".join((org.datev_chart or "").upper().split())
    for key in CHARTS:
        if key in text:
            return key
    return ""


def _pick(value, area: str, rate: str) -> str:
    if value is None or isinstance(value, str):
        return value or ""
    if area in value:
        return _pick(value[area], area, rate)
    if rate in value:
        return value[rate]
    return value.get("", "")


def _directions(category: Category) -> list[str]:
    if category.kind == Category.Kind.INCOME:
        return ["in"]
    if category.kind == Category.Kind.EXPENSE:
        return ["out"]
    return ["in", "out"]


def _rate(category: Category) -> str:
    if category.vat_rate in ("19", "7"):
        return category.vat_rate
    # Geschäftsbetrieb ohne eingetragenen Steuersatz: in der Regel 19 %
    return "19" if category.tax_area == BUSINESS else ""


def suggest_category(category: Category, chart: str) -> str:
    """Sachkonto für eine Kategorie; bei Einnahmen und Ausgaben zählt die Einnahme."""
    name = category.name.casefold()
    area = category.tax_area or ""
    rate = _rate(category)
    for direction in _directions(category):
        for words, rule_direction, numbers in RULES:
            if rule_direction != direction or chart not in numbers:
                continue
            if any(w in name for w in words):
                found = _pick(numbers[chart], area, rate)
                if found:
                    return found
    for direction in _directions(category):
        found = _pick(FALLBACK[chart][direction], area, rate)
        if found:
            return found
    return ""


def pad(number: str, length: int) -> str:
    """Sachkonto auf die Sachkontenlänge der Steuerberatung bringen (Nullen hinten)."""
    if not number or not number.isdigit() or len(number) >= length:
        return number
    return number + "0" * (length - len(number))


def suggestions(org, chart: str) -> list[dict]:
    """Je Konto und Kategorie: bisheriges Sachkonto und Vorschlag im gewählten Kontenrahmen."""
    length = org.datev_account_length or 4
    rows: list[dict] = []
    used: dict[str, int] = {}
    accounts = Account.objects.filter(organization=org).order_by("position", "name", "pk")
    for account in accounts:
        base = MONEY[chart].get(account.kind, "")
        number = ""
        if base:
            # zweite Bank: 1801, 0946 …
            offset = used.get(base, 0)
            used[base] = offset + 1
            number = str(int(base) + offset).zfill(len(base))
        rows.append(
            {
                "type": "account",
                "id": account.pk,
                "name": account.name,
                "detail": account.get_kind_display(),
                "active": account.is_active,
                "current": account.datev_account,
                "suggestion": pad(number, length),
            }
        )
    for category in Category.objects.filter(organization=org).order_by("name", "pk"):
        area = TaxArea(category.tax_area).label if category.tax_area else ""
        rows.append(
            {
                "type": "category",
                "id": category.pk,
                "name": category.name,
                "detail": f"{category.get_kind_display()}{', ' + str(area) if area else ''}",
                "active": category.is_active,
                "current": category.datev_account,
                "suggestion": pad(suggest_category(category, chart), length),
            }
        )
    return rows


LABELS = {"SKR42": "SKR 42", "SKR49": "SKR 49"}


def apply(org, chart: str, items) -> dict[str, list]:
    """Kontenrahmen festhalten und bestätigte Sachkonten eintragen (in einer Transaktion
    aufrufen). Gibt die Änderungen fürs Protokoll zurück; ValueError bei ungültiger Angabe."""
    if not isinstance(items, list) or len(items) > 2000:
        raise ValueError(gettext("Ungültige Angabe."))
    models = {"account": Account, "category": Category}
    changes: dict[str, list] = {}
    for item in items:
        if not isinstance(item, dict) or item.get("type") not in models:
            raise ValueError(gettext("Ungültige Angabe."))
        number = str(item.get("datev_account") or "").strip()
        if number and (not number.isdigit() or len(number) > 9):
            raise ValueError(gettext("Ein Sachkonto hat nur Ziffern (höchstens 9)."))
        model = models[item["type"]]
        obj = model.objects.select_for_update().filter(organization=org, pk=item.get("id")).first()
        if obj is None:
            raise ValueError(gettext("Nicht gefunden."))
        if obj.datev_account != number:
            kind = "Konto" if model is Account else "Kategorie"
            changes[f"DATEV-Konto {kind} „{obj.name}“"] = [obj.datev_account, number]
            obj.datev_account = number
            obj.save(update_fields=["datev_account"])
    label = LABELS[chart]
    if chart_of(org) != chart:
        changes["Kontenrahmen"] = [org.datev_chart, label]
        org.datev_chart = label
        org.save(update_fields=["datev_chart"])
    return changes
