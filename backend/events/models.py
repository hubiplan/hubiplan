"""Terminkalender (Meilenstein 12).

Dachverband, Verein und Abteilung führen je einen eigenen Kalender. Ein Termin
gehört immer einer Organisation (Dachverband oder Verein); Abteilungstermine
tragen zusätzlich die Abteilung. So greift die Mandantentrennung wie überall.

Sichtbarkeit je Termin:

- ``public``  nach außen öffentlich: zusätzlich im öffentlichen Link (Webseite)
- ``members`` alle Mitglieder der Ebene (Dachverband: alle Vereine im Verband)
- ``board``   nur Vorstandsrollen der Ebene

Serientermine werden als Regel gespeichert; die einzelnen Termine rechnet
``events.recurrence`` erst beim Anzeigen aus. Abweichungen einzelner Termine
(verschoben oder abgesagt) stehen in ``EventException``.
"""

from __future__ import annotations

import hashlib
import secrets

from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.validators import MaxValueValidator, MinValueValidator, RegexValidator
from django.db import models
from django.utils import timezone
from django.utils.translation import gettext, gettext_lazy

from core.privatefiles import PrivateFileField, private_storage
from core.versioning import Versioned
from organizations.terms import fill
from places import services as places

MAX_ATTACHMENT_BYTES = 15 * 1024 * 1024
MAX_ATTACHMENTS = 10
MAX_GUESTS = 10

color_validator = RegexValidator(r"^#[0-9a-fA-F]{6}$", "Farbe bitte als #RRGGBB angeben.")


