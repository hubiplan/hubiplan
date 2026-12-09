"""Räume und Anlagen zeigen auf einen gespeicherten Ort (ein Ortsbegriff).

Jede Anlage bekommt ihren Ort: einen gleichnamigen Ort der Einheit, sonst einen neuen mit
der Anschrift der Anlage. Bereiche einer Anlage (Saal, Stand) werden Räume dieses Orts.
Termine, Belegung und Heimspielstätte meinen danach denselben Ort.

Rückweg: Migration zurücknehmen; das Feld entfällt, angelegte Orte bleiben gespeichert.
"""

import django.db.models.deletion
from django.db import migrations, models


def _address(value) -> str:
    if not isinstance(value, dict):
        return ""
    city = " ".join(x for x in (value.get("postal_code", ""), value.get("city", "")) if x.strip())
    return ", ".join(x.strip() for x in (value.get("street", ""), city) if x.strip())[:300]


def _place(Place, org_id, parent_id, name, address=""):
    qs = Place.objects.filter(organization_id=org_id, name__iexact=name)
    qs = qs.filter(parent_id=parent_id) if parent_id else qs.filter(parent__isnull=True)
    found = qs.order_by("pk").first()
    if found is not None:
        return found.pk
    return Place.objects.create(
        organization_id=org_id, parent_id=parent_id, name=name, address=address
    ).pk


def link_places(apps, schema_editor):
    from core.tenancy import rls_bypass

    with rls_bypass():
        _link(apps)


def _link(apps):
    Item = apps.get_model("materials", "MaterialItem")
    Place = apps.get_model("places", "Place")
    rows = list(Item.objects.filter(kind="facility", deleted_at__isnull=True).order_by("pk"))
    # Gebäude vor ihren Bereichen
    rows.sort(key=lambda f: f.location_kind == "facility" and f.facility_id is not None)
    places = {}
    for item in rows:
        name = (item.title or "").strip()[:200]
        if not name:
            continue
        if item.location_kind == "facility" and item.facility_id:
            building = places.get(item.facility_id)
            if building is None:
                continue
            place_id = _place(Place, item.organization_id, building, name)
        else:
            address = _address(item.address) if item.location_kind == "address" else ""
            place_id = _place(Place, item.organization_id, None, name, address)
        places[item.pk] = place_id
        Item.objects.filter(pk=item.pk).update(place_id=place_id)


class Migration(migrations.Migration):
    dependencies = [
        ("materials", "0005_buchungskalender"),
        ("places", "0004_fassung_einstellungen"),
    ]

    operations = [
        migrations.AddField(
            model_name="materialitem",
            name="place",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="facilities",
                to="places.place",
            ),
        ),
        migrations.AddConstraint(
            model_name="materialitem",
            constraint=models.CheckConstraint(
                condition=models.Q(("kind", "facility"), ("place__isnull", True), _connector="OR"),
                name="material_place_only_facility",
            ),
        ),
        migrations.RunPython(link_places, migrations.RunPython.noop),
    ]
