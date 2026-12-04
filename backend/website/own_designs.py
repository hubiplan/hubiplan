"""Eigene Designs und Hausstil (Konzept webseite-individueller W5).

Ein eigenes Design ist dasselbe wie die Gestaltungsdatei v1 ohne Texte, Bilder und Abschnitte:
Grunddesign, Farbzuordnung dieses Designs, Stilregler und Darstellung der Bereiche. Geprüft wird
mit denselben Funktionen wie bei einer Änderung von Hand; CSS gibt es hier nie.

Ein Hausstil (ohne Einheit) kann einzelne Regler festlegen. Solange eine Webseite ihn gewählt
hat (``Website.house_style``), gelten diese Stufen und die Oberfläche zeigt die Regler gesperrt.
"""

from __future__ import annotations

from django.db.models import Q
from django.utils.translation import gettext as _

from . import designs, style, variants

NAME_MAX = 60
HINT_MAX = 200
# Je Einheit; ein Design ist klein (nur Werte), die Grenze hält die Auswahl übersichtlich
MAX_PER_ORG = 20


def clean(data, choices: set[str], package_roles: dict | None = None) -> dict:
    """Werte eines eigenen Designs prüfen; wirft ValueError mit Text für die Oberfläche.

    ``choices``: Designs, die als Grundlage erlaubt sind (für einen Hausstil nur die
    Standarddesigns, weil Designpakete nicht überall freigegeben sind)."""
    if not isinstance(data, dict):
        raise ValueError(_("Bitte die Gestaltung als Zuordnung angeben."))
    design = data.get("design")
    if design not in choices:
        raise ValueError(_("Dieses Design gibt es nicht oder es ist hier nicht freigegeben."))
    roles = data.get("color_roles") if isinstance(data.get("color_roles"), dict) else {}
    color_roles = designs.normalize_color_roles({design: roles.get(design) or {}}, package_roles)
    return {
        "design": design,
        "color_roles": {design: color_roles[design]} if color_roles.get(design) else {},
        "style": style.validate(data.get("style") or {}),
        "layouts": variants.validate(data.get("layouts") or {}),
    }


def clean_fixed(fixed, values: dict) -> list[str]:
    """Festgelegte Regler: nur bekannte, die der Hausstil selbst setzt."""
    if not isinstance(fixed, list):
        return []
    chosen = values.get("style") or {}
    return [k for k in style.OPTIONS if k in fixed and k in chosen]


def visible(org) -> Q:
    """Was eine Einheit wählen kann: eigene, die der Einheiten darüber und Hausstile."""
    return Q(organization__isnull=True) | Q(organization_id__in=[o.pk for o in org.ancestors()])


def house_style(website):
    """Gewählter Hausstil der Webseite oder ``None`` (gelöscht, nicht gewählt)."""
    from .models import OwnDesign

    pk = getattr(website, "house_style", None)
    if not pk:
        return None
    return OwnDesign.objects.filter(pk=pk, organization__isnull=True).first()


def fixed_style(website) -> dict:
    """Stufen, die der gewählte Hausstil festlegt (leer ohne Hausstil)."""
    item = house_style(website)
    if item is None:
        return {}
    chosen = style.public((item.values or {}).get("style"))
    return {k: chosen[k] for k in item.fixed or [] if k in chosen}


def effective_style(website) -> dict:
    """Stilregler der Webseite mit den Festlegungen des Hausstils darüber."""
    return {**style.public(website.style), **fixed_style(website)}
