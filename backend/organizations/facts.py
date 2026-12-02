"""Auskünfte der Fachmodule, die die Einheiten brauchen.

Impressum, Datenschutztext und einige Eingabeprüfungen der Einheiten hängen davon ab, was in
einem Fachmodul eingerichtet ist (Webseite, Mitgliedsantrag, Briefbogen …). Die Fachmodule
melden diese Auskünfte in ihrer ``apps.py`` unter einem Namen an; die Einheiten importieren
sie nicht. ``NAMES`` nennt alle erwarteten Auskünfte, ein Test hält sie fest.
"""

from __future__ import annotations

from collections.abc import Callable

# Name -> wozu
NAMES = {
    "admission.form_key": "Schlüssel des eingeschalteten Online-Mitgliedsantrags (oder None)",
    "admission.privacy": "Pflichtangaben des Online-Mitgliedsantrags (dict oder None)",
    "changes.retention_days": "Aufbewahrung des Rückgängig-Speichers in Tagen",
    "circulars.address_in_use": "Adressteil vor dem @ gehört zu einem Mailverteiler",
    "circulars.local_part": "Adressteil vor dem @, klein und ohne Umlaute",
    "competitions.facilities": "gültige Kennungen der Schießmöglichkeiten",
    "customfields.in_use": "Einheit hat eigene Felder",
    "finance.erase_retention": "Ende der Aufbewahrungsfristen und Jahre mit Löschsperre",
    "finance.has_bookings": "Einheit hat Buchungen in der Kasse",
    "finance.records_of": "Grund, warum die Finanzdaten das Löschen einer Untereinheit sperren",
    "letterhead.shows_board": "Briefbogen nennt Funktionsträger",
    "members.contact": "E-Mail und Telefon einer Person, wie die Einheit sie sieht",
    "members.decoys": "Köder: erfundene Mitglieder der Plattform",
    "members.ever_had": "eine der Einheiten hat je ein Mitglied geführt",
    "members.has_any": "Einheit führt Mitglieder",
    "members.has_org_members": "Einheit hat Organisationen als Mitglieder",
    "members.only_in": "Personen fremder Datenbereiche, die in diesen Einheiten Mitglied sind",
    "members.record": "Mitgliedsakte der Einheit mit dieser Nummer",
    "members.reports_types": "Einheit meldet Mitgliedsarten an den Dachverband",
    "members.titled_name": "Name mit Titel davor",
    "portal.open_change_requests": "offene Änderungswünsche aus dem Mitgliederbereich (Zahl)",
    "website.consent_choices": "Einwilligungen zur Veröffentlichung, die ein Mitglied geben kann",
    "website.domain_taken": "Adresse gehört schon zu einer Vereinswebseite",
    "website.public_url": "Adresse der öffentlichen Webseite der Einheit (oder None)",
    "website.published": "Einheit hat eine Webseite",
    "website.shows_titles": "Webseite nennt Titel vor dem Namen",
}

_sources: dict[str, Callable] = {}


def register(name: str, source: Callable) -> None:
    if name not in NAMES:
        raise ValueError(f"Unbekannte Auskunft: {name}")
    _sources[name] = source


def registered() -> set[str]:
    return set(_sources)


def ask(name: str, *args):
    """Auskunft holen. Eine fehlende Anmeldung ist ein Programmfehler, kein „nein“."""
    return _sources[name](*args)
