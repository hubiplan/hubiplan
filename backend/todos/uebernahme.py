"""Vereinsübernahme: Besonderheiten der Aufgaben (core/uebernahme.py).

Die Übernahme erhält den Inhalt, aber keine Freigaben der Quelle: Aufgaben und Serien gehören
danach dem, der übernimmt, sind nicht geteilt, und Serien laufen erst nach Prüfung wieder.
"""

from django.utils.translation import gettext

from core import uebernahme


def _aufgabe(obj, user) -> bool:
    obj.owner_id = user.pk if user is not None else None
    obj.shared = False
    if obj.local_note:
        obj.description = (
            f"{obj.description}\n\n{gettext('Lokale Notiz')}:\n{obj.local_note}".strip()
        )
        obj.local_note = ""
    return True


def _serie(obj, user) -> bool:
    obj.owner_id = user.pk if user is not None else None
    obj.active = False
    obj.kind = "sequence"
    return True


def register() -> None:
    uebernahme.register("todos.todo", nachbearbeiten=_aufgabe)
    uebernahme.register("todos.todoseries", nachbearbeiten=_serie)
