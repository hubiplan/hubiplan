"""Auskunft für ein einzelnes Mitglied (Art. 15 DSGVO, Gesamtaudit 31.10.b, Frage 7).

Ein ZIP nur mit den Daten dieser Person in diesem Verein: Akte, Zusatzfelder, Rechnungen
(mit PDF), Lastschriftmandate, Zuwendungen, versandte Mails, Zugang und Geräte der App,
Rückmeldungen zu Terminen, Verbund-Empfänger und das Änderungsprotokoll. Daten anderer
Personen (z. B. wer etwas geändert hat) stehen nicht darin.
"""

from __future__ import annotations

import io
import json
import zipfile
from collections.abc import Callable
from dataclasses import dataclass

from django.core.serializers.json import DjangoJSONEncoder
from django.db import models
from django.db.models import Q
from django.utils import timezone

from core.tenancy import rls_bypass
from core.versioning import Versioned

from .models import Membership

README = """Auskunft über gespeicherte Daten (Art. 15 DSGVO)

Person: {name}
Verein: {org}
Erstellt: {when}

Inhalt
- akte.json: Stammdaten, Kontaktdaten, Mitgliedschaftszeiten, Mitgliedsarten, Zugehörigkeit zu
  Untereinheiten, Ämter, Ehrungen, Verbandsmeldung; bei Organisationen deren
  Ansprechpartner, bei Personen die Organisationen, für die sie Ansprechpartner sind
- zusatzfelder.json: vom Verein festgelegte zusätzliche Angaben
- rechnungen.json / rechnungen.pdf: Rechnungen an die Person mit Zahlungen; aus
  Sammelrechnungen an andere nur die eigenen Posten mit Nummer, Datum und Empfänger
- mandate.json: SEPA-Lastschriftmandate
- zuwendungen.json: Spenden und Zuwendungen
- mails.json: E-Mails, die der Verein über HUBIplan an die Person geschickt hat; Mails an
  Erziehungsberechtigte nur, wenn deren Adresse im Verein sonst niemandem gehört (etwa nicht,
  wenn der Elternteil selbst Mitglied ist oder mehrere Kinder im Verein hat)
- zugang.json: Mitgliederzugang, Anmeldekonto und verbundene Geräte der App
- konto.json: Anmeldekonten der Person: E-Mail-Adressen, Sprache, Zwei-Faktor-Verfahren und
  Passkeys (nur Art, Name und Zeiten, nie Schlüssel), Geräte mit Benachrichtigungsdienst,
  Nextcloud-Konten, verbundene KI-Assistenten, Anmeldungen über andere Instanzen, gespeicherte
  Unterschrift, Briefbogen-Auswahl, eigene Aufgaben und Erinnerungseinstellungen dieses Vereins
- termine.json: Zu- und Absagen zu Terminen
- qualifikationen.json: Qualifikationen und Nachweise mit Gültigkeit (bei Einsichtsvermerken wie
  dem Führungszeugnis nur das Datum der Einsicht, nie der Inhalt)
- beitragsnachweise.json: Ermäßigungen mit Nachweis, eingereichte Nachweise mit Prüfung und
  Vorprüfung, verschickte Erinnerungen und persönliche Links (Dateien nur, solange noch nicht
  entschieden ist; danach gibt es sie nicht mehr)
- verbund.json: Meldungen an andere HUBIplan-Instanzen (z. B. Dachverband)
- antrag.json / antrag-*.pdf: Online-Mitgliedsantrag mit Einwilligungen und Verlauf
- aenderungswuensche.json, kuendigungen.json: Wünsche aus dem Mitgliederbereich
- einwilligungen.json: Einwilligungen zur Veröffentlichung (Webseite, Fotos)
- ausweise.json, fotolinks.json: Mitgliedsausweise und Links zum Hochladen eines Fotos
- kasse.json: Buchungen, Quittungen und Zuwendungsbestätigungen zur Person
- zahler.json, geschaeftspartner.json: Zahler eines Haushalts oder einer Firma, Geschäftspartner
- rundschreiben.json: Rundschreiben und Briefe an die Person
- wettbewerbe.json, meldungen.json, wuerden.json: Starts, Auszeichnungen, Meldungen, Würden
- musik.json, material.json: Besetzung in der Musik, überlassenes Material
- wechsel.json: Vereinswechsel
- protokoll.json: Änderungen an den Daten der Person (ohne Namen der Bearbeitenden)
- foto.*: hinterlegtes Mitgliederfoto (falls vorhanden); foto-wartet-*: noch nicht
  freigegebene Fotos; wuerde-*: Fotos von Würden, auf denen die Person genannt ist
- persönliche Aufgaben: nur Stand und Daten (konto.json); den Inhalt exportiert die Person
  selbst unter „Mein Konto“ › Profil (eigene Aufgaben)

Zwecke: Mitgliederverwaltung, Beiträge und Kasse, Information der Mitglieder, Termine.
Empfänger: Vorstand und berechtigte Personen des Vereins; Meldungen an den Dachverband nur,
soweit die Mitgliedsart dafür vorgesehen ist. Rechnungen und Buchungen werden wegen der
steuerlichen Aufbewahrungsfrist aufbewahrt.
"""

