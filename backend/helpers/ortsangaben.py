"""Ortsangaben der Helferdienste für die Vorschläge unter Einstellungen › Orte."""

from places import usage

from .models import Duty


def _typed(org, since):
    rows = (
        Duty.objects.filter(organization=org, plan__created_at__gte=since)
        .exclude(location="")
        .values_list("location", flat=True)
    )
    return ((location, "") for location in rows)


def register() -> None:
    usage.register(_typed)
