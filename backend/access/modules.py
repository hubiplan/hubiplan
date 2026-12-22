"""Modulverzeichnis: alle abschaltbaren Module an einer Stelle.

Konzept: konzepte/module-neustruktur.md. Ein Modul hat eigene Seiten, eigene Daten und oft
eigene Bereiche im Rechtekatalog (``access/catalog.py``, ``Area.module``). Die Plattform gibt
Module frei, die Einheit schaltet sie ein. ``Organization.enabled_modules`` enthält die
eingeschalteten Module; alle Abfragen im Code lesen nur diese Liste.

Wer ein Modul abfragt, nutzt dessen ``id`` aus diesem Verzeichnis. ``tests/test_modulnamen.py``
prüft, dass es jede im Code abgefragte Kennung hier gibt.
"""

from __future__ import annotations

from dataclasses import dataclass

from django.apps import apps as django_apps
from django.utils.translation import gettext, gettext_noop

ALL_TYPES = ("federation", "club", "unit")


@dataclass(frozen=True)
class Group:
    id: str
    label: str


@dataclass(frozen=True)
class Module:
    id: str
    label: str
    group: str
    description: str
    # Für neue Einheiten eingeschaltet
    default: bool = False
    # Muss eingeschaltet sein (wird beim Einschalten mitgenommen)
    requires: tuple[str, ...] = ()
    # Eines davon muss eingeschaltet sein
    requires_any: tuple[str, ...] = ()
    # Für welche Einheiten (Organization.type) es das Modul gibt
    org_types: tuple[str, ...] = ALL_TYPES
    # Django-Bereiche, die ganz zu diesem Modul gehören: Ist das Modul aus, antwortet keiner
    # ihrer Pfade (tests/test_modul_bereiche.py). Bereiche, die mehrere Module tragen (z. B.
    # materials für Material und Räume), stehen bei keinem.
    apps: tuple[str, ...] = ()


GROUPS: tuple[Group, ...] = (
    # Wie die Bereiche des Menüs (frontend/src/modules.tsx, AREAS). Innerhalb einer Gruppe steht
    # ein Modul vor denen, die darauf aufbauen; die Oberfläche rückt diese darunter ein.
    Group("members", gettext_noop("Mitglieder")),
    Group("planning", gettext_noop("Planung")),
    Group("practice", gettext_noop("Übungs- und Spielbetrieb")),
    Group("equipment", gettext_noop("Ausstattung")),
    Group("branches", gettext_noop("Sparten")),
    Group("life", gettext_noop("Vereinsleben")),
    Group("communication", gettext_noop("Kommunikation")),
    Group("website", gettext_noop("Webseite")),
    Group("finance", gettext_noop("Finanzen")),
    Group("connections", gettext_noop("Zugänge und Anbindungen")),
)