# Felder, die nie in eine Auskunft gehören (Prüfsummen, Schlüssel, interne Verweise)
SECRET = {
    "token_hash",
    "previous_token_hash",
    "retired_hashes",
    "admin_token_hash",
    "token",
    "wallet_passes",
    "fingerprint",
    "pdf_sha256",
    "cancel_sha256",
    "old_token_hash",
    "access_hash",
    "refresh_hash",
    "previous_refresh_hash",
    "push_endpoint",
    "push_p256dh",
    "push_auth",
    "checksums",
}

# Wer etwas angelegt, bearbeitet oder entschieden hat, sind Daten anderer Personen
STAFF = frozenset(
    {
        "created_by",
        "decided_by",
        "user",
        "recorded_by",
        "issued_by",
        "cancelled_by",
        "finalized_by",
        "treasurer_user",
        "treasurer_name",
        "treasurer_signature",
        "signer_name",
        "liaison",
    }
)


def row(obj, exclude: set[str] | frozenset = frozenset()) -> dict:
    data = {}
    for field in obj._meta.concrete_fields:
        if field.name in exclude or field.name in SECRET:
            continue
        # Technischer Zähler gegen gleichzeitiges Bearbeiten, keine Angabe zur Person
        if field.name == "version" and isinstance(obj, Versioned):
            continue
        if isinstance(field, models.FileField | models.BinaryField):
            continue
        if isinstance(field, models.ForeignKey):
            data[field.attname] = getattr(obj, field.attname)
            continue
        data[field.name] = field.value_from_object(obj)
    return data


def rows(queryset, exclude: set[str] | frozenset = frozenset()) -> list[dict]:
    """Zeilen eines Bestands ohne Verweise auf den Verein, die Person selbst und Bearbeiter."""
    skip = STAFF | {"organization", "membership", "person"} | set(exclude)
    return [row(obj, skip) for obj in queryset]


def dump(value) -> str:
    return json.dumps(value, cls=DjangoJSONEncoder, ensure_ascii=False, indent=2)


def _org_ids(org) -> list[int]:
    """Verein und alle Einheiten darunter (Mails und Protokoll der Untereinheiten)."""
    from organizations.models import Organization

    ids, level = [org.pk], [org.pk]
    while level:
        level = list(Organization.objects.filter(parent_id__in=level).values_list("pk", flat=True))
        ids += level
    return ids


@dataclass(frozen=True)
class Anfrage:
    """Wessen Daten gesucht sind: die Mitgliedschaft im Verein samt allen Einheiten darunter."""

    membership: Membership
    org: object
    org_ids: list[int]

    @property
    def person(self):
        return self.membership.person

    @property
    def mine(self) -> dict:
        return {"membership": self.membership}


