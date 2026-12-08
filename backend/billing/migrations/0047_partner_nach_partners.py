"""Geschäftspartner gehören jetzt zum Bereich ``partners`` (partners/0001).

Nur der Modellstand ändert sich, Tabellen und Daten bleiben; die vorige Fassung liest und
schreibt dieselben Tabellen weiter.
# rueckweg-ok: DeleteModel nur im Modellstand (SeparateDatabaseAndState), Tabellen bleiben
"""

import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("billing", "0046_zahlungsweg_online"),
        ("partners", "0001_partner_aus_billing"),
        ("finance", "0051_partner_aus_partners"),
        ("music", "0025_partner_aus_partners"),
        ("partnerapi", "0007_partner_aus_partners"),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.AlterField(
                    model_name="incominginvoice",
                    name="partner",
                    field=models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="partners.businesspartner",
                        verbose_name="Geschäftspartner",
                    ),
                ),
                migrations.AlterField(
                    model_name="householdpayer",
                    name="partner",
                    field=models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="+",
                        to="partners.businesspartner",
                        verbose_name="Geschäftspartner",
                    ),
                ),
                migrations.RemoveField(
                    model_name="partnercontact",
                    name="partner",
                ),
                migrations.RemoveField(
                    model_name="partnerdocument",
                    name="partner",
                ),
                migrations.RemoveField(
                    model_name="partneragreement",
                    name="partner",
                ),
                migrations.RemoveField(
                    model_name="partnerfieldvalue",
                    name="partner",
                ),
                migrations.AlterField(
                    model_name="invoice",
                    name="partner",
                    field=models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.PROTECT,
                        related_name="invoices",
                        to="partners.businesspartner",
                    ),
                ),
                migrations.RemoveField(
                    model_name="partneragreement",
                    name="category",
                ),
                migrations.RemoveField(
                    model_name="partneragreement",
                    name="organization",
                ),
                migrations.RemoveField(
                    model_name="partneragreement",
                    name="reminder",
                ),
                migrations.RemoveField(
                    model_name="partnerdocument",
                    name="agreement",
                ),
                migrations.RemoveField(
                    model_name="partnercontact",
                    name="organization",
                ),
                migrations.RemoveField(
                    model_name="partnerdocument",
                    name="organization",
                ),
                migrations.RemoveField(
                    model_name="partnerdocument",
                    name="uploaded_by",
                ),
                migrations.RemoveField(
                    model_name="partnerfield",
                    name="organization",
                ),
                migrations.RemoveField(
                    model_name="partnerfieldvalue",
                    name="definition",
                ),
                migrations.RemoveField(
                    model_name="partnerfieldvalue",
                    name="organization",
                ),
                migrations.DeleteModel(
                    name="BusinessPartner",
                ),
                migrations.DeleteModel(
                    name="PartnerAgreement",
                ),
                migrations.DeleteModel(
                    name="PartnerContact",
                ),
                migrations.DeleteModel(
                    name="PartnerDocument",
                ),
                migrations.DeleteModel(
                    name="PartnerField",
                ),
                migrations.DeleteModel(
                    name="PartnerFieldValue",
                ),
            ],
            database_operations=[],
        ),
    ]
