# Verbund-Verschlüsselung hybrid mit ML-KEM-768: längerer öffentlicher Schlüssel

from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("peering", "0015_verbund_rls"),
    ]

    operations = [
        migrations.AlterField(
            model_name="peer",
            name="enc_public_key",
            field=models.CharField(max_length=2000, verbose_name="Schlüssel (Verschlüsselung)"),
        ),
    ]
