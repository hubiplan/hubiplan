"""Zustandswechsel einer Meldung, die nicht mit einer neuen Fassung einhergehen.

Jeder Wechsel steht einmal in ``WECHSEL``: Zielzustand, erlaubte Ausgangszustände und die
Meldung, wenn er nicht passt. ``wechsle`` sperrt die Zeile, liest frisch, prüft und
protokolliert. So kann ein Veranstalter nicht bestätigen, während die Untereinheit zurückzieht
(sonst gewinnt still, wer zuletzt speichert).

Abgeben und Zurückziehen halten zusätzlich eine Fassung fest (``services.record_version``).
"""

from __future__ import annotations

from dataclasses import dataclass

from django.utils.translation import gettext_lazy
from rest_framework.exceptions import ValidationError

from audit.log import record
from core.i18n import german

from .models import Entry

S = Entry.Status


@dataclass(frozen=True)
class Wechsel:
    ziel: str
    von: frozenset[str]
    fehler: object  # gettext_lazy


WECHSEL: dict[str, Wechsel] = {
    "bestaetigen": Wechsel(
        S.CONFIRMED,
        frozenset({S.SUBMITTED}),
        gettext_lazy("Bestätigen lässt sich nur eine abgegebene Meldung."),
    ),
    "bestaetigung_zuruecknehmen": Wechsel(
        S.SUBMITTED,
        frozenset({S.CONFIRMED}),
        gettext_lazy("Die Meldung ist nicht als bestätigt vermerkt."),
    ),
    "zurueckgeben": Wechsel(
        S.RETURNED,
        frozenset({S.SUBMITTED, S.CONFIRMED}),
        gettext_lazy("Zurückgeben lässt sich nur eine abgegebene Meldung."),
    ),
    "rueckfrage_beantwortet": Wechsel(
        S.SUBMITTED,
        frozenset({S.RETURNED}),
        gettext_lazy("Die Meldung hat keine offene Rückfrage."),
    ),
    "wieder_oeffnen": Wechsel(
        S.DRAFT,
        frozenset({S.WITHDRAWN}),
        gettext_lazy("Nur eine zurückgezogene Meldung lässt sich wieder öffnen."),
    ),
}


def wechsle(org, user, entry: Entry, art: str, **felder) -> Entry:
    """Wechsel ``art`` ausführen; ``felder`` werden mitgespeichert und protokolliert.

    Muss in einer Transaktion laufen. Gibt die frisch gelesene, gespeicherte Meldung zurück."""
    w = WECHSEL[art]
    entry = Entry.objects.select_for_update().get(pk=entry.pk)
    if entry.status not in w.von:
        raise ValidationError(str(w.fehler))
    vorher = german(entry.get_status_display)
    alt = {name: getattr(entry, name) for name in felder}
    entry.status = w.ziel
    for name, wert in felder.items():
        setattr(entry, name, wert)
    entry.save(update_fields=["status", *felder, "updated_at"])
    changes = {"Zustand": [vorher, german(entry.get_status_display)]}
    changes |= {
        german(Entry._meta.get_field(name).verbose_name): [alt[name] or None, wert]
        for name, wert in felder.items()
        if wert and isinstance(wert, str)
    }
    record(org, user, "update", entry, changes)
    return entry
