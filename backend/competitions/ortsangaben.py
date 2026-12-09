"""Ortsangaben der Wettbewerbe für die Vorschläge unter Einstellungen › Orte."""

from places import usage

from .models import Competition


def _typed(org, since):
    rows = (
        Competition.objects.filter(organization=org, date__gte=since.date())
        .exclude(location="")
        .values_list("location", flat=True)
    )
    return ((location, "") for location in rows)


def register() -> None:
    usage.register(_typed)
