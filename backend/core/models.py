import uuid

from django.conf import settings
from django.db import models
from django.utils import timezone
from django.utils.translation import gettext_lazy


class DataKey(models.Model):
    """Datenschlüssel eines Vereins, verpackt von der Schlüsselquelle (core.crypto).

    Ohne RLS: Die Zeile ist ohne Hauptschlüssel wertlos, und Systemaufgaben müssen
    Dateien aller Vereine lesen können. Wird der Verein gelöscht, fällt die Zeile mit
    weg; seine verschlüsselten Daten sind dann nicht mehr lesbar (Krypto-Schreddern).
    """

    organization = models.ForeignKey(
        "organizations.Organization", on_delete=models.CASCADE, related_name="+"
    )
    # Bestehende Schlüssel bleiben aktiv; auch Inserts älterer Fassungen erhalten
    # den DB-Default. Weitere Generationen legt diese Vorbereitung noch nicht an.
    is_active = models.BooleanField(default=True, db_default=True)
    # "<Quelle>:<Version>:<Daten>", z. B. "file:1:…"
    wrapped = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    rewrapped_at = models.DateTimeField(null=True, blank=True)
    retired_at = models.DateTimeField(null=True, blank=True)
    retirement_reference = models.CharField(max_length=100, default="", db_default="")
    retirement_checksum = models.CharField(max_length=64, default="", db_default="")

    class Meta:
        verbose_name = "Datenschlüssel"
        verbose_name_plural = "Datenschlüssel"
        constraints = [
            models.UniqueConstraint(
                fields=["organization"],
                condition=models.Q(is_active=True),
                name="core_datakey_ein_aktiver",
            ),
            models.CheckConstraint(
                condition=(
                    models.Q(
                        retired_at__isnull=True, retirement_reference="", retirement_checksum=""
                    )
                    | (
                        models.Q(retired_at__isnull=False, is_active=False, wrapped="")
                        & ~models.Q(retirement_reference="")
                        & ~models.Q(retirement_checksum="")
                    )
                ),
                name="core_datakey_ausmusterung",
            ),
        ]

    def __str__(self) -> str:
        return f"Datenschlüssel {self.pk} ({self.organization_id})"


class DataKeyRotation(models.Model):
    """Wiederaufnehmbarer Betriebsauftrag; enthält nur Kennungen, keine Nutzdaten.

    Wie DataKey ohne RLS: Der Verwaltungsbefehl arbeitet über Organisationsgrenzen
    hinweg und muss auch falsch zugeordnete Schlüsselverweise erkennen können.
    """

    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE)
    target_key = models.OneToOneField(DataKey, on_delete=models.RESTRICT, related_name="+")
    source_key_ids = models.JSONField(default=list)
    token = models.UUIDField(default=uuid.uuid4, unique=True, editable=False)
    phase = models.CharField(max_length=20, default="database")
    started_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["organization"],
                condition=models.Q(completed_at__isnull=True),
                name="core_ein_offener_schluesselwechsel",
            ),
        ]

    def __str__(self):
        return f"Schlüsselwechsel {self.pk} ({self.organization_id})"


class QuarantinedFile(models.Model):
    """Gespeicherte Datei, die noch nicht auf Viren geprüft ist oder einen Fund hat.

    Solange es die Zeile gibt, liefert HUBIplan die Datei nicht aus und gibt sie nicht weiter
    (``core.virenscan.ensure_released``/``release_ok``). Die Nachprüfung im Dienst „beat“
    löscht die Zeile nach einer sauberen Prüfung. Ohne RLS wie DataKey: enthält nur den
    Speichernamen, die Nachprüfung läuft über alle Vereine; ``org_id`` nur zur Auskunft.
    """

    class Status(models.TextChoices):
        PENDING = "pending", gettext_lazy("wartet auf Prüfung")
        INFECTED = "infected", gettext_lazy("Schadsoftware gefunden")

    name = models.CharField(max_length=500, unique=True)
    org_id = models.BigIntegerField(null=True, blank=True)
    label = models.CharField(max_length=200, blank=True, default="")
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)
    signature = models.CharField(max_length=200, blank=True, default="")
    attempts = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    checked_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        verbose_name = "Datei in Quarantäne"
        verbose_name_plural = "Dateien in Quarantäne"
        indexes = [models.Index(fields=["status", "checked_at"], name="core_quarantaene_status")]

    def __str__(self) -> str:
        return self.label or self.name


class JobRun(models.Model):
    """Letzter Lauf eines Jobs aus dem Zeitplan von "beat" (Gesamtaudit 15.11., PF-01).

    Ohne diese Aufzeichnung fiel nicht auf, dass tägliche Jobs (Löschfrist, Bereinigungen,
    Kettenprüfung) nach häufigem Ausrollen nie liefen. Eine Zeile je Eintrag im Zeitplan;
    ohne Personenbezug und ohne RLS (Systemaufgabe über alle Vereine).
    """

    name = models.CharField(max_length=100, unique=True)
    task = models.CharField(max_length=200, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)
    last_started_at = models.DateTimeField(null=True, blank=True)
    last_success_at = models.DateTimeField(null=True, blank=True)
    last_failure_at = models.DateTimeField(null=True, blank=True)
    last_error = models.CharField(max_length=500, blank=True, default="")

    class Meta:
        verbose_name = "Joblauf"
        verbose_name_plural = "Jobläufe"

    def __str__(self) -> str:
        return self.name


class RequestKey(models.Model):
    """Schlüssel einer schon ausgeführten Anfrage (gegen doppeltes Absenden).

    Der Browser schickt bei Zahlungen und Aufnahmen einen Schlüssel je Formular mit.
    Kommt dieselbe Anfrage erneut (Doppelklick, Wiederholung nach Netzfehler), liefert
    der Server das Ergebnis der ersten aus, statt noch einmal zu buchen.
    """

    key = models.UUIDField(primary_key=True)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="+")
    scope = models.CharField(max_length=50)
    # Prüfsumme der Angaben: derselbe Schlüssel mit anderen Angaben ist ein Konflikt
    fingerprint = models.CharField(max_length=64, blank=True, default="")
    result = models.JSONField(default=dict)
    created_at = models.DateTimeField(default=timezone.now, db_index=True)

    class Meta:
        verbose_name = "Anfrageschlüssel"
        verbose_name_plural = "Anfrageschlüssel"
        # Tabelle aus der Zeit im Bereich ``changes`` (Umzug ohne Datenänderung)
        db_table = "changes_requestkey"

    def __str__(self) -> str:
        return f"{self.scope} {self.key}"
