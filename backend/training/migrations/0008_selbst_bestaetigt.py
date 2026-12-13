"""Schießbuch: selbst bestätigte Einträge kennzeichnen (Vier-Augen-Prinzip, § 14 WaffG).

Rückweg: Migration zurücknehmen; die Kennzeichnung entfällt, die Einträge bleiben bestätigt.
"""

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("training", "0007_uebungsbetrieb_probe"),
    ]

    operations = [
        migrations.AddField(
            model_name="shootingentry",
            name="self_confirmed",
            field=models.BooleanField(db_default=False, default=False),
        ),
    ]
