"""Der Zugang gehört jetzt zum Bereich ``memberaccess`` (memberaccess/0001).

Nur der Modellstand ändert sich, Tabelle und Daten bleiben; die vorige Fassung liest und
schreibt dieselbe Tabelle weiter.
# rueckweg-ok: DeleteModel nur im Modellstand (SeparateDatabaseAndState), Tabelle bleibt
"""

from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [
        ("portal", "0003_kuendigung"),
        ("memberaccess", "0001_zugang_aus_portal"),
        ("todos", "0019_zugang_aus_memberaccess"),
        ("events", "0021_zugang_aus_memberaccess"),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[migrations.DeleteModel(name="PortalAccess")],
            database_operations=[],
        ),
    ]
