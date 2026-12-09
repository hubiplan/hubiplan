"""Öffentliches Formular: Aufbau für den Browser und Prüfung der Eingaben.

Der Browser holt den Aufbau und schickt den Antrag direkt an HUBIplan (wie das
Kontaktformular der Webseite, Spamschutz aus website/contact.py). Die Webseite selbst
speichert nichts.
"""

from __future__ import annotations

import datetime
import re
from dataclasses import dataclass, field
from decimal import Decimal

from django.core.exceptions import ValidationError as DjangoValidationError
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from access.modules import module_on
from billing import sepa
from billing.company_portal import read_invite
from billing.models import FeeRate
from billing.services import settings_for
from core.i18n import available, normalize
from core.names import clean_person_name, has_link
from customfields.definitions import definitions_for
from customfields.models import clean_value
from feeproofs import admission as proof_admission
from finance import signature as signature_mod
from members.models import Gender, MemberType
from members.serializers import OptionalDateField
from organizations import facts
from organizations.models import Department
from organizations.theme import effective_theme
from statutes.models import StatutePublication, StatuteVersion

from . import services
from .models import ApplicationForm

FIELD_STATES = ("required", "optional", "off")
# „family“: Familienantrag, weitere Personen im selben Antrag (Haushalte H6); an = „optional“
FIELD_KEYS = ("phone", "gender", "birth_date", "unit", "entry_wish", "note", "family")
GUARDIAN_LIMIT = 2
FAMILY_LIMIT = 8


class ChallengeKey:
    """Spamschutz des Kontaktformulars mit eigener Kennung je Formular."""

    def __init__(self, form: ApplicationForm):
        self.public_key = f"join:{form.public_key}"


def _text(value, language: str) -> str:
    if isinstance(value, dict):
        return (value.get(language) or value.get("de") or "").strip()
    return str(value or "").strip()


def sepa_state(form: ApplicationForm) -> tuple[str, dict]:
    """Lastschrift im Formular: eingestellt und beim Verein wirklich möglich."""
    org = form.organization
    if form.sepa == ApplicationForm.Sepa.OFF or not module_on(org, "billing"):
        return "off", {}

    cfg = settings_for(org)
    if not (cfg.sepa_enabled and sepa.creditor_id_valid(cfg.creditor_id)):
        return "off", {}
    reference = gettext("wird bei der Aufnahme vergeben")
    return form.sepa, {
        "creditor_id": cfg.creditor_id,
        "text": sepa.mandate_text(org, cfg.creditor_id, reference),
    }


def yearly_fee(org, member_type) -> Decimal | None:
    if member_type is None or not module_on(org, "billing"):
        return None
    rate = FeeRate.objects.filter(member_type=member_type).first()
    return rate.amount if rate else None


def fee_of(org, member_type) -> str | None:
    amount = yearly_fee(org, member_type)
    return f"{amount:.2f}".replace(".", ",") if amount is not None else None


def statute_docs(org, request=None) -> dict:
    """Öffentliche Satzung und Beitragsordnung mit Fassung (Datum) und Link."""
    from django.urls import reverse

    result = {}
    for kind in ("statute", "fee_rules"):
        pub = StatutePublication.objects.filter(
            organization=org, department__isnull=True, kind=kind, is_public=True
        ).first()
        version = (
            StatuteVersion.objects.filter(organization=org, department__isnull=True, kind=kind)
            .order_by("-valid_from", "-uploaded_at")
            .first()
        )
        if version is None:
            continue
        url = None
        if pub is not None:
            path = reverse("public-statute", args=[pub.public_key])
            url = request.build_absolute_uri(path) if request is not None else path
        result[kind] = {"url": url, "version": version.valid_from.isoformat()}
    return result


