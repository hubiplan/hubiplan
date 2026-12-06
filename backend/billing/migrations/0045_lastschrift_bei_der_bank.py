# Bankanbindung FT2: Lastschriftlauf direkt bei der Bank einreichen. Aufträge der Bank je
# Block, Zeitpunkt und Person der Einreichung sowie der Zeitpunkt des ersten Herunterladens
# der Datei (Warnung vor doppelter Einreichung). Neue Pflichtspalte mit Vorgabe in der
# Datenbank; Rückweg: Die Rückwärtsmigration entfernt die Spalten wieder.
import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("billing", "0044_anteilig_schalter_aus_modell"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name="debitrun",
            name="bank_orders",
            field=models.JSONField(
                blank=True, db_default=[], default=list, verbose_name="Aufträge bei der Bank"
            ),
        ),
        migrations.AddField(
            model_name="debitrun",
            name="bank_submitted_at",
            field=models.DateTimeField(
                blank=True, null=True, verbose_name="bei der Bank eingereicht"
            ),
        ),
        migrations.AddField(
            model_name="debitrun",
            name="bank_submitted_by",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="+",
                to=settings.AUTH_USER_MODEL,
                verbose_name="eingereicht von",
            ),
        ),
        migrations.AddField(
            model_name="debitrun",
            name="downloaded_at",
            field=models.DateTimeField(blank=True, null=True, verbose_name="Datei heruntergeladen"),
        ),
    ]
