"""Geschäftspartner ziehen aus ``billing`` hierher um, ohne Datenänderung.

Die Tabellen ``billing_*`` bleiben (``db_table``); nur der Modellstand wechselt den Bereich.
``billing/0047`` nimmt die Modelle dort aus dem Stand, nachdem Kasse, Musik und API ihre
Verweise umgestellt haben.
"""

import core.encfields
import core.privatefiles
import django.db.models.deletion
import partners.models
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True

    dependencies = [
        ("billing", "0046_zahlungsweg_online"),
        ("finance", "0050_bankzugang_erinnerung"),
        ("members", "0040_fassung_ehrungen"),
        ("organizations", "0083_module_zuschnitt"),
        ("todos", "0019_zugang_aus_memberaccess"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
        migrations.CreateModel(
            name="BusinessPartner",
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
                    "version",
                    models.PositiveIntegerField(
                        db_default=1, default=1, editable=False, verbose_name="Fassung"
                    ),
                ),
                (
                    "name",
                    core.encfields.EncryptedCharField(max_length=200, strict=True),
                ),
                (
                    "kind",
                    models.CharField(
                        choices=[
                            ("company", "Firma"),
                            ("authority", "Behörde/Amt"),
                            ("association", "Verein/Verband"),
                            ("person", "Privatperson"),
                            ("other", "Sonstiges"),
                        ],
                        db_default="company",
                        default="company",
                        max_length=12,
                    ),
                ),
                ("roles", models.JSONField(blank=True, db_default=[], default=list)),
                (
                    "number",
                    models.CharField(
                        blank=True, db_default="", default="", max_length=20
                    ),
                ),
                (
                    "first_contact_on",
                    models.DateField(
                        blank=True, null=True, verbose_name="Erstkontakt am"
                    ),
                ),
                (
                    "first_contact_note",
                    core.encfields.EncryptedCharField(
                        blank=True,
                        db_default="",
                        default="",
                        max_length=300,
                        strict=True,
                        verbose_name="Erstkontakt",
                    ),
                ),
                ("is_customer", models.BooleanField(default=True)),
                ("is_supplier", models.BooleanField(default=False)),
                ("is_active", models.BooleanField(default=True)),
                ("details", models.JSONField(default=dict)),
                ("bank", models.JSONField(blank=True, db_default={}, default=dict)),
                (
                    "our_customer_number",
                    core.encfields.EncryptedCharField(
                        blank=True,
                        db_default="",
                        default="",
                        max_length=60,
                        strict=True,
                    ),
                ),
                (
                    "payment_terms_days",
                    models.PositiveSmallIntegerField(blank=True, null=True),
                ),
                ("artist", models.BooleanField(db_default=False, default=False)),
                (
                    "notes",
                    models.TextField(
                        blank=True, db_default="", default="", max_length=5000
                    ),
                ),
                (
                    "website_consent",
                    models.BooleanField(db_default=False, default=False),
                ),
                (
                    "website_url",
                    models.URLField(
                        blank=True, db_default="", default="", max_length=300
                    ),
                ),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                (
                    "default_category",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="finance.category",
                    ),
                ),
                (
                    "liaison",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="members.membership",
                        verbose_name="Betreut von",
                    ),
                ),
                (
                    "membership",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="business_partners",
                        to="members.membership",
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
                    "unit",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="organizations.organization",
                    ),
                ),
            ],
            options={
                "verbose_name": "Geschäftspartner",
                "db_table": "billing_businesspartner",
                "ordering": ["pk"],
            },
        ),
        migrations.CreateModel(
            name="PartnerAgreement",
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
                    "version",
                    models.PositiveIntegerField(
                        db_default=1, default=1, editable=False, verbose_name="Fassung"
                    ),
                ),
                (
                    "kind",
                    models.CharField(
                        choices=[
                            ("sponsoring", "Sponsoring"),
                            ("framework", "Rahmenvereinbarung"),
                            ("contract", "Vertrag"),
                            ("dpa", "Auftragsverarbeitungsvertrag"),
                            ("other", "Sonstige Vereinbarung"),
                        ],
                        default="sponsoring",
                        max_length=12,
                    ),
                ),
                ("title", models.CharField(max_length=200)),
                ("start", models.DateField()),
                ("end", models.DateField(blank=True, null=True)),
                (
                    "amount",
                    models.DecimalField(
                        blank=True, decimal_places=2, max_digits=12, null=True
                    ),
                ),
                ("in_kind", models.CharField(blank=True, default="", max_length=300)),
                ("benefits", models.JSONField(blank=True, default=list)),
                (
                    "benefits_text",
                    models.CharField(blank=True, default="", max_length=500),
                ),
                (
                    "tax_kind",
                    models.CharField(
                        choices=[
                            ("mention", "Nur Nennung (ohne Werbung)"),
                            ("advertising", "Aktive Werbung"),
                            ("none", "Keine Einnahme"),
                        ],
                        default="mention",
                        max_length=12,
                    ),
                ),
                (
                    "notice_days",
                    models.PositiveSmallIntegerField(blank=True, null=True),
                ),
                ("auto_renew", models.BooleanField(db_default=False, default=False)),
                ("remind_days", models.PositiveSmallIntegerField(default=60)),
                ("thanked_at", models.DateField(blank=True, null=True)),
                ("notes", models.TextField(blank=True, default="", max_length=2000)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                (
                    "category",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="finance.category",
                    ),
                ),
                (
                    "organization",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="+",
                        to="organizations.organization",
                    ),
                ),
                (
                    "partner",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="agreements",
                        to="partners.businesspartner",
                    ),
                ),
                (
                    "reminder",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="todos.todo",
                    ),
                ),
            ],
            options={
                "verbose_name": "Vereinbarung",
                "db_table": "billing_partneragreement",
                "ordering": ["-start", "pk"],
            },
        ),
        migrations.CreateModel(
            name="PartnerContact",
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
                    "version",
                    models.PositiveIntegerField(
                        db_default=1, default=1, editable=False, verbose_name="Fassung"
                    ),
                ),
                (
                    "last_name",
                    core.encfields.EncryptedCharField(
                        max_length=100, strict=True, verbose_name="Name"
                    ),
                ),
                (
                    "first_name",
                    core.encfields.EncryptedCharField(
                        blank=True, max_length=100, strict=True, verbose_name="Vorname"
                    ),
                ),
                (
                    "function",
                    core.encfields.EncryptedCharField(
                        blank=True, max_length=100, strict=True, verbose_name="Funktion"
                    ),
                ),
                (
                    "email",
                    core.encfields.EncryptedEmailField(
                        blank=True,
                        max_length=254,
                        strict=True,
                        verbose_name="E-Mail-Adresse",
                    ),
                ),
                (
                    "phone",
                    core.encfields.EncryptedCharField(
                        blank=True, max_length=50, strict=True, verbose_name="Telefon"
                    ),
                ),
                (
                    "is_primary",
                    models.BooleanField(
                        default=False, verbose_name="Hauptansprechpartner"
                    ),
                ),
                (
                    "receives_invoices",
                    models.BooleanField(
                        default=False, verbose_name="erhält Rechnungen"
                    ),
                ),
                (
                    "receives_mail",
                    models.BooleanField(default=True, verbose_name="erhält Post"),
                ),
                (
                    "notes",
                    core.encfields.EncryptedCharField(
                        blank=True, max_length=500, strict=True, verbose_name="Notiz"
                    ),
                ),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                (
                    "organization",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="+",
                        to="organizations.organization",
                    ),
                ),
                (
                    "partner",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="contacts",
                        to="partners.businesspartner",
                    ),
                ),
            ],
            options={
                "verbose_name": "Ansprechpartner",
                "db_table": "billing_partnercontact",
                "ordering": ["-is_primary", "pk"],
            },
        ),
        migrations.CreateModel(
            name="PartnerDocument",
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
                    "title",
                    core.encfields.EncryptedCharField(
                        blank=True, max_length=200, strict=True
                    ),
                ),
                ("name", models.CharField(max_length=200)),
                ("content_type", models.CharField(max_length=100)),
                ("size", models.PositiveIntegerField(default=0)),
                (
                    "file",
                    models.FileField(
                        storage=core.privatefiles.private_storage,
                        upload_to=partners.models.partner_document_path,
                    ),
                ),
                ("uploaded_at", models.DateTimeField(auto_now_add=True)),
                (
                    "agreement",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="documents",
                        to="partners.partneragreement",
                    ),
                ),
                (
                    "organization",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="+",
                        to="organizations.organization",
                    ),
                ),
                (
                    "partner",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="documents",
                        to="partners.businesspartner",
                    ),
                ),
                (
                    "uploaded_by",
                    models.ForeignKey(
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to=settings.AUTH_USER_MODEL,
                    ),
                ),
            ],
            options={
                "verbose_name": "Dokument zum Geschäftspartner",
                "db_table": "billing_partnerdocument",
                "ordering": ["-uploaded_at", "pk"],
            },
        ),
        migrations.CreateModel(
            name="PartnerField",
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
                ("label", models.CharField(max_length=100, verbose_name="Bezeichnung")),
                ("key", models.SlugField(verbose_name="Kennung")),
                (
                    "field_type",
                    models.CharField(default="text", max_length=10, verbose_name="Typ"),
                ),
                (
                    "choices",
                    models.JSONField(
                        blank=True, default=list, verbose_name="Auswahlwerte"
                    ),
                ),
                (
                    "repeatable",
                    models.BooleanField(default=False, verbose_name="wiederholbar"),
                ),
                (
                    "subfields",
                    models.JSONField(
                        blank=True, default=list, verbose_name="Unterfelder"
                    ),
                ),
                (
                    "help_text",
                    models.CharField(
                        blank=True, max_length=200, verbose_name="Hinweis"
                    ),
                ),
                (
                    "sort_order",
                    models.PositiveSmallIntegerField(
                        default=0, verbose_name="Reihenfolge"
                    ),
                ),
                (
                    "is_archived",
                    models.BooleanField(
                        default=False, verbose_name="nicht mehr verwendet"
                    ),
                ),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                (
                    "organization",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="+",
                        to="organizations.organization",
                    ),
                ),
            ],
            options={
                "verbose_name": "Zusatzfeld für Geschäftspartner",
                "db_table": "billing_partnerfield",
                "ordering": ["sort_order", "label"],
            },
        ),
        migrations.CreateModel(
            name="PartnerFieldValue",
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
                ("value", models.JSONField(blank=True, null=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                (
                    "definition",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="values",
                        to="partners.partnerfield",
                    ),
                ),
                (
                    "organization",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="+",
                        to="organizations.organization",
                    ),
                ),
                (
                    "partner",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="field_values",
                        to="partners.businesspartner",
                    ),
                ),
            ],
            options={
                "verbose_name": "Zusatzfeld-Wert eines Geschäftspartners",
                "db_table": "billing_partnerfieldvalue",
            },
        ),
        migrations.AddConstraint(
            model_name="businesspartner",
            constraint=models.UniqueConstraint(
                condition=models.Q(("number", ""), _negated=True),
                fields=("organization", "number"),
                name="partner_nummer_eindeutig",
            ),
        ),
        migrations.AddConstraint(
            model_name="partnerfield",
            constraint=models.UniqueConstraint(
                fields=("organization", "key"), name="partnerfeld_kennung_je_org"
            ),
        ),
        migrations.AddConstraint(
            model_name="partnerfieldvalue",
            constraint=models.UniqueConstraint(
                fields=("definition", "partner"), name="partnerfeldwert_einmal"
            ),
        ),
    ],
            database_operations=[],
        ),
    ]
