"""Mitgliederverwaltung: Person, Vereinsmitgliedschaft mit Zeiträumen, Mitgliedsarten.

Datenhaltung und Sichtbarkeit:

- ``Person`` (Name, Vorname, Geburtsdatum) und ``FederationMember`` (Verbandsnummer)
  gelten im Verbandsbereich (``scope``): im Dachverband bzw. im eigenständigen
  Verein. So erkennt die Dublettenprüfung dieselbe Person in mehreren Vereinen.
- ``ContactDetails`` (E-Mail, Telefon, Anschrift) gibt es je nach
  Plattform-Einstellung einmal je Person (``organization`` leer) oder je Verein.
- ``Membership`` und alles darunter gehören genau einem Verein.
"""

from __future__ import annotations

import datetime

from django.core.exceptions import FieldError, ValidationError
from django.db import models, router, transaction
from django.db.models import Q
from django.utils import timezone
from django.utils.translation import gettext, gettext_lazy

from access.models import RoleAssignment, RoleAssignmentQuerySet
from core.encfields import (
    EncryptedCharField,
    EncryptedDateField,
    EncryptedEmailField,
    EncryptedJSONField,
)
from core.versioning import Versioned


def today() -> datetime.date:
    return timezone.localdate()


class Gender(models.TextChoices):
    """Geschlecht einer Person. Leer = keine Angabe."""

    MALE = "männlich", gettext_lazy("männlich")
    FEMALE = "weiblich", gettext_lazy("weiblich")
    DIVERSE = "divers", gettext_lazy("divers")


# Vorschläge für den Titel vor dem Namen (Ralf 12.11.: Auswahlliste oder frei). Das Feld
# nimmt auch andere Titel auf (z. B. „Dipl.-Ing.“); leer = kein Titel. Steht in Anrede und
# Anschrift, auf der Webseite nur mit „Titel nennen“. Abkürzungen, keine Übersetzung.
TITLE_DR, TITLE_DR_DR, TITLE_PROF, TITLE_PROF_DR = "Dr.", "Dr. Dr.", "Prof.", "Prof. Dr."
TITLE_MAX_LENGTH = 30


def with_title(title: str, first: str, last: str) -> str:
    """„Dr. Max Muster“ (ohne Titel „Max Muster“)."""
    return " ".join(
        p for p in ((title or "").strip(), (first or "").strip(), (last or "").strip()) if p
    )


class PersonKind(models.TextChoices):
    """Mitgliedstyp: Mensch oder Organisation (Firma, Verein, Behörde …)."""

    PERSON = "person", gettext_lazy("Person")
    ORGANIZATION = "organization", gettext_lazy("Organisation")


class LegalForm(models.TextChoices):
    """Rechtsform einer Organisation. Leer = keine Angabe."""

    GMBH = "gmbh", gettext_lazy("GmbH")
    UG = "ug", gettext_lazy("UG (haftungsbeschränkt)")
    AG = "ag", gettext_lazy("AG")
    EV = "ev", gettext_lazy("eingetragener Verein (e. V.)")
    VEREIN = "verein", gettext_lazy("nicht eingetragener Verein")
    EG = "eg", gettext_lazy("Genossenschaft (eG)")
    KG = "kg", gettext_lazy("KG / GmbH & Co. KG")
    OHG = "ohg", gettext_lazy("oHG")
    GBR = "gbr", gettext_lazy("GbR")
    STIFTUNG = "stiftung", gettext_lazy("Stiftung")
    KOERPERSCHAFT = "koerperschaft", gettext_lazy("Körperschaft des öffentlichen Rechts")
    GEBIET = "gebiet", gettext_lazy("Gebietskörperschaft (Stadt, Gemeinde, Kreis)")
    OTHER = "other", gettext_lazy("Sonstige")


class PersonQuerySet(models.QuerySet):
    def update(self, **kwargs):
        from .personmarks import DERIVED_FIELDS, IDENTITY_FIELDS

        if set(kwargs) & (IDENTITY_FIELDS | set(DERIVED_FIELDS)):
            raise FieldError("Personenidentität und Suchmarken nur über save() ändern.")
        return super().update(**kwargs)

    def bulk_update(self, objs, fields, **kwargs):
        from .personmarks import DERIVED_FIELDS, IDENTITY_FIELDS

        if set(fields) & (IDENTITY_FIELDS | set(DERIVED_FIELDS)):
            raise FieldError("Personenidentität und Suchmarken nur über save() ändern.")
        return super().bulk_update(objs, fields, **kwargs)

    def bulk_create(self, objs, **kwargs):
        from .personmarks import values

        if kwargs.get("update_conflicts"):
            raise FieldError("Personenidentität nur über save() ändern; kein Upsert.")
        objs = list(objs)
        with transaction.atomic(using=self.db):
            for obj in objs:
                for field, value in values(obj, using=self.db).items():
                    setattr(obj, field, value)
            return super().bulk_create(objs, **kwargs)