MODULES: tuple[Module, ...] = (
    Module(
        "members",
        gettext_noop("Mitglieder"),
        "members",
        gettext_noop("Mitgliederliste, Akten, Ämter, Änderungen und Wechsel, Import"),
        default=True,
        org_types=("federation", "club"),
        apps=("members",),
    ),
    Module(
        "cards",
        gettext_noop("Mitgliedsausweise"),
        "members",
        gettext_noop("Ausweise mit QR-Code, Prüfseite und Wallet"),
        requires=("members",),
        org_types=("federation", "club"),
        apps=("cards",),
    ),
    Module(
        "awards",
        gettext_noop("Ehrungen & Jubiläen"),
        "members",
        gettext_noop("Ehrungen am Mitglied, Jubiläen und Mitgliedsdauer"),
        default=True,
        requires=("members",),
        org_types=("federation", "club"),
    ),
    Module(
        "qualifications",
        gettext_noop("Qualifikationen"),
        "members",
        gettext_noop(
            "Nachweise mit Ablaufdatum wie Erste Hilfe, Übungsleiter oder Führungszeugnis, "
            "Erinnerung vor dem Ablauf"
        ),
        default=True,
        requires=("members",),
        org_types=("federation", "club"),
        apps=("qualifications",),
    ),
    Module(
        "workhours",
        gettext_noop("Arbeitsstunden"),
        "members",
        gettext_noop(
            "Pflichtstunden je Mitgliedsart, geleistet aus Helferschichten; Ersatzbeitrag mit "
            "Beiträgen und Rechnungen"
        ),
        requires=("members",),
        org_types=("club",),
    ),
    Module(
        "honors",
        gettext_noop("Würden"),
        "members",
        gettext_noop(
            "Würden wie König oder Prinz, Regentschaften und Königsliste; den König aus dem "
            "Vogelschießen oder einem Wettbewerb übernehmen"
        ),
        org_types=("federation", "club"),
        apps=("honors",),
    ),
    Module(
        "events",
        gettext_noop("Termine"),
        "planning",
        gettext_noop("Kalender mit Zu- und Absagen, Kalender-Abo und fremden Kalendern"),
        default=True,
        apps=("events",),
    ),
    Module(
        "registrations",
        gettext_noop("Anmeldungen"),
        "planning",
        gettext_noop(
            "Verbindliche Anmeldung zu Terminen mit Platzgrenze und Anmeldebestätigung; "
            "Teilnahmegebühr, Tarife und Rechnung mit Beiträgen und Rechnungen"
        ),
        requires=("events",),
        org_types=("federation", "club"),
        apps=("registrations",),
    ),
    Module(
        "meetings",
        gettext_noop("Versammlungen"),
        "planning",
        gettext_noop("Tagesordnung, Einladung, Protokoll und Beschlussbuch"),
        requires=("events",),
        apps=("meetings",),
    ),
    Module(
        "helpers",
        gettext_noop("Helferdienste"),
        "planning",
        gettext_noop("Dienstpläne mit Schichten und Einteilung"),
        requires=("events",),
        apps=("helpers",),
    ),
    Module(
        "rides",
        gettext_noop("Fahrgemeinschaften"),
        "planning",
        gettext_noop(
            "Mitglieder bieten zu Terminen Mitfahrten an, fahren mit oder suchen eine "
            "Mitfahrt; im Mitgliederbereich und in der App"
        ),
        requires=("events", "portal"),
        org_types=("club",),
    ),
    Module(
        "todos",
        gettext_noop("Aufgaben"),
        "planning",
        gettext_noop("Eigene und geteilte Aufgaben mit Frist und Erinnerung"),
        default=True,
        apps=("todos",),
    ),
    Module(
        "obligations",
        gettext_noop("Fristenkalender"),
        "planning",
        gettext_noop(
            "Wiederkehrende Pflichten des Vereins mit Erinnerung, zum Beispiel "
            "Freistellungsbescheid, Kassenprüfung und Anmeldungen zum Vereinsregister"
        ),
        default=True,
        org_types=("federation", "club"),
        apps=("obligations",),
    ),
    Module(
        "training",
        gettext_noop("Übungsbetrieb"),
        "practice",
        gettext_noop(
            "Training, Übungsabende und Proben mit Anwesenheit, Einchecken per QR-Code und einer "
            "Auswertung für alle Sparten; mit Schießsport auch Schießbuch und Schießnachweis nach "
            "§ 14 WaffG"
        ),
        requires=("members",),
        org_types=("club",),
        apps=("training",),
    ),
    Module(
        "teams",
        gettext_noop("Mannschaften"),
        "practice",
        gettext_noop(
            "Mannschaften je Saison mit Kader, Trainern und Trainingszeiten; Trainer pflegen "
            "ihren Kader im Mitgliederbereich"
        ),
        requires=("members", "events"),
        org_types=("club",),
        apps=("teams",),
    ),
    Module(
        "punchcards",
        gettext_noop("Punktekarten"),
        "practice",
        gettext_noop(
            "Zehner- und Punktekarten für Training und Schießstand: Verkauf per Rechnung oder "
            "bar, Stempel von selbst bei der Anwesenheit, Guthaben im Mitgliederbereich"
        ),
        requires=("training", "billing"),
        org_types=("club",),
    ),
    Module(
        "material",
        gettext_noop("Material"),
        "equipment",
        gettext_noop("Materialbestand, Standorte und Ausleihe"),
        org_types=("federation", "club"),
    ),
    Module(
        "infrastructure",
        gettext_noop("Räume und Anlagen"),
        "equipment",
        gettext_noop("Vereinsheim, Schießstand, Plätze und ihre Bereiche"),
        org_types=("federation", "club"),
    ),
    Module(
        "bookings",
        gettext_noop("Belegung"),
        "equipment",
        gettext_noop("Buchungskalender und Anfragen für Material, Räume und Anlagen"),
        requires_any=("material", "infrastructure"),
        org_types=("federation", "club"),
        apps=("bookings",),
    ),
    Module(
        "shooting",
        gettext_noop("Schießsport"),
        "branches",
        gettext_noop(
            "Schießbuch und Schießnachweis im Training, Schießscheiben mit Trefferbild und "
            "Fotoauswertung, Vogelschießen"
        ),
        requires_any=("training", "competitions"),
        org_types=("federation", "club"),
    ),
    Module(
        "scores",
        gettext_noop("Notenarchiv"),
        "branches",
        gettext_noop("Notenbestand mit Stücken, Arrangements, Stimmen und Notendateien"),
        org_types=("federation", "club"),
    ),
    Module(
        "performances",
        gettext_noop("Auftritte"),
        "branches",
        gettext_noop(
            "Auftritte mit Anfrage, Vertrag, Besetzung, Gage, Abrechnung und Auszahlung an die "
            "Mitwirkenden, für Kapellen, Tanzgarden, Spielmannszüge, Chöre und Theatergruppen"
        ),
        requires=("events",),
        org_types=("federation", "club"),
    ),
    Module(
        "music",
        gettext_noop("Musik"),
        "branches",
        gettext_noop("Musiker und Register, Proben, Notenausgabe, Instrumente und Live-Pult"),
        requires=("events", "scores"),
        org_types=("federation", "club"),
    ),
    Module(
        "competitions",
        gettext_noop("Wettbewerbe"),
        "life",
        gettext_noop("Wettbewerbe mit Wertungen, Ranglisten, Wanderpokalen und Urkunden"),
        org_types=("federation", "club"),
        apps=("competitions",),
    ),
    Module(
        "entries",
        gettext_noop("Ausschreibungen und Meldungen"),
        "life",
        gettext_noop(
            "Ausschreibungen an Untereinheiten und Meldungen bestätigen; Meldungen an "
            "Veranstalter zusammenstellen und abgeben"
        ),
        org_types=("federation", "club"),
    ),
    Module(
        "chronicle",
        gettext_noop("Chronik"),
        "life",
        gettext_noop("Zeitleiste der Vereinsgeschichte mit Kapiteln, Bildern und Excel-Import"),
        org_types=("federation", "club"),
    ),
    Module(
        "orders",
        gettext_noop("Bestellungen"),
        "life",
        gettext_noop(
            "Sammelbestellungen wie Vereinskleidung oder Festschrift, auch reine Größenabfragen"
        ),
        default=True,
        org_types=("club",),
        apps=("orders",),
    ),
    Module(
        "tabs",
        gettext_noop("Verzehrkonto"),
        "life",
        gettext_noop(
            "Strichliste für Getränke und Speisen im Vereinsheim und auf Festen, abgerechnet "
            "per Rechnung oder Lastschrift; kein Barverkauf"
        ),
        requires=("members", "billing"),
        org_types=("club",),
        apps=("tabs",),
    ),
    Module(
        "circulars",
        gettext_noop("Rundschreiben"),
        "communication",
        gettext_noop("E-Mails, Serienbriefe und Briefe an Mitglieder"),
        default=True,
        org_types=("federation", "club"),
        apps=("circulars",),
    ),
    Module(
        "pinboard",
        gettext_noop("Pinnwand"),
        "communication",
        gettext_noop(
            "Kurze Neuigkeiten mit Foto im Mitgliederbereich und in der App, auf Wunsch mit Push"
        ),
        default=True,
        org_types=("club",),
        apps=("pinboard",),
    ),
    Module(
        "surveys",
        gettext_noop("Umfragen"),
        "communication",
        gettext_noop(
            "Umfragen und Meinungsbilder: Termin finden, Essenswahl, wer fährt mit, auf Wunsch "
            "anonym"
        ),
        default=True,
        org_types=("club",),
        apps=("surveys",),
    ),
    Module(
        "docs",
        gettext_noop("Dokumente"),
        "communication",
        gettext_noop("Dokumentenablage mit Ordnern, Freigaben und Papierkorb"),
        default=True,
        org_types=("federation", "club"),
        apps=("documents",),
    ),
    Module(
        "website",
        gettext_noop("Webseite"),
        "website",
        gettext_noop("Inhalte und Einrichtung der Vereinswebseite"),
    ),
    Module(
        "social",
        gettext_noop("Social Media"),
        "website",
        gettext_noop("Beiträge aus Instagram und Facebook übernehmen und auf der Webseite zeigen"),
        requires=("website",),
    ),
    Module(
        "finance",
        gettext_noop("Kasse"),
        "finance",
        gettext_noop("Kassenbuch, Konten, Belege, Abschluss"),
        default=True,
        apps=("finance", "incoming"),
    ),
    Module(
        "tax",
        gettext_noop("Steuern & Gemeinnützigkeit"),
        "finance",
        gettext_noop("Steuerliche Bereiche in der Kasse, Auswertung nach Bereichen und Rücklagen"),
        requires=("finance",),
    ),
    Module(
        "donations",
        gettext_noop("Zuwendungsbestätigungen"),
        "finance",
        gettext_noop("Zuwendungen erfassen und Bestätigungen nach amtlichem Muster ausstellen"),
        requires=("finance",),
    ),
    Module(
        "grants",
        gettext_noop("Zuschüsse und Fördermittel"),
        "finance",
        gettext_noop(
            "Anträge, Bescheide und Fristen für Zuschüsse; Auszahlungen und Ausgaben aus dem "
            "Kassenbuch ergeben den Verwendungsnachweis"
        ),
        requires=("finance",),
        org_types=("club", "federation"),
    ),
    Module(
        "expenses",
        gettext_noop("Auslagen erstatten"),
        "finance",
        gettext_noop(
            "Mitglieder melden selbst bezahlte Ausgaben mit Foto des Belegs, die Kasse prüft, "
            "gibt frei und zahlt aus"
        ),
        requires=("finance", "portal"),
        org_types=("club",),
        apps=("expenses",),
    ),
    Module(
        "billing",
        gettext_noop("Beiträge und Rechnungen"),
        "finance",
        gettext_noop("Beitragsläufe, Rechnungen, Mahnungen, Lastschrift"),
        default=True,
    ),
    Module(
        "portal",
        gettext_noop("Mitgliederbereich"),
        "connections",
        gettext_noop("Mitglieder melden sich an und sehen ihre Daten, Termine und Rechnungen"),
        default=True,
        requires=("members",),
        org_types=("club",),
    ),
    Module(
        "staff",
        gettext_noop("Mitarbeitende"),
        "connections",
        gettext_noop(
            "Hauptamtliche, Minijobber, Honorarkräfte und Beauftragte ohne Mitgliedschaft mit "
            "eigenem Konto und genau festgelegten Rechten"
        ),
        org_types=("federation", "club"),
    ),
    Module(
        "mcp",
        gettext_noop("KI-Assistenten"),
        "connections",
        gettext_noop(
            "KI-Assistenten mit HUBIplan verbinden, die Webseite als Entwurf bearbeiten "
            "(nur mit dem Zusatzrecht und Zwei-Faktor-Anmeldung)"
        ),
        requires=("website",),
        apps=("mcpserver",),
    ),
    Module(
        "api",
        gettext_noop("API für andere Programme"),
        "connections",
        gettext_noop(
            "Anderen Programmen, etwa einer Verbandssoftware oder einer eigenen Webseite, "
            "mit einem Schlüssel ausgewählte Daten zum Lesen geben (nur mit dem Zusatzrecht "
            "und Zwei-Faktor-Anmeldung)"
        ),
        org_types=("federation", "club"),
        apps=("partnerapi",),
    ),
)