def privacy_text(org) -> str:
    return gettext(
        "{org} verarbeitet deine Angaben, um über deinen Mitgliedsantrag zu entscheiden und "
        "die Mitgliedschaft zu führen (Art. 6 Abs. 1 lit. b DSGVO). Die Daten liegen "
        "verschlüsselt in HUBIplan und sind nur für die zuständigen Personen im Verein "
        "sichtbar. Ohne Bestätigung deiner E-Mail-Adresse wird der Antrag nach 48 Stunden "
        "gelöscht, ein abgelehnter oder zurückgezogener Antrag nach der vom Verein "
        "festgelegten Frist."
    ).format(org=org.name)


def confirmations(form: ApplicationForm, request=None) -> list[dict]:
    org = form.organization
    docs = statute_docs(org, request)
    items = []
    if form.confirm_statute and "statute" in docs:
        items.append(
            {
                "key": services.CONFIRM_STATUTE,
                "label": gettext("Ich habe die Satzung gelesen und erkenne sie an."),
                **docs["statute"],
            }
        )
    if form.confirm_fee_rules and "fee_rules" in docs:
        items.append(
            {
                "key": services.CONFIRM_FEE_RULES,
                "label": gettext("Ich habe die Beitragsordnung gelesen und erkenne sie an."),
                **docs["fee_rules"],
            }
        )
    items.append(
        {
            "key": services.CONFIRM_PRIVACY,
            "label": gettext("Ich habe die Datenschutzhinweise gelesen."),
            "text": privacy_text(org),
        }
    )
    return items


def consent_choices(form: ApplicationForm) -> list[dict]:
    labels = {
        services.CONSENT_PHOTO: gettext(
            "Der Verein darf Fotos von mir für die Vereinsarbeit verwenden."
        ),
    }
    # Was ohnehin bis zum Widerspruch gilt, steht nicht zur Wahl
    for value, label in facts.ask("website.consent_choices"):
        labels[value] = gettext("Auf der Webseite darf erscheinen: {what}").format(what=str(label))
    return [{"key": k, "label": labels[k]} for k in form.consents or [] if k in labels]


def allowed_consents() -> list[dict]:
    """Für die Einrichtung: welche freiwilligen Einwilligungen es gibt."""
    items = [{"key": services.CONSENT_PHOTO, "label": gettext("Fotos für die Vereinsarbeit")}]
    for value, label in facts.ask("website.consent_choices"):
        items.append({"key": value, "label": gettext("Webseite: {what}").format(what=label)})
    return items


def type_entries(form: ApplicationForm, language: str) -> list[dict]:

    org = form.organization
    known = {t.pk: t for t in MemberType.objects.filter(organization=org, is_archived=False)}
    result = []
    for entry in form.types or []:
        mt = known.get(entry.get("id"))
        if mt is None:
            continue
        result.append(
            {
                "id": mt.pk,
                "label": _text(entry.get("label"), language) or mt.name,
                "text": _text(entry.get("text"), language),
                "fee": fee_of(org, mt),
                "organizations": bool(entry.get("organizations")),
            }
        )
    return result


def type_fees(form) -> dict[int, Decimal | None]:
    """Jahresbeitrag je angebotener Mitgliedsart (für die passenden Ermäßigungen)."""
    org = form.organization
    ids = [e.get("id") for e in form.types or []]
    known = MemberType.objects.filter(organization=org, is_archived=False, pk__in=ids)
    return {mt.pk: yearly_fee(org, mt) for mt in known}


def units_of(org):

    return list(
        Department.objects.filter(organization=org, is_active=True, is_remote=False).order_by(
            "sort_order", "name"
        )
    )


def custom_entries(form: ApplicationForm) -> list:

    wanted = [int(i) for i in form.custom_fields or [] if isinstance(i, int)]
    defs = {
        d.pk: d
        for d in definitions_for(form.organization)
        if not d.is_archived and not d.repeatable
    }
    return [defs[i] for i in wanted if i in defs]


def invite_of(form: ApplicationForm, token: str):
    """Firma und gemeldete Person aus dem Link „Mitarbeiter melden“ (Konzept Familien, H5):
    ``(Firma, {email, first_name, last_name})``, sonst None."""
    if not token or not module_on(form.organization, "billing"):
        return None

    return read_invite(form.organization, token)


