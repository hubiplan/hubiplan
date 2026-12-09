"""Übungsbetrieb: Art „Probe“ für Termine (nur neue Auswahl, keine Datenänderung).

Rückweg: Migration zurücknehmen; vorher als Probe angelegte Termine bleiben mit dem Wert
„rehearsal“ gespeichert und erscheinen wie „Sonstiges“.
"""

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("training", "0006_punktekarten_rls"),
    ]

    operations = [
        migrations.AlterField(
            model_name="traininggroup",
            name="kind",
            field=models.CharField(
                choices=[
                    ("practice", "Übungsabend"),
                    ("training", "Training"),
                    ("competition", "Wettkampf"),
                    ("rehearsal", "Probe"),
                    ("other", "Sonstiges"),
                ],
                default="training",
                max_length=12,
            ),
        ),
        migrations.AlterField(
            model_name="trainingsession",
            name="kind",
            field=models.CharField(
                choices=[
                    ("practice", "Übungsabend"),
                    ("training", "Training"),
                    ("competition", "Wettkampf"),
                    ("rehearsal", "Probe"),
                    ("other", "Sonstiges"),
                ],
                default="practice",
                max_length=12,
            ),
        ),
    ]