class EventCategory(models.Model):
    """Kategorie eines Kalenders, z. B. Versammlung, Fest, Umzug."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    name = models.CharField("Name", max_length=80)
    color = models.CharField("Farbe", max_length=7, default="#2f6f4f", validators=[color_validator])
    is_active = models.BooleanField("aktiv", default=True)

    class Meta:
        verbose_name = "Terminkategorie"
        verbose_name_plural = "Terminkategorien"
        ordering = ["name"]
        constraints = [
            models.UniqueConstraint(
                fields=["organization", "name"], name="terminkategorie_name_je_org"
            )
        ]

    def __str__(self) -> str:
        return self.name


class Event(Versioned):
    # Fassung zählt nur hoch, der gespeicherte Ort folgt dem Ortsnamen: nicht protokollieren,
    # nicht zurückspielen (core/versioning.py)
    derived_fields = ("version", "place")

    class Visibility(models.TextChoices):
        PUBLIC = "public", gettext_lazy("nach außen öffentlich")
        MEMBERS = "members", gettext_lazy("Mitglieder")
        BOARD = "board", gettext_lazy("nur Vorstand")
        # Spiele einer Mannschaft (Modul „Mannschaften“): Kader, Erziehungsberechtigte und
        # wer Mannschaften sehen darf
        TEAM = "team", gettext_lazy("nur Mannschaft")

    class Repeat(models.TextChoices):
        NONE = "none", gettext_lazy("einmalig")
        WEEKLY = "weekly", gettext_lazy("wöchentlich")
        MONTHLY = "monthly", gettext_lazy("monatlich")
        YEARLY = "yearly", gettext_lazy("jährlich")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    # Leer: Termin der Organisation selbst, sonst Termin einer Abteilung
    department = models.ForeignKey(
        "organizations.Department",
        verbose_name="Abteilung",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="+",
    )
    title = models.CharField("Titel", max_length=200)
    description = models.TextField("Beschreibung", blank=True, max_length=5000)
    location = models.CharField("Ort", max_length=200, blank=True)
    address = models.CharField("Anschrift", max_length=300, blank=True)
    # Anfahrt (T5): Hinweise und auf Wunsch genauer Punkt, wenn die Anschrift nicht reicht
    directions = models.TextField(
        "Anfahrt und Hinweise", max_length=1000, blank=True, db_default=""
    )
    # Ablauf oder Programm (Infoschreiben an Angemeldete, A5)
    programme = models.TextField("Ablauf", max_length=5000, blank=True, db_default="")
    latitude = models.DecimalField(
        "Breite",
        max_digits=8,
        decimal_places=5,
        null=True,
        blank=True,
        validators=[MinValueValidator(-90), MaxValueValidator(90)],
    )
    longitude = models.DecimalField(
        "Länge",
        max_digits=8,
        decimal_places=5,
        null=True,
        blank=True,
        validators=[MinValueValidator(-180), MaxValueValidator(180)],
    )
    # Gespeicherter Ort gleichen Namens (places/services.py): Terminort, Anlage und
    # Heimspielstätte zeigen so auf denselben Ort. Name und Anschrift bleiben eine Kopie.
    place = models.ForeignKey(
        "places.Place",
        verbose_name="Gespeicherter Ort",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="events",
    )
    category = models.ForeignKey(
        EventCategory,
        verbose_name="Kategorie",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="events",
    )
    all_day = models.BooleanField("ganztägig", default=False)
    hide_end_time = models.BooleanField(
        gettext_lazy("Endzeit auf der Webseite ausblenden"), default=False, db_default=False
    )
    # Ganztägig: Beginn = erster Tag 0:00, Ende = letzter Tag 0:00 (deutsche Zeit)
    starts_at = models.DateTimeField("Beginn")
    ends_at = models.DateTimeField("Ende")
    visibility = models.CharField(
        "Sichtbarkeit", max_length=10, choices=Visibility.choices, default=Visibility.MEMBERS
    )
    repeat = models.CharField("Wiederholung", max_length=10, choices=Repeat.choices, default="none")
    repeat_interval = models.PositiveSmallIntegerField(
        "alle … (Abstand)", default=1, validators=[MinValueValidator(1), MaxValueValidator(52)]
    )
    repeat_until = models.DateField("wiederholen bis", null=True, blank=True)
    # Weitergabe nach oben/unten; leer = wie bei der Einheit voreingestellt
    share_up = models.BooleanField("nach oben freigeben", null=True, blank=True)
    share_down = models.BooleanField("nach unten freigeben", null=True, blank=True)
    is_cancelled = models.BooleanField("abgesagt", default=False)
    cancel_note = models.CharField("Hinweis zur Absage", max_length=300, blank=True)
    # Verbund: Kennung des Termins auf seiner Heimat-Instanz (nur bei übermittelten
    # Terminen einer fernen Einheit; die ändert hier niemand)
    remote_uid = models.CharField(max_length=80, blank=True, db_index=True, editable=False)
    # Fremder Kalender (Vereinsplaner, iCal), aus dem der Termin stammt; auch dann
    # steht seine Kennung in ``remote_uid`` und niemand ändert ihn hier
    external_source = models.ForeignKey(
        "events.ExternalCalendar",
        verbose_name="fremder Kalender",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        editable=False,
        related_name="events",
    )
    # Kopie eines fremden Kalenders, der seit 14 Tagen nicht mehr abrufbar ist: bleibt
    # gespeichert, wird aber nirgends gezeigt, bis ein Abruf wieder klappt (FQ22)
    source_stale = models.BooleanField(
        "Quelle veraltet (ausgeblendet)", default=False, db_default=False, editable=False
    )
    # Aus einer Einladung im Mailprogramm (iMIP an einen Verteiler): Kennung, Fassung und
    # Organisator der Einladung, damit spätere Änderungen und Absagen ankommen
    mail_uid = models.CharField(
        max_length=255, blank=True, default="", db_default="", db_index=True, editable=False
    )
    mail_sequence = models.IntegerField(default=0, db_default=0, editable=False)
    mail_organizer = models.CharField(
        max_length=254, blank=True, default="", db_default="", editable=False
    )
    # Videolink, der nicht von HUBIplan stammt (z. B. aus der Einladung: Talk, Teams, Zoom);
    # einen eigenen Talk-Raum legt HUBIplan getrennt davon an
    video_url = models.URLField("Videolink", max_length=500, blank=True, default="", db_default="")
    # Termin gehört zu einem anderen Bereich (z. B. „teams“ für Spiele einer Mannschaft):
    # geändert wird er nur dort, nie im Kalender
    managed_by = models.CharField(
        max_length=20, blank=True, default="", db_default="", editable=False
    )
    # Zeit oder Ort nach dem Anlegen geändert: im Kalender markiert
    changed_at = models.DateTimeField("Zeit oder Ort geändert am", null=True, blank=True)
    # Zu- und Absagen (Meilenstein 13): nur einmalige Termine eines Vereins oder Zugs
    rsvp_enabled = models.BooleanField("Zu- und Absagen", default=False)
    rsvp_deadline = models.DateTimeField("Anmeldeschluss", null=True, blank=True)
    rsvp_capacity = models.PositiveIntegerField(
        "Höchstzahl Teilnehmer",
        null=True,
        blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(100000)],
    )
    rsvp_guests = models.BooleanField("Begleitpersonen erlaubt", default=False)
    # Antwort „Vielleicht“ (zählt nicht gegen die Höchstzahl)
    rsvp_maybe = models.BooleanField(
        "Antwort „Vielleicht“ erlaubt", default=False, db_default=False
    )
    # Bemerkung der Mitglieder (wie bisher an), auf Wunsch mit eigener Frage („Essenswunsch?“)
    rsvp_note = models.BooleanField("Bemerkung erlaubt", default=True, db_default=True)
    rsvp_note_question = models.CharField(
        "Frage zur Bemerkung", max_length=200, blank=True, db_default=""
    )
    # Erinnerung per E-Mail: so viele Tage vor Beginn
    remind_days = models.PositiveSmallIntegerField(
        "Erinnerung Tage vorher",
        null=True,
        blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(60)],
    )
    reminded_at = models.DateTimeField("Erinnerung verschickt am", null=True, blank=True)
    # Veranstaltung (Finanzen), zu der der Termin gehört; nur aus den Finanzen gesetzt
    project = models.ForeignKey(
        "finance.Project",
        verbose_name="Veranstaltung",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="events",
    )
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Termin"
        verbose_name_plural = "Termine"
        ordering = ["starts_at", "pk"]
        indexes = [
            models.Index(fields=["organization", "department", "starts_at"]),
            models.Index(fields=["organization", "visibility"]),
        ]

    def __str__(self) -> str:
        return self.title

    def save(self, *args, **kwargs):
        fields = kwargs.get("update_fields")
        if fields is None or "location" in fields:
            found = places.find(self.organization_id, self.location)
            self.place_id = found.pk if found else None
            if fields is not None:
                kwargs["update_fields"] = {*fields, "place"}
        super().save(*args, **kwargs)

    @property
    def is_series(self) -> bool:
        return self.repeat != self.Repeat.NONE

    def clean(self) -> None:
        errors = {}
        if self.starts_at and self.ends_at and self.ends_at < self.starts_at:
            errors["ends_at"] = gettext("Das Ende liegt vor dem Beginn.")
        if (
            self.is_series
            and self.repeat_until
            and self.starts_at
            and self.repeat_until < timezone.localdate(self.starts_at)
        ):
            errors["repeat_until"] = gettext("Das Ende der Serie liegt vor dem ersten Termin.")
        if self.category_id and self.organization_id:
            if self.category.organization_id != self.organization_id:
                errors["category"] = gettext("Unbekannte Kategorie.")
        if (
            self.department_id
            and self.organization_id
            and self.department.organization_id != self.organization_id
        ):
            errors["department"] = fill("Unbekannt{adj} {sg}.", self.organization)
        if self.rsvp_enabled:
            if self.is_series:
                errors["rsvp_enabled"] = gettext(
                    "Zu- und Absagen gibt es nur bei einmaligen Terminen."
                )
            elif self.visibility == self.Visibility.BOARD:
                errors["rsvp_enabled"] = gettext(
                    "Bei Terminen „nur Vorstand“ gibt es keine Zu- und Absagen."
                )
            elif self.organization_id and self.organization.type != "club":
                errors["rsvp_enabled"] = gettext(
                    "Zu- und Absagen gibt es nicht bei Terminen der übergeordneten Einheit."
                )
            if self.rsvp_deadline and self.ends_at and self.rsvp_deadline > self.ends_at:
                errors["rsvp_deadline"] = gettext("Der Anmeldeschluss liegt nach dem Termin.")
        if self.remind_days and self.is_series:
            errors["remind_days"] = gettext("Erinnerungen gibt es nur bei einmaligen Terminen.")
        if errors:
            raise ValidationError(errors)


class EventException(models.Model):
    """Abweichung eines einzelnen Termins einer Serie: verschoben oder abgesagt."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name="exceptions")
    # Beginn laut Serienregel – daran wird der einzelne Termin erkannt
    original_start = models.DateTimeField("ursprünglicher Beginn")
    is_cancelled = models.BooleanField("abgesagt", default=False)
    starts_at = models.DateTimeField("neuer Beginn", null=True, blank=True)
    ends_at = models.DateTimeField("neues Ende", null=True, blank=True)
    note = models.CharField("Hinweis", max_length=300, blank=True)

    class Meta:
        verbose_name = "Abweichung eines Serientermins"
        verbose_name_plural = "Abweichungen von Serienterminen"
        ordering = ["original_start"]
        constraints = [
            models.UniqueConstraint(
                fields=["event", "original_start"], name="serienabweichung_eindeutig"
            )
        ]

    def __str__(self) -> str:
        return f"{self.event} am {self.original_start:%d.%m.%Y}"

    def save(self, *args, **kwargs):
        self.organization_id = self.event.organization_id
        super().save(*args, **kwargs)


