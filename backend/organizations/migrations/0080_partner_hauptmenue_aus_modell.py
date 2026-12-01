# Spalte partners_in_menu (seit 2026.11.1 ungenutzt) nur aus dem Modell nehmen. Die Spalte
# selbst bleibt eine Fassung lang (db_default=False), damit der Rückweg auf 2026.11.1 geht;
# gelöscht wird sie im Release danach (docs/releases.md).
from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [("organizations", "0079_protokoll_vier_augen")]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.RemoveField(model_name="organization", name="partners_in_menu"),
            ],
            database_operations=[],
        ),
    ]
