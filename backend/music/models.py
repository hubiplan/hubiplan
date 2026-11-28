"""Musikprofile und Besetzung ergänzen Mitglieder und Kalendereinträge."""

import uuid

from django.conf import settings
from django.core.validators import EmailValidator, MaxValueValidator
from django.db import models
from django.db.models.signals import pre_save
from django.dispatch import receiver
from django.utils import timezone

from core.encfields import EncryptedCharField, EncryptedJSONField
from core.privatefiles import PrivateFileField
from core.versioning import Versioned
from exchange.models import private_storage


def engagement_path(instance, filename):
    return f"music-agreements/{instance.organization_id}/{instance.reference}/{filename}"


class EngagementDocument(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    performance = models.ForeignKey(
        "Performance", on_delete=models.PROTECT, related_name="engagement_documents"
    )
    reference = models.UUIDField(default=uuid.uuid4, unique=True, editable=False)
    kind = models.CharField(max_length=12)
    status = models.CharField(max_length=12, default="issued")
    snapshot = EncryptedJSONField(default=dict, strict=True)
    file = PrivateFileField(storage=private_storage, upload_to=engagement_path, blank=True)
    sha256 = models.CharField(max_length=64, blank=True)
    valid_until = models.DateField(null=True, blank=True)
    offer = models.ForeignKey(
        "self", on_delete=models.PROTECT, null=True, blank=True, related_name="confirmations"
    )
    accepted_at = models.DateTimeField(null=True, blank=True)
    acceptance_note = EncryptedCharField(max_length=1000, strict=True, blank=True)
    resolution_note = EncryptedCharField(max_length=1000, strict=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)

    def __str__(self):
        return f"Auftrittsdokument {self.reference}"


class Musician(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    membership = models.OneToOneField(
        "members.Membership", on_delete=models.PROTECT, null=True, blank=True
    )
    name = EncryptedCharField(max_length=200, strict=True, blank=True)
    contact = EncryptedCharField(max_length=300, strict=True, blank=True)
    guest_email = EncryptedCharField(
        max_length=254,
        strict=True,
        blank=True,
        default="",
        db_default="",
        validators=[EmailValidator()],
    )
    active = models.BooleanField(default=True)

    def __str__(self):
        return self.name or f"Musiker {self.pk}"


class PayoutRun(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    reference = models.UUIDField(default=uuid.uuid4, unique=True, editable=False)
    bank_account = models.ForeignKey("finance.Account", on_delete=models.PROTECT)
    execution_date = models.DateField()
    debtor = EncryptedJSONField(default=dict, strict=True)
    cancelled_at = models.DateTimeField(null=True, blank=True)
    exported_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)

    def __str__(self):
        return f"Zahlungslauf {self.reference}"


class PayoutItem(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    run = models.ForeignKey(PayoutRun, on_delete=models.CASCADE, related_name="items")
    claim = models.ForeignKey(
        "MusicianClaim", on_delete=models.PROTECT, related_name="payout_items"
    )
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    payee = EncryptedJSONField(default=dict, strict=True)
    released = models.BooleanField(default=False)
    expense = models.OneToOneField(
        "PerformanceExpense", null=True, blank=True, on_delete=models.PROTECT
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["claim"], condition=models.Q(released=False), name="music_claim_one_payout"
            ),
            models.CheckConstraint(condition=models.Q(amount__gt=0), name="music_payout_positive"),
        ]

    def __str__(self):
        return f"Zahlungslaufposten {self.pk}"


class MusicianAbsence(Versioned):
    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    musician = models.ForeignKey(Musician, on_delete=models.PROTECT, related_name="absences")
    starts_at = models.DateTimeField()
    ends_at = models.DateTimeField()

    class Meta:
        ordering = ["starts_at", "pk"]
        constraints = [
            models.CheckConstraint(
                condition=models.Q(ends_at__gt=models.F("starts_at")),
                name="musik_abwesenheit_zeitraum",
            )
        ]

    def __str__(self):
        return f"Musikerabwesenheit {self.pk}"


INSTRUMENT_GROUPS = [
    ("wood", "wood"),
    ("brass", "brass"),
    ("percussion", "percussion"),
    ("corps", "corps"),
    ("other", "other"),
]


class Instrument(Versioned):
    """Instrument aus der festen Liste der Einheit (konzepte/instrumente.md).

    Fähigkeiten, Sollbesetzung, Vorlagen, Notenstimmen und Material speichern weiter den Namen;
    die Liste sorgt dafür, dass überall dieselbe Schreibweise steht. Umbenennen zieht alle
    Verwendungen mit.
    """

    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    group = models.CharField(max_length=12, choices=INSTRUMENT_GROUPS, default="other")
    position = models.PositiveSmallIntegerField(default=0)
    active = models.BooleanField(default=True)

    class Meta:
        ordering = ["position", "pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["organization", "name"], name="music_instrument_name_once"
            )
        ]

    def __str__(self):
        return self.name


class Skill(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    musician = models.ForeignKey(Musician, on_delete=models.CASCADE, related_name="skills")
    instrument = models.CharField(max_length=100)
    register = models.CharField(max_length=100, blank=True)
    primary = models.BooleanField(default=False)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["musician", "instrument", "register"], name="musik_faehigkeit_einmal"
            )
        ]

    def __str__(self):
        return self.instrument


