"""Termine zeigen auf den gespeicherten Ort gleichen Namens (ein Ortsbegriff).

Name, Anschrift und Anfahrt bleiben eine Kopie im Termin; der Verweis kommt dazu und folgt
beim Speichern dem Ortsnamen (events/models.py, places/services.py).

Rückweg: Migration zurücknehmen; das Feld entfällt.
"""

import django.db.models.deletion
from django.db import migrations, models


def link_places(apps, schema_editor):
    from core.tenancy import rls_bypass

    with rls_bypass():
        _link(apps)


def _names(Place, org_ids) -> dict[str, int]:
    """Name (klein) → Ort; die eigenen Orte gewinnen gegen die des Dachverbands."""
    names: dict[str, int] = {}
    for org_id in reversed(org_ids):
        for place in Place.objects.filter(organization_id=org_id, is_active=True).select_related(
            "parent"
        ):
            if place.parent_id:
                if not place.parent.is_active:
                    continue
                key = f"{place.parent.name}, {place.name}"
            else:
                key = place.name
            names[key.strip().lower()] = place.pk
    return names


def _link(apps):
    Event = apps.get_model("events", "Event")
    Place = apps.get_model("places", "Place")
    Organization = apps.get_model("organizations", "Organization")
    org_ids = set(Place.objects.values_list("organization_id", flat=True).distinct())
    if not org_ids:
        return
    for org in Organization.objects.all().only("pk", "parent_id", "parent__type").select_related(
        "parent"
    ):
        chain = [org.pk]
        if org.parent_id and org.parent.type == "federation":
            chain.append(org.parent_id)
        if not org_ids & set(chain):
            continue
        names = _names(Place, chain)
        found: dict[int, list[int]] = {}
        rows = Event.objects.filter(organization_id=org.pk).exclude(location="")
        for pk, location in rows.values_list("pk", "location"):
            place = names.get(location.strip().lower())
            if place:
                found.setdefault(place, []).append(pk)
        for place, pks in found.items():
            Event.objects.filter(pk__in=pks).update(place_id=place)


class Migration(migrations.Migration):
    dependencies = [
        ("events", "0024_termin_gepflegt_von"),
        ("materials", "0006_anlage_am_ort"),
    ]

    operations = [
        migrations.AddField(
            model_name="event",
            name="place",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="events",
                to="places.place",
                verbose_name="Gespeicherter Ort",
            ),
        ),
        migrations.RunPython(link_places, migrations.RunPython.noop),
    ]