def attachment_path(instance, filename: str) -> str:
    stamp = timezone.now().strftime("%Y%m%d%H%M%S%f")
    return f"events/{instance.organization_id}/{instance.event_id}/{stamp}-{filename}"


class EventAttachment(models.Model):
    """Anhang eines Termins, z. B. Einladung als PDF."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )

    class Kind(models.TextChoices):
        FILE = "file", gettext_lazy("Datei")
        DOCUMENT = "document", gettext_lazy("Dokument aus der Ablage")

    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name="attachments")
    # Datei: hier hochgeladen. Dokument: Verweis auf die Ablage, gezeigt wird immer
    # die neueste Fassung. Wer den Termin sieht, sieht auch das verknüpfte Dokument.
    # db_default: Ältere Fassung legt Anhänge ohne Art an (Rückweg)
    kind = models.CharField(
        "Art", max_length=8, choices=Kind.choices, default=Kind.FILE, db_default=Kind.FILE
    )
    file = PrivateFileField("Datei", storage=private_storage, upload_to=attachment_path, blank=True)
    document = models.ForeignKey(
        "documents.Document",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="+",
        verbose_name="Dokument",
    )
    name = models.CharField("Dateiname", max_length=200)
    content_type = models.CharField(max_length=100, blank=True)
    # Nur bei öffentlichen Terminen: auch auf der Webseite anbieten (Ralf 14.11.2026,
    # je Anhang freigeben; Standard aus, damit nichts Internes aus Versehen hinausgeht)
    on_website = models.BooleanField("auf der Webseite zeigen", default=False, db_default=False)
    size = models.PositiveIntegerField("Größe", default=0)
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Anhang eines Termins"
        verbose_name_plural = "Anhänge von Terminen"
        ordering = ["uploaded_at", "pk"]
        constraints = [
            models.CheckConstraint(
                condition=models.Q(kind="file", document__isnull=True)
                | models.Q(kind="document", file=""),
                name="event_attachment_kind",
            )
        ]

    def __str__(self) -> str:
        return self.name

    def save(self, *args, **kwargs):
        self.organization_id = self.event.organization_id
        super().save(*args, **kwargs)


class CalendarPublication(models.Model):
    """Öffentlicher Link auf die nach außen öffentlichen Termine (iCal und JSON)."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    department = models.ForeignKey(
        "organizations.Department",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="+",
    )
    is_public = models.BooleanField("öffentlicher Link eingeschaltet", default=False)
    public_key = models.CharField(max_length=40, unique=True)

    class Meta:
        verbose_name = "Öffentlicher Kalender"
        verbose_name_plural = "Öffentliche Kalender"
        constraints = [
            models.UniqueConstraint(
                fields=["organization"],
                condition=models.Q(department__isnull=True),
                name="kalender_veroeffentlichung_org",
            ),
            models.UniqueConstraint(
                fields=["department"],
                condition=models.Q(department__isnull=False),
                name="kalender_veroeffentlichung_abteilung",
            ),
        ]

    def __str__(self) -> str:
        return f"Kalender öffentlich: {self.is_public}"

    @staticmethod
    def new_key() -> str:
        return secrets.token_urlsafe(24)


