"""Inventar und ausdrückliche Verknüpfungen; keine impliziten Objektfreigaben."""

import uuid

from django.conf import settings
from django.db import models
from django.db.models import Q
from django.utils.translation import gettext_lazy as _

from core.encfields import EncryptedCharField, EncryptedJSONField, EncryptedTextField
from core.privatefiles import PrivateFileField, private_storage


def photo_path(instance, filename):
    return f"materials/{instance.organization_id}/{uuid.uuid4().hex}.jpg"


class Scoped(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    department = models.ForeignKey(
        "organizations.Department",
        null=True,
        blank=True,
        on_delete=models.CASCADE,
        related_name="+",
    )

    class Meta:
        abstract = True

    def __str__(self):
        return f"{self._meta.model_name} {self.pk}"


# Arten von Infrastruktur (konzepte/infrastruktur.md 3.1)
FACILITY_TYPES = [
    ("building", _("Gebäude oder Vereinsheim")),
    ("room", _("Raum")),
    ("range", _("Schießstand")),
    ("ground", _("Platz oder Gelände")),
    ("storage", _("Lager")),
    ("other", _("Sonstiges")),
]
OWNERSHIP = [
    ("own", _("Eigentum")),
    ("lease", _("Pacht oder Miete")),
    ("third_party", _("Nutzungsrecht bei Dritten")),
]


class MaterialItem(Scoped):
    """Ein Teil des Bestands: bewegliches Material oder ortsfeste Infrastruktur.

    Infrastruktur (``kind="facility"``) teilt Foto, Verknüpfungen, Verlauf und Papierkorb
    mit dem Material, hat aber ein eigenes Modul und eigene Rechte. Liegt eine Infrastruktur
    in einer anderen (``location_kind="facility"``), ist sie deren Bereich (Saal, Stand).
    """

    kind = models.CharField(
        max_length=10,
        default="material",
        db_default="material",
        choices=[("material", _("Material")), ("facility", _("Infrastruktur"))],
    )
    title = EncryptedCharField(_("Bezeichnung"), max_length=200)
    description = EncryptedTextField(_("Kurzbeschreibung"))
    purpose = EncryptedTextField(_("Verwendungszweck"), blank=True)
    location_kind = models.CharField(
        max_length=10,
        choices=[
            ("member", _("Mitglied")),
            ("address", _("Adresse")),
            ("facility", _("Infrastruktur")),
            ("unknown", _("Zu klären")),
        ],
    )
    # Standort „In einer Infrastruktur“; bei Infrastruktur: Bereich von …
    facility = models.ForeignKey(
        "self",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="contents",
    )
    # Gehört zu einer Infrastruktur, z. B. ein Schlüssel zum Schützenhaus
    belongs_to = models.ForeignKey(
        "self",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="accessories",
    )
    member = models.ForeignKey(
        "members.Membership",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="materials",
    )
    address = EncryptedJSONField(default=dict, blank=True)
    location_note = EncryptedCharField(max_length=300, blank=True)
    condition = models.CharField(
        max_length=15,
        default="ready",
        choices=[
            ("ready", _("Einsatzbereit")),
            ("limited", _("Eingeschränkt nutzbar")),
            ("defective", _("Defekt")),
            ("retired", _("Ausgesondert")),
        ],
    )
    condition_note = EncryptedCharField(max_length=500, blank=True)
    # Nur Infrastruktur
    facility_type = models.CharField(max_length=10, blank=True, choices=FACILITY_TYPES)
    ownership = models.CharField(max_length=12, blank=True, choices=OWNERSHIP)
    capacity = models.PositiveIntegerField(null=True, blank=True)
    # Schießstand: [{"facility": "lg10", "count": 10}] (Schlüssel aus competitions.targets)
    lanes = models.JSONField(default=list, blank=True)
    access_note = EncryptedCharField(max_length=500, blank=True)
    # Gespeicherter Ort dieser Anlage (Einstellungen › Orte): Termine an diesem Ort, Belegung
    # und Heimspielstätte meinen denselben Ort. Anschrift und Anfahrt pflegt der Ort.
    place = models.ForeignKey(
        "places.Place",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="facilities",
    )
    # Buchungskalender (bookings): {"enabled", "approval", "buffer_before", "buffer_after",
    # "horizon_days", "website"}; leer = kein Buchungskalender
    booking_rules = models.JSONField(default=dict, blank=True)
    # Ausstattung zur Ausgabe an Mitglieder (Uniform, Trikot, Instrument; Prüfung der
    # Modularisierung 08.12.2026, F4): Größe oder Ausführung und nächste Wartung
    size = models.CharField(max_length=100, blank=True, default="", db_default="")
    maintenance_due = models.DateField(null=True, blank=True)
    version = models.PositiveIntegerField(default=1)
    deleted_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["pk"]
        indexes = [models.Index(fields=["organization", "department", "deleted_at"])]
        constraints = [
            models.CheckConstraint(
                condition=Q(location_kind="member") | Q(member__isnull=True),
                name="material_member_only_at_member",
            ),
            models.CheckConstraint(
                condition=Q(location_kind="facility") | Q(facility__isnull=True),
                name="material_facility_only_at_facility",
            ),
            models.CheckConstraint(
                condition=Q(kind="facility") | Q(lanes=[], facility_type="", capacity=None),
                name="material_facility_fields",
            ),
            models.CheckConstraint(
                condition=Q(kind="facility") | Q(place__isnull=True),
                name="material_place_only_facility",
            ),
        ]

    def __str__(self):
        return self.inventory_number if self.pk else str(_("Material"))

    @property
    def inventory_number(self):
        return f"{'INF' if self.kind == 'facility' else 'MAT'}-{self.pk:06d}"


class MaterialEventLink(Scoped):
    item = models.ForeignKey(MaterialItem, on_delete=models.CASCADE, related_name="event_links")
    event = models.ForeignKey("events.Event", null=True, on_delete=models.SET_NULL)
    kind = models.CharField(
        max_length=12,
        choices=[
            ("event", _("Einzeltermin")),
            ("series", _("Ganze Reihe")),
            ("occurrence", _("Nur dieser Termin")),
            ("exclude", _("Diesen Termin ausschließen")),
        ],
    )
    original_start = models.DateTimeField(null=True, blank=True)
    valid_from = models.DateField(null=True, blank=True)
    valid_until = models.DateField(null=True, blank=True)
    note = EncryptedCharField(max_length=300, blank=True)
    # Die Regel beim Zuordnen: Regeländerungen erfordern eine ausdrückliche Bestätigung.
    rule = models.JSONField(default=dict)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["item", "event", "kind", "original_start"],
                condition=Q(event__isnull=False),
                nulls_distinct=False,
                name="material_event_unique",
            ),
            models.CheckConstraint(
                condition=Q(valid_until__isnull=True)
                | Q(valid_from__isnull=True)
                | Q(valid_until__gte=models.F("valid_from")),
                name="material_event_dates",
            ),
        ]


