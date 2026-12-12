# ML-DSA-65 zu Geräte- und Vorstands-Schlüsselpaar (Android 17, iOS 26)

from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("devices", "0008_push_verwaltung"),
    ]

    operations = [
        migrations.AddField(
            model_name="device",
            name="device_pq_key",
            field=models.CharField(
                blank=True,
                db_default="",
                default="",
                max_length=2700,
                verbose_name="Geräteschlüssel ML-DSA (öffentlich)",
            ),
        ),
        migrations.AddField(
            model_name="device",
            name="admin_pq_key",
            field=models.CharField(
                blank=True,
                db_default="",
                default="",
                max_length=2700,
                verbose_name="Vorstandsschlüssel ML-DSA (öffentlich)",
            ),
        ),
    ]