def _club_frame(org, request) -> dict:
    """Logo der Einheit (geerbt wie in der Anmeldung) und Adresse ihrer öffentlichen Webseite."""

    logo = effective_theme(org.ancestors())["logo_url"]
    if logo and request is not None and logo.startswith("/"):
        logo = request.build_absolute_uri(logo)
    return {"logo_url": logo or None, "website_url": facts.ask("website.public_url", org)}


def schema(form: ApplicationForm, language: str, request=None, unit_hint: str = "") -> dict:
    org = form.organization
    sepa, mandate = sepa_state(form)
    invite = invite_of(form, request.query_params.get("firma", "")) if request else None
    company = invite[0] if invite else None
    if company is not None and sepa == "required":
        # Den Beitrag zahlt die Firma: Lastschrift des Mitarbeiters nur freiwillig
        sepa = "offer"
    fields = {k: (form.fields or {}).get(k, "off") for k in FIELD_KEYS}
    units = []
    preselect = None
    if fields["unit"] != "off":
        for u in units_of(org):
            units.append({"id": u.pk, "name": u.name})
            if unit_hint and unit_hint == str(u.pk):
                preselect = u.pk
    return {
        "organization": org.name,
        # Wappen und Rückweg zur Webseite des Vereins (UX-Audit WS-09/X-08)
        **_club_frame(org, request),
        "language": language,
        "languages": available(),
        "intro": services.text_of(form, "intro", language),
        "thanks": services.text_of(form, "thanks", language),
        "types": type_entries(form, language),
        "fields": fields,
        "units": units,
        "unit": preselect,
        "unit_label": org.department_label or gettext("Untereinheit"),
        "custom_fields": [
            {
                "id": d.pk,
                "label": d.label,
                "type": d.field_type,
                "choices": d.choices or [],
                "help": d.help_text,
            }
            for d in custom_entries(form)
        ],
        "sepa": sepa,
        "mandate": mandate,
        "confirmations": confirmations(form, request),
        "consents": consent_choices(form),
        "signature": form.signature,
        "minors": form.minors,
        "min_age": form.min_age,
        "company": company.name if company is not None else None,
        # Vorbelegung aus dem verschlüsselten Link, nicht aus der Adresse (S-01)
        "invite": invite[1] if invite else None,
        # Ermäßigung mit Nachweis (feeproofs/admission.py)
        "discounts": proof_admission.choices(org, type_fees(form)),
    }


# --- Prüfung ---


class GuardianSerializer(serializers.Serializer):
    last_name = serializers.CharField(max_length=100)
    first_name = serializers.CharField(max_length=100)
    email = serializers.EmailField(max_length=200)
    phone = serializers.CharField(max_length=50, required=False, allow_blank=True)


class FamilyMemberSerializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=100)
    last_name = serializers.CharField(max_length=100, required=False, allow_blank=True)
    birth_date = OptionalDateField()
    member_type = serializers.IntegerField(required=False, allow_null=True)


class MandateSerializer(serializers.Serializer):
    holder = serializers.CharField(max_length=70)
    iban = serializers.CharField(max_length=40)
    bic = serializers.CharField(max_length=11, required=False, allow_blank=True)


