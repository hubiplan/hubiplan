# Bankanbindung FT3: Sammelüberweisung der Auslagen direkt bei der Bank einreichen. Auftrag der
# Bank mit dem bestätigten Ergebnis der Empfängerüberprüfung, Zeitpunkt und Person der
# Einreichung. Neue Pflichtspalte mit Vorgabe in der Datenbank; Rückweg: Die
# Rückwärtsmigration entfernt die Spalten wieder.
import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("expenses", "0002_rls_rechte"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name="transferrun",
            name="bank_orders",
            field=models.JSONField(
                blank=True, db_default=[], default=list, verbose_name="Aufträge bei der Bank"
            ),
        ),
        migrations.AddField(
            model_name="transferrun",
            name="bank_submitted_at",
            field=models.DateTimeField(
                blank=True, null=True, verbose_name="bei der Bank eingereicht"
            ),
        ),
        migrations.AddField(
            model_name="transferrun",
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
    ]
