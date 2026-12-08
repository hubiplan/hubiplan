"""Mannschaften und Spielbetrieb (Modul „Mannschaften“, docs/mannschaften.md).

Stufe 1 (Grundlage):

- ``Team``: eine Mannschaft einer Saison, z. B. „1. Herren“ oder „D2-Jugend“, mit Liga,
  Altersklasse und Jahrgängen. Zur nächsten Saison entsteht eine neue Mannschaft, die auf ihre
  Vorgängerin zeigt (``previous``).
- ``TeamMember``: Kader mit Rolle (Spieler, Trainer, Co-Trainer, Betreuer), freiwillig mit
  Rückennummer und Position.
- ``TeamTraining``: Trainingsgruppen (Modul „Training und Anwesenheit“), in denen die Mannschaft
  trainiert; Anwesenheit und Übungsleiterstunden laufen dort weiter.
"""

from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _


class Team(models.Model):
    class Gender(models.TextChoices):
        NONE = "", _("ohne Angabe")
        MALE = "male", _("männlich")
        FEMALE = "female", _("weiblich")
        MIXED = "mixed", _("gemischt")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    # Abteilung, zu der die Mannschaft gehört (freiwillig)
    department = models.ForeignKey(
        "organizations.Department",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
    )
    name = models.CharField(_("Bezeichnung"), max_length=100)
    short_name = models.CharField(_("Kurzname"), max_length=20, blank=True)
    sport = models.CharField(_("Sportart"), max_length=60, blank=True)
    age_group = models.CharField(_("Altersklasse"), max_length=40, blank=True)
    gender = models.CharField(
        _("Geschlecht"), max_length=6, choices=Gender.choices, blank=True, default=""
    )
    league = models.CharField(_("Liga oder Spielklasse"), max_length=100, blank=True)
    season_start = models.DateField(_("Saisonbeginn"))
    season_end = models.DateField(_("Saisonende"))
    # Jahrgänge der Spieler (Jugend); daraus folgt beim Saisonwechsel das Aufrücken
    birth_year_from = models.PositiveSmallIntegerField(_("Jahrgang von"), null=True, blank=True)
    birth_year_to = models.PositiveSmallIntegerField(_("Jahrgang bis"), null=True, blank=True)
    previous = models.ForeignKey(
        "self",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="following",
        verbose_name=_("Mannschaft der Vorsaison"),
    )
    position = models.PositiveSmallIntegerField(default=0)
    version = models.PositiveIntegerField(default=1)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-season_start", "position", "name", "pk"]
        indexes = [models.Index(fields=["organization", "season_end"])]

    def __str__(self):
        return f"team {self.pk}"


class TeamMember(models.Model):
    class Role(models.TextChoices):
        PLAYER = "player", _("Spieler")
        COACH = "coach", _("Trainer")
        ASSISTANT = "assistant", _("Co-Trainer")
        MANAGER = "manager", _("Betreuer")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    team = models.ForeignKey(Team, on_delete=models.CASCADE, related_name="members")
    membership = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    role = models.CharField(max_length=10, choices=Role.choices, default=Role.PLAYER)
    number = models.CharField(_("Rückennummer"), max_length=3, blank=True)
    position = models.CharField(_("Position"), max_length=40, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["team", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["team", "membership"], name="teams_member_once")
        ]
        indexes = [models.Index(fields=["organization", "membership"])]

    def __str__(self):
        return f"team member {self.pk}"


# Trainer, Co-Trainer und Betreuer führen die Mannschaft
STAFF = (TeamMember.Role.COACH, TeamMember.Role.ASSISTANT, TeamMember.Role.MANAGER)


class TeamTraining(models.Model):
    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    team = models.ForeignKey(Team, on_delete=models.CASCADE, related_name="trainings")
    group = models.ForeignKey("training.TrainingGroup", on_delete=models.CASCADE, related_name="+")

    class Meta:
        ordering = ["team", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["team", "group"], name="teams_training_once")
        ]

    def __str__(self):
        return f"team training {self.pk}"