class EventResponse(models.Model):
    """Zu- oder Absage eines Mitglieds zu einem Termin."""

    class Status(models.TextChoices):
        YES = "yes", gettext_lazy("Zusage")
        NO = "no", gettext_lazy("Absage")
        MAYBE = "maybe", gettext_lazy("Vielleicht")

    class Source(models.TextChoices):
        MEMBER = "member", gettext_lazy("Mitglied")
        BOARD = "board", gettext_lazy("Vorstand")
        LINK = "link", gettext_lazy("Mail-Link")
        MAIL = "mail", gettext_lazy("Mailprogramm")

    # Verein des Termins (Mandantentrennung)
    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name="responses")
    membership = models.ForeignKey(
        "members.Membership", on_delete=models.CASCADE, related_name="event_responses"
    )
    status = models.CharField("Rückmeldung", max_length=5, choices=Status.choices)
    guests = models.PositiveSmallIntegerField(
        "Begleitpersonen", default=0, validators=[MaxValueValidator(MAX_GUESTS)]
    )
    note = models.CharField("Bemerkung", max_length=200, blank=True)
    source = models.CharField("eingetragen von", max_length=10, choices=Source.choices)
    updated_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Rückmeldung zu einem Termin"
        verbose_name_plural = "Rückmeldungen zu Terminen"
        ordering = ["created_at", "pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["event", "membership"], name="rueckmeldung_einmal_je_mitglied"
            )
        ]

    def __str__(self) -> str:
        return f"{self.get_status_display()} zu {self.event}"

    def save(self, *args, **kwargs):
        self.organization_id = self.event.organization_id
        super().save(*args, **kwargs)

    @property
    def persons(self) -> int:
        return 1 + self.guests if self.status == self.Status.YES else 0


