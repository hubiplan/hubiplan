"""Stand der Einrichtung (Konzept S-02): je Einrichtungspunkt, ob etwas angelegt ist.

Die Übersicht Einstellungen › Einrichtung zeigt alle Einrichtungsseiten der aktiven Module;
dieser Endpunkt liefert dazu den Stand, nach Pfad der Seite im Frontend. Jeder Punkt erscheint
nur mit dem Recht, das auch seine Seite zum Lesen braucht. Pflichtpunkte zählen für den
Fortschritt „9 von 12 erledigt“; fehlen welche, erscheinen sie unter „Zu erledigen“.
"""

from __future__ import annotations

from django.utils.translation import gettext, ngettext
from drf_spectacular.utils import extend_schema
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.catalog import SETTINGS_VIEW, THEME_VIEW

from .models import Organization

# Pfad der Übersicht im Frontend
OVERVIEW = "/einstellungen/einrichtung"
# Das Impressum steht auf der Startseite schon unter „Hinweise“ (S-04)
NOT_IN_TASKS = {"/einstellungen/impressum"}


# Einrichtungspunkte der Fachmodule: Jedes Modul meldet seine Punkte in seiner ``apps.py`` an
# (docs/architektur.md, „Schichten“), statt dass dieser Bereich die Module importiert.
# Die Reihenfolge ist die der Übersicht.
ORDER = ("places", "members", "events", "finance")
_parts: dict = {}


def register(name: str, part) -> None:
    """``part(org, perms)`` liefert die Punkte des Moduls: Pfad der Seite → ``point(…)``."""
    if name not in ORDER:
        raise ValueError(f"Einrichtungspunkte „{name}“ fehlen in ORDER")
    _parts[name] = part


def point(required: bool, done: bool, count: int | None = None, missing=None) -> dict:
    point = {"required": required, "done": done}
    if count is not None:
        point["count"] = count
    if missing:
        point["missing"] = list(missing)
    return point


def counted(required: bool, count: int) -> dict:
    return point(required, count > 0, count)


def _general(org: Organization, perms: set[str]) -> dict[str, dict]:
    from . import imprint as imprint_service

    points: dict[str, dict] = {}
    if SETTINGS_VIEW in perms:
        address = bool(org.street and org.postal_code and org.city)
        points["/einstellungen/organisation"] = point(
            True, address, missing=[] if address else [gettext("Anschrift")]
        )
        owner, effective = imprint_service.owner_of(org)
        missing = imprint_service.missing(owner, effective)
        points["/einstellungen/impressum"] = point(True, not missing, missing=missing)
    if THEME_VIEW in perms:
        points["/einstellungen/erscheinungsbild"] = point(
            False, bool(org.primary_color or org.logo)
        )
    return points


def setup_status(org: Organization, perms: set[str]) -> dict[str, dict]:
    """Stand je Einrichtungspunkt (Pfad der Seite), nur Punkte mit Leserecht."""
    if org.type not in (Organization.Type.CLUB, Organization.Type.FEDERATION):
        return {}
    points: dict[str, dict] = {}
    for part in (_general, *(_parts[name] for name in ORDER if name in _parts)):
        points.update(part(org, perms))
    return points


def setup_tasks(org: Organization, perms: set[str]) -> list[dict]:
    """Unvollständige Pflichtpunkte als ein Eintrag unter „Zu erledigen“ (S-02 + S-04)."""
    points = setup_status(org, perms)
    open_points = [
        path
        for path, p in points.items()
        if p["required"] and not p["done"] and path not in NOT_IN_TASKS
    ]
    if not open_points:
        return []
    n = len(open_points)
    return [
        {
            "kind": "setup_incomplete",
            "area": "setup",
            "kind_label": gettext("Einrichtung"),
            "title": ngettext(
                "{n} Einrichtungspunkt fehlt noch",
                "{n} Einrichtungspunkte fehlen noch",
                n,
            ).format(n=n),
            "detail": gettext("Übersicht der Einrichtung öffnen"),
            "created_at": None,
            "link": OVERVIEW,
            "paths": open_points,
        }
    ]


@extend_schema(responses=dict)
class SetupStatusView(OrgScopedMixin, APIView):
    """Stand der Einrichtung je Punkt, nach den Rechten des Benutzers."""

    def get(self, request, org_id: int):
        return Response({"items": setup_status(self.org, self.org_permissions)})
