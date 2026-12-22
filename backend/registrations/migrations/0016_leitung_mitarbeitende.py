import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("access", "0022_mitarbeitende"),
        ("members", "0040_fassung_ehrungen"),
        ("organizations", "0085_vereinssuche_schalter"),
        ("registrations", "0015_kurstage"),
    ]

    operations = [
        migrations.CreateModel(
            name="CourseLeader",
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
                    "employment",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="+",
                        to="access.employment",
                    ),
                ),
                (
                    "membership",
                    models.ForeignKey(
                        blank=True,
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="+",
                        to="members.membership",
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
                    "setup",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="leaders",
                        to="registrations.registrationsetup",
                    ),
                ),
            ],
            options={
                "verbose_name": "Kursleitung",
                "verbose_name_plural": "Kursleitungen",
                "ordering": ["setup", "pk"],
                "constraints": [
                    models.UniqueConstraint(
                        fields=("setup", "membership"), name="course_leader_once"
                    ),
                    models.UniqueConstraint(
                        fields=("setup", "employment"), name="course_leader_staff_once"
                    ),
                    models.CheckConstraint(
                        condition=models.Q(
                            models.Q(
                                ("employment__isnull", True),
                                ("membership__isnull", False),
                            ),
                            models.Q(
                                ("employment__isnull", False),
                                ("membership__isnull", True),
                            ),
                            _connector="OR",
                        ),
                        name="course_leader_member_or_staff",
                    ),
                ],
            },
        ),
    ]
