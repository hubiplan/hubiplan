# Verbund-Unterschriften hybrid mit ML-DSA-65: längere öffentliche Schlüssel

from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("peering", "0016_verschluesselung_pq"),
    ]

    operations = [
        migrations.AlterField(
            model_name="peer",
            name="public_key",
            field=models.CharField(max_length=3000, verbose_name="Schlüssel (Unterschrift)"),
        ),
        migrations.AlterField(
            model_name="peer",
            name="previous_public_key",
            field=models.CharField(
                blank=True, max_length=3000, verbose_name="alter Schlüssel (Übergangszeit)"
            ),
        ),
    ]