# Module, die eine Untereinheit selbst führt (eigener Arbeitsbereich); alle übrigen gelten
# für eine Untereinheit, wenn ihr Verein sie eingeschaltet hat.
UNIT_OWN_MODULES = frozenset({"finance", "billing", "website"})

MODULE_BY_ID: dict[str, Module] = {m.id: m for m in MODULES}
MODULE_IDS: tuple[str, ...] = tuple(m.id for m in MODULES)
DEFAULT_IDS: tuple[str, ...] = tuple(m.id for m in MODULES if m.default)
# Django-Bereich → Modul, dem er ganz gehört
MODULE_OF_APP: dict[str, str] = {app: m.id for m in MODULES for app in m.apps}


@dataclass(frozen=True)
class Extra:
    """Zusatzfunktion eines Moduls: ein Schalter der Einheit, keine eigenen Seiten.

    ``field`` ist das Feld an der Organisation bzw. (``store="billing"``) an den
    Beitragseinstellungen. Die Einrichtungsseiten der Module schalten dasselbe Feld."""

    id: str
    label: str
    module: str
    field: str
    store: str = "org"
    # Nur wenn der Betreiber die Anbindung eingerichtet hat (siehe extra_available)
    needs_service: str = ""


EXTRAS: tuple[Extra, ...] = (
    Extra(
        "lsb_report",
        gettext_noop("Bestandsmeldung an den Landessportbund"),
        "members",
        "lsb_report_enabled",
    ),
    Extra(
        "admission",
        gettext_noop("Online-Aufnahmeantrag"),
        "members",
        "enabled",
        store="admission",
    ),
    Extra(
        "photo_approval",
        gettext_noop("Hochgeladene Mitgliederfotos erst nach Freigabe anzeigen"),
        "members",
        "photo_approval_required",
    ),
    Extra(
        "contact_approval",
        gettext_noop("Geänderte Kontaktdaten erst nach Bestätigung übernehmen"),
        "portal",
        "contact_changes_need_approval",
    ),
    Extra(
        "wallet",
        gettext_noop("Ausweis in Apple Wallet und Google Wallet"),
        "cards",
        "card_wallet_enabled",
        needs_service="wallet",
    ),
    Extra(
        "cash_counts",
        gettext_noop("Zählprotokoll und Kassenbericht für Feste"),
        "finance",
        "cash_counts_enabled",
    ),
    Extra("datev", gettext_noop("DATEV-Export"), "finance", "datev_enabled"),
    Extra(
        "bank_access",
        gettext_noop("Bankanbindung: Umsätze direkt bei der Bank abrufen"),
        "finance",
        "bank_access_enabled",
        needs_service="fints",
    ),
    Extra(
        "tax_areas",
        gettext_noop("Steuerliche Bereiche in der Kasse"),
        "tax",
        "tax_areas_enabled",
    ),
    Extra("reserves", gettext_noop("Rücklagen führen"), "tax", "reserves_enabled"),
    Extra("sepa", gettext_noop("SEPA-Lastschrift"), "billing", "sepa_enabled", store="billing"),
    Extra(
        "fee_proofs",
        gettext_noop("Beitragsnachweise: Ermäßigung nur mit Nachweis"),
        "billing",
        "enabled",
        store="feeproofs",
    ),
    Extra(
        "vat",
        gettext_noop("Umsatzsteuer auf Rechnungen ausweisen"),
        "billing",
        "vat_enabled",
        store="billing",
    ),
    Extra(
        "member_cancellation",
        gettext_noop("Kündigung durch das Mitglied im Mitgliederbereich"),
        "portal",
        "member_cancellation_enabled",
    ),
    Extra(
        "mileage",
        gettext_noop("Fahrtkosten erstatten"),
        "expenses",
        "mileage_enabled",
        store="expenses",
    ),
    Extra(
        "advances",
        gettext_noop("Vorschüsse"),
        "expenses",
        "advances_enabled",
        store="expenses",
    ),
    Extra(
        "expense_links",
        gettext_noop("Einreichen über einen persönlichen Link (ohne Zugang)"),
        "expenses",
        "links_enabled",
        store="expenses",
    ),
)
# Bewusst keine Zusatzfunktionen: Zu- und Absagen (rsvp_enabled) gelten je Termin; Online-Bezahlung
# (onlinepay ``active``) braucht vorher einen eingerichteten Anbieter und bleibt auf ihrer Seite.
EXTRA_BY_ID: dict[str, Extra] = {e.id: e for e in EXTRAS}