class SubmitSerializer(serializers.Serializer):
    language = serializers.CharField(max_length=5, required=False, default="de")
    kind = serializers.ChoiceField(choices=["person", "organization"], default="person")
    member_type = serializers.IntegerField()
    last_name = serializers.CharField(max_length=100)
    first_name = serializers.CharField(max_length=100, required=False, allow_blank=True)
    birth_date = OptionalDateField()
    adult = serializers.BooleanField(required=False, allow_null=True, default=None)
    gender = serializers.CharField(max_length=10, required=False, allow_blank=True)
    email = serializers.EmailField(max_length=200)
    phone = serializers.CharField(max_length=50, required=False, allow_blank=True)
    street = serializers.CharField(max_length=200)
    address_extra = serializers.CharField(max_length=200, required=False, allow_blank=True)
    postal_code = serializers.CharField(max_length=10)
    city = serializers.CharField(max_length=100)
    country = serializers.CharField(max_length=100, required=False, allow_blank=True)
    unit = serializers.IntegerField(required=False, allow_null=True)
    entry_wish = OptionalDateField()
    note = serializers.CharField(max_length=2000, required=False, allow_blank=True)
    custom = serializers.DictField(required=False, default=dict)
    mandate = MandateSerializer(required=False, allow_null=True)
    confirmations = serializers.ListField(
        child=serializers.CharField(max_length=20), required=False, default=list
    )
    consents = serializers.ListField(
        child=serializers.CharField(max_length=20), required=False, default=list
    )
    guardians = GuardianSerializer(many=True, required=False, default=list)
    # Familienantrag (H6): weitere Personen mit gleicher Anschrift
    family = FamilyMemberSerializer(many=True, required=False, default=list)
    signature = serializers.JSONField(required=False, allow_null=True)
    # Spamschutz (nicht im Stand-Modus)
    homepage = serializers.CharField(max_length=200, required=False, allow_blank=True)
    challenge = serializers.CharField(max_length=500, required=False, allow_blank=True)
    nonce = serializers.IntegerField(min_value=0, required=False)
    # Link „Mitarbeiter melden“: Firma, die den Beitrag zahlt (H5)
    company = serializers.CharField(max_length=1500, required=False, allow_blank=True)
    # Ermäßigung mit Nachweis (Nachweis folgt auf der Seite des Antrags)
    discount = serializers.IntegerField(required=False, allow_null=True)


def age_on(birth: datetime.date, on: datetime.date) -> int:
    return on.year - birth.year - ((on.month, on.day) < (birth.month, birth.day))


@dataclass
class _Antrag:
    """Zwischenstand beim Prüfen eines Antrags. Jeder Schritt liest, was frühere festgestellt
    haben, schreibt seine Werte nach ``data`` und seine Fehler nach ``errors``."""

    form: ApplicationForm
    v: dict
    kiosk: bool
    language: str
    types: dict
    fields: dict
    kind: str
    errors: dict = field(default_factory=dict)
    data: dict = field(default_factory=dict)
    member_type: MemberType | None = None
    unit: Department | None = None
    entry_wish: object = None
    minor: bool = False
    guardians: list = field(default_factory=list)
    mandate: dict = field(default_factory=dict)
    consents: list = field(default_factory=list)
    signature: dict = field(default_factory=dict)

    @property
    def person(self) -> bool:
        return self.kind == "person"

    def optional(self, key: str, value):
        """Wert eines Felds, das im Formular aus, freiwillig oder Pflicht sein kann"""
        state = self.fields.get(key, "off")
        if state == "off":
            return None
        if state == "required" and value in (None, ""):
            self.errors[key] = gettext("Pflichtfeld.")
        return value


def _pruefe_mitgliedsart(a: _Antrag) -> None:
    entry = a.types.get(a.v["member_type"])
    if entry is None:
        a.errors["member_type"] = gettext("Bitte eine Mitgliedsart wählen.")
    else:
        a.member_type = MemberType.objects.get(pk=entry["id"])
    if a.kind == "organization" and entry is not None and not entry["organizations"]:
        a.errors["kind"] = gettext("Diese Mitgliedsart können nur Personen beantragen.")


