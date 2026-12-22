import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("access", "0022_mitarbeitende"),
        ("members", "0040_fassung_ehrungen"),
        ("organizations", "0085_vereinssuche_schalter"),
        ("training", "0008_selbst_bestaetigt"),
    ]

    operations = [
        migrations.AddField(
            model_name="groupmember",
            name="employment",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="+",
                to="access.employment",
            ),
        ),
        migrations.AddField(
            model_name="sessionleader",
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
            model_name="groupmember",
            name="membership",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="+",
                to="members.membership",
            ),
        ),
        migrations.AlterField(
            model_name="sessionleader",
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
            model_name="groupmember",
            constraint=models.UniqueConstraint(
                fields=("group", "employment"), name="training_group_staff_once"
            ),
        ),
        migrations.AddConstraint(
            model_name="groupmember",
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
                name="training_group_member_or_staff",
            ),
        ),
        migrations.AddConstraint(
            model_name="sessionleader",
            constraint=models.UniqueConstraint(
                fields=("session", "employment"), name="training_leader_staff_once"
            ),
        ),
        migrations.AddConstraint(
            model_name="sessionleader",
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
                name="training_leader_member_or_staff",
            ),
        ),
    ]