# Die Fachmodule melden in ihrer ``apps.py`` an, was die Modulverwaltung von ihnen wissen muss:
# ob eine Anbindung auf der Instanz eingerichtet ist (``needs_service``), wo ein Schalter liegt,
# der nicht an der Einheit selbst steht (``store``), und Angaben zur Einheit für die Oberfläche.
_services: dict = {}
_stores: dict = {}
_org_flags: dict = {}


def register_service(name: str, available) -> None:
    """``available()``: Ist die Anbindung auf dieser Instanz eingerichtet?"""
    _services[name] = available


def register_store(name: str, *, target, is_on) -> None:
    """``target(org)``: Objekt, an dem der Schalter steht. ``is_on(org, field)``: Ist er an?"""
    _stores[name] = (target, is_on)


def register_org_flag(name: str, flag) -> None:
    """``flag(org)``: Angabe zur Einheit; der Aufrufer hat den Zeilenschutz gesetzt."""
    _org_flags[name] = flag


def service_available(name: str) -> bool:
    """Ohne Anmeldung gilt die Anbindung als nicht eingerichtet."""
    available = _services.get(name)
    return bool(available and available())


def org_flag(name: str, org) -> bool:
    flag = _org_flags.get(name)
    return bool(flag and flag(org))


def extra_available(extra: Extra) -> bool:
    """Gibt es die Zusatzfunktion auf dieser Instanz (Anbindung eingerichtet)?"""
    if extra.needs_service:
        return service_available(extra.needs_service)
    return True


