"""Rechnungseingang gehört jetzt zum Bereich ``incoming`` (incoming/0001).

Nur der Modellstand ändert sich, Tabellen und Daten bleiben.
# rueckweg-ok: DeleteModel nur im Modellstand (SeparateDatabaseAndState), Tabellen bleiben
"""

from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [
        ("billing", "0047_partner_nach_partners"),
        ("incoming", "0001_eingang_aus_billing"),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.RemoveField(
                    model_name="incomingvalidation",
                    name="incoming",
                ),
                migrations.RemoveField(
                    model_name="incomingmail",
                    name="organization",
                ),
                migrations.RemoveField(
                    model_name="incomingmailbox",
                    name="organization",
                ),
                migrations.RemoveField(
                    model_name="incomingvalidation",
                    name="organization",
                ),
                migrations.DeleteModel(
                    name="IncomingInvoice",
                ),
                migrations.DeleteModel(
                    name="IncomingMail",
                ),
                migrations.DeleteModel(
                    name="IncomingMailbox",
                ),
                migrations.DeleteModel(
                    name="IncomingValidation",
                ),
            ],
            database_operations=[],
        ),
    ]
