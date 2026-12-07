"""Online-Bezahlung: Spenden über die Webseite.

Bezahlvorgänge ohne Rechnung (Art „Spende“) und Einstellungen für Spenden je Anbieter.
Rückweg: Felder entfernen; vorher Spendenvorgänge ohne Rechnung löschen.
"""

import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models

import onlinepay.models


def fill_keys(apps, schema_editor):
    """Jede Einrichtung bekommt eine eigene Kennung (der Vorgabewert gälte sonst für alle)."""
    import secrets

    Config = apps.get_model("onlinepay", "ProviderConfig")
    for cfg in Config.objects.all():
        cfg.donation_key = secrets.token_urlsafe(9)
        cfg.save(update_fields=["donation_key"])


GUARD = """
CREATE OR REPLACE FUNCTION onlinepay_scope_guard() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.invoice_id IS NOT NULL AND NOT EXISTS (
      SELECT 1 FROM billing_invoice
       WHERE id = NEW.invoice_id AND organization_id = NEW.organization_id) THEN
    RAISE EXCEPTION 'onlinepay scope mismatch' USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END $$;
"""

OLD_GUARD = """
CREATE OR REPLACE FUNCTION onlinepay_scope_guard() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM billing_invoice
                  WHERE id = NEW.invoice_id
                    AND organization_id = NEW.organization_id) THEN
    RAISE EXCEPTION 'onlinepay scope mismatch' USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END $$;
"""


def guard(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(GUARD)


def old_guard(apps, schema_editor):
    if schema_editor.connection.vendor == "postgresql":
        schema_editor.execute(OLD_GUARD)


class Migration(migrations.Migration):
    dependencies = [
        ("billing", "0046_zahlungsweg_online"),
        ("finance", "0045_bankauftraege"),
        ("onlinepay", "0002_zeilenschutz"),
        ("organizations", "0080_partner_hauptmenue_aus_modell"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name="onlinepayment",
            name="booking",
            field=models.OneToOneField(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="+",
                to="finance.booking",
                verbose_name="Buchung der Spende",
            ),
        ),
        migrations.AddField(
            model_name="onlinepayment",
            name="donation",
            field=models.OneToOneField(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="+",
                to="finance.donation",
                verbose_name="Zuwendung",
            ),
        ),
        migrations.AddField(
            model_name="onlinepayment",
            name="donor",
            field=models.TextField(blank=True, default="", verbose_name="Angaben zur Spende"),
        ),
        migrations.AddField(
            model_name="onlinepayment",
            name="kind",
            field=models.CharField(
                choices=[("invoice", "Rechnung"), ("donation", "Spende")],
                db_default="invoice",
                default="invoice",
                max_length=10,
                verbose_name="Art",
            ),
        ),
        migrations.AddField(
            model_name="onlinepayment",
            name="public_token",
            field=models.CharField(blank=True, db_default="", default="", max_length=32),
        ),
        migrations.AddField(
            model_name="providerconfig",
            name="donation_category",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="+",
                to="finance.category",
                verbose_name="Kategorie für Spenden",
            ),
        ),
        migrations.AddField(
            model_name="providerconfig",
            name="donation_key",
            field=models.CharField(
                default=onlinepay.models.new_public_key, max_length=24, null=True
            ),
        ),
        migrations.RunPython(fill_keys, migrations.RunPython.noop),
        migrations.AlterField(
            model_name="providerconfig",
            name="donation_key",
            field=models.CharField(
                default=onlinepay.models.new_public_key, max_length=24, unique=True
            ),
        ),
        migrations.AddField(
            model_name="providerconfig",
            name="donations",
            field=models.BooleanField(
                db_default=False,
                default=False,
                verbose_name="Spenden über die Webseite",
            ),
        ),
        migrations.AlterField(
            model_name="onlinepayment",
            name="invoice",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="online_payments",
                to="billing.invoice",
            ),
        ),
        migrations.AddConstraint(
            model_name="onlinepayment",
            constraint=models.CheckConstraint(
                condition=models.Q(
                    ("kind", "donation"), ("invoice__isnull", False), _connector="OR"
                ),
                name="onlinepay_invoice_for_invoice",
            ),
        ),
        migrations.RunPython(guard, old_guard),
    ]
