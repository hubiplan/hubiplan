from django.db import migrations, models


class Migration(migrations.Migration):
    """Kurse (Anmeldung an einer Terminserie): Anwesenheit je Kurstag an der teilnehmenden
    Person. Nur hinzugefügt, mit db_default; ältere Fassungen lesen und schreiben das Feld
    nicht. Rückweg: Migration zurücknehmen (Feld entfällt)."""

    dependencies = [
        ("registrations", "0014_fassung"),
    ]

    operations = [
        migrations.AddField(
            model_name="participant",
            name="attended",
            field=models.JSONField(
                blank=True, db_default=[], default=list, verbose_name="anwesend an"
            ),
        ),
    ]
