# Schalter pro_rata (seit 2026.11.1 nur Spiegel von pro_rata_step) aus dem Modell nehmen. Die
# Spalte bleibt eine Fassung lang für den Rückweg auf 2026.11.1; damit Einfügen ohne sie geht,
# bekommt sie in der Datenbank den Vorgabewert False. Gelöscht wird sie im Release danach
# (docs/releases.md). 2026.11.1 rechnet nur mit pro_rata_step; der Spiegel wird dort beim
# nächsten Speichern wieder gesetzt.
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("billing", "0043_fassung_haushaltsbeitrag")]

    operations = [
        migrations.AlterField(
            model_name="billingsettings",
            name="pro_rata",
            field=models.BooleanField(
                default=False,
                db_default=False,
                verbose_name=(
                    "Eintritt im laufenden Zeitraum anteilig berechnen (je angefangenem Monat)"
                ),
            ),
        ),
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.RemoveField(model_name="billingsettings", name="pro_rata"),
            ],
            database_operations=[],
        ),
    ]
