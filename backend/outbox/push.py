"""Push an die Apps der Konten, so wie der Postausgang Mails verschickt.

Viele Fachmodule schicken Hinweise an die App (Termine, Aufgaben, Rundschreiben, Pinnwand …).
Wie ein Push zugestellt wird, weiß nur der Bereich ``devices`` (Geräte der App); er liegt über
den Fachmodulen und meldet sich hier an (``devices/apps.py``). So hängen die Fachmodule nur am
Postausgang, wie bei Mails, und nicht an den Geräten (docs/architektur.md, „Reihenfolge der
Fachmodule“). Ohne Anmeldung geht kein Push hinaus.
"""

from __future__ import annotations

from types import ModuleType

# Angemeldete Module; die Funktionen werden erst beim Aufruf gesucht, damit Tests sie dort
# ersetzen können, wo sie stehen (``devices.push``, ``devices.admin_push``).
_versand: ModuleType | None = None
_verwaltung: ModuleType | None = None


def register(versand: ModuleType, verwaltung: ModuleType) -> None:
    """``versand``: ``send_to_user``, ``app_accesses``, ``notify_membership``;
    ``verwaltung``: ``announce`` (Hinweis an die Verwaltung, siehe ``devices/admin_push.py``)."""
    global _versand, _verwaltung
    _versand, _verwaltung = versand, verwaltung


def registered() -> bool:
    return _versand is not None and _verwaltung is not None


def send_to_user(user_id: int, data: dict, *, urgent: bool = True, admin: bool = False) -> int:
    """Nachricht an alle Push-Geräte eines Kontos; Zahl der zugestellten."""
    if _versand is None:
        return 0
    return _versand.send_to_user(user_id, data, urgent=urgent, admin=admin)


def app_accesses(membership_ids) -> dict[int, int]:
    """Mitgliedschaften, deren Zugang ein Gerät mit Push hat: Mitgliedschaft → Zugang."""
    if _versand is None:
        return {}
    return _versand.app_accesses(membership_ids)


def notify_membership(membership_id: int | None, title: str, text: str) -> None:
    """Nach dem Speichern ein Hinweis an die App des Mitglieds (``title`` mit
    ``gettext_noop`` markiert, übersetzt wird beim Senden)."""
    if _versand is not None:
        _versand.notify_membership(membership_id, title, text)


def announce(org_id: int, kind: str, *, by_user_id: int | None = None) -> None:
    """Neuer Eintrag unter „Zu erledigen“: Push an die zuständigen Konten der Verwaltung."""
    if _verwaltung is not None:
        _verwaltung.announce(org_id, kind, by_user_id=by_user_id)
