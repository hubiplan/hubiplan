# Bankanbindung FT2: Zahlungsaufträge einreichen. Neue Vorgangsart „order“, Gegenstand eines
# Vorgangs und der Schalter „Aufträge nur durch eine zweite Person“ am Bankzugang. Beide
# Spalten haben eine Vorgabe in der Datenbank, damit der alte Code beim Ausrollen weiter
# speichern kann. Rückweg: Die Rückwärtsmigration entfernt die Spalten wieder.
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("finance", "0044_festschreibung_nur_vorwaerts")]

    operations = [
        migrations.AddField(
            model_name="bankaccess",
            name="four_eyes",
            field=models.BooleanField(
                db_default=False,
                default=False,
                verbose_name="Aufträge nur durch eine zweite Person",
            ),
        ),
        migrations.AddField(
            model_name="banktask",
            name="subject",
            field=models.CharField(
                blank=True, db_default="", default="", max_length=50, verbose_name="Gegenstand"
            ),
        ),
        migrations.AlterField(
            model_name="banktask",
            name="kind",
            field=models.CharField(
                choices=[
                    ("setup", "Einrichten"),
                    ("fetch", "Umsätze abrufen"),
                    ("order", "Auftrag einreichen"),
                ],
                max_length=10,
            ),
        ),
    ]