def _pruefe_anschrift(a: _Antrag) -> None:
    v = a.v
    a.data.update(
        {
            "last_name": v["last_name"].strip(),
            "first_name": (v.get("first_name") or "").strip() if a.person else "",
            "email": v["email"].strip().lower(),
            "street": v["street"].strip(),
            "address_extra": (v.get("address_extra") or "").strip(),
            "postal_code": v["postal_code"].strip(),
            "city": v["city"].strip(),
            "country": (v.get("country") or "").strip() or "Deutschland",
        }
    )
    if a.person and not a.data["first_name"]:
        a.errors["first_name"] = gettext("Pflichtfeld.")
    # Der Name steht in der Bestätigungsmail an eine noch ungeprüfte Adresse: nur, was in
    # Namen vorkommt, bei Organisationen keine Webadresse (Gesamtaudit 13.11. H-09)
    for key in ("first_name", "last_name"):
        if not a.data[key] or key in a.errors:
            continue
        if a.person:
            name = clean_person_name(a.data[key])
            if name is None:
                a.errors[key] = gettext(
                    "Bitte nur Buchstaben, Leerzeichen, Bindestrich, Punkt und Apostroph."
                )
            else:
                a.data[key] = name
        elif has_link(a.data[key]):
            a.errors[key] = gettext("Ungültige Angabe.")
    if not re.fullmatch(r"[0-9A-Za-z \-]{3,10}", a.data["postal_code"]):
        a.errors["postal_code"] = gettext("Bitte eine gültige Postleitzahl angeben.")


def _pruefe_wahlfelder(a: _Antrag) -> None:
    """Felder, die das Formular aus-, an- oder als Pflicht einschalten kann"""
    v = a.v
    phone = a.optional("phone", (v.get("phone") or "").strip())
    if phone:
        a.data["phone"] = phone
    if a.person:
        gender = a.optional("gender", v.get("gender") or "")
        if gender:
            if gender not in Gender.values:
                a.errors["gender"] = gettext("Ungültige Angabe.")
            a.data["gender"] = gender
        birth = a.optional("birth_date", v.get("birth_date"))
        today = timezone.localdate()
        if birth:
            if birth > today or birth.year < today.year - 120:
                a.errors["birth_date"] = gettext("Bitte das Geburtsdatum prüfen.")
            a.data["birth_date"] = birth.isoformat()
    note = a.optional("note", (v.get("note") or "").strip())
    if note:
        a.data["note"] = note
    unit_id = a.optional("unit", v.get("unit"))
    if unit_id:
        a.unit = next((u for u in units_of(a.form.organization) if u.pk == unit_id), None)
        if a.unit is None:
            a.errors["unit"] = gettext("Bitte neu wählen.")
    a.entry_wish = a.optional("entry_wish", v.get("entry_wish"))


def _pruefe_minderjaehrige(a: _Antrag) -> None:
    """Alter und Erziehungsberechtigte (B3)"""
    form, v = a.form, a.v
    guardians = list(v.get("guardians") or [])
    if a.person:
        if a.data.get("birth_date"):
            age = age_on(datetime.date.fromisoformat(a.data["birth_date"]), timezone.localdate())
            a.minor = age < 18
            if form.min_age and age < form.min_age:
                a.errors["birth_date"] = gettext(
                    "Eine Mitgliedschaft ist erst ab {age} Jahren möglich."
                ).format(age=form.min_age)
        elif v.get("adult") is False:
            a.minor = True
        elif v.get("adult") is None:
            # Auch bei freiwilligem Geburtsdatum: Ohne Datum gilt niemand stillschweigend
            # als volljährig (Gesamtaudit 13.11. S-06)
            a.errors["adult"] = gettext("Bitte angeben, ob du volljährig bist.")
    if a.minor:
        if not form.minors:
            a.errors["birth_date"] = gettext("Online können nur Volljährige beantragen.")
        elif not guardians:
            a.errors["guardians"] = gettext("Bitte einen Erziehungsberechtigten angeben.")
    else:
        guardians = []
    a.guardians = [
        {k: (g.get(k) or "").strip() for k in ("last_name", "first_name", "email", "phone")}
        for g in guardians[:GUARDIAN_LIMIT]
    ]


def _pruefe_familie(a: _Antrag) -> None:
    """Familienantrag (H6)"""
    family = _clean_family(
        a.form, a.v, a.data, a.types, a.fields, a.person, a.minor, a.errors, a.language
    )
    if family:
        a.data["family"] = family