def _extra_target(org, extra: Extra):
    if extra.store != "org":
        return _stores[extra.store][0](org)
    return org


def extra_on(org, extra: Extra) -> bool:
    if extra.store != "org":
        return bool(_stores[extra.store][1](org, extra.field))
    return bool(getattr(org, extra.field))


def set_extra(org, extra: Extra, on: bool) -> bool:
    """Schalter setzen und speichern; True, wenn sich etwas geändert hat."""
    target = _extra_target(org, extra)
    if bool(getattr(target, extra.field)) == on:
        return False
    setattr(target, extra.field, on)
    target.save(update_fields=[extra.field])
    return True


def module_counts(org, module_ids) -> dict[str, int]:
    """Wie viele Einträge der Einheit liegen in den Bereichen dieser Module (T9)?

    Gezählt werden die Tabellen der Code-Bereiche (``apps``) mit Feld ``organization``, ohne
    Einstellungen. Die Zahl dient der Vorschau beim Ausschalten: Die Daten bleiben erhalten.
    Module ohne eigenen Bereich fehlen in der Antwort."""
    counts: dict[str, int] = {}
    for module_id in module_ids:
        module = MODULE_BY_ID.get(module_id)
        if module is None or not module.apps:
            continue
        total = 0
        for label in module.apps:
            for model in django_apps.get_app_config(label).get_models():
                if model.__name__.endswith(("Settings", "Config")):
                    continue
                if not any(f.name == "organization" for f in model._meta.concrete_fields):
                    continue
                total += model._default_manager.filter(organization=org).count()
        counts[module_id] = total
    return counts