# Teile der Auskunft aus den Fachmodulen: Jedes meldet in seiner ``apps.py`` an, was es zur
# Person speichert. ``teil(anfrage)`` liefert Dateien für das ZIP (Name → Inhalt).
# ``tests/test_schicht_anmeldungen.py`` hält fest, dass keiner fehlt.
_parts: dict[str, Callable[[Anfrage], dict[str, str | bytes]]] = {}


def register_part(name: str, part: Callable[[Anfrage], dict[str, str | bytes]]) -> None:
    _parts[name] = part


def parts(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    for part in _parts.values():
        files.update(part(anfrage))
    return files


# Angaben zum Konto aus anderen Bereichen: Sie melden in ihrer ``apps.py`` an, was sie zum
# Konto speichern; ``part(user, org_ids)`` läuft ohne Zeilenschutz und grenzt selbst auf Konto
# und Einheiten ein.
_account_parts: dict = {}


def register_account_part(name: str, part) -> None:
    _account_parts[name] = part


# Anmeldekonten am Mitgliederzugang (``memberaccess`` meldet an): ``own(membership)`` die
# Konten dieser Mitgliedschaft, ``others(membership, org_ids)`` die Konten aller anderen
# Mitgliedschaften in den Einheiten.
_logins: dict[str, Callable] = {}


def register_logins(own: Callable, others: Callable) -> None:
    _logins["own"] = own
    _logins["others"] = others


def _emails(membership: Membership, org) -> set[str]:
    from members.models import ContactDetails

    found = set()
    for c in ContactDetails.objects.filter(person=membership.person):
        if c.email:
            found.add(c.email.lower())
    for user in _logins["own"](membership):
        if user.email:
            found.add(user.email.lower())
    # Mails, die für das Kind an die Erziehungsberechtigten gingen (Gesamtaudit 15.11., PF-20).
    # Eine Mail kennt nur ihre Empfänger, nicht die Person, um die es geht. Die Adresse eines
    # Erziehungsberechtigten zählt daher nur, wenn sie im Verein samt Untereinheiten sonst
    # niemandem gehört; sonst kämen eigene Mails des Elternteils oder Mails zu Geschwistern in
    # die Auskunft des Kindes.
    from members.models import ContactPerson

    guardians = {
        c.email.lower()
        for c in ContactPerson.objects.filter(membership=membership, is_guardian=True)
        if c.email
    }
    guardians -= found
    if guardians:
        guardians -= _addresses_of_others(membership, _org_ids(org))
    return found | guardians


def _addresses_of_others(membership: Membership, org_ids: list[int]) -> set[str]:
    """E-Mail-Adressen anderer Personen, Zugänge und Ansprechpartner im Verein (samt
    Untereinheiten). Die Adressen sind verschlüsselt und lassen sich nicht abfragen; daher
    werden sie gelesen und verglichen."""
    from access.models import RoleAssignment
    from members.models import ContactDetails, ContactPerson

    others = set()
    for c in ContactDetails.objects.filter(
        person__memberships__organization_id__in=org_ids
    ).exclude(person_id=membership.person_id):
        if c.email:
            others.add(c.email.lower())
    for c in ContactPerson.objects.filter(organization_id__in=org_ids).exclude(
        membership=membership
    ):
        if c.email:
            others.add(c.email.lower())
    for user in _logins["others"](membership, org_ids):
        if user.email:
            others.add(user.email.lower())
    # Ämter in Untereinheiten sieht der Vorstand des Vereins unter dem Zeilenschutz nicht; ihre
    # Adressen zählten sonst nicht als „andere“ (Gesamtaudit 15.11., AZ-04). Fest auf die
    # Einheiten der Auskunft eingegrenzt.
    with rls_bypass():
        roles = list(
            RoleAssignment.objects.filter(
                organization_id__in=org_ids, user__isnull=False
            ).select_related("user")
        )
    for role in roles:
        if role.user.email:
            others.add(role.user.email.lower())
    return others


def _users(membership: Membership, org_ids: list[int]) -> list:
    """Anmeldekonten der Person: Mitgliederzugang und Ämter in diesem Verein."""
    from django.contrib.auth import get_user_model

    from access.models import RoleAssignment

    ids = {user.pk for user in _logins["own"](membership)}
    # Ämter der Person auch in Untereinheiten (unter dem Zeilenschutz für den Vorstand des
    # Vereins unsichtbar; Gesamtaudit 15.11., AZ-04). Fest auf diese Mitgliedschaft bzw. diese
    # Person in den Einheiten der Auskunft eingegrenzt.
    with rls_bypass():
        ids.update(
            RoleAssignment.objects.filter(
                Q(membership=membership)
                | Q(person_id=membership.person_id, organization_id__in=org_ids),
                user__isnull=False,
            ).values_list("user_id", flat=True)
        )
    return list(get_user_model().objects.filter(pk__in=ids).order_by("pk"))


def _account(user, org_ids: list[int]) -> dict:
    """Alles, was am Anmeldekonto hängt (Gesamtaudit 15.11., PF-02/PF-20).

    Kontoweite Angaben vollständig; was einer Einheit gehört (Nextcloud, KI-Assistenten,
    Aufgaben, Briefbogen) nur aus diesem Verein und seinen Untereinheiten. Schlüssel,
    Prüfsummen und die Push-Adresse (sie erlaubt das Senden an das Gerät) stehen nie darin.
    Persönliche, nicht geteilte Aufgaben nur mit Status und Daten: Ihren Inhalt sieht in
    HUBIplan nur die Person selbst."""
    from allauth.account.models import EmailAddress
    from allauth.mfa.models import Authenticator

    from accounts.models import EmailChange, StoredSignature

    # Diese Tabellen liegen je Konto unter dem Zeilenschutz: Der anfragende Vorstand sähe dort
    # nur seine eigenen Zeilen, und die Auskunft behauptete „nichts vorhanden“ (Gesamtaudit
    # 15.11., AZ-04). Jede Abfrage ist fest auf genau dieses Konto und, wo die Daten einer
    # Einheit gehören, auf die Einheiten der Auskunft (org_ids) eingegrenzt.
    with rls_bypass():
        signature = StoredSignature.objects.filter(user=user).first()
        extra = {name: part(user, org_ids) for name, part in _account_parts.items()}

    return {
        "anmelde_email": user.email,
        "vorname": user.first_name,
        "nachname": user.last_name,
        "angelegt": user.date_joined,
        "letzte_anmeldung": user.last_login,
        "aktiv": user.is_active,
        "sprache": user.language,
        "darstellung": user.color_scheme,
        "email_adressen": [
            {"email": a.email, "bestätigt": a.verified, "haupt": a.primary}
            for a in EmailAddress.objects.filter(user=user)
        ],
        "email_wechsel": rows(EmailChange.objects.filter(user=user)),
        "zwei_faktor": [
            {
                "art": a.type,
                "name": (a.data or {}).get("name", "") if a.type == "webauthn" else "",
                "angelegt": a.created_at,
                "zuletzt_benutzt": a.last_used_at,
            }
            for a in Authenticator.objects.filter(user=user)
        ],
        "gespeicherte_unterschrift": (
            {"vorhanden": True, "geändert": signature.updated_at} if signature else None
        ),
        **extra,
    }


def file_of(name: str, field) -> dict[str, bytes]:
    """Eine gespeicherte Datei für das ZIP (leer, wenn sie fehlt oder nicht lesbar ist)."""
    if not field:
        return {}
    try:
        with field.open("rb") as fh:
            suffix = field.name.rsplit(".", 1)[-1] if "." in field.name else "jpg"
            return {f"{name}.{suffix}": fh.read()}
    except OSError:
        return {}


def build(membership: Membership, org) -> bytes:
    """ZIP mit allen Daten der Person in diesem Verein."""
    from audit.models import AuditEntry
    from customfields.models import FieldValue
    from outbox.models import OutgoingMail
    from qualifications.models import Qualification

    from .models import PhotoUploadLink
    from .serializers import member_detail

    person = membership.person
    org_ids = _org_ids(org)
    anfrage = Anfrage(membership=membership, org=org, org_ids=org_ids)
    files: dict[str, str | bytes] = {}

    akte = member_detail(membership, org)
    for key in ("exit_reasons", "contact_shared", "photo", "other_memberships", "version"):
        akte.pop(key, None)
    files["akte.json"] = dump(akte)

    values = FieldValue.objects.filter(person=person, organization_id__in=org_ids)
    files["zusatzfelder.json"] = dump(
        [
            {"feld": v.definition.label, "wert": v.value, "geändert": v.updated_at}
            for v in values.select_related("definition")
        ]
    )

    emails = _emails(membership, org)
    mails = []
    if emails:
        match = Q()
        for address in emails:
            match |= Q(to__icontains=address)
        for mail in OutgoingMail.objects.filter(match, organization_id__in=org_ids):
            # Nur Mails an diese Person (kein Teiltreffer in einer längeren Adresse)
            # Bei mehreren Empfängern nur die eigenen Adressen nennen
            own = [
                a.strip()
                for a in mail.to.replace(";", ",").split(",")
                if a.strip().lower() in emails
            ]
            if own:
                mails.append(
                    {
                        "an": ", ".join(own),
                        "betreff": mail.subject,
                        "text": mail.body,
                        "anhänge": [a.get("name") for a in mail.attachments or []],
                        "status": mail.get_status_display(),
                        "erstellt": mail.created_at,
                    }
                )
    files["mails.json"] = dump(mails)

    files["konto.json"] = dump([_account(u, org_ids) for u in _users(membership, org_ids)])

    # Verein und Untereinheiten (Gesamtaudit 15.11., PF-20). Qualifikationen einer Untereinheit
    # sieht der Vorstand des Vereins unter dem Zeilenschutz nicht; die Abfrage grenzt selbst auf
    # die Person und die Einheiten ein (AZ-04).
    with rls_bypass():
        quals = list(
            Qualification.objects.filter(
                organization_id__in=org_ids, person_id=membership.person_id
            ).select_related("kind")
        )
    files["qualifikationen.json"] = dump(
        [
            {
                "qualifikation": q.kind.name,
                **row(q, {"kind", "person", "organization", "created_by", "reminded_at"}),
            }
            for q in quals
        ]
    )

    files["fotolinks.json"] = dump(rows(PhotoUploadLink.objects.filter(membership=membership)))

    # Was die Fachmodule zur Person speichern (angemeldet in ihrer ``apps.py``)
    files.update(parts(anfrage))

    entries = AuditEntry.objects.filter(organization_id__in=org_ids, person_id=person.pk)
    files["protokoll.json"] = dump(
        [
            {
                "zeit": e.timestamp,
                "aktion": e.get_action_display(),
                "objekt": e.object_repr,
                "änderungen": e.changes,
            }
            for e in entries.order_by("timestamp")
        ]
    )

    # Alle Fotos: das freigegebene und wartende (Gesamtaudit 15.11., PF-20); Fotos von Würden
    # liefert ``honors``
    photos = list(membership.photos.order_by("-status", "pk"))
    approved = [p for p in photos if p.status == "approved"]
    if approved:
        files.update(file_of("foto", approved[0].image))
    for p in photos:
        if p.status != "approved":
            files.update(
                file_of(f"foto-{p.get_status_display()}-{p.pk}".replace(" ", "-"), p.image)
            )

    files["LIESMICH.txt"] = README.format(
        name=f"{person.first_name} {person.last_name}".strip(),
        org=org.name,
        when=timezone.localtime().strftime("%d.%m.%Y %H:%M"),
    )
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as zf:
        for name, content in files.items():
            zf.writestr(name, content)
    return buffer.getvalue()