def _pruefe_zusatzfelder(a: _Antrag) -> None:
    """Zusatzfelder (B5)"""
    custom_values, custom_labels = {}, {}
    defs = {str(d.pk): d for d in custom_entries(a.form)}
    for def_id, value in (a.v.get("custom") or {}).items():
        d = defs.get(str(def_id))
        if d is None or value in ("", None):
            continue
        try:
            clean = clean_value(d, value)
        except DjangoValidationError as exc:
            a.errors[f"custom_{def_id}"] = " ".join(exc.messages)
            continue
        custom_values[str(d.pk)] = clean
        custom_labels[d.label] = str(clean)
    if custom_values:
        a.data["custom_values"] = custom_values
        a.data["custom"] = custom_labels


def _pruefe_lastschrift(a: _Antrag) -> None:
    """Firmenlink und Lastschrift (B2)"""
    form, v = a.form, a.v
    sepa_mode, mandate_info = sepa_state(form)
    invite = invite_of(form, v.get("company") or "")
    company = invite[0] if invite else None
    if v.get("company") and company is None:
        a.errors["company"] = gettext(
            "Der Link der Firma ist abgelaufen. Bitte bei der Firma einen neuen anfordern."
        )
    elif invite and invite[1]["email"] and invite[1]["email"] != a.data["email"]:
        # Der Link gilt nur für die gemeldete Person: Weitergereicht könnte sonst jeder
        # auf Kosten der Firma beantragen (Gesamtaudit 13.11. S-04)
        a.errors["email"] = gettext(
            "Dieser Link gilt nur für die Mailadresse, an die er geschickt wurde. Bitte diese "
            "Adresse angeben oder bei der Firma einen neuen Link anfordern."
        )
    if company is not None:
        a.data["company_household"] = company.pk
        a.data["company_name"] = company.name
        if sepa_mode == "required":
            sepa_mode = "offer"
    given = v.get("mandate")
    if sepa_mode == "required" and not given:
        a.errors["mandate"] = gettext("Bitte die Bankverbindung für die Lastschrift angeben.")
    if given and sepa_mode != "off":
        try:
            clean = sepa.validate_mandate_data(
                given.get("holder", ""), given.get("iban", ""), given.get("bic", "")
            )
            a.mandate = {**clean, "text": mandate_info.get("text", "")}
        except DjangoValidationError as exc:
            a.errors["mandate"] = exc.message_dict


def _pruefe_bestaetigungen(a: _Antrag) -> None:
    """Pflichtbestätigungen und freiwillige Einwilligungen"""
    now = timezone.now().isoformat()
    given_confirms = set(a.v.get("confirmations") or [])
    required = confirmations(a.form)
    if a.minor:
        required.append(
            {
                "key": services.CONFIRM_GUARDIAN,
                "label": gettext(
                    "Ich bin erziehungsberechtigt und stimme dem Antrag zu (bei zwei "
                    "Erziehungsberechtigten mit Einverständnis des anderen)."
                ),
            }
        )
    if a.mandate:
        required.append(
            {"key": services.CONFIRM_MANDATE, "label": gettext("Ich erteile das SEPA-Mandat.")}
        )
    for item in required:
        if item["key"] not in given_confirms:
            a.errors.setdefault("confirmations", {})[item["key"]] = gettext("Bitte bestätigen.")
            continue
        a.consents.append(
            {
                "key": item["key"],
                "label": item["label"],
                "text": item.get("text")
                or (a.mandate.get("text") if item["key"] == "mandate" else ""),
                "version": item.get("version", ""),
                "at": now,
                "given": True,
                "required": True,
            }
        )
    offered = {c["key"]: c["label"] for c in consent_choices(a.form)}
    for key in a.v.get("consents") or []:
        if key in offered:
            a.consents.append(
                {"key": key, "label": offered[key], "at": now, "given": True, "required": False}
            )


