"""Was andere Bereiche an einen Termin hängen.

Anmeldungen, Versammlungen, Dienstpläne, Webseite, Wettbewerbe, Umfragen und der Verbund bauen
auf Terminen auf. Was ein Termin von ihnen zeigen oder bei einer Änderung anstoßen muss, melden
sie hier in ihrer ``apps.py`` an; so importieren Termine diese Bereiche nicht (Konzept:
Fachmodule entflechten). ``tests/test_schicht_anmeldungen.py`` hält die erwarteten Anmeldungen
fest.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

# Angaben in der Terminansicht unter einem eigenen Schlüssel: ``detail(event, viewer)``
_details: dict[str, Callable[[Any, Any], Any]] = {}
# „Was am Termin hängt“ (Versammlung, Dienstpläne, Veranstaltungsseite …):
# ``related(event, viewer, modules, perms)`` liefert Schlüssel und Werte
_related: dict[str, Callable[[Any, Any, set[str], set[str]], dict]] = {}
# Gründe, die Zu- und Absagen am Termin verbieten (``None`` = kein Grund)
_rsvp_blockers: dict[str, Callable[[Any], str | None]] = {}
# Gründe, die das Löschen eines Termins verbieten
_delete_blockers: dict[str, Callable[[Any], str | None]] = {}
# Nach einer Verschiebung (``moved(user, event)``) und einer Absage (``cancelled(event, user)``)
_on_moved: dict[str, Callable[[Any, Any], None]] = {}
_on_cancelled: dict[str, Callable[[Any, Any], None]] = {}
# Nach einer Absage, die eine Zusage zurücknimmt: ``declined(event_id, membership_id)``
_on_declined: dict[str, Callable[[int, int], None]] = {}
# Vor einer Änderung am Termin: ``changing(event)`` darf die Änderung mit einem Fehler
# verbieten oder liefert, was danach mit ``(event, user)`` laufen soll (``None`` = nichts)
_on_changing: dict[str, Callable[[Any], Callable[[Any, Any], None] | None]] = {}
# Angaben nur für Bearbeitende (Rundschreiben zum Termin): ``part(event, viewer) -> dict``
_editor_parts: dict[str, Callable[[Any, Any], dict]] = {}
# Ferne Einheit darüber (Verbund), deren übermittelte Termine mit angezeigt werden
_remote_parent: Callable[[Any], Any | None] | None = None


def register_detail(key: str, detail: Callable[[Any, Any], Any]) -> None:
    _details[key] = detail


def register_editor_part(name: str, part: Callable[[Any, Any], dict]) -> None:
    _editor_parts[name] = part


def register_related(name: str, related: Callable[[Any, Any, set[str], set[str]], dict]) -> None:
    _related[name] = related


def register_rsvp_blocker(name: str, blocker: Callable[[Any], str | None]) -> None:
    _rsvp_blockers[name] = blocker


def register_delete_blocker(name: str, blocker: Callable[[Any], str | None]) -> None:
    _delete_blockers[name] = blocker


def register_on_moved(name: str, hook: Callable[[Any, Any], None]) -> None:
    _on_moved[name] = hook


def register_on_cancelled(name: str, hook: Callable[[Any, Any], None]) -> None:
    _on_cancelled[name] = hook


def register_on_changing(
    name: str, hook: Callable[[Any], Callable[[Any, Any], None] | None]
) -> None:
    _on_changing[name] = hook


def register_on_declined(name: str, hook: Callable[[int, int], None]) -> None:
    _on_declined[name] = hook


def register_remote_parent(lookup: Callable[[Any], Any | None]) -> None:
    global _remote_parent
    _remote_parent = lookup


def details(event, viewer) -> dict:
    return {key: detail(event, viewer) for key, detail in _details.items()}


def editor_parts(event, viewer) -> dict:
    data: dict = {}
    for part in _editor_parts.values():
        data.update(part(event, viewer))
    return data


def related(event, viewer, modules: set[str], perms: set[str]) -> dict:
    data: dict = {}
    for part in _related.values():
        data.update(part(event, viewer, modules, perms))
    return data


def rsvp_blocked(event) -> str | None:
    return next((reason for b in _rsvp_blockers.values() if (reason := b(event))), None)


def delete_blocked(event) -> str | None:
    return next((reason for b in _delete_blockers.values() if (reason := b(event))), None)


def moved(user, event) -> None:
    for hook in _on_moved.values():
        hook(user, event)


def cancelled(event, user) -> None:
    for hook in _on_cancelled.values():
        hook(event, user)


def changing(event) -> list[Callable[[Any, Any], None]]:
    """Vor dem Speichern aufrufen; das Ergebnis nach dem Speichern an ``changed`` geben."""
    return [after for hook in _on_changing.values() if (after := hook(event)) is not None]


def changed(after: list[Callable[[Any, Any], None]], event, user) -> None:
    for hook in after:
        hook(event, user)


def declined(event_id: int, membership_id: int) -> None:
    for hook in _on_declined.values():
        hook(event_id, membership_id)


def remote_parent(org):
    return _remote_parent(org) if _remote_parent is not None else None
