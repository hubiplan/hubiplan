"""Zusatzfunktion „Beitragsnachweise“: Schalter in den Einstellungen, für alle an wie bisher.

Rückweg: Migration zurücknehmen; das Feld entfällt (ältere Fassungen kennen keinen Schalter).
"""

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("feeproofs", "0003_fassung_einstellungen"),
    ]

    operations = [
        migrations.AddField(
            model_name="proofsettings",
            name="enabled",
            field=models.BooleanField(db_default=True, default=True),
        ),
    ]