def _pruefe_unterschrift(a: _Antrag) -> None:
    if a.v.get("signature"):
        try:
            a.signature = signature_mod.normalize(a.v["signature"])
        except DjangoValidationError as exc:
            a.errors["signature"] = exc.messages
    elif a.kiosk and a.form.signature == ApplicationForm.Signature.REQUIRED:
        a.errors["signature"] = gettext("Bitte unterschreiben.")


def _pruefe_ermaessigung(a: _Antrag) -> None:
    org = a.form.organization
    discount = proof_admission.clean(
        org, a.v.get("discount"), a.member_type, a.kind, a.errors, yearly_fee(org, a.member_type)
    )
    if discount:
        a.data["discount"] = discount


# Reihenfolge zählt: spätere Schritte lesen Werte früherer (Name, Alter, Mandat) und dürfen
# deren Meldung zum selben Feld ersetzen (z. B. Geburtsdatum)
SCHRITTE = (
    _pruefe_mitgliedsart,
    _pruefe_anschrift,
    _pruefe_wahlfelder,
    _pruefe_minderjaehrige,
    _pruefe_familie,
    _pruefe_zusatzfelder,
    _pruefe_lastschrift,
    _pruefe_bestaetigungen,
    _pruefe_unterschrift,
    _pruefe_ermaessigung,
)


def clean_submission(form: ApplicationForm, v: dict, *, kiosk: bool = False) -> dict:
    """Prüft einen Antrag gegen die Einstellungen; gibt die Werte für ``services.create``."""
    language = normalize(v.get("language"))
    a = _Antrag(
        form=form,
        v=v,
        kiosk=kiosk,
        language=language,
        types={t["id"]: t for t in type_entries(form, language)},
        fields={k: (form.fields or {}).get(k, "off") for k in FIELD_KEYS},
        kind=v["kind"],
    )
    for schritt in SCHRITTE:
        schritt(a)
    if a.errors:
        raise serializers.ValidationError(a.errors)
    return {
        "language": language,
        "kind": a.kind,
        "data": a.data,
        "member_type": a.member_type,
        "unit": a.unit,
        "entry_wish": a.entry_wish,
        "mandate": a.mandate,
        "consents": a.consents,
        "guardians": a.guardians,
        "signature": a.signature,
    }


def _clean_family(form, v, data, types, fields, person, minor, errors, language) -> list[dict]:
    """Weitere Personen des Familienantrags: Vorname Pflicht, Name wie beim Antragsteller,
    Geburtsdatum wie im Formular eingestellt, Mitgliedsart aus den angebotenen."""
    given = list(v.get("family") or [])
    if not given or not person or fields.get("family", "off") == "off":
        return []
    if minor:
        errors["family"] = gettext(
            "Weitere Familienmitglieder kann nur eine volljährige Person mit beantragen."
        )
        return []
    if len(given) > FAMILY_LIMIT:
        errors["family"] = gettext("Höchstens {n} weitere Personen.").format(n=FAMILY_LIMIT)
        return []
    today = timezone.localdate()
    out, problems = [], {}
    for i, f in enumerate(given):
        row = {
            "first_name": (f.get("first_name") or "").strip(),
            "last_name": (f.get("last_name") or "").strip() or data["last_name"],
        }
        issue = {}
        if not row["first_name"]:
            issue["first_name"] = gettext("Pflichtfeld.")
        entry = types.get(f.get("member_type") or v["member_type"])
        if entry is None:
            issue["member_type"] = gettext("Bitte eine Mitgliedsart wählen.")
        else:
            row["member_type"] = entry["id"]
            row["member_type_label"] = entry["label"]
        birth = f.get("birth_date") if fields.get("birth_date", "off") != "off" else None
        if fields.get("birth_date") == "required" and not birth:
            issue["birth_date"] = gettext("Pflichtfeld.")
        if birth:
            if birth > today or birth.year < today.year - 120:
                issue["birth_date"] = gettext("Bitte das Geburtsdatum prüfen.")
            elif form.min_age and age_on(birth, today) < form.min_age:
                issue["birth_date"] = gettext(
                    "Eine Mitgliedschaft ist erst ab {age} Jahren möglich."
                ).format(age=form.min_age)
            elif not form.minors and age_on(birth, today) < 18:
                issue["birth_date"] = gettext("Online können nur Volljährige beantragen.")
            row["birth_date"] = birth.isoformat()
        if issue:
            problems[str(i)] = issue
        out.append(row)
    if problems:
        errors["family"] = problems
    return out