class MaterialTodoLink(Scoped):
    item = models.ForeignKey(MaterialItem, on_delete=models.CASCADE, related_name="todo_links")
    todo = models.ForeignKey("todos.Todo", on_delete=models.CASCADE)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["item", "todo"], name="material_todo_unique")
        ]


class MaterialDocumentLink(Scoped):
    item = models.ForeignKey(MaterialItem, on_delete=models.CASCADE, related_name="document_links")
    document = models.ForeignKey("documents.Document", on_delete=models.CASCADE)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["item", "document"], name="material_doc_unique")
        ]


class MaterialPhoto(Scoped):
    item = models.ForeignKey(MaterialItem, on_delete=models.CASCADE, related_name="photos")
    file = PrivateFileField(storage=private_storage, upload_to=photo_path)
    size = models.PositiveIntegerField(default=0)
    deleted_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["item"], condition=Q(deleted_at__isnull=True), name="material_one_photo"
            )
        ]


class MaterialRevision(Scoped):
    item = models.ForeignKey(MaterialItem, on_delete=models.CASCADE, related_name="revisions")
    actor = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.SET_NULL)
    created_at = models.DateTimeField(auto_now_add=True)
    version = models.PositiveIntegerField()
    action = models.CharField(max_length=20)
    # Private Verweise erscheinen nie im allgemeinen Änderungsprotokoll.
    data = EncryptedJSONField(default=dict)

    class Meta:
        ordering = ["-pk"]


CONDITIONS = ["ready", "limited", "defective", "retired"]


class MaterialLoan(Scoped):
    """Ausgabe an ein Mitglied oder einen Gast mit Rückgabefrist (vorher Musikausstattung).

    Der Ort des Materials wechselt beim Ausgeben zum Mitglied; ``location_before`` merkt den
    alten Ort für die Rücknahme. Gäste ohne Mitgliedschaft stehen nur mit Namen hier.
    """

    item = models.ForeignKey(MaterialItem, on_delete=models.CASCADE, related_name="loans")
    member = models.ForeignKey(
        "members.Membership",
        null=True,
        blank=True,
        on_delete=models.PROTECT,
        related_name="material_loans",
    )
    borrower_name = EncryptedCharField(max_length=200, blank=True, strict=True)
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
        ordering = ["-pk"]
        constraints = [
            models.UniqueConstraint(
                fields=["item"],
                condition=Q(returned_at__isnull=True),
                name="material_one_open_loan",
            )
        ]

    def __str__(self):
        return f"Ausgabe {self.pk}"


class MaterialMaintenance(Scoped):
    """Wartung mit Zustand und nächster Fälligkeit (vorher Musikausstattung)."""

    item = models.ForeignKey(MaterialItem, on_delete=models.CASCADE, related_name="maintenance")
    date = models.DateField()
    next_due = models.DateField(null=True, blank=True)
    condition = models.CharField(max_length=15)
    note = EncryptedCharField(max_length=1000, blank=True, strict=True)
    actor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-date", "-pk"]

    def __str__(self):
        return f"Wartung {self.pk}"
