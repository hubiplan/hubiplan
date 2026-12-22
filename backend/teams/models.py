"""Mannschaften und Spielbetrieb (Modul „Mannschaften“, docs/mannschaften.md).

Stufe 1 (Grundlage):

- ``Team``: eine Mannschaft einer Saison, z. B. „1. Herren“ oder „D2-Jugend“, mit Liga,
  Altersklasse und Jahrgängen. Zur nächsten Saison entsteht eine neue Mannschaft, die auf ihre
  Vorgängerin zeigt (``previous``).
- ``TeamMember``: Kader mit Rolle (Spieler, Trainer, Co-Trainer, Betreuer), freiwillig mit
  Rückennummer und Position.
- ``TeamTraining``: Trainingsgruppen (Modul „Training und Anwesenheit“), in denen die Mannschaft
  trainiert; Anwesenheit und Übungsleiterstunden laufen dort weiter.

Stufe 2 (Spiele und Zusagen):

- ``Match``: ein Spiel mit genau einem Termin (``events.Event``, Sichtbarkeit „nur Mannschaft“
  oder auf Wunsch der Mannschaft „Mitglieder“). Kalender, Abo, Apps und Fahrgemeinschaften
  laufen über den Termin; geändert wird das Spiel nur hier.
- ``MatchReply``: Zu- oder Absage einer Kaderperson, auch durch Erziehungsberechtigte oder den
  Trainer.
- ``MatchSquad``: Nominierung und Aufstellung für das Spiel.

Stufe 3 (Verbandsabgleich):

- ``Team.feed_url``: Kalenderlink des Verbands (iCal, verschlüsselt). Der Abruf legt Spiele an
  und übernimmt Verlegungen und Absagen (``teams/feed.py``).
- ``MatchChange``: Verlauf am Spiel, was der Abruf geändert hat (Zeit, Ort, Absage, neu, im
  Spielplan nicht mehr enthalten).

Stufe 4 (Ergebnisse):

- ``Match.score_own``/``score_opponent``: Endstand; bei Satzsportarten die gewonnenen Sätze, die
  einzelnen Sätze stehen in ``sets``. Wie gezählt wird, steuert die Sportart der Mannschaft
  (``Team.score_mode``, „automatisch“ nach ``sport``; ``teams/results.py``).
- ``MatchScorer``: Torschützen eines Spiels (freiwillig, nur bei Toren oder Punkten).
- ``Team.website``: Mannschaft und ihre Spiele dürfen auf der Webseite stehen (ohne Namen).

Verfügbarkeitsabfragen:

- ``AvailabilityPoll``: Trainer fragen vor dem Ansetzen, wer an welchen Terminen kann (Turnier,
  Nachholspiel, Freundschaftsspiel). Aus einer Möglichkeit wird später ein Spiel; die Antworten
  werden dann zu Zu- und Absagen (``teams/polls.py``).
- ``AvailabilityOption``: eine Möglichkeit (Tag und Uhrzeit, freiwillig mit Hinweis).
- ``AvailabilityAnswer``: kann, kann nicht oder vielleicht je Kaderperson und Möglichkeit.

Heimspiele (Modul „Belegung“):

- ``Team.home_venue``: Halle oder Platz der Heimspiele. Jedes kommende Heimspiel belegt sie mit
  einer Buchung am Termin des Spiels (``teams/home_games.py``).
"""

from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from django.utils.translation import gettext_lazy as _

