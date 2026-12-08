"""Bankzugang: Erinnerung nach Tagen ohne Abruf und Zeitpunkt der letzten Freigabe.

Rückweg: Beide Felder entfallen; ältere Fassungen lesen sie nicht.
"""

from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("finance", "0049_abschlussposten_rls")]

    operations = [
        migrations.AddField(
            model_name="bankaccess",
            name="remind_days",
            field=models.PositiveSmallIntegerField(
                db_default=0, default=0, verbose_name="Erinnern nach Tagen ohne Abruf"
            ),
        ),
        migrations.AddField(
            model_name="bankaccess",
            name="tan_at",
            field=models.DateTimeField(
                blank=True, null=True, verbose_name="letzte Freigabe für den Abruf"
            ),
        ),
    ]
