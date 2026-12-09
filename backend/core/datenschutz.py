"""Datenschutz-Steckbriefe der Fachmodule (Datenschutzkonzept Stufe 2).

Jedes Fachmodul beschreibt in seiner ``datenschutz.py``, welche personenbezogenen Daten es
verarbeitet (``Activity``) und an welche angebundenen Dienste sie gehen können
(``Connection``), und meldet das in seiner ``apps.py`` hier an. Module ohne eigene
Personendaten melden das mit Grund (``register_no_data``). Daraus entstehen das Verzeichnis der
Verarbeitungstätigkeiten (``privacy``) und die Empfänger in den Datenschutzhinweisen
(``organizations/imprint_generator.py``). ``tests/test_datenschutz_katalog.py`` prüft, dass
jedes Modul aus ``access/modules.py`` erfasst ist.

Fristen, die Plattform oder Betrieb einstellen, stehen als Platzhalter im Text (``{months}``,
``{outbox_days}``, ``{backup_days}``). Ein Vorschlag, keine Rechtsberatung.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass

from django.utils.translation import gettext, gettext_noop

MEMBERS_SUBJECTS = gettext_noop("Mitglieder, ehemalige Mitglieder, Erziehungsberechtigte")
NOBODY = gettext_noop("keine Weitergabe außerhalb des Vereins")


@dataclass(frozen=True)
class Activity:
    """Verarbeitungstätigkeit nach Art. 30 Abs. 1 DSGVO. ``module`` leer: gilt für jeden
    Verein. ``order``: Platz im Verzeichnis. ``jobs``: Einträge im Zeitplan
    (``CELERY_BEAT_SCHEDULE``), die diese Daten löschen; das Löschkonzept zeigt ihren letzten
    Lauf."""

    order: int
    key: str
    module: str
    title: str
    purpose: str
    legal_basis: str
    subjects: str
    categories: str
    recipients: str
    retention: str
    jobs: tuple[str, ...] = ()


@dataclass(frozen=True)
class Connection:
    """Angebundener Dienst, der bei den Tätigkeiten ``activities`` Empfänger ist, sobald
    ``is_on(org)`` gilt. ``outside_eu``: Sitz oder Konzern außerhalb von EU und EWR; dann bittet
    das Verzeichnis, den Übermittlungsweg zu prüfen (HUBIplan beurteilt ihn nicht)."""

    key: str
    activities: tuple[str, ...]
    recipient: str
    seat: str
    outside_eu: bool
    info_url: str
    is_on: Callable[[object], bool]

    def recipient_text(self) -> str:
        return gettext(self.recipient)

    def third_country_text(self) -> str:
        if not self.info_url:
            return gettext("{name} (Sitz {seat})").format(
                name=gettext(self.recipient), seat=gettext(self.seat)
            )
        return gettext("{name} (Sitz {seat}; Datenschutzangaben: {url})").format(
            name=gettext(self.recipient), seat=gettext(self.seat), url=self.info_url
        )


_activities: dict[str, Activity] = {}
_connections: dict[str, Connection] = {}
_no_data: dict[str, str] = {}


@dataclass(frozen=True)
class Risk:
    """Anzeichen für ein hohes Risiko (Vorprüfung zur Datenschutz-Folgenabschätzung,
    Art. 35 DSGVO). ``found(org)`` sagt, ob der Verein es nutzt; ``module`` leer: immer
    prüfen. Eine Vorprüfung, keine Entscheidung (Fachfrage F5 im Konzept)."""

    key: str
    module: str
    label: str
    note: str
    found: Callable[[object], bool]


_risks: dict[str, Risk] = {}


def register_risk(*items: Risk) -> None:
    for r in items:
        _risks[r.key] = r


def risks() -> list[Risk]:
    return list(_risks.values())


def register_activity(*items: Activity) -> None:
    for a in items:
        _activities[a.key] = a


def register_connection(*items: Connection) -> None:
    for c in items:
        _connections[c.key] = c


def register_no_data(module: str, reason: str) -> None:
    """Modul ohne eigene personenbezogene Daten; ``reason`` sagt, wo seine Daten stehen."""
    _no_data[module] = reason


def activities() -> list[Activity]:
    return sorted(_activities.values(), key=lambda a: (a.order, a.key))


def activity(key: str) -> Activity | None:
    return _activities.get(key)


def connections() -> list[Connection]:
    return list(_connections.values())


def no_data() -> dict[str, str]:
    return dict(_no_data)


def active_connections(org) -> dict[str, list[Connection]]:
    """Eingeschaltete Dienste je Tätigkeit."""

    out: dict[str, list[Connection]] = {}
    for c in _connections.values():
        if c.is_on(org):
            for key in c.activities:
                out.setdefault(key, []).append(c)
    return out


def third_country_text(items: list[Connection]) -> str:
    outside = [c for c in items if c.outside_eu]
    if not outside:
        return gettext("keine")
    return gettext("möglich, Übermittlungsweg bitte prüfen: {names}").format(
        names="; ".join(c.third_country_text() for c in outside)
    )
