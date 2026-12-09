from django.db import migrations, models


class Migration(migrations.Migration):
    """Aufwandsvergütungen (Übungsleiter- und Ehrenamtspauschale) als eigene Art der Auslage,
    mit der Vergütungsart für die Buchung. Nur hinzugefügt, mit db_default; ältere Fassungen
    lesen und schreiben das Feld nicht. Rückweg: Migration zurücknehmen, solange es keine
    Auslagen der neuen Art gibt (sonst erst diese löschen oder ändern)."""

    dependencies = [
        ("expenses", "0003_ueberweisung_bei_der_bank"),
    ]

    operations = [
        migrations.AddField(
            model_name="expenseclaim",
            name="allowance",
            field=models.CharField(blank=True, db_default="", default="", max_length=10),
        ),
        migrations.AlterField(
            model_name="expenseclaim",
            name="kind",
            field=models.CharField(
                choices=[
                    ("expense", "Auslage mit Beleg"),
                    ("mileage", "Fahrtkosten"),
                    ("advance", "Vorschuss"),
                    ("allowance", "Aufwandsvergütung"),
                ],
                default="expense",
                max_length=10,
            ),
        ),
    ]