from core.constraints import member_or_staff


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
    # Spiele: für alle Mitglieder sichtbar (sonst nur für den Kader), Abfrage so viele Tage
    # vorher, Mindestzahl für die Ampel, Spieldauer für den Termin, Spielberechtigung
    matches_public = models.BooleanField(
        _("Spiele für alle Mitglieder sichtbar"), default=False, db_default=False
    )
    ask_days = models.PositiveSmallIntegerField(
        _("Abfrage Tage vorher"),
        default=10,
        db_default=10,
        validators=[MinValueValidator(1), MaxValueValidator(60)],
    )
    min_players = models.PositiveSmallIntegerField(
        _("Mindestzahl Spieler"),
        null=True,
        blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(99)],
    )
    match_minutes = models.PositiveSmallIntegerField(
        _("Dauer eines Spiels (Minuten)"),
        default=120,
        db_default=120,
        validators=[MinValueValidator(15), MaxValueValidator(720)],
    )
    pass_kind = models.ForeignKey(
        "qualifications.QualificationType",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
        verbose_name=_("Spielberechtigung"),
    )

    # Verbandsabgleich: Kalenderlink (verschlüsselt, accounts.mfa.encrypt, Zweck „kalender“),
    # Portal für den Leser, letzter Abruf und letzter Fehler
    class Portal(models.TextChoices):
        AUTO = "auto", _("automatisch erkennen")
        FUSSBALL = "fussball", _("fussball.de / DFBnet")
        HANDBALL = "handball", _("handball.net")
        NULIGA = "nuliga", _("nuLiga")
        OTHER = "other", _("anderer Kalender")

    class ScoreMode(models.TextChoices):
        AUTO = "auto", _("nach Sportart")
        GOALS = "goals", _("Tore oder Punkte")
        SETS = "sets", _("Sätze")
        PLAIN = "plain", _("nur Endstand")

    score_mode = models.CharField(
        max_length=5, choices=ScoreMode.choices, default=ScoreMode.AUTO, db_default="auto"
    )
    website = models.BooleanField(_("Auf der Webseite zeigen"), default=False, db_default=False)
    # Spieler des Spiels: nach jedem Spiel stimmen die Beteiligten drei Tage lang ab
    player_vote = models.BooleanField(
        _("Spieler des Spiels wählen"), default=False, db_default=False
    )
    # Halle oder Platz der Heimspiele (Infrastruktur mit Buchungskalender)
    home_venue = models.ForeignKey(
        "materials.MaterialItem",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
        verbose_name=_("Heimspielstätte"),
    )
    feed_url = models.TextField(blank=True, default="", db_default="")
    feed_portal = models.CharField(
        max_length=10, choices=Portal.choices, default=Portal.AUTO, db_default="auto"
    )
    feed_synced_at = models.DateTimeField(null=True, blank=True)
    feed_error = models.CharField(max_length=300, blank=True, default="", db_default="")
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

    # Nicht ins Protokoll: verschlüsselter Link und Stand des Abrufs
    derived_fields = ("feed_url", "feed_synced_at", "feed_error")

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
    # Mitglied oder Mitarbeitende (access/leads.py), genau eins von beiden
    membership = models.ForeignKey(
        "members.Membership", null=True, blank=True, on_delete=models.CASCADE, related_name="+"
    )
    employment = models.ForeignKey(
        "access.Employment", null=True, blank=True, on_delete=models.CASCADE, related_name="+"
    )
    role = models.CharField(max_length=10, choices=Role.choices, default=Role.PLAYER)
    number = models.CharField(_("Rückennummer"), max_length=3, blank=True)
    position = models.CharField(_("Position"), max_length=40, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["team", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["team", "membership"], name="teams_member_once"),
            models.UniqueConstraint(fields=["team", "employment"], name="teams_staff_once"),
            member_or_staff("teams_member_or_staff"),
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


class Match(models.Model):
    class Venue(models.TextChoices):
        HOME = "home", _("Heimspiel")
        AWAY = "away", _("Auswärtsspiel")
        NEUTRAL = "neutral", _("neutraler Ort")

    class Kind(models.TextChoices):
        LEAGUE = "league", _("Liga")
        CUP = "cup", _("Pokal")
        FRIENDLY = "friendly", _("Freundschaftsspiel")
        TOURNAMENT = "tournament", _("Turnier")

    class Status(models.TextChoices):
        SCHEDULED = "scheduled", _("angesetzt")
        POSTPONED = "postponed", _("verlegt")
        CANCELLED = "cancelled", _("abgesagt")
        PLAYED = "played", _("gespielt")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    team = models.ForeignKey(Team, on_delete=models.CASCADE, related_name="matches")
    # Genau ein Termin; mit dem Spiel verschwindet er (teams/matches.py)
    event = models.OneToOneField(
        "events.Event", on_delete=models.CASCADE, related_name="team_match"
    )
    opponent = models.CharField(_("Gegner"), max_length=100)
    venue = models.CharField(max_length=7, choices=Venue.choices, default=Venue.HOME)
    kind = models.CharField(max_length=10, choices=Kind.choices, default=Kind.LEAGUE)
    number = models.CharField(_("Spielnummer"), max_length=30, blank=True)
    meeting_at = models.DateTimeField(_("Treffpunkt um"), null=True, blank=True)
    meeting_point = models.CharField(_("Treffpunkt"), max_length=200, blank=True)
    status = models.CharField(max_length=9, choices=Status.choices, default=Status.SCHEDULED)
    note = models.CharField(_("Hinweis"), max_length=500, blank=True)
    # Ergebnis: Endstand (bei Sätzen gewonnene Sätze), einzelne Sätze [[eigen, Gegner], …],
    # Zusatz wie „n. V.“ oder „kampflos“
    score_own = models.PositiveSmallIntegerField(null=True, blank=True)
    score_opponent = models.PositiveSmallIntegerField(null=True, blank=True)
    sets = models.JSONField(default=list, blank=True, db_default=[])
    result_note = models.CharField(max_length=40, blank=True, default="", db_default="")
    # Schlüssel des Termins im Kalender des Verbands; leer bei Spielen von Hand
    remote_key = models.CharField(max_length=40, blank=True, default="", db_default="")
    # Abfrage an den Kader verschickt, Erinnerung verschickt, Aufstellung bekanntgegeben
    asked_at = models.DateTimeField(null=True, blank=True)
    reminded_at = models.DateTimeField(null=True, blank=True)
    squad_sent_at = models.DateTimeField(null=True, blank=True)
    version = models.PositiveIntegerField(default=1)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["event__starts_at", "pk"]
        indexes = [
            models.Index(fields=["organization", "team"]),
            models.Index(fields=["team", "remote_key"]),
        ]

    def __str__(self):
        return f"match {self.pk}"


class MatchChange(models.Model):
    """Was der Abruf des Verbandskalenders an einem Spiel geändert hat."""

    class Kind(models.TextChoices):
        NEW = "new", _("neu im Spielplan")
        TIME = "time", _("verlegt")
        PLACE = "place", _("Ort geändert")
        CANCEL = "cancel", _("abgesagt")
        RESTORE = "restore", _("wieder angesetzt")
        GONE = "gone", _("nicht mehr im Spielplan")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    match = models.ForeignKey(Match, on_delete=models.CASCADE, related_name="changes")
    kind = models.CharField(max_length=7, choices=Kind.choices)
    before = models.CharField(max_length=200, blank=True)
    after = models.CharField(max_length=200, blank=True)
    at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-at", "-pk"]

    def __str__(self):
        return f"match change {self.pk}"


class MatchReply(models.Model):
    class Answer(models.TextChoices):
        YES = "yes", _("Zusage")
        NO = "no", _("Absage")
        MAYBE = "maybe", _("vielleicht")

    class By(models.TextChoices):
        SELF = "self", _("selbst")
        GUARDIAN = "guardian", _("Erziehungsberechtigte")
        STAFF = "staff", _("Trainer oder Betreuer")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    match = models.ForeignKey(Match, on_delete=models.CASCADE, related_name="replies")
    membership = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    answer = models.CharField(max_length=5, choices=Answer.choices)
    # Freiwillig, freier Text, ohne Gesundheitsangaben; nach Saisonende gelöscht
    note = models.CharField(_("Bemerkung"), max_length=200, blank=True)
    by = models.CharField(max_length=8, choices=By.choices, default=By.SELF)
    answered_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["match", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["match", "membership"], name="teams_reply_once")
        ]
        indexes = [models.Index(fields=["organization", "membership"])]

    def __str__(self):
        return f"match reply {self.pk}"


