"""Vereinsübernahme: Besonderheiten des Materials (core/uebernahme.py)."""

from django.apps import apps

from core import uebernahme


def _reihenfolge(zeile: dict):
    # Infrastruktur vor Material, Gebäude vor ihren Bereichen (Verweise auf sich selbst)
    return (
        zeile.get("kind", "material") != "facility",
        zeile.get("location_kind") == "facility",
    )


def _gegenstand(obj, user) -> bool:
    """Ort nur mit passendem Verweis; sonst „unbekannt“."""
    if obj.location_kind == "member" and not obj.member_id:
        obj.location_kind = "unknown"
    if obj.location_kind != "member":
        obj.member_id = None
    if obj.location_kind == "facility" and not obj.facility_id:
        obj.location_kind = "unknown"
    if obj.location_kind != "facility":
        obj.facility_id = None
    return True


def _mit_gegenstand(obj, user) -> bool:
    """Zeilen zu einem Gegenstand entfallen, wenn der Gegenstand nicht mitkam."""
    return bool(getattr(obj, "item_id", None))


def register() -> None:
    uebernahme.register(
        "materials.materialitem", reihenfolge=_reihenfolge, nachbearbeiten=_gegenstand
    )
    for model in apps.get_app_config("materials").get_models():
        name = model._meta.label_lower
        if name != "materials.materialitem":
            uebernahme.register(name, nachbearbeiten=_mit_gegenstand)