class PersonalCalendar(models.Model):
    """Persönliches Kalender-Abo eines Mitglieds (iCal-Link ohne Anmeldung)."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    access = models.OneToOneField(
        "memberaccess.PortalAccess", on_delete=models.CASCADE, related_name="calendar_feed"
    )
    # Nur der Hash des Schlüssels (Gesamtaudit 08.11., F-04)
    key_hash = models.CharField(max_length=64, unique=True, null=True, blank=True)
    # Zweiter Link nur mit den Terminen „nur Vorstand“ der Einheit (Vorstandsmitglieder);
    # gespeichert ist nur der Hash. Leeres ``key_hash``: nur das Vorstands-Abo ist an.
    board_key_hash = models.CharField(max_length=64, unique=True, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Persönliches Kalender-Abo"
        verbose_name_plural = "Persönliche Kalender-Abos"

    def __str__(self) -> str:
        return "Kalender-Abo"

    @staticmethod
    def new_key() -> str:
        return secrets.token_urlsafe(24)

    @staticmethod
    def hash_key(key: str) -> str:
        return hashlib.sha256(key.encode()).hexdigest()


class ExternalCalendar(models.Model):
    """Fremder Kalender, dessen Termine HUBIplan regelmäßig abholt (nur lesen).

    Die Kopien sind gewöhnliche Termine der Einheit mit ``external_source`` und
    ``remote_uid``; bearbeiten lassen sie sich hier nicht (``services.can_edit``).
    Token und Link liegen verschlüsselt (``accounts.mfa.encrypt``).
    """

    class Kind(models.TextChoices):
        VEREINSPLANER = "vereinsplaner", gettext_lazy("Vereinsplaner")
        ICAL = "ical", gettext_lazy("Kalender-Abo (iCal)")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    name = models.CharField("Name", max_length=80)
    kind = models.CharField("Art", max_length=15, choices=Kind.choices)
    # Vereinsplaner: Token (x-api-token); iCal: Link. Beides verschlüsselt.
    token = models.TextField(blank=True)
    # Vereinsplaner, nur private Tokens: x-api-secret (verschlüsselt)
    secret = models.TextField(blank=True)
    category = models.ForeignKey(
        EventCategory,
        verbose_name="Kategorie",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="+",
    )
    visibility = models.CharField(
        "Sichtbarkeit",
        max_length=10,
        choices=Event.Visibility.choices,
        default=Event.Visibility.MEMBERS,
    )
    share_down = models.BooleanField("an Untereinheiten weitergeben", default=True)
    is_active = models.BooleanField("Abruf aktiv", default=True)
    # Hier ausgeblendete Termine ({key, title, starts_at}); bleiben es bei jedem Abruf
    hidden = models.JSONField(default=list, blank=True)
    last_sync_at = models.DateTimeField(null=True, blank=True)
    last_successful_sync_at = models.DateTimeField(null=True, blank=True)
    last_error = models.CharField(max_length=500, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Fremder Kalender"
        verbose_name_plural = "Fremde Kalender"
        ordering = ["name", "pk"]

    # Zugang und Link nie ins Protokoll
    audit_fields = ("name", "kind", "category", "visibility", "share_down", "is_active")

    def __str__(self) -> str:
        return self.name


# Fahrgemeinschaften (eigene Datei, gehören fachlich zu den Terminen)
from .ride_models import Ride, RidePassenger, RideRequest  # noqa: E402, F401
