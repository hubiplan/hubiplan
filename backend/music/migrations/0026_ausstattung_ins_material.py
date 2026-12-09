"""Ausgabe und Wartung der Musikausstattung ziehen ins Material (Modularisierung F4).

Ausgabe an Mitglieder mit Rückgabefrist und Wartung braucht nicht nur die Kapelle: Uniformen
der Schützen und Trikots im Sport werden genauso ausgegeben. Die Zeilen der Musikausstattung
werden in ``materials_materialloan`` und ``materials_materialmaintenance`` übernommen, Größe und
nächste Wartung an das Material. Ein Gastmusiker ohne Mitgliedschaft steht mit seinem Namen in
der Ausgabe.

Die alten Tabellen verlieren ihre Fremdschlüssel: Der Modellstand kennt sie nicht mehr, ein
Löschen von Material oder Musikern darf nicht an ihnen hängen bleiben.

Rückweg: Die alten Tabellen und Spalten bleiben unverändert stehen (nur der Modellstand
vergisst sie); die vorige Fassung liest dort den Stand vor dem Umzug. ``size`` bekommt einen
Datenbank-Vorgabewert, damit neue Zeilen ohne die Spalte gültig bleiben.
"""

from django.db import migrations, models


def forward(apps, schema_editor):
    from core.tenancy import rls_bypass

    Equipment = apps.get_model("music", "Equipment")
    Loan = apps.get_model("music", "EquipmentLoan")
    Maintenance = apps.get_model("music", "EquipmentMaintenance")
    MaterialItem = apps.get_model("materials", "MaterialItem")
    MaterialLoan = apps.get_model("materials", "MaterialLoan")
    MaterialMaintenance = apps.get_model("materials", "MaterialMaintenance")
    ReminderTask = apps.get_model("music", "MusicReminderTask")
    moved = {}
    with rls_bypass():
        for row in Equipment.objects.select_related("item").order_by("pk"):
            item = row.item
            if row.size or row.maintenance_due:
                MaterialItem.objects.filter(pk=item.pk).update(
                    size=row.size or "", maintenance_due=row.maintenance_due
                )
            for loan in (
                Loan.objects.filter(equipment=row).select_related("musician").order_by("pk")
            ):
                musician = loan.musician
                created = MaterialLoan.objects.create(
                    organization_id=item.organization_id,
                    department_id=item.department_id,
                    item_id=item.pk,
                    member_id=musician.membership_id,
                    borrower_name="" if musician.membership_id else (musician.name or ""),
                    due_date=loan.due_date,
                    returned_at=loan.returned_at,
                    issued_by_id=loan.issued_by_id,
                    returned_by_id=loan.returned_by_id,
                    location_before=loan.location_before,
                    issue_condition=loan.issue_condition,
                    return_condition=loan.return_condition,
                    note=loan.note,
                    return_note=loan.return_note,
                )
                # auto_now_add setzt beim Anlegen „jetzt“; den alten Zeitpunkt nachtragen
                MaterialLoan.objects.filter(pk=created.pk).update(issued_at=loan.issued_at)
                moved[loan.pk] = created.pk
            for entry in Maintenance.objects.filter(equipment=row).order_by("pk"):
                created = MaterialMaintenance.objects.create(
                    organization_id=item.organization_id,
                    department_id=item.department_id,
                    item_id=item.pk,
                    date=entry.date,
                    next_due=entry.next_due,
                    condition=entry.condition,
                    note=entry.note,
                    actor_id=entry.actor_id,
                )
                MaterialMaintenance.objects.filter(pk=created.pk).update(
                    created_at=entry.created_at
                )
        # Persönliche Erinnerungen an Rückgaben zeigen auf die neue Ausgabe
        # (über einen Zwischenwert, damit sich alte und neue Nummern nicht kreuzen)
        shift = 2**40
        tasks = [t for t in ReminderTask.objects.filter(kind="equipment") if t.source in moved]
        for task in tasks:
            ReminderTask.objects.filter(pk=task.pk).update(source=moved[task.source] + shift)
        for task in tasks:
            ReminderTask.objects.filter(pk=task.pk).update(source=moved[task.source])


def _drop_old_keys(apps, schema_editor):
    if schema_editor.connection.vendor != "postgresql":
        return
    schema_editor.execute(
        """
        DO $$
        DECLARE c record;
        BEGIN
          FOR c IN SELECT conrelid::regclass AS tab, conname FROM pg_constraint
                   WHERE contype = 'f' AND conrelid IN (
                     'music_equipmentloan'::regclass, 'music_equipmentmaintenance'::regclass)
          LOOP
            EXECUTE format('ALTER TABLE %%s DROP CONSTRAINT %%I', c.tab, c.conname);
          END LOOP;
        END $$;
        """
    )


class Migration(migrations.Migration):
    dependencies = [
        ("music", "0025_partner_aus_partners"),
        ("materials", "0008_ausgabe_rls"),
    ]

    operations = [
        migrations.AlterField(
            model_name="equipment",
            name="size",
            field=models.CharField(blank=True, db_default="", max_length=100),
        ),
        migrations.RunPython(forward, migrations.RunPython.noop),
        migrations.RunPython(_drop_old_keys, migrations.RunPython.noop),
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.RemoveField(model_name="equipment", name="size"),
                migrations.RemoveField(model_name="equipment", name="maintenance_due"),
                # rueckweg-ok: nur Modellstand, die Tabelle bleibt für die vorige Fassung stehen
                migrations.DeleteModel(name="EquipmentLoan"),
                # rueckweg-ok: nur Modellstand, die Tabelle bleibt für die vorige Fassung stehen
                migrations.DeleteModel(name="EquipmentMaintenance"),
            ],
            database_operations=[],
        ),
    ]