def clean_settings(form: ApplicationForm, payload: dict) -> dict:
    """Einstellungen aus der Einrichtung prüfen (nur bekannte Schlüssel)."""

    from . import rules

    org = form.organization
    errors: dict = {}
    out: dict = {}
    if "enabled" in payload:
        out["enabled"] = bool(payload["enabled"])
    if "types" in payload:
        known = set(
            MemberType.objects.filter(organization=org, is_archived=False).values_list(
                "pk", flat=True
            )
        )
        items = []
        for t in payload["types"] or []:
            if not isinstance(t, dict) or t.get("id") not in known:
                errors["types"] = gettext("Unbekannte Mitgliedsart.")
                break
            items.append(
                {
                    "id": t["id"],
                    "label": _lang_dict(t.get("label")),
                    "text": _lang_dict(t.get("text"), 500),
                    "organizations": bool(t.get("organizations")),
                }
            )
        out["types"] = items
    if "fields" in payload:
        raw = payload["fields"] or {}
        out["fields"] = {k: raw.get(k) if raw.get(k) in FIELD_STATES else "off" for k in FIELD_KEYS}
    if "custom_fields" in payload:
        from customfields.definitions import definitions_for

        known = {d.pk for d in definitions_for(org) if not d.repeatable}
        ids = [i for i in payload["custom_fields"] or [] if isinstance(i, int) and i in known]
        out["custom_fields"] = list(dict.fromkeys(ids))
    for key in ("sepa", "signature", "entry_date"):
        if key in payload:
            choices = {
                "sepa": ApplicationForm.Sepa.values,
                "signature": ApplicationForm.Signature.values,
                "entry_date": ApplicationForm.EntryDate.values,
            }[key]
            if payload[key] not in choices:
                errors[key] = gettext("Ungültige Auswahl.")
            else:
                out[key] = payload[key]
    for key in ("confirm_statute", "confirm_fee_rules", "minors"):
        if key in payload:
            out[key] = bool(payload[key])
    if "consents" in payload:
        keys = {c["key"] for c in allowed_consents()}
        out["consents"] = list(dict.fromkeys(k for k in payload["consents"] or [] if k in keys))
    if "texts" in payload:
        raw = payload["texts"] or {}
        out["texts"] = {
            k: _lang_dict(raw.get(k), 3000) for k in ("intro", "thanks", "welcome", "rejection")
        }
    if "notify_roles" in payload:
        from access.models import Role

        known = set(Role.objects.filter(organization=org).values_list("pk", flat=True))
        out["notify_roles"] = [i for i in payload["notify_roles"] or [] if i in known]
    if "rule" in payload:
        out["rule"] = rules.clean_rule(payload["rule"], org)
    if "purge_months" in payload:
        n = payload["purge_months"]
        if not isinstance(n, int) or not 1 <= n <= 36:
            errors["purge_months"] = gettext("Zwischen 1 und 36 Monaten.")
        else:
            out["purge_months"] = n
    if "min_age" in payload:
        n = payload["min_age"]
        if n in (None, ""):
            out["min_age"] = None
        elif not isinstance(n, int) or not 0 <= n <= 99:
            errors["min_age"] = gettext("Bitte ein Alter zwischen 0 und 99 angeben.")
        else:
            out["min_age"] = n
    if errors:
        raise serializers.ValidationError(errors)
    return out


def _lang_dict(value, limit: int = 100) -> dict:
    if isinstance(value, str):
        value = {"de": value}
    if not isinstance(value, dict):
        return {}
    return {
        lang: str(value.get(lang) or "").strip()[:limit]
        for lang in available()
        if str(value.get(lang) or "").strip()
    }
