import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("access", "0022_mitarbeitende"),
        ("members", "0040_fassung_ehrungen"),
        ("organizations", "0085_vereinssuche_schalter"),
        ("teams", "0014_spieler_des_spiels_zeilenschutz"),
    ]

    operations = [
        migrations.AddField(
            model_name="teammember",
            name="employment",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="+",
                to="access.employment",
            ),
        ),
        migrations.AlterField(
            model_name="teammember",
            name="membership",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="+",
                to="members.membership",
            ),
        ),
        migrations.AddConstraint(
            model_name="teammember",
            constraint=models.UniqueConstraint(
                fields=("team", "employment"), name="teams_staff_once"
            ),
        ),
        migrations.AddConstraint(
            model_name="teammember",
            constraint=models.CheckConstraint(
                condition=models.Q(
                    models.Q(
                        ("employment__isnull", True), ("membership__isnull", False)
                    ),
                    models.Q(
                        ("employment__isnull", False), ("membership__isnull", True)
                    ),
                    _connector="OR",
                ),
                name="teams_member_or_staff",
            ),
        ),
    ]
