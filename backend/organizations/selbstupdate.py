"""Selbstupdate aus Plattform › Version (konzepte/update-ueber-weboberflaeche.md, Etappe 1).

Fachablauf hinter ``PlatformUpdateView``: was vor dem Knopf zu sehen ist und welcher Auftrag
für den Aktualisierer auf dem Server entsteht. Was wirklich ausgeführt wird, entscheidet der
Aktualisierer (deploy/aktualisierer/aktualisierer.sh); die Prüfungen hier sind nur für eine
klare Rückmeldung.
"""

from __future__ import annotations

from django.utils.translation import gettext

from audit.log import record
from core import alarm, backup_status, update_check

from .models import Organization, PlatformSettings


class Abgelehnt(Exception):
    """Auftrag nicht angelegt; ``detail`` geht als Meldung an die Oberfläche."""

    def __init__(self, detail: str):
        super().__init__(detail)
        self.detail = detail


def plan(update: dict | None) -> dict | None:
    """Changelog, Marken und Stand der Sicherung zum angebotenen Release (U1, U2)."""
    if not update:
        return None
    result = update_check.pending_releases(update)
    backup = backup_status.last_backup()
    reasons = []
    if result["no_way_back"]:
        reasons.append("no_way_back")
    if not result["complete"] or len(result["releases"]) > 1:
        reasons.append("skip")
    if not backup or not backup["fresh"]:
        reasons.append("backup_old")
    return {**result, "backup": backup, "backup_required": reasons}


def update_anstossen(user, data) -> None:
    """Auftrag „aktualisieren“ ablegen, mit Änderungsprotokoll und Alarm-Mail."""
    update = update_check.available()
    version = str(data.get("version") or "")
    if not update or update["version"] != version:
        raise Abgelehnt(gettext("Diese Version ist nicht als Update verfügbar."))
    vorab = plan(update)
    backup = data.get("backup", True) is not False
    if not backup and vorab["backup_required"]:
        raise Abgelehnt(gettext("Für dieses Update ist eine Sicherung vorher nötig."))
    if vorab["manual"] and data.get("manual_done") is not True:
        raise Abgelehnt(
            gettext(
                "Dieses Update braucht Schritte von Hand. Bitte erst bestätigen, dass sie "
                "erledigt sind."
            )
        )
    update_check.auftrag_anlegen(version, user.email, sicherung=backup)
    record(
        Organization.platform(),
        user,
        "update",
        PlatformSettings.load(),
        {
            "Selbstupdate angestoßen": [update["running"], version],
            **({} if backup else {"Ohne Sicherung vorher": [None, True]}),
        },
    )
    alarm.send_alert(
        "Selbstupdate angestoßen",
        [
            f"{user.email} hat das Update auf HUBIplan {version} angestoßen"
            + ("." if backup else ", ohne Sicherung vorher."),
            f"Bisher lief {update['running']}. Der Server aktualisiert gleich.",
        ],
    )


def rueckweg_anstossen(user, status_now: dict) -> None:
    """Auftrag „zurück zur vorigen Fassung“ ablegen, solange der Aktualisierer ihn anbietet."""
    rollback = status_now.get("rollback")
    if not rollback:
        raise Abgelehnt(gettext("Für den laufenden Stand gibt es keinen Rückweg mehr."))
    update_check.rueckweg_anlegen(user.email)
    record(
        Organization.platform(),
        user,
        "update",
        PlatformSettings.load(),
        {"Zurück zur vorigen Version angestoßen": [None, rollback["version"]]},
    )
    alarm.send_alert(
        "Rückweg angestoßen",
        [
            f"{user.email} hat die Rückkehr zu HUBIplan {rollback['version']} angestoßen. "
            "Der Server wechselt gleich zurück.",
        ],
    )