class EnsembleTemplate(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    name = models.CharField(max_length=150)
    note = models.CharField(max_length=1000, blank=True)
    active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class EnsembleTemplatePosition(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    template = models.ForeignKey(
        EnsembleTemplate, on_delete=models.CASCADE, related_name="positions"
    )
    instrument = models.CharField(max_length=100)
    register = models.CharField(max_length=100, blank=True)
    required = models.PositiveSmallIntegerField(default=1)

    class Meta:
        ordering = ["pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["template", "instrument", "register"], name="besetzung_vorlage_stimme"
            ),
            models.CheckConstraint(
                condition=models.Q(required__gte=1, required__lte=500),
                name="besetzung_vorlage_anzahl",
            ),
        ]

    def __str__(self):
        return self.instrument


FORMATIONS = [("seated", "seated"), ("standing", "standing"), ("march", "march")]


def uniform_image_path(instance, filename):
    return f"music-uniforms/{instance.organization_id}/{uuid.uuid4().hex}.jpg"


class Uniform(Versioned):
    """Uniform der Einheit zur Auswahl am Auftritt (Issue #712)."""

    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    description = models.CharField(max_length=1000, blank=True)
    # Was dazugehört, z. B. „Mütze“, „weiße Handschuhe“ (höchstens 30 Punkte)
    checklist = models.JSONField(default=list, blank=True)
    image = PrivateFileField(storage=private_storage, upload_to=uniform_image_path, blank=True)
    active = models.BooleanField(default=True)

    class Meta:
        ordering = ["name", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["organization", "name"], name="music_uniform_name_once")
        ]

    def __str__(self):
        return self.name


class PerformanceKind(Versioned):
    """Auftrittsart wie Umzug, Konzert oder Zapfenstreich (Issue #713)."""

    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    # Vorschläge beim Wählen der Art; leer: kein Vorschlag
    formation = models.CharField(max_length=12, choices=FORMATIONS, blank=True)
    uniform = models.ForeignKey(Uniform, on_delete=models.SET_NULL, null=True, blank=True)
    # Art auf der Vereinswebseite beim Termin nennen
    on_website = models.BooleanField(default=False)
    active = models.BooleanField(default=True)

    class Meta:
        ordering = ["name", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["organization", "name"], name="music_kind_name_once")
        ]

    def __str__(self):
        return self.name