@dataclass(frozen=True)
class Template:
    """Vorlage beim Anlegen einer Einheit (M6): schlägt Module und Bezeichnungen vor.

    Gespeichert wird nur das Ergebnis, nicht die Vorlage."""

    id: str
    label: str
    org_type: str
    add: tuple[str, ...] = ()
    remove: tuple[str, ...] = ()
    # Nur diese Module statt der Vorgabe (z. B. reines Kassenbuch)
    only: tuple[str, ...] = ()
    # Bezeichnung der Untereinheiten: Einzahl, Mehrzahl, Genus (leer: unverändert)
    units: tuple[str, str, str] | None = None
    # Menüpunkt für Untereinheiten zeigen (Organization.units_in_menu)
    units_in_menu: bool = True


TEMPLATES: tuple[Template, ...] = (
    Template(
        "general",
        gettext_noop("Allgemeiner Verein"),
        "club",
        units=(gettext_noop("Abteilung"), gettext_noop("Abteilungen"), "f"),
    ),
    Template(
        "shooting",
        gettext_noop("Schützenverein"),
        "club",
        add=(
            "honors",
            "chronicle",
            "cards",
            "competitions",
            "shooting",
            "material",
            "infrastructure",
            "bookings",
            "tax",
        ),
        units=(gettext_noop("Zug"), gettext_noop("Züge"), "m"),
    ),
    Template(
        "music",
        gettext_noop("Musikverein / Kapelle"),
        "club",
        add=("music", "performances", "scores", "chronicle", "material", "tax"),
        units=(gettext_noop("Register"), gettext_noop("Register"), "n"),
    ),
    Template(
        "choir",
        gettext_noop("Chor"),
        "club",
        add=("scores", "chronicle"),
        units=(gettext_noop("Stimme"), gettext_noop("Stimmen"), "f"),
    ),
    Template(
        "sports",
        gettext_noop("Sportverein"),
        "club",
        add=("competitions", "helpers", "cards", "infrastructure", "bookings", "tax"),
        units=(gettext_noop("Abteilung"), gettext_noop("Abteilungen"), "f"),
    ),
    Template(
        "support",
        gettext_noop("Förderverein"),
        "club",
        add=("donations",),
        remove=("events", "awards"),
    ),
    Template(
        # Nur die Kasse: Konten, Buchungen, Belege, Abschluss; Geschäftspartner über das Recht
        "cashbook",
        gettext_noop("Kassenbuch (nur Kasse)"),
        "club",
        only=("finance",),
        units_in_menu=False,
    ),
    Template(
        # Wie das Kassenbuch, dazu steuerliche Bereiche, Rücklagen und Spendenbescheinigungen
        "cashbook_nonprofit",
        gettext_noop("Kassenbuch für gemeinnützige Vereine"),
        "club",
        only=("finance", "tax", "donations"),
        units_in_menu=False,
    ),
    Template(
        "federation",
        gettext_noop("Dachverband"),
        "federation",
        add=("entries", "circulars"),
    ),
)


def template_modules(template: Template) -> list[str]:
    """Module einer Vorlage: Vorgabe plus Zusätze, ohne Gestrichenes, mit Voraussetzungen."""
    start = set(template.only) if template.only else set(DEFAULT_IDS)
    wanted = (start | set(template.add)) - set(template.remove)
    ids = without_dependents(with_requirements(wanted))
    return sorted(m for m in ids if template.org_type in MODULE_BY_ID[m].org_types)


