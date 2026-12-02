"""Der Zugang zieht aus ``portal`` hierher um, ohne Datenänderung.

Die Tabelle ``portal_portalaccess`` bleibt, wie sie ist (``db_table``); nur der Modellstand
wechselt den Bereich. ``portal/0004`` nimmt das Modell dort aus dem Stand, nachdem
``todos/0019`` und ``events/0021`` ihre Verweise umgestellt haben.
"""

import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = [
        ("portal", "0003_kuendigung"),
        ("members", "0040_fassung_ehrungen"),
        ("organizations", "0080_partner_hauptmenue_aus_modell"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            state_operations=[
                migrations.CreateModel(
                    name="PortalAccess",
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
                        ("created_at", models.DateTimeField(auto_now_add=True)),
                        (
                            "organization",
                            models.ForeignKey(
                                on_delete=django.db.models.deletion.CASCADE,
                                related_name="+",
                                to="organizations.organization",
                                verbose_name="Verein",
                            ),
                        ),
                        (
                            "membership",
                            models.ForeignKey(
                                on_delete=django.db.models.deletion.CASCADE,
                                related_name="portal_accesses",
                                to="members.membership",
                            ),
                        ),
                        (
                            "contact_person",
                            models.ForeignKey(
                                blank=True,
                                null=True,
                                on_delete=django.db.models.deletion.CASCADE,
                                related_name="portal_accesses",
                                to="members.contactperson",
                                verbose_name="Ansprechpartner",
                            ),
                        ),
                        (
                            "user",
                            models.ForeignKey(
                                on_delete=django.db.models.deletion.CASCADE,
                                related_name="portal_accesses",
                                to=settings.AUTH_USER_MODEL,
                            ),
                        ),
                        (
                            "created_by",
                            models.ForeignKey(
                                null=True,
                                on_delete=django.db.models.deletion.SET_NULL,
                                related_name="+",
                                to=settings.AUTH_USER_MODEL,
                            ),
                        ),
                    ],
                    options={
                        "verbose_name": "Zugang",
                        "verbose_name_plural": "Zugänge",
                        "db_table": "portal_portalaccess",
                        "constraints": [
                            models.UniqueConstraint(
                                condition=models.Q(("contact_person__isnull", True)),
                                fields=("membership",),
                                name="zugang_einmal_je_mitgliedschaft",
                            ),
                            models.UniqueConstraint(
                                condition=models.Q(("contact_person__isnull", False)),
                                fields=("contact_person",),
                                name="zugang_einmal_je_ansprechpartner",
                            ),
                        ],
                    },
                ),
            ],
            database_operations=[],
        ),
    ]