class Person(models.Model):
    # Abgeleitete Werte werden nach jeder Identitätsänderung neu berechnet.
    # Sie dürfen weder als Historie gespeichert noch durch Rückgängig restauriert werden.
    derived_fields = (
        "last_birth_mark",
        "first_birth_mark",
        "last_year_mark",
        "first_year_mark",
        "marks_version",
        "marks_key_id",
    )
    scope = models.ForeignKey(
        "organizations.Organization",
        verbose_name="Verbandsbereich",
        on_delete=models.PROTECT,
        related_name="persons",
    )
    # Organisation: Name der Organisation in ``last_name``, Vorname und Geburtsdatum leer
    kind = models.CharField(
        "Mitgliedstyp",
        max_length=12,
        choices=PersonKind.choices,
        default=PersonKind.PERSON,
        db_default=PersonKind.PERSON,
    )
    last_name = EncryptedCharField("Name", max_length=100, strict=True)
    # Organisationen: leer (``blank`` nicht gesetzt, die API prüft den Mitgliedstyp)
    first_name = EncryptedCharField("Vorname", max_length=100, strict=True)
    # Verschlüsselt mit dem Schlüssel des Verbandsbereichs; Vergleiche nur in Python
    # (members.services.same_birth). Freiwillig für Personen, leer für Organisationen.
    birth_date = EncryptedDateField("Geburtsdatum", null=True, blank=True)
    # Nach der Löschfrist bleibt nur das Geburtsjahr (Datum auf den 1. Januar gekürzt)
    birth_year_only = models.BooleanField("nur Geburtsjahr bekannt", default=False)
    gender = models.CharField(
        "Geschlecht", max_length=10, choices=Gender.choices, blank=True, default=""
    )
    # Nur für Personen; leer für Organisationen
    title = models.CharField(
        "Titel", max_length=TITLE_MAX_LENGTH, blank=True, default="", db_default=""
    )
    # Nur für Organisationen
    name_suffix = models.CharField(
        "Namenszusatz", max_length=100, blank=True, default="", db_default=""
    )
    legal_form = models.CharField(
        "Rechtsform",
        max_length=20,
        choices=LegalForm.choices,
        blank=True,
        default="",
        db_default="",
    )
    legal_form_other = models.CharField(
        "Rechtsform (Freitext)", max_length=100, blank=True, default="", db_default=""
    )
    register = models.CharField(
        "Register (Gericht und Nummer)", max_length=100, blank=True, default="", db_default=""
    )
    vat_id = models.CharField("USt-IdNr.", max_length=20, blank=True, default="", db_default="")
    website = models.CharField("Webseite", max_length=200, blank=True, default="", db_default="")
    # Größe einer Organisation (Mitarbeiter, Einwohner …) für die Beitragsstaffel (J8c)
    size = models.PositiveIntegerField("Größe", null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    last_birth_mark = models.CharField(
        max_length=22, blank=True, default="", db_default="", editable=False
    )
    first_birth_mark = models.CharField(
        max_length=22, blank=True, default="", db_default="", editable=False
    )
    last_year_mark = models.CharField(
        max_length=22, blank=True, default="", db_default="", editable=False
    )
    first_year_mark = models.CharField(
        max_length=22, blank=True, default="", db_default="", editable=False
    )
    marks_version = models.PositiveSmallIntegerField(default=0, db_default=0, editable=False)
    marks_key_id = models.BigIntegerField(null=True, editable=False)

    objects = PersonQuerySet.as_manager()

    class Meta:
        verbose_name = "Person"
        verbose_name_plural = "Personen"
        ordering = ["pk"]
        indexes = [
            models.Index(fields=["scope", "last_birth_mark"], name="person_last_birth_mark"),
            models.Index(fields=["scope", "first_birth_mark"], name="person_first_birth_mark"),
            models.Index(fields=["scope", "last_year_mark"], name="person_last_year_mark"),
            models.Index(fields=["scope", "first_year_mark"], name="person_first_year_mark"),
            models.Index(
                fields=["scope", "marks_version", "marks_key_id"],
                include=["id"],
                name="person_marks_state",
            ),
        ]
        constraints = [
            models.CheckConstraint(
                condition=Q(marks_version=0)
                | (
                    Q(marks_key_id__isnull=False)
                    & ~Q(last_birth_mark="")
                    & ~Q(first_birth_mark="")
                    & (
                        (Q(birth_year_only=True) & ~Q(last_year_mark="") & ~Q(first_year_mark=""))
                        | Q(birth_year_only=False, last_year_mark="", first_year_mark="")
                    )
                ),
                name="person_marks_complete",
            ),
            models.CheckConstraint(
                condition=Q(kind__in=["person", "organization"]), name="person_kind_valid"
            ),
        ]

    def __str__(self) -> str:
        if self.is_organization:
            return self.last_name
        return f"{self.last_name}, {self.first_name}"

    def save(self, *args, **kwargs):
        from .personmarks import DERIVED_FIELDS, IDENTITY_FIELDS, write

        using = kwargs.get("using") or router.db_for_write(type(self), instance=self)
        fields = kwargs.get("update_fields")
        if fields is not None and set(fields) & set(DERIVED_FIELDS):
            raise FieldError("Suchmarken werden ausschließlich aus der Identität berechnet.")
        if fields is not None and not set(fields) & IDENTITY_FIELDS:
            return super().save(*args, **kwargs)
        with transaction.atomic(using=using):
            current = None
            if self.pk is not None and not kwargs.get("force_insert"):
                current = (
                    type(self).objects.using(using).select_for_update().filter(pk=self.pk).first()
                )
            if fields is not None and current is not None:
                # Bei Teil-Saves stammen unveränderte Identitätswerte aus der gesperrten
                # Zeile, nicht aus einem womöglich veralteten Python-Objekt.
                fields = set(fields)
                for name in (
                    "scope_id",
                    "kind",
                    "last_name",
                    "first_name",
                    "birth_date",
                    "birth_year_only",
                ):
                    if name not in fields and name.removesuffix("_id") not in fields:
                        setattr(self, name, getattr(current, name))
                if fields & {"scope", "scope_id"}:
                    # Die Identität muss beim Bereichswechsel zum neuen Schlüssel gehören.
                    fields.update(["last_name", "first_name", "birth_date"])
                kwargs["update_fields"] = fields
            super().save(*args, **kwargs)
            # Der DB-Trigger entwertet die alten Marken beim Schreiben der Quelldaten.
            # Erst nach erfolgreicher Neuberechnung wird dieselbe Transaktion sichtbar.
            write(self, using=using)

    @property
    def is_organization(self) -> bool:
        return self.kind == PersonKind.ORGANIZATION

    @property
    def display_name(self) -> str:
        """„Vorname Name“ bzw. Name der Organisation (mit Zusatz)."""
        if self.is_organization:
            return f"{self.last_name} – {self.name_suffix}" if self.name_suffix else self.last_name
        return f"{self.first_name} {self.last_name}".strip()

    @property
    def address_name(self) -> str:
        """Name für Anschrift und „z. Hd.“: mit Titel („Dr. Max Muster“)."""
        if self.is_organization:
            return self.display_name
        return with_title(self.title, self.first_name, self.last_name)

    @property
    def legal_form_label(self) -> str:
        if self.legal_form == LegalForm.OTHER:
            return self.legal_form_other
        return LegalForm(self.legal_form).label if self.legal_form else ""


class ContactDetails(models.Model):
    """Kontakt und Anschrift. ``organization`` leer = für alle Vereine gemeinsam."""

    scope = models.ForeignKey(
        "organizations.Organization", on_delete=models.PROTECT, related_name="+"
    )
    person = models.ForeignKey(Person, on_delete=models.CASCADE, related_name="contacts")
    organization = models.ForeignKey(
        "organizations.Organization",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="+",
    )
    # Verschlüsselt mit dem Schlüssel des Verbandsbereichs bzw. Vereins (core/encfields.py)
    email = EncryptedEmailField("E-Mail-Adresse", blank=True)
    phone = EncryptedCharField("Telefon", max_length=50, blank=True)
    street = EncryptedCharField("Straße und Hausnummer", max_length=200)
    postal_code = models.CharField("PLZ", max_length=10)
    city = models.CharField("Ort", max_length=100)
    country = models.CharField("Land", max_length=100, default="Deutschland")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Kontaktdaten"
        verbose_name_plural = "Kontaktdaten"
        constraints = [
            models.UniqueConstraint(
                fields=["person", "organization"], name="kontakt_je_person_und_verein"
            ),
            models.UniqueConstraint(
                fields=["person"],
                condition=Q(organization__isnull=True),
                name="gemeinsamer_kontakt_einmal",
            ),
        ]

    def __str__(self) -> str:
        return f"Kontakt {self.person}"


class FederationMember(models.Model):
    """Person im Dachverband: Verbandsmitgliedsnummer und ggf. manueller Eintritt."""

    scope = models.ForeignKey(
        "organizations.Organization",
        verbose_name="Dachverband",
        on_delete=models.PROTECT,
        related_name="federation_members",
    )
    person = models.OneToOneField(Person, on_delete=models.CASCADE, related_name="federation")
    member_number = models.PositiveIntegerField("Verbandsmitgliedsnummer")
    manual_entry_date = models.DateField(
        "Eintritt in den Dachverband (manuell)",
        null=True,
        blank=True,
        help_text="Nur für Altdaten. Sonst wird der Eintritt berechnet.",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Verbandsmitglied"
        verbose_name_plural = "Verbandsmitglieder"
        constraints = [
            models.UniqueConstraint(
                fields=["scope", "member_number"], name="verbandsnummer_eindeutig"
            )
        ]

    def __str__(self) -> str:
        return f"{self.member_number} {self.person}"


class MemberType(models.Model):
    """Mitgliedsart eines Vereins (z. B. aktiv, passiv, Ehrenmitglied)."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="member_types"
    )
    name = models.CharField("Name", max_length=100)
    reported = models.BooleanField(
        "an Dachverband melden",
        default=True,
        help_text="Mitgliedschaften dieser Art zählen für den Dachverband.",
    )
    active = models.BooleanField(
        "aktiv",
        default=False,
        help_text="Gilt als aktive Mitgliedschaft. Im Dachverband nur in einem Verein erlaubt.",
    )
    counts_for_duration = models.BooleanField(
        "zählt für Mitgliedsdauer",
        default=True,
        help_text="Zeiten dieser Art zählen für die Dauer im Verein.",
    )
    is_archived = models.BooleanField("nicht mehr verwendet", default=False)
    sort_order = models.PositiveSmallIntegerField("Reihenfolge", default=0)

    class Meta:
        verbose_name = "Mitgliedsart"
        verbose_name_plural = "Mitgliedsarten"
        ordering = ["sort_order", "name"]
        constraints = [
            models.UniqueConstraint(fields=["organization", "name"], name="mitgliedsart_je_verein")
        ]

    def __str__(self) -> str:
        return self.name

    def save(self, *args, **kwargs):
        from access.reorder import append_if_new

        append_if_new(
            self, "sort_order", MemberType.objects.filter(organization_id=self.organization_id)
        )
        super().save(*args, **kwargs)


class Membership(Versioned):
    """Person in einem Verein. Die Zeiträume stehen in ``MembershipPeriod``."""

    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    organization = models.ForeignKey(
        "organizations.Organization",
        verbose_name="Verein",
        on_delete=models.CASCADE,
        related_name="memberships",
    )
    # Verbandsbereich des Vereins – für den Dachverbandszugriff (Meilenstein 6)
    scope = models.ForeignKey(
        "organizations.Organization", on_delete=models.PROTECT, related_name="+"
    )
    person = models.ForeignKey(Person, on_delete=models.PROTECT, related_name="memberships")
    club_number = models.CharField("Mitgliedsnummer im Verein", max_length=30, blank=True)
    # Abteilungen zahlen den Beitrag ihrer Mitglieder gesammelt; Ausnahme je Mitglied
    pays_fee_self = models.BooleanField(
        "zahlt Beitrag selbst (keine Sammelrechnung über die Abteilung)", default=False
    )
    # Einwilligung in die Verwendung eines Fotos (Datum und wer sie erfasst hat)
    photo_consent_at = models.DateField("Foto-Einwilligung am", null=True, blank=True)
    photo_consent_source = models.CharField(
        "Foto-Einwilligung erfasst durch",
        max_length=10,
        blank=True,
        choices=[
            ("board", "Vorstand"),
            ("member", "Mitglied (Upload-Link)"),
            ("app", "Mitglied (App)"),
        ],
    )
    # Rundschreiben der Art „Information“ nicht mehr per Mail (Abmeldelink, Portal, Vorstand)
    info_opt_out_at = models.DateTimeField(
        "Informationen per Mail abbestellt am", null=True, blank=True
    )
    # Widerspruch gegen Glückwünsche zu Geburtstag und Jubiläum (Mitgliederbereich, Vorstand)
    greetings_opt_out_at = models.DateTimeField(
        "Glückwünschen widersprochen am", null=True, blank=True
    )
    # Nach Ablauf der Löschfrist: nur noch das Minimum ist gespeichert
    purged_at = models.DateTimeField("Daten gelöscht am", null=True, blank=True)
    # Ausgegliederte Untereinheit (Verbund, Schritt 8): Kennung derselben Mitgliedschaft
    # beim abgebenden Verein. Darüber ordnet der Verein den Abgleich zu, nicht über Namen.
    origin_ref = models.CharField(
        "Kennung beim abgebenden Verein", max_length=40, blank=True, editable=False
    )
    # Fern geführt (Verbund, Schritt 8d): Stammdaten und Kontakt pflegt die ausgegliederte
    # Untereinheit auf ihrer Instanz; der Verein schlägt nur Korrekturen vor
    managed_by = models.ForeignKey(
        "peering.Coupling",
        verbose_name="fern geführt über",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        editable=False,
        related_name="managed_memberships",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Vereinsmitgliedschaft"
        verbose_name_plural = "Vereinsmitgliedschaften"
        constraints = [
            models.UniqueConstraint(fields=["organization", "person"], name="mitgliedschaft_einmal")
        ]

    def __str__(self) -> str:
        return f"{self.person} in {self.organization}"

    def current_period(self, on: datetime.date | None = None) -> MembershipPeriod | None:
        on = on or today()
        return (
            self.periods.filter(entry_date__lte=on)
            .filter(Q(exit_date__isnull=True) | Q(exit_date__gte=on))
            .first()
        )

    def current_type(self, on: datetime.date | None = None) -> MemberTypeAssignment | None:
        on = on or today()
        return (
            self.type_assignments.filter(valid_from__lte=on)
            .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=on))
            .select_related("member_type")
            .first()
        )


class ExitReason(models.TextChoices):
    EXIT = "exit", gettext_lazy("Austritt")
    EXCLUSION = "exclusion", gettext_lazy("Ausschluss")
    STRIKE_OFF = "strike_off", gettext_lazy("Streichung")
    DEATH = "death", gettext_lazy("Tod")
    TRANSFER = "transfer", gettext_lazy("Wechsel in anderen Verein")


class MembershipPeriod(Versioned):
    """Ein Zeitraum der Mitgliedschaft. Wiedereintritt = neuer Zeitraum."""

    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    membership = models.ForeignKey(Membership, on_delete=models.CASCADE, related_name="periods")
    entry_date = models.DateField("Eintritt")
    exit_date = models.DateField("Austritt", null=True, blank=True)
    exit_reason = models.CharField(
        "Austrittsgrund", max_length=20, choices=ExitReason.choices, blank=True
    )
    note = models.CharField("Bemerkung", max_length=200, blank=True)

    class Meta:
        verbose_name = "Mitgliedszeitraum"
        verbose_name_plural = "Mitgliedszeiträume"
        ordering = ["entry_date"]
        indexes = [models.Index(fields=["organization", "exit_date"])]

    def __str__(self) -> str:
        return (
            f"{self.entry_date:%d.%m.%Y} – {self.exit_date:%d.%m.%Y}"
            if self.exit_date
            else (f"seit {self.entry_date:%d.%m.%Y}")
        )

    def clean(self) -> None:
        if self.exit_date and self.exit_date < self.entry_date:
            raise ValidationError({"exit_date": gettext("Der Austritt liegt vor dem Eintritt.")})
        if self.exit_date and not self.exit_reason:
            raise ValidationError({"exit_reason": gettext("Bitte einen Austrittsgrund angeben.")})


class MemberTypeAssignment(models.Model):
    """Mitgliedsart einer Mitgliedschaft mit Von-/Bis-Datum."""

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    membership = models.ForeignKey(
        Membership, on_delete=models.CASCADE, related_name="type_assignments"
    )
    member_type = models.ForeignKey(MemberType, on_delete=models.PROTECT, related_name="+")
    valid_from = models.DateField("von")
    valid_until = models.DateField("bis", null=True, blank=True)

    class Meta:
        verbose_name = "Mitgliedsart-Zuordnung"
        verbose_name_plural = "Mitgliedsart-Zuordnungen"
        ordering = ["valid_from"]

    def __str__(self) -> str:
        return f"{self.member_type} ab {self.valid_from:%d.%m.%Y}"


class DepartmentMembership(Versioned):
    """Zugehörigkeit zu einer Abteilung (optional), mit Zeitraum."""

    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    membership = models.ForeignKey(
        Membership, on_delete=models.CASCADE, related_name="department_memberships"
    )
    department = models.ForeignKey(
        "organizations.Department", on_delete=models.PROTECT, related_name="unit_memberships"
    )
    valid_from = models.DateField("von")
    valid_until = models.DateField("bis", null=True, blank=True)

    class Meta:
        verbose_name = "Abteilungszugehörigkeit"
        verbose_name_plural = "Abteilungszugehörigkeiten"
        ordering = ["valid_from"]

    def __str__(self) -> str:
        return f"{self.department}"


class DepartmentRoleHolderManager(models.Manager.from_queryset(RoleAssignmentQuerySet)):
    def get_queryset(self):
        return super().get_queryset().filter(membership__isnull=False)


class DepartmentRoleHolder(RoleAssignment):
    """Inhaber einer Rolle einer Untereinheit (z. B. Zugführer), mit Zeitraum.

    Dieselbe Zuordnung wie ``access.RoleAssignment``, nur auf Mitgliedschaften beschränkt.
    """

    objects = DepartmentRoleHolderManager()

    class Meta:
        proxy = True
        verbose_name = "Rolle der Untereinheit (Inhaber)"
        verbose_name_plural = "Rollen der Untereinheiten (Inhaber)"
        ordering = ["valid_from"]
        default_manager_name = "objects"


class ContactPerson(Versioned):
    """Ansprechpartner eines Organisationsmitglieds (Konzept juristische Personen, J2).

    Gilt je Mitgliedschaft: Dieselbe Firma kann in zwei Vereinen verschiedene
    Ansprechpartner haben. Ist der Ansprechpartner selbst Mitglied im Verbandsbereich,
    wird er verknüpft (``person``); Name und Kontakt kommen dann aus seiner Akte.
    Beim Entfernen wird die Zeile gelöscht; eingefrorene Namen in Belegen bleiben.
    """

    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    membership = models.ForeignKey(
        Membership, on_delete=models.CASCADE, related_name="contact_persons"
    )
    person = models.ForeignKey(
        Person,
        verbose_name="verknüpfte Person",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="contact_for",
    )
    last_name = EncryptedCharField("Name", max_length=100, blank=True)
    first_name = EncryptedCharField("Vorname", max_length=100, blank=True)
    gender = models.CharField(
        "Geschlecht", max_length=10, choices=Gender.choices, blank=True, default=""
    )
    title = models.CharField(
        "Titel", max_length=TITLE_MAX_LENGTH, blank=True, default="", db_default=""
    )
    function = EncryptedCharField("Funktion", max_length=100, blank=True)
    email = EncryptedEmailField("E-Mail-Adresse", blank=True)
    phone = EncryptedCharField("Telefon", max_length=50, blank=True)
    is_primary = models.BooleanField("Hauptansprechpartner", default=False)
    receives_mail = models.BooleanField("erhält Rundschreiben", default=True)
    receives_invoices = models.BooleanField("erhält Rechnungen", default=True)
    represents = models.BooleanField("vertritt in Versammlungen", default=True)
    member_access = models.BooleanField("Mitgliederzugang", default=False)
    # Erziehungsberechtigt für ein minderjähriges Mitglied (Konzept Familien, H4): endet
    # mit dem 18. Geburtstag samt Zugang und Zeile
    is_guardian = models.BooleanField("erziehungsberechtigt", default=False, db_default=False)
    # Hinweis vier Wochen vor der Volljährigkeit verschickt (Gesamtaudit 15.11., PF-27):
    # einmal je Erziehungsberechtigtem, auch wenn ein Tageslauf ausfiel
    adult_notice_at = models.DateTimeField("Hinweis zur Volljährigkeit am", null=True, blank=True)
    since = models.DateField("Ansprechpartner seit", null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Ansprechpartner"
        verbose_name_plural = "Ansprechpartner"
        ordering = ["-is_primary", "pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["membership"],
                condition=Q(is_primary=True),
                name="ein_hauptansprechpartner",
            ),
            models.UniqueConstraint(
                fields=["membership", "person"],
                condition=Q(person__isnull=False),
                name="ansprechpartner_person_einmal",
            ),
        ]

    def __str__(self) -> str:
        return f"Ansprechpartner {self.pk}"

    @property
    def display_name(self) -> str:
        if self.person_id is not None:
            return f"{self.person.first_name} {self.person.last_name}".strip()
        return f"{self.first_name} {self.last_name}".strip()

    @property
    def address_name(self) -> str:
        """Name mit Titel für „z. Hd.“ (verknüpfte Person: Titel aus deren Akte)."""
        if self.person_id is not None:
            return self.person.address_name
        return with_title(self.title, self.first_name, self.last_name)


class BillingAddress(Versioned):
    """Abweichende Rechnungsanschrift und Rechnungsangaben einer Mitgliedschaft
    (Konzept juristische Personen, J3; für alle Mitglieder, z. B. Eltern für ein Kind).

    Ist eine Anschrift eingetragen (Ort), gehen Rechnungen und Mahnungen dorthin.
    Rechnungs-E-Mail, Bestellnummer und Leitweg-ID gelten auch ohne eigene Anschrift.
    Briefe, Rundschreiben und Einladungen gehen nie an diese Anschrift.
    """

    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    membership = models.OneToOneField(
        Membership, on_delete=models.CASCADE, related_name="billing_address"
    )
    name = EncryptedCharField("Rechnungsempfänger", max_length=200, blank=True)
    attention = EncryptedCharField("Abteilung / z. Hd.", max_length=200, blank=True)
    street = EncryptedCharField("Straße oder Postfach", max_length=200, blank=True)
    postal_code = EncryptedCharField("PLZ", max_length=20, blank=True)
    city = EncryptedCharField("Ort", max_length=100, blank=True)
    country = models.CharField("Land", max_length=100, blank=True, default="")
    email = EncryptedEmailField("Rechnungs-E-Mail", blank=True)
    order_reference = models.CharField("Bestellnummer", max_length=100, blank=True, default="")
    leitweg_id = models.CharField("Leitweg-ID", max_length=50, blank=True, default="")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Rechnungsanschrift"
        verbose_name_plural = "Rechnungsanschriften"

    def __str__(self) -> str:
        return f"Rechnungsanschrift {self.pk}"

    @property
    def has_address(self) -> bool:
        return bool(self.city.strip() or self.street.strip())


class Household(Versioned):
    """Haushalt einer Familie oder Firma, die mehrere Mitglieder des Vereins verbindet
    (Konzept Familien, Haushalte und Firmen, H1). Briefe an einen Familienhaushalt mit
    gleicher Anschrift gehen als ein Brief; Beitrag und Zahler folgen in H2.

    Gilt je Verein. Haushaltsmitglieder sind nur Mitgliedschaften; die Zugehörigkeit hat
    Zeiträume (``HouseholdMember``), damit nichts überschrieben wird."""

    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    class Kind(models.TextChoices):
        FAMILY = "family", gettext_lazy("Familie/Haushalt")
        COMPANY = "company", gettext_lazy("Firma")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    kind = models.CharField("Art", max_length=10, choices=Kind.choices, default=Kind.FAMILY)
    name = EncryptedCharField("Name", max_length=200)
    note = EncryptedCharField("Notiz", max_length=500, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Haushalt"
        verbose_name_plural = "Haushalte"
        ordering = ["pk"]

    def __str__(self) -> str:
        return f"Haushalt {self.pk}"


class HouseholdMember(models.Model):
    """Zugehörigkeit einer Mitgliedschaft zu einem Haushalt, mit Zeitraum.

    Eine Mitgliedschaft gehört gleichzeitig zu höchstens einem Familienhaushalt und
    höchstens einer Firma (Fachfrage FH-3); ``kind`` ist dafür aus dem Haushalt kopiert."""

    class Role(models.TextChoices):
        ADULT = "adult", gettext_lazy("Erwachsener")
        CHILD = "child", gettext_lazy("Kind")
        NONE = "", gettext_lazy("ohne Angabe")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    household = models.ForeignKey(Household, on_delete=models.CASCADE, related_name="members")
    membership = models.ForeignKey(
        Membership, on_delete=models.CASCADE, related_name="household_links"
    )
    kind = models.CharField(max_length=10, choices=Household.Kind.choices)
    role = models.CharField(
        "Rolle im Haushalt", max_length=10, choices=Role.choices, blank=True, default=""
    )
    valid_from = models.DateField("seit")
    valid_until = models.DateField("bis", null=True, blank=True)
    # Beitrag läuft über die Rechnung an den Zahler des Haushalts bzw. der Firma (H2);
    # gilt für den Zeitraum dieser Zugehörigkeit (Fachfrage FH-4: nur ausdrücklich)
    pays_via = models.BooleanField("Beitrag über den Haushalt", default=False, db_default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Haushaltsmitglied"
        verbose_name_plural = "Haushaltsmitglieder"
        ordering = ["valid_from", "pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["membership", "kind"],
                condition=Q(valid_until__isnull=True),
                name="ein_offener_haushalt_je_art",
            ),
            models.UniqueConstraint(
                fields=["membership"],
                condition=Q(valid_until__isnull=True, pays_via=True),
                name="beitrag_ueber_einen_haushalt",
            ),
            models.CheckConstraint(
                condition=Q(valid_until__isnull=True) | Q(valid_until__gte=models.F("valid_from")),
                name="haushalt_bis_nach_seit",
            ),
        ]

    def __str__(self) -> str:
        return f"Haushaltsmitglied {self.pk}"

    def current(self, on: datetime.date | None = None) -> bool:
        on = on or today()
        return self.valid_from <= on and (self.valid_until is None or self.valid_until >= on)


class HonoraryTitle(models.Model):
    """Ehrung eines Vereins oder Dachverbands (z. B. Ehrenmitglied, Ehrenmajor),
    optional mit Beitragsanpassung. Vergeben wird er am Mitglied mit Von-/Bis-Datum.

    Ehrungen eines Vereins ändern den Vereinsbeitrag, Ehrungen eines Dachverbands den
    Verbandsbeitrag, den der Verein für das Mitglied zahlt."""

    class FeeMode(models.TextChoices):
        NONE = "none", gettext_lazy("keine Beitragsänderung")
        FREE = "free", gettext_lazy("beitragsfrei")
        AMOUNT = "amount", gettext_lazy("fester Jahresbeitrag")
        DISCOUNT = "discount", gettext_lazy("Abschlag in Prozent")

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="honorary_titles"
    )
    name = models.CharField("Bezeichnung", max_length=100)
    # Mehrzahl als Überschrift auf der Webseite bei mehreren Trägern (leer: abgeleitet)
    name_plural = models.CharField("Mehrzahl", max_length=100, blank=True)
    fee_mode = models.CharField(
        "Beitrag", max_length=10, choices=FeeMode.choices, default=FeeMode.NONE
    )
    fee_amount = models.DecimalField(
        "fester Jahresbeitrag", max_digits=10, decimal_places=2, null=True, blank=True
    )
    fee_discount_percent = models.DecimalField(
        "Abschlag in Prozent", max_digits=5, decimal_places=2, null=True, blank=True
    )
    is_archived = models.BooleanField("nicht mehr verwendet", default=False)
    sort_order = models.PositiveSmallIntegerField("Reihenfolge", default=0)
    # Inhaber erscheinen auf der Webseite (z. B. Ehrenmitglieder), solange sie
    # nicht widersprochen haben
    is_public = models.BooleanField("auf der Webseite zeigen", default=False)
    # Nur das Jahr der Verleihung statt Zeitraum von–bis (Ralf 2026-10-31);
    # gespeichert als 1.1. des Jahres ohne Ende
    year_only = models.BooleanField("nur Jahr der Verleihung", default=False, db_default=False)

    class Meta:
        verbose_name = "Ehrung"
        verbose_name_plural = "Ehrungen"
        ordering = ["sort_order", "name"]
        constraints = [
            models.UniqueConstraint(
                fields=["organization", "name"], name="ehrentitel_je_organisation"
            )
        ]

    def __str__(self) -> str:
        return self.name

    def save(self, *args, **kwargs):
        from access.reorder import append_if_new

        append_if_new(
            self, "sort_order", HonoraryTitle.objects.filter(organization_id=self.organization_id)
        )
        super().save(*args, **kwargs)

    @property
    def plural(self) -> str:
        from core.plural import guess_plural

        return self.name_plural.strip() or guess_plural(self.name)

    def fee_text(self) -> str:
        if self.fee_mode == self.FeeMode.FREE:
            return "beitragsfrei"
        if self.fee_mode == self.FeeMode.AMOUNT and self.fee_amount is not None:
            return f"{self.fee_amount:.2f} € im Jahr".replace(".", ",")
        if self.fee_mode == self.FeeMode.DISCOUNT and self.fee_discount_percent is not None:
            return f"{self.fee_discount_percent.normalize():f} % Abschlag".replace(".", ",")
        return ""


class HonoraryTitleAward(Versioned):
    """Verliehene Ehrung mit Zeitraum (Verlauf bleibt erhalten).

    ``organization`` ist die verleihende Organisation (Verein oder Dachverband).
    Die Ehrung hängt an der Person: Ein Verein verleiht nur an eigene Mitglieder,
    ein Dachverband an Mitglieder seiner Vereine. Vereine sehen die Ehrungen des
    Dachverbands ihrer Mitglieder.
    """

    # Fassung zählt nur hoch: nicht protokollieren, nicht zurückspielen (core/versioning.py)
    derived_fields = ("version",)

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    person = models.ForeignKey(Person, on_delete=models.CASCADE, related_name="honorary_titles")
    title = models.ForeignKey(HonoraryTitle, on_delete=models.PROTECT, related_name="awards")
    valid_from = models.DateField("von")
    valid_until = models.DateField("bis", null=True, blank=True)
    note = models.CharField("Bemerkung", max_length=200, blank=True)
    # Besonderer Titel dieses Trägers (#518), z. B. „Ehrenhauptmann“ bei der Ehrung
    # „Ehrenmitglied“; die Webseite zeigt ihn statt des Namens der Ehrung
    display_title = models.CharField("Titel", max_length=100, blank=True, default="", db_default="")

    class Meta:
        verbose_name = "Ehrung (Verleihung)"
        verbose_name_plural = "Ehrungen (Verleihungen)"
        ordering = ["valid_from"]
        indexes = [models.Index(fields=["organization", "person"])]

    def __str__(self) -> str:
        return f"{self.title}"


def overlaps(a_from, a_until, b_from, b_until) -> bool:
    """Überschneiden sich zwei Zeiträume (offenes Ende = unbegrenzt)?"""
    a_end = a_until or datetime.date.max
    b_end = b_until or datetime.date.max
    return a_from <= b_end and b_from <= a_end


class TransferRequest(models.Model):
    """Wechselanfrage: neuer Verein möchte eine Person aktiv aufnehmen, die im
    alten Verein noch aktiv ist. Der alte Verein bestätigt Austritt oder Wechsel
    zu einer nicht aktiven Art – danach wird die Aufnahme aktiv gespeichert."""

    class Status(models.TextChoices):
        PENDING = "pending", gettext_lazy("offen")
        ACCEPTED = "accepted", gettext_lazy("bestätigt")
        REJECTED = "rejected", gettext_lazy("abgelehnt")
        CANCELLED = "cancelled", gettext_lazy("zurückgezogen")

    class Decision(models.TextChoices):
        EXIT = "exit", gettext_lazy("Austritt im alten Verein")
        CHANGE_TYPE = "change_type", gettext_lazy("Wechsel zu nicht aktiver Art")

    scope = models.ForeignKey(
        "organizations.Organization", on_delete=models.PROTECT, related_name="+"
    )
    person = models.ForeignKey(Person, on_delete=models.CASCADE, related_name="transfers")
    from_org = models.ForeignKey(
        "organizations.Organization",
        verbose_name="bisheriger Verein",
        on_delete=models.CASCADE,
        related_name="transfers_out",
    )
    to_org = models.ForeignKey(
        "organizations.Organization",
        verbose_name="neuer Verein",
        on_delete=models.CASCADE,
        related_name="transfers_in",
    )
    member_type = models.ForeignKey(
        MemberType,
        verbose_name="gewünschte Mitgliedsart",
        on_delete=models.PROTECT,
        related_name="+",
    )
    # Name der Art gespeichert, weil der alte Verein die Arten des neuen nicht sieht (RLS)
    member_type_name = models.CharField("Mitgliedsart (Name)", max_length=100, blank=True)
    entry_date = models.DateField("Eintritt im neuen Verein")
    # Aufnahmedaten des neuen Vereins (Kontakt, Abteilungen, Vereinsnummer)
    admission = EncryptedJSONField(default=dict, blank=True)
    message = models.CharField("Nachricht", max_length=500, blank=True)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)
    decision = models.CharField(max_length=20, choices=Decision.choices, blank=True)
    response = models.CharField("Antwort", max_length=500, blank=True)
    created_by = models.ForeignKey(
        "accounts.User", on_delete=models.SET_NULL, null=True, related_name="+"
    )
    decided_by = models.ForeignKey(
        "accounts.User", on_delete=models.SET_NULL, null=True, blank=True, related_name="+"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    decided_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        verbose_name = "Wechselanfrage"
        verbose_name_plural = "Wechselanfragen"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.person}: {self.from_org} → {self.to_org}"


from .photo_models import MemberPhoto, PhotoUploadLink  # noqa: E402, F401
