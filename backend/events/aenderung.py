"""Folgen einer Terminänderung, gleich wer den Termin ändert.

Verschoben: Die Erinnerung geht noch einmal, verknüpfte Bereiche ziehen mit
(``anschluesse.register_on_moved``, z. B. Wettbewerbe). Abgesagt: Bereiche räumen auf
(``anschluesse.register_on_cancelled``, z. B. Anmeldungen stornieren und gutschreiben).

Jeder, der Beginn oder Absage eines Termins ändert (Oberfläche, Partner-Schnittstelle,
Verbandsabgleich, Spielplan, Termine aus dem Mailprogramm, Versammlungen), ruft vor dem
Ändern ``merke`` und nach dem Speichern ``geaendert`` auf. Der Architekturtest hält das fest.

Serien: Verschieben und Absagen gelten für die Regel; die einzelnen Termine behandelt
``recurrence``, darum melden Serien hier nichts an die Bereiche.

Belegungen folgen dem Termin dagegen über ein Signal (``bookings/signals.py``): Sie spiegeln
jede Zeitangabe, auch nach „Rückgängig“ oder einer Übernahme, also bei jedem Speichern.
"""

from __future__ import annotations

from dataclasses import dataclass

from . import anschluesse


@dataclass(frozen=True)
class Stand:
    starts_at: object
    is_cancelled: bool


@dataclass(frozen=True)
class Folgen:
    verschoben: bool
    abgesagt: bool


def merke(event) -> Stand:
    """Stand vor der Änderung."""
    return Stand(starts_at=event.starts_at, is_cancelled=event.is_cancelled)


def geaendert(event, vorher: Stand, user=None) -> Folgen:
    """Nach dem Speichern aufrufen (in derselben Transaktion). ``user``: wer geändert hat,
    ``None`` für Abläufe ohne Person (Verbandsabgleich, Partner-Schnittstelle, Mailprogramm)."""
    folgen = Folgen(
        verschoben=event.starts_at != vorher.starts_at,
        abgesagt=bool(event.is_cancelled and not vorher.is_cancelled),
    )
    if folgen.verschoben and event.reminded_at:
        event.reminded_at = None
        event.save(update_fields=["reminded_at"])
    if not event.is_series:
        if folgen.verschoben:
            anschluesse.moved(user, event)
        if folgen.abgesagt:
            anschluesse.cancelled(event, user)
    return folgen
