"""Rechnungseingang gehört jetzt zum Bereich ``incoming`` (vorher ``billing``).

Nur der Modellstand ändert sich, Tabellen und Daten bleiben (``billing_incoming*``); die vorige
Fassung liest und schreibt dieselben Tabellen weiter. Rückweg: Migration zurücknehmen.
"""

import core.encfields
import core.privatefiles
import django.db.models.deletion
import incoming.models
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True

    dependencies = [
        ("finance", "0051_partner_aus_partners"),
        ("organizations", "0083_module_zuschnitt"),
        ("partners", "0002_aenderungen_umbenennen"),
        ("billing", "0047_partner_nach_partners"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.CreateModel(
                    name="IncomingMail",
                    fields=[
                        (
                            "id",
                            models.BigAutoField(
                                auto_created=True,
                                primary_key=True,
                                serialize=False,
                                verbose_name="ID",
                            ),
                        ),
                        ("message_hash", models.CharField(blank=True, max_length=64)),
                        (
                            "sender",
                            core.encfields.EncryptedEmailField(
                                blank=True, max_length=254, strict=True
                            ),
                        ),
                        (
                            "subject",
                            core.encfields.EncryptedCharField(
                                blank=True, max_length=300, strict=True
                            ),
                        ),
                        ("sender_known", models.BooleanField(default=False)),
                        (
                            "status",
                            models.CharField(
                                choices=[
                                    ("imported", "Übernommen"),
                                    ("no_invoice", "Keine E-Rechnung im Anhang"),
                                    ("spam", "Als Spam markiert"),
                                    ("virus", "Schadsoftware gefunden"),
                                    ("error", "Nicht verarbeitet"),
                                ],
                                max_length=12,
                            ),
                        ),
                        ("skipped", models.JSONField(default=list)),
                        ("received_at", models.DateTimeField(auto_now_add=True)),
                        ("dismissed_at", models.DateTimeField(blank=True, null=True)),
                        (
                            "organization",
                            models.ForeignKey(
                                on_delete=django.db.models.deletion.CASCADE,
                                to="organizations.organization",
                            ),
                        ),
                    ],
                    options={
                        "db_table": "billing_incomingmail",
                        "ordering": ["-received_at", "-pk"],
                    },
                ),
                migrations.CreateModel(
                    name="IncomingInvoice",
                    fields=[
                        (
                            "id",
                            models.BigAutoField(
                                auto_created=True,
                                primary_key=True,
                                serialize=False,
                                verbose_name="ID",
                            ),
                        ),
                        (
                            "original",
                            models.FileField(
                                storage=core.privatefiles.private_storage,
                                upload_to=incoming.models.electronic_file_path,
                            ),
                        ),
                        (
                            "xml",
                            models.FileField(
                                blank=True,
                                storage=core.privatefiles.private_storage,
                                upload_to=incoming.models.electronic_file_path,
                            ),
                        ),
                        (
                            "report_xml",
                            models.FileField(
                                blank=True,
                                storage=core.privatefiles.private_storage,
                                upload_to=incoming.models.electronic_file_path,
                            ),
                        ),
                        (
                            "name",
                            core.encfields.EncryptedCharField(max_length=200, strict=True),
                        ),
                        ("sha256", models.CharField(max_length=64)),
                        ("content_type", models.CharField(max_length=40)),
                        ("data", models.JSONField(default=dict)),
                        ("report", models.JSONField(default=dict)),
                        (
                            "status",
                            models.CharField(
                                choices=[
                                    ("review", "Zu prüfen"),
                                    ("approved", "Freigegeben"),
                                    ("rejected", "Abgelehnt"),
                                ],
                                default="review",
                                max_length=12,
                            ),
                        ),
                        (
                            "validation",
                            models.CharField(
                                choices=[("pending", "Wird geprüft"), ("done", "Geprüft")],
                                db_default="done",
                                default="done",
                                max_length=8,
                            ),
                        ),
                        (
                            "review_note",
                            core.encfields.EncryptedCharField(
                                blank=True, max_length=2000, strict=True
                            ),
                        ),
                        ("reviewed_at", models.DateTimeField(null=True)),
                        ("created_at", models.DateTimeField(auto_now_add=True)),
                        (
                            "booking",
                            models.OneToOneField(
                                blank=True,
                                null=True,
                                on_delete=django.db.models.deletion.PROTECT,
                                related_name="incoming_invoice",
                                to="finance.booking",
                            ),
                        ),
                        (
                            "created_by",
                            models.ForeignKey(
                                null=True,
                                on_delete=django.db.models.deletion.SET_NULL,
                                related_name="+",
                                to=settings.AUTH_USER_MODEL,
                            ),
                        ),
                        (
                            "organization",
                            models.ForeignKey(
                                on_delete=django.db.models.deletion.CASCADE,
                                to="organizations.organization",
                            ),
                        ),
                        (
                            "partner",
                            models.ForeignKey(
                                blank=True,
                                null=True,
                                on_delete=django.db.models.deletion.SET_NULL,
                                related_name="+",
                                to="partners.businesspartner",
                                verbose_name="Geschäftspartner",
                            ),
                        ),
                        (
                            "reviewed_by",
                            models.ForeignKey(
                                null=True,
                                on_delete=django.db.models.deletion.SET_NULL,
                                related_name="+",
                                to=settings.AUTH_USER_MODEL,
                            ),
                        ),
                        (
                            "mail",
                            models.ForeignKey(
                                blank=True,
                                null=True,
                                on_delete=django.db.models.deletion.SET_NULL,
                                related_name="invoices",
                                to="incoming.incomingmail",
                            ),
                        ),
                    ],
                    options={
                        "db_table": "billing_incominginvoice",
                        "ordering": ["-created_at", "-pk"],
                    },
                ),
                migrations.CreateModel(
                    name="IncomingMailbox",
                    fields=[
                        (
                            "id",
                            models.BigAutoField(
                                auto_created=True,
                                primary_key=True,
                                serialize=False,
                                verbose_name="ID",
                            ),
                        ),
                        ("tag", models.CharField(max_length=20, unique=True)),
                        ("created_at", models.DateTimeField(auto_now_add=True)),
                        (
                            "organization",
                            models.OneToOneField(
                                on_delete=django.db.models.deletion.CASCADE,
                                related_name="+",
                                to="organizations.organization",
                            ),
                        ),
                    ],
                    options={
                        "db_table": "billing_incomingmailbox",
                    },
                ),
                migrations.CreateModel(
                    name="IncomingValidation",
                    fields=[
                        (
                            "id",
                            models.BigAutoField(
                                auto_created=True,
                                primary_key=True,
                                serialize=False,
                                verbose_name="ID",
                            ),
                        ),
                        ("report", models.JSONField(default=dict)),
                        (
                            "report_xml",
                            models.FileField(
                                blank=True,
                                storage=core.privatefiles.private_storage,
                                upload_to=incoming.models.electronic_file_path,
                            ),
                        ),
                        ("created_at", models.DateTimeField(auto_now_add=True)),
                        (
                            "incoming",
                            models.ForeignKey(
                                on_delete=django.db.models.deletion.PROTECT,
                                related_name="previous_checks",
                                to="incoming.incominginvoice",
                            ),
                        ),
                        (
                            "organization",
                            models.ForeignKey(
                                on_delete=django.db.models.deletion.CASCADE,
                                to="organizations.organization",
                            ),
                        ),
                    ],
                    options={
                        "db_table": "billing_incomingvalidation",
                    },
                ),
                migrations.AddIndex(
                    model_name="incomingmail",
                    index=models.Index(
                        fields=["organization", "message_hash"],
                        name="billing_inc_organiz_9d27d5_idx",
                    ),
                ),
                migrations.AddConstraint(
                    model_name="incominginvoice",
                    constraint=models.UniqueConstraint(
                        fields=("organization", "sha256"), name="eingangsrechnung_datei_einmal"
                    ),
                ),
            ],
            database_operations=[],
        ),
    ]