class Performance(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    event = models.OneToOneField(
        "events.Event", on_delete=models.PROTECT, related_name="performance"
    )
    # Issue #711: Weitere Tage eines Festes hängen an einem Hauptauftritt. Vertrag, Gage und
    # Abrechnung führt nur der Hauptauftritt; Besetzung und Zusagen bleiben je Tag.
    main = models.ForeignKey(
        "self", on_delete=models.PROTECT, null=True, blank=True, related_name="days"
    )
    kind = models.ForeignKey(PerformanceKind, on_delete=models.PROTECT, null=True, blank=True)
    customer = models.ForeignKey(
        "billing.BusinessPartner", on_delete=models.PROTECT, null=True, blank=True
    )
    meeting_at = models.DateTimeField(null=True, blank=True)
    meeting_place = models.CharField(max_length=300, blank=True)
    setup_at = models.DateTimeField(null=True, blank=True)
    uniform_choice = models.ForeignKey(Uniform, on_delete=models.PROTECT, null=True, blank=True)
    # Freitext: Ergänzung zur gewählten Uniform (früher die einzige Angabe)
    uniform = models.CharField(max_length=300, blank=True)
    formation = models.CharField(max_length=12, choices=FORMATIONS, default="standing")
    notes = EncryptedCharField(max_length=5000, blank=True, strict=True)
    remind_days = models.PositiveSmallIntegerField(
        default=3, db_default=3, validators=[MaxValueValidator(30)]
    )

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=~models.Q(main=models.F("pk")), name="music_performance_not_own_main"
            )
        ]

    def __str__(self):
        return f"Auftritt {self.pk}"

    @property
    def lead(self):
        """Auftritt, der Vertrag und Abrechnung führt: der Hauptauftritt oder dieser."""
        return self.main if self.main_id else self

    def group(self):
        """Alle Auftritte eines Vertrags: Hauptauftritt und weitere Tage."""
        lead = self.lead
        return Performance.objects.filter(models.Q(pk=lead.pk) | models.Q(main_id=lead.pk))

    def uniform_text(self) -> str:
        """Uniform als eine Zeile: gewählte Uniform und Ergänzung."""
        name = self.uniform_choice.name if self.uniform_choice_id else ""
        return " · ".join(part for part in (name, self.uniform) if part)

    def uniform_details(self) -> dict | None:
        if not self.uniform_choice_id:
            return None
        choice = self.uniform_choice
        return {
            "id": choice.pk,
            "name": choice.name,
            "description": choice.description,
            "checklist": list(choice.checklist or []),
            "has_image": bool(choice.image),
        }