class MatchSquad(models.Model):
    class Status(models.TextChoices):
        NOMINATED = "nominated", _("nominiert")
        RESERVE = "reserve", _("Ersatz")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    match = models.ForeignKey(Match, on_delete=models.CASCADE, related_name="squad")
    membership = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    status = models.CharField(max_length=9, choices=Status.choices, default=Status.NOMINATED)
    starting = models.BooleanField(_("Startaufstellung"), default=False)
    number = models.CharField(_("Rückennummer"), max_length=3, blank=True)
    position = models.CharField(_("Position"), max_length=40, blank=True)

    class Meta:
        ordering = ["match", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["match", "membership"], name="teams_squad_once")
        ]
        indexes = [models.Index(fields=["organization", "membership"])]

    def __str__(self):
        return f"match squad {self.pk}"


class MatchScorer(models.Model):
    """Torschütze eines Spiels mit Zahl der Tore (oder Punkte)."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    match = models.ForeignKey(Match, on_delete=models.CASCADE, related_name="scorers")
    membership = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    goals = models.PositiveSmallIntegerField(
        default=1, validators=[MinValueValidator(1), MaxValueValidator(99)]
    )

    class Meta:
        ordering = ["-goals", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["match", "membership"], name="teams_scorer_unique")
        ]

    def __str__(self):
        return f"match scorer {self.pk}"


class MatchVote(models.Model):
    """Stimme für den Spieler des Spiels: wer (``voter``, bei Kindern über die Eltern) wen
    gewählt hat. Je Spiel und Person eine Stimme; bis zum Ende der Abstimmung änderbar."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    match = models.ForeignKey(Match, on_delete=models.CASCADE, related_name="votes")
    voter = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    player = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    voted_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["match", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["match", "voter"], name="teams_vote_once"),
            models.CheckConstraint(
                condition=~models.Q(voter=models.F("player")), name="teams_vote_not_self"
            ),
        ]
        indexes = [models.Index(fields=["organization", "voter"])]

    def __str__(self):
        return f"match vote {self.pk}"


