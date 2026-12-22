import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("access", "0022_mitarbeitende"),
        ("helpers", "0004_voraussetzung"),
        ("members", "0040_fassung_ehrungen"),
        ("organizations", "0085_vereinssuche_schalter"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name="shiftassignment",
            name="employment",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="+",
                to="access.employment",
            ),
        ),
        migrations.AddConstraint(
            model_name="shiftassignment",
            constraint=models.UniqueConstraint(
                condition=models.Q(("employment__isnull", False), ("status", "active")),
                fields=("shift", "employment"),
                name="assignment_once_per_staff",
            ),
        ),
    ]