class Position(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    performance = models.ForeignKey(Performance, on_delete=models.CASCADE, related_name="positions")
    instrument = models.CharField(max_length=100)
    register = models.CharField(max_length=100, blank=True)
    required = models.PositiveSmallIntegerField(default=1)

    def __str__(self):
        return self.instrument


class Assignment(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    performance = models.ForeignKey(
        Performance, on_delete=models.CASCADE, related_name="assignments"
    )
    position = models.ForeignKey(Position, on_delete=models.PROTECT)
    musician = models.ForeignKey(Musician, on_delete=models.PROTECT)
    status = models.CharField(
        max_length=12,
        choices=[("pending", "pending"), ("accepted", "accepted"), ("declined", "declined")],
        default="pending",
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["performance", "musician"], name="musik_einteilung_einmal"
            )
        ]

    def __str__(self):
        return f"Einteilung {self.pk}"


class PerformanceNotice(models.Model):
    """Only fingerprints are retained; event details stay in the calendar."""

    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    assignment = models.OneToOneField(Assignment, on_delete=models.CASCADE, related_name="notice")
    fingerprint = models.CharField(max_length=64, blank=True)
    reminder_fingerprint = models.CharField(max_length=64, blank=True)
    last_status = models.CharField(max_length=12, blank=True)
    attempted_at = models.DateTimeField(null=True, blank=True)
    notified_at = models.DateTimeField(null=True, blank=True)
    reminded_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Auftrittshinweis {self.pk}"


class GuestAccess(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    assignment = models.OneToOneField(
        Assignment, on_delete=models.CASCADE, related_name="guest_access"
    )
    nonce = models.UUIDField(default=uuid.uuid4)
    token_hash = models.CharField(max_length=64, unique=True)
    expires_at = models.DateTimeField()
    revoked_at = models.DateTimeField(null=True, blank=True)
    auto_notify = models.BooleanField(default=False)
    score_shares = EncryptedJSONField(default=list, db_default=[], strict=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Gastmusikerzugang {self.pk}"


class RehearsalGuestAccess(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    invitation = models.ForeignKey(
        "RehearsalInvitation", on_delete=models.CASCADE, related_name="guest_accesses"
    )
    original_start = models.DateTimeField()
    nonce = models.UUIDField(default=uuid.uuid4)
    token_hash = models.CharField(max_length=64, unique=True)
    expires_at = models.DateTimeField()
    revoked_at = models.DateTimeField(null=True, blank=True)
    score_shares = EncryptedJSONField(default=list, strict=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["invitation", "original_start"], name="music_guest_rehearsal_once"
            )
        ]

    def __str__(self):
        return f"Proben-Gastzugang {self.pk}"


class PerformanceAccount(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    performance = models.OneToOneField(Performance, on_delete=models.PROTECT)
    fee = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    travel = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    extras = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    note = EncryptedCharField(max_length=2000, blank=True, strict=True)
    invoice = models.OneToOneField(
        "billing.Invoice", on_delete=models.PROTECT, null=True, blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)
    date = models.DateField(default=timezone.localdate)

    def __str__(self):
        return f"Auftrittsabrechnung {self.pk}"


class FeeTemplate(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    name = models.CharField(max_length=150)
    fee = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    allowance = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    active = models.BooleanField(default=True)

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=models.Q(fee__gte=0, allowance__gte=0),
                name="music_fee_template_nonnegative",
            )
        ]

    def __str__(self):
        return self.name


class MusicianClaim(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    assignment = models.OneToOneField(Assignment, on_delete=models.PROTECT)
    fee = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    allowance = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    expenses = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    attended = models.BooleanField(default=False)
    note = EncryptedCharField(max_length=2000, blank=True, strict=True)
    status = models.CharField(max_length=10, default="draft")
    approved_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    approved_at = models.DateTimeField(null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Musikerabrechnung {self.pk}"


class PerformanceExpense(models.Model):
    """Jede tatsächliche Ausgabe wird einmal einem Auftritt zugeordnet."""

    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    account = models.ForeignKey(
        PerformanceAccount, on_delete=models.PROTECT, related_name="payments"
    )
    claim = models.ForeignKey(
        MusicianClaim, on_delete=models.PROTECT, null=True, blank=True, related_name="payments"
    )
    booking = models.OneToOneField(
        "finance.Booking", on_delete=models.PROTECT, related_name="performance_expense"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Auftrittsausgabe {self.pk}"


class PreviousPerformanceInvoice(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    account = models.ForeignKey(
        PerformanceAccount, on_delete=models.PROTECT, related_name="previous_invoices"
    )
    invoice = models.OneToOneField("billing.Invoice", on_delete=models.PROTECT)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Frühere Auftrittsrechnung {self.pk}"


class MusicReminderPreference(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    enabled = models.BooleanField(default=False)
    days_ahead = models.PositiveSmallIntegerField(default=7)
    scores = models.BooleanField(default=True)
    equipment = models.BooleanField(default=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["organization", "user"], name="music_reminder_preference_once"
            )
        ]

    def __str__(self):
        return f"Musikerinnerungen {self.pk}"


class MusicReminderTask(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    preference = models.ForeignKey(
        MusicReminderPreference, on_delete=models.CASCADE, related_name="tasks"
    )
    kind = models.CharField(max_length=16)
    source = models.PositiveBigIntegerField()
    deadline = models.DateField()
    todo = models.OneToOneField("todos.Todo", on_delete=models.SET_NULL, null=True, blank=True)
    managed_version = models.PositiveIntegerField(default=1)
    auto_closed = models.BooleanField(default=False)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["preference", "kind", "source", "deadline"],
                name="music_reminder_source_once",
            )
        ]

    def __str__(self):
        return f"Musikerinnerungsaufgabe {self.pk}"


class Equipment(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    item = models.OneToOneField(
        "materials.MaterialItem", on_delete=models.CASCADE, related_name="music_equipment"
    )
    kind = models.CharField(
        max_length=12, choices=[("instrument", "instrument"), ("uniform", "uniform")]
    )
    instrument = models.CharField(max_length=100, blank=True)
    size = models.CharField(max_length=100, blank=True)
    maintenance_due = models.DateField(null=True, blank=True)

    def __str__(self):
        return f"Musikausstattung {self.pk}"


class EquipmentLoan(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    equipment = models.ForeignKey(Equipment, on_delete=models.CASCADE, related_name="loans")
    musician = models.ForeignKey(Musician, on_delete=models.PROTECT)
    issued_at = models.DateTimeField(auto_now_add=True)
    due_date = models.DateField()
    returned_at = models.DateTimeField(null=True, blank=True)
    issued_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="+"
    )
    returned_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="+"
    )
    location_before = EncryptedJSONField(default=dict)
    issue_condition = models.CharField(max_length=15)
    return_condition = models.CharField(max_length=15, blank=True)
    note = EncryptedCharField(max_length=1000, blank=True, strict=True)
    return_note = EncryptedCharField(max_length=1000, blank=True, strict=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["equipment"],
                condition=models.Q(returned_at__isnull=True),
                name="music_equipment_one_open_loan",
            )
        ]

    def __str__(self):
        return f"Musikausgabe {self.pk}"


class EquipmentMaintenance(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    equipment = models.ForeignKey(Equipment, on_delete=models.CASCADE, related_name="maintenance")
    date = models.DateField()
    next_due = models.DateField(null=True, blank=True)
    condition = models.CharField(max_length=15)
    note = EncryptedCharField(max_length=1000, blank=True, strict=True)
    actor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Musikwartung {self.pk}"


class Piece(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    composer = models.CharField(max_length=200, blank=True)
    # Repertoire auf der Webseite (Ralf 05.11., Kapelle): nur angehakte Stücke
    on_website = models.BooleanField(
        "im Repertoire auf der Webseite", default=False, db_default=False
    )

    def __str__(self):
        return self.title


class Arrangement(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    piece = models.ForeignKey(Piece, on_delete=models.PROTECT)
    name = models.CharField(max_length=200)
    arranger = models.CharField(max_length=200, blank=True)
    publisher = models.CharField(max_length=200, blank=True)
    duration_seconds = models.PositiveIntegerField(default=0)
    difficulty = models.CharField(max_length=100, blank=True)
    ensemble = models.CharField(max_length=200, blank=True)
    license_note = models.CharField(max_length=2000, blank=True)
    active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class ScorePart(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    arrangement = models.ForeignKey(Arrangement, on_delete=models.PROTECT, related_name="parts")
    instrument = models.CharField(max_length=100)
    register = models.CharField(max_length=100, blank=True)
    kind = models.CharField(max_length=10, default="part")
    paper_format = models.CharField(max_length=10, default="concert")
    required_players = models.PositiveSmallIntegerField(default=1)
    copies = models.PositiveSmallIntegerField(default=0)
    location = models.CharField(max_length=300, blank=True)

    def __str__(self):
        return self.instrument


class ScoreDocument(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    arrangement = models.ForeignKey(Arrangement, on_delete=models.CASCADE)
    part = models.ForeignKey(ScorePart, on_delete=models.SET_NULL, null=True, blank=True)
    document = models.ForeignKey("documents.Document", on_delete=models.SET_NULL, null=True)
    usage_note = models.CharField(max_length=2000, blank=True)
    # Reihenfolge mehrerer Dateien je Stück und Stimme (z. B. Seite 1 und 2 als Bild)
    position = models.PositiveSmallIntegerField(default=0, db_default=0)
    # Stimme in einer MusicXML-Partitur (ID oder Name); leer: nach Instrument raten
    notation_part = models.CharField(max_length=100, blank=True, default="", db_default="")

    def __str__(self):
        return f"Notenunterlage {self.pk}"


class ScoreFolder(models.Model):
    """Feste Notenmappe ohne Termin, z. B. Marschbuch oder Repertoire."""

    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    name = models.CharField(max_length=150)
    kind = models.CharField(
        max_length=12,
        choices=[("marchbook", "marchbook"), ("repertoire", "repertoire"), ("other", "other")],
        default="other",
    )
    position = models.PositiveSmallIntegerField(default=0)
    note = models.CharField(max_length=1000, blank=True)
    active = models.BooleanField(default=True)

    class Meta:
        ordering = ["position", "name", "pk"]

    def __str__(self):
        return self.name


class ScoreFolderUnit(models.Model):
    """Ohne Einträge sehen alle aktiven Musiker die Mappe; sonst nur Mitglieder dieser
    Untereinheiten (und der Einheiten darunter)."""

    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    folder = models.ForeignKey(ScoreFolder, on_delete=models.CASCADE, related_name="units")
    department = models.ForeignKey(
        "organizations.Department", on_delete=models.CASCADE, related_name="+"
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["folder", "department"], name="notenmappe_einheit_einmal"
            )
        ]

    def __str__(self):
        return f"Notenmappeneinheit {self.pk}"


class MusicLeader(models.Model):
    """Darf in der App allen Geräten das nächste Stück vorgeben (Dirigent, Stabführer …).

    Gilt für genau eine Notenmappe, einen Auftritt oder eine Probe (Serie)."""

    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    musician = models.ForeignKey(Musician, on_delete=models.CASCADE, related_name="leads")
    folder = models.ForeignKey(
        ScoreFolder, on_delete=models.CASCADE, null=True, blank=True, related_name="leaders"
    )
    performance = models.ForeignKey(
        Performance, on_delete=models.CASCADE, null=True, blank=True, related_name="leaders"
    )
    rehearsal = models.ForeignKey(
        "Rehearsal", on_delete=models.CASCADE, null=True, blank=True, related_name="leaders"
    )

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=(
                    models.Q(folder__isnull=False, performance=None, rehearsal=None)
                    | models.Q(folder=None, performance__isnull=False, rehearsal=None)
                    | models.Q(folder=None, performance=None, rehearsal__isnull=False)
                ),
                name="musikleitung_ein_ziel",
            ),
            models.UniqueConstraint(
                fields=["musician", "folder", "performance", "rehearsal"],
                nulls_distinct=False,
                name="musikleitung_einmal",
            ),
        ]

    def __str__(self):
        return f"Musikleitung {self.pk}"


class ScoreFolderItem(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    folder = models.ForeignKey(ScoreFolder, on_delete=models.CASCADE, related_name="items")
    arrangement = models.ForeignKey(Arrangement, on_delete=models.PROTECT, related_name="+")
    position = models.PositiveIntegerField(default=1)
    # Nummer im Marschbuch, frei („27“, „27a“); je Mappe eindeutig
    number = models.CharField(max_length=20, blank=True)

    class Meta:
        ordering = ["position", "pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["folder", "arrangement"], name="notenmappe_stueck_einmal"
            ),
            models.UniqueConstraint(
                fields=["folder", "number"],
                condition=~models.Q(number=""),
                name="notenmappe_nummer_einmal",
            ),
        ]

    def __str__(self):
        return f"Notenmappenstück {self.pk}"


class ProgramEntry(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    performance = models.ForeignKey(
        Performance, on_delete=models.CASCADE, related_name="program_entries"
    )
    arrangement = models.ForeignKey(Arrangement, on_delete=models.PROTECT, null=True, blank=True)
    position = models.PositiveIntegerField(default=1)
    kind = models.CharField(max_length=10, default="piece")
    duration_seconds = models.PositiveIntegerField(null=True, blank=True)
    paper_format = models.CharField(max_length=10, default="concert")
    note = models.CharField(max_length=500, blank=True)

    class Meta:
        ordering = ["position", "pk"]

    def __str__(self):
        return f"Programmpunkt {self.pk}"


class Rehearsal(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    event = models.OneToOneField("events.Event", on_delete=models.PROTECT)
    focus = models.CharField(max_length=2000, blank=True)
    remind_days = models.PositiveSmallIntegerField(default=1)

    def __str__(self):
        return f"Probe {self.pk}"


class RehearsalItem(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    rehearsal = models.ForeignKey(Rehearsal, on_delete=models.CASCADE, related_name="items")
    arrangement = models.ForeignKey(Arrangement, on_delete=models.PROTECT)
    focus = models.CharField(max_length=500, blank=True)

    def __str__(self):
        return f"Probenstück {self.pk}"


class RehearsalProgram(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    rehearsal = models.ForeignKey(Rehearsal, on_delete=models.CASCADE, related_name="programs")
    original_start = models.DateTimeField()
    focus = models.CharField(max_length=2000, blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["rehearsal", "original_start"], name="probe_programm_einmal"
            )
        ]

    def __str__(self):
        return f"Einzelprobenprogramm {self.pk}"


class RehearsalProgramItem(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    program = models.ForeignKey(RehearsalProgram, on_delete=models.CASCADE, related_name="items")
    arrangement = models.ForeignKey(Arrangement, on_delete=models.PROTECT)
    position = models.PositiveSmallIntegerField()
    focus = models.CharField(max_length=500, blank=True)

    class Meta:
        ordering = ["position", "pk"]
        constraints = [
            models.UniqueConstraint(fields=["program", "position"], name="probe_programm_position")
        ]

    def __str__(self):
        return f"Einzelprobenstück {self.pk}"


class RehearsalInvitation(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    rehearsal = models.ForeignKey(Rehearsal, on_delete=models.PROTECT, related_name="invitations")
    musician = models.ForeignKey(Musician, on_delete=models.PROTECT)
    active = models.BooleanField(default=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["rehearsal", "musician"], name="probe_einladung_einmal")
        ]

    def __str__(self):
        return f"Probeneinteilung {self.pk}"


class RehearsalResponse(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    invitation = models.ForeignKey(
        RehearsalInvitation, on_delete=models.PROTECT, related_name="responses"
    )
    original_start = models.DateTimeField()
    status = models.CharField(max_length=10)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["invitation", "original_start"], name="probe_rueckmeldung_einmal"
            )
        ]

    def __str__(self):
        return f"Probenrückmeldung {self.pk}"


class ScoreLoan(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    part = models.ForeignKey(ScorePart, on_delete=models.PROTECT, related_name="loans")
    musician = models.ForeignKey(Musician, on_delete=models.PROTECT)
    quantity = models.PositiveSmallIntegerField()
    returned = models.PositiveSmallIntegerField(default=0)
    issued_on = models.DateField(default=timezone.localdate)
    due_on = models.DateField()

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=models.Q(quantity__gt=0, returned__lte=models.F("quantity")),
                name="notenausgabe_menge_gueltig",
            )
        ]

    def __str__(self):
        return f"Notenausgabe {self.pk}"


class ScoreReturn(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    loan = models.ForeignKey(ScoreLoan, on_delete=models.PROTECT, related_name="returns")
    quantity = models.PositiveSmallIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=models.Q(quantity__gt=0), name="notenrueckgabe_positiv"
            )
        ]

    def __str__(self):
        return f"Notenrückgabe {self.pk}"


class RehearsalNotice(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    invitation = models.ForeignKey(RehearsalInvitation, on_delete=models.CASCADE)
    original_start = models.DateTimeField()
    kind = models.CharField(max_length=10)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["invitation", "original_start", "kind"], name="probe_hinweis_einmal"
            )
        ]

    def __str__(self):
        return f"Probenhinweis {self.pk}"


@receiver(pre_save)
def _instrument_from_list(sender, instance, raw=False, **kwargs):
    """Instrument auf den Eintrag der Instrumentenliste bringen (konzepte/instrumente.md).

    Sicherheitsnetz für alle Wege (Oberfläche, Import, KI-Schnittstelle, Demodaten).
    """
    if raw or sender not in (Skill, Position, EnsembleTemplatePosition, ScorePart, Equipment):
        return
    if instance.instrument:
        from .instrument_list import canonical

        instance.instrument = canonical(instance.organization, instance.instrument)