def _template_units(tpl: Template) -> dict | None:
    """Bezeichnung der Untereinheiten: deutsch wie gespeichert, dazu englisch."""
    if not tpl.units:
        return None
    from django.utils import translation

    label, plural, gender = tpl.units
    with translation.override("en"):
        label_en, plural_en = gettext(label), gettext(plural)
    return {
        "label": label,
        "plural": plural,
        "gender": gender,
        "label_en": label_en,
        "plural_en": plural_en,
    }


def templates() -> list[dict]:
    return [
        {
            "id": tpl.id,
            "label": gettext(tpl.label),
            "org_type": tpl.org_type,
            "modules": template_modules(tpl),
            "units": _template_units(tpl),
            "units_in_menu": tpl.units_in_menu,
        }
        for tpl in TEMPLATES
    ]


# Stand des Verzeichnisses für Exportdateien: 1 = bis M1, 2 = mit Aufgaben, Dokumenten,
# Rundschreiben, Ausweisen, Ausschreibungen, Belegung, Ehrungen & Jubiläen, Würden,
# Mitgliederbereich und Social Media als eigene Module; 3 = mit Chronik; 4 = mit Steuern &
# Gemeinnützigkeit und Zuwendungsbestätigungen; 5 = mit Notenarchiv; 6 = mit Schießsport
MODULES_SCHEMA = 8


def upgrade_modules(
    ids,
    schema: int,
    *,
    org_type: str = "club",
    has_cards: bool = False,
    has_honors: bool = False,
    has_social: bool = False,
    has_chronicle: bool = False,
    has_tax: bool = False,
    has_donations: bool = False,
    has_work_hours: bool = False,
):
    """Module aus einem älteren Stand so ergänzen, dass nichts verschwindet."""
    modules = set(ids or [])
    if schema < 2 and org_type in ("federation", "club"):
        modules |= {"todos", "docs", "circulars"}
        if "members" in modules:
            modules.add("awards")
        if "entries" in modules:
            modules.add("calls")
        if modules & {"material", "infrastructure"}:
            modules.add("bookings")
        if has_cards and "members" in modules:
            modules.add("cards")
        if has_honors:
            modules.add("honors")
    if schema < 2 and has_social and "website" in modules:
        modules.add("social")
    if schema < 3 and has_chronicle and org_type in ("federation", "club"):
        modules.add("chronicle")
    if schema < 4 and has_tax and "finance" in modules:
        modules.add("tax")
    if schema < 4 and has_donations and "finance" in modules:
        modules.add("donations")
    if schema < 5 and "music" in modules:
        modules.add("scores")
    if schema < 6 and "competitions" in modules:
        modules.add("shooting")
    if schema < 7:
        # Ausschreibungen gehören zum Modul „Ausschreibungen und Meldungen“
        if "calls" in modules:
            modules.add("entries")
        modules.discard("calls")
        # Arbeitsstunden waren ein Teil von Beiträgen und Rechnungen
        if has_work_hours and "members" in modules:
            modules.add("workhours")
    if schema < 8 and "music" in modules:
        # Auftritte waren ein Teil von Musik
        modules.add("performances")
    return modules


def module_on(org, module_id: str) -> bool:
    """Ist das Modul für diese Einheit eingeschaltet? Untereinheiten erben vom Verein."""
    if org is None:
        return False
    if getattr(org, "type", None) == "unit":
        owner = org.organization
        if owner is None or module_id not in (owner.enabled_modules or []):
            return False
        if module_id not in UNIT_OWN_MODULES:
            return module_id not in unit_hidden(org)
    return module_id in (org.enabled_modules or [])


def modules_on(org, *module_ids: str) -> bool:
    """Sind alle genannten Module für diese Einheit eingeschaltet?"""
    return all(module_on(org, m) for m in module_ids)


def any_module_on(org, *module_ids: str) -> bool:
    """Ist mindestens eines der genannten Module für diese Einheit eingeschaltet?"""
    return any(module_on(org, m) for m in module_ids)


def active_modules(org) -> set[str]:
    """Alle für diese Einheit wirksamen Module (mit Vererbung und Ausblendung bei
    Untereinheiten). Andere Bereiche lesen ``enabled_modules`` nie selbst."""
    if org is None:
        return set()
    own = set(org.enabled_modules or [])
    if getattr(org, "type", None) != "unit":
        return own & set(MODULE_IDS)
    owner = org.organization
    club = set(owner.enabled_modules or []) if owner is not None else set()
    hidden = unit_hidden(org)
    # Wie module_on, aber die Kette der übergeordneten Untereinheiten nur einmal gelesen
    return {
        m
        for m in MODULE_IDS
        if m in club and (m in own if m in UNIT_OWN_MODULES else m not in hidden)
    }