class AvailabilityPoll(models.Model):
    """Verfügbarkeitsabfrage an den Kader vor dem Ansetzen eines Spiels."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    team = models.ForeignKey(Team, on_delete=models.CASCADE, related_name="polls")
    title = models.CharField(_("Titel"), max_length=100)
    note = models.CharField(_("Hinweis"), max_length=500, blank=True)
    # Antworten bis (leer: bis zur ersten Möglichkeit oder bis zum Abschluss)
    deadline = models.DateTimeField(_("Antworten bis"), null=True, blank=True)
    # Abgeschlossen von Hand oder beim Anlegen des Spiels
    closed_at = models.DateTimeField(null=True, blank=True)
    # Spiel, das aus einer Möglichkeit entstand
    match = models.ForeignKey(
        Match, null=True, blank=True, on_delete=models.SET_NULL, related_name="+"
    )
    sent_at = models.DateTimeField(null=True, blank=True)
    reminded_at = models.DateTimeField(null=True, blank=True)
    version = models.PositiveIntegerField(default=1)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at", "-pk"]
        indexes = [models.Index(fields=["organization", "team"])]

    def __str__(self):
        return f"availability poll {self.pk}"


class AvailabilityOption(models.Model):
    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    poll = models.ForeignKey(AvailabilityPoll, on_delete=models.CASCADE, related_name="options")
    starts_at = models.DateTimeField(_("Beginn"))
    label = models.CharField(_("Hinweis"), max_length=60, blank=True)

    class Meta:
        ordering = ["starts_at", "pk"]

    def __str__(self):
        return f"availability option {self.pk}"


class AvailabilityAnswer(models.Model):
    class Answer(models.TextChoices):
        YES = "yes", _("kann")
        NO = "no", _("kann nicht")
        MAYBE = "maybe", _("vielleicht")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    option = models.ForeignKey(AvailabilityOption, on_delete=models.CASCADE, related_name="answers")
    membership = models.ForeignKey("members.Membership", on_delete=models.CASCADE, related_name="+")
    answer = models.CharField(max_length=5, choices=Answer.choices)
    by = models.CharField(max_length=8, choices=MatchReply.By.choices, default=MatchReply.By.SELF)
    answered_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["option", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["option", "membership"], name="teams_availability_once")
        ]
        indexes = [models.Index(fields=["organization", "membership"])]

    def __str__(self):
        return f"availability answer {self.pk}"
