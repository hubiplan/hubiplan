"""Ortsangaben der Termine für die Vorschläge unter Einstellungen › Orte."""

from places import usage

from .models import Event


def _typed(org, since):
    return (
        Event.objects.filter(organization=org, starts_at__gte=since)
        .exclude(location="")
        .filter(remote_uid="")
        .values_list("location", "address")
    )


def register() -> None:
    usage.register(_typed)