def unit_hidden(unit) -> set[str]:
    """Module, die der Verein für diese Untereinheit oder eine darüber ausgeblendet hat."""
    hidden = set(unit.unit_hidden_modules or [])
    parent = unit
    while parent.parent_id and parent.parent_id != parent.organization_id:
        parent = parent.parent
        if parent is None or parent.type != "unit":
            break
        hidden |= set(parent.unit_hidden_modules or [])
    return hidden


def with_requirements(ids) -> set[str]:
    """Eingeschaltete Module samt allem, was sie voraussetzen."""
    result = {i for i in ids or [] if i in MODULE_BY_ID}
    changed = True
    while changed:
        changed = False
        for mid in list(result):
            module = MODULE_BY_ID[mid]
            for need in module.requires:
                if need not in result:
                    result.add(need)
                    changed = True
            if module.requires_any and not set(module.requires_any) & result:
                result.add(module.requires_any[0])
                changed = True
    return result


def without_dependents(ids) -> set[str]:
    """Module, deren Voraussetzung fehlt, fallen mit weg."""
    result = {i for i in ids or [] if i in MODULE_BY_ID}
    changed = True
    while changed:
        changed = False
        for mid in list(result):
            module = MODULE_BY_ID[mid]
            if not set(module.requires) <= result or (
                module.requires_any and not set(module.requires_any) & result
            ):
                result.discard(mid)
                changed = True
    return result


def directory() -> list[dict]:
    """Verzeichnis für Oberfläche und App, in der Sprache der Anfrage."""
    groups = []
    for group in GROUPS:
        modules = [
            {
                "id": m.id,
                "label": gettext(m.label),
                "description": gettext(m.description),
                "default": m.default,
                "requires": list(m.requires),
                "requires_any": list(m.requires_any),
                "org_types": list(m.org_types),
            }
            for m in MODULES
            if m.group == group.id
        ]
        if modules:
            groups.append({"id": group.id, "label": gettext(group.label), "modules": modules})
    return groups


# --- Freigabe (Plattform) und Einschalten (Einheit) ---


def released_of(org) -> set[str]:
    """Von der Plattform freigegebene Module; ältere Stände ohne Freigabe: die eingeschalteten."""
    released = getattr(org, "released_modules", None) or org.enabled_modules or []
    return {m for m in released if m in MODULE_BY_ID}


def apply_release(org, released) -> None:
    """Freigabe der Plattform setzen. Neu freigegebene Module werden eingeschaltet (wie bisher),
    nicht mehr freigegebene ausgeschaltet; Daten bleiben erhalten. Speichert nicht."""
    old = released_of(org)
    new = with_requirements(released)
    enabled = (set(org.enabled_modules or []) & new) | (new - old)
    org.released_modules = sorted(new)
    org.enabled_modules = sorted(without_dependents(enabled))


class ModuleChoiceError(ValueError):
    pass


def apply_enabled(org, wanted) -> tuple[set[str], set[str]]:
    """Einheit schaltet Module ein oder aus, nur innerhalb der Freigabe. Voraussetzungen werden
    mitgenommen, abhängige Module mit ausgeschaltet. Gibt (zusätzlich ein, zusätzlich aus)
    gegenüber dem Wunsch zurück. Speichert nicht."""
    wanted = set(wanted or [])
    unknown = wanted - set(MODULE_BY_ID)
    if unknown:
        raise ModuleChoiceError(
            gettext("Unbekannte Module: {x}").format(x=", ".join(sorted(unknown)))
        )
    released = released_of(org)
    blocked = wanted - released
    if blocked:
        raise ModuleChoiceError(
            gettext("Nicht freigegeben: {x}").format(
                x=", ".join(gettext(MODULE_BY_ID[m].label) for m in sorted(blocked))
            )
        )
    before = set(org.enabled_modules or [])
    switched_off = before - wanted
    # Voraussetzungen mitnehmen, außer sie wurden gerade ausgeschaltet
    result = wanted
    for _ in range(len(MODULES)):
        extra = with_requirements(result) - result - switched_off
        if not extra:
            break
        missing = extra - released
        if missing:
            raise ModuleChoiceError(
                gettext("Dafür muss die Plattform auch freigeben: {x}").format(
                    x=", ".join(gettext(MODULE_BY_ID[m].label) for m in sorted(missing))
                )
            )
        result |= extra
    result = without_dependents(result)
    org.released_modules = sorted(released)
    org.enabled_modules = sorted(result)
    return result - wanted, wanted - result
