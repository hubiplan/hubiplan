"""Der Anfrageschlüssel gehört jetzt zum Kern (core/0044).

Nur der Modellstand ändert sich, Tabelle und Daten bleiben; die vorige Fassung liest und
schreibt dieselbe Tabelle weiter.
# rueckweg-ok: DeleteModel nur im Modellstand (SeparateDatabaseAndState), Tabelle bleibt
"""

from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [
        ("changes", "0004_anfrageschluessel_pruefsumme"),
        ("core", "0044_anfrageschluessel_aus_changes"),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[migrations.DeleteModel(name="RequestKey")],
            database_operations=[],
        ),
    ]
