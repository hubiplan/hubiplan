"""Geschäftspartner: Liste, Akte, Ansprechpartner, Zusammenführen, Excel (Konzept P1).

Recht: ``partners.view``/``partners.edit``. Wer Kasse oder Beiträge führt, darf die Liste
weiter lesen und pflegen (Rechnungen und Eingang brauchen sie). Bank, Standardkategorie,
Zahlungsziel und Künstlerkennzeichen sieht und ändert nur, wer Kassen- oder Beitragsrechte
hat (GP-3).
"""

from __future__ import annotations

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from access.api_base import OrgScopedMixin
from access.catalog import (
    BILLING_EDIT,
    BILLING_VIEW,
    FINANCE_EDIT,
    FINANCE_VIEW,
    PARTNERS_EDIT,
    PARTNERS_VIEW,
)
from audit.log import record
from core import vcard
from core.tenancy import rls_bypass
from finance.models import BankLine, Booking, CashReceipt, Donation
from finance.models.base import iban_valid

from .models import BusinessPartner, PartnerAgreement, PartnerContact, PartnerDocument

ORG_TYPES = ("club", "federation", "unit")
MONEY_VIEW = {FINANCE_VIEW, BILLING_VIEW}
MONEY_EDIT = {FINANCE_EDIT, BILLING_EDIT}
MONEY_FIELDS = ("bank", "default_category", "payment_terms_days", "artist")


class PartnerDetailsSerializer(serializers.Serializer):
    """Angaben wie bei der E-Rechnung, aber nur der Name ist Pflicht. Für eine Rechnung
    prüft ``einvoice_schema.PartySerializer`` später vollständig."""

    name = serializers.CharField(max_length=200)
    street = serializers.CharField(max_length=200, allow_blank=True, default="")
    postcode = serializers.CharField(max_length=20, allow_blank=True, default="")
    city = serializers.CharField(max_length=100, allow_blank=True, default="")
    country = serializers.RegexField(r"^[A-Z]{2}$", default="DE")
    email = serializers.EmailField(allow_blank=True, default="")
    phone = serializers.CharField(max_length=50, allow_blank=True, default="")
    website = serializers.URLField(max_length=300, allow_blank=True, default="")
    vat_id = serializers.CharField(max_length=40, allow_blank=True, default="")
    tax_number = serializers.CharField(max_length=40, allow_blank=True, default="")
    contact = serializers.CharField(max_length=100, allow_blank=True, default="")
    identifier = serializers.CharField(max_length=100, allow_blank=True, default="")
    leitweg_id = serializers.CharField(max_length=100, allow_blank=True, default="")
    endpoint_id = serializers.CharField(max_length=100, allow_blank=True, default="")
    endpoint_scheme = serializers.RegexField(r"^(EM|[0-9]{4})$", default="EM")

    def validate(self, attrs):
        if attrs.get("endpoint_scheme", "EM") != "EM" and not attrs.get("endpoint_id"):
            raise serializers.ValidationError(gettext("Bitte die elektronische Adresse angeben."))
        if attrs.get("endpoint_scheme", "EM") == "EM" and attrs.get("endpoint_id"):
            serializers.EmailField().run_validation(attrs["endpoint_id"])
        attrs["vat_id"] = attrs.get("vat_id", "").replace(" ", "").upper()
        return attrs


class BankSerializer(serializers.Serializer):
    iban = serializers.CharField(max_length=42, allow_blank=True, default="")
    bic = serializers.CharField(max_length=11, allow_blank=True, default="")
    holder = serializers.CharField(max_length=200, allow_blank=True, default="")

    def validate_iban(self, value):
        value = value.replace(" ", "").upper()
        if value and not iban_valid(value):
            raise serializers.ValidationError(gettext("Die IBAN ist ungültig."))
        return value

    def validate_bic(self, value):
        return value.replace(" ", "").upper()


class PartnerContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = PartnerContact
        fields = [
            "id",
            "last_name",
            "first_name",
            "function",
            "email",
            "phone",
            "is_primary",
            "receives_invoices",
            "receives_mail",
            "notes",
            "version",
        ]


def can_see_money(perms) -> bool:
    return bool(MONEY_VIEW & set(perms))


def can_edit_money(perms) -> bool:
    return bool(MONEY_EDIT & set(perms))


def member_name(membership) -> str:
    person = membership.person
    return " ".join(p for p in (person.first_name, person.last_name) if p)


class PartnerSerializer(serializers.ModelSerializer):
    details = PartnerDetailsSerializer()
    bank = BankSerializer(required=False)
    roles = serializers.ListField(
        child=serializers.ChoiceField(choices=BusinessPartner.Role.choices),
        required=False,
        max_length=len(BusinessPartner.Role.choices),
    )
    contacts = PartnerContactSerializer(many=True, read_only=True)
    unit_name = serializers.SerializerMethodField()
    membership_name = serializers.SerializerMethodField()
    liaison_name = serializers.SerializerMethodField()

    class Meta:
        model = BusinessPartner
        fields = [
            "id",
            "name",
            "kind",
            "roles",
            "number",
            "unit",
            "unit_name",
            "membership",
            "membership_name",
            "liaison",
            "liaison_name",
            "first_contact_on",
            "first_contact_note",
            "details",
            "bank",
            "our_customer_number",
            "default_category",
            "payment_terms_days",
            "artist",
            "notes",
            "website_consent",
            "website_url",
            "is_customer",
            "is_supplier",
            "is_active",
            "contacts",
            "updated_at",
            "version",
        ]
        read_only_fields = ["id", "name", "updated_at"]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        view = self.context.get("view")
        perms = getattr(view, "org_permissions", set())
        if not can_see_money(perms):
            for field in MONEY_FIELDS:
                self.fields.pop(field, None)
        elif not can_edit_money(perms):
            for field in MONEY_FIELDS:
                self.fields[field].read_only = True

    def get_unit_name(self, obj) -> str:
        return obj.unit.name if obj.unit_id else ""

    def get_membership_name(self, obj) -> str:
        return member_name(obj.membership) if obj.membership_id else ""

    def get_liaison_name(self, obj) -> str:
        return member_name(obj.liaison) if obj.liaison_id else ""

    def validate_roles(self, value):
        return sorted(set(value))

    def validate_unit(self, unit):
        org = self.context["view"].org
        if unit and unit.pk != org.pk and unit.organization_id != org.pk:
            raise serializers.ValidationError(gettext("Diese Einheit gehört nicht hierher."))
        return unit

    def validate_membership(self, membership):
        org = self.context["view"].org
        if membership and membership.organization_id != org.pk:
            raise serializers.ValidationError(gettext("Unbekannte Mitgliedschaft."))
        return membership

    validate_liaison = validate_membership

    def validate_default_category(self, category):
        org = self.context["view"].org
        if category and category.organization_id != org.pk:
            raise serializers.ValidationError(gettext("Unbekannte Kategorie."))
        return category

    def validate(self, attrs):
        if "details" in attrs:
            previous = self.instance.details if self.instance else {}
            details = PartnerDetailsSerializer(data={**previous, **attrs["details"]})
            details.is_valid(raise_exception=True)
            attrs["details"] = details.validated_data
            attrs["name"] = attrs["details"]["name"]
        elif not self.instance:
            raise serializers.ValidationError({"details": gettext("Bitte den Namen angeben.")})
        if "bank" in attrs:
            before = (self.instance.bank if self.instance else {}) or {}
            bank = dict(attrs["bank"])
            if bank.get("iban") != before.get("iban"):
                user = self.context["request"].user
                bank["changed_at"] = timezone.now().isoformat()
                bank["changed_by"] = user.get_full_name() or user.email
            else:
                bank["changed_at"] = before.get("changed_at", "")
                bank["changed_by"] = before.get("changed_by", "")
            attrs["bank"] = bank
        return attrs

    def to_representation(self, instance):
        data = super().to_representation(instance)
        if "bank" in data and isinstance(instance.bank, dict):
            data["bank"] = {
                "iban": instance.bank.get("iban", ""),
                "bic": instance.bank.get("bic", ""),
                "holder": instance.bank.get("holder", ""),
                "changed_at": instance.bank.get("changed_at", ""),
                "changed_by": instance.bank.get("changed_by", ""),
            }
        return data


# Advisory-Sperre je Einheit für die Partnernummer (zweiter Schlüssel: Einheit)
NUMBER_LOCK_KEY = 300002


def next_number(org) -> str:
    """Fortlaufende Partnernummer „GP-0001“ (GP-12); bestehende Nummern bleiben.

    Gesamtaudit 15.11., PF-25: In einer Transaktion sperrt der Aufruf die Nummernvergabe der
    Einheit bis zum Ende der Transaktion; gleichzeitige Anlagen (E-Rechnungen, Import) bekommen
    so verschiedene Nummern. Dahinter steht die Eindeutigkeit in der Datenbank."""
    from django.db import connection

    if connection.vendor == "postgresql" and connection.in_atomic_block:
        with connection.cursor() as cur:
            cur.execute("SELECT pg_advisory_xact_lock(%s, %s)", [NUMBER_LOCK_KEY, org.pk])
    highest = 0
    for number in BusinessPartner.objects.filter(organization=org).values_list("number", flat=True):
        prefix, _, digits = (number or "").rpartition("-")
        if prefix == "GP" and digits.isdigit():
            highest = max(highest, int(digits))
    return f"GP-{highest + 1:04d}"


def resolve_duplicate_numbers() -> int:
    """Doppelte Partnernummern auflösen (Migration billing 0037, Gesamtaudit 15.11., PF-25).

    Der ältere Partner behält seine Nummer, jeder weitere bekommt die nächste freie „GP-xxxx“;
    jede Umnummerierung steht im Änderungsprotokoll. Gibt die Zahl der Umnummerierungen zurück."""
    from django.db.models import Count

    changed = 0
    with rls_bypass(), transaction.atomic():
        doubles = (
            BusinessPartner.objects.exclude(number="")
            .values("organization_id", "number")
            .annotate(n=Count("pk"))
            .filter(n__gt=1)
        )
        for row in list(doubles):
            org_id = row["organization_id"]
            partners = list(
                BusinessPartner.objects.filter(organization_id=org_id, number=row["number"])
                .select_related("organization")
                .order_by("pk")
            )
            highest = 0
            for number in BusinessPartner.objects.filter(organization_id=org_id).values_list(
                "number", flat=True
            ):
                prefix, _, digits = (number or "").rpartition("-")
                if prefix == "GP" and digits.isdigit():
                    highest = max(highest, int(digits))
            for partner in partners[1:]:
                highest += 1
                old, new = partner.number, f"GP-{highest:04d}"
                BusinessPartner.objects.filter(pk=partner.pk).update(number=new)
                partner.number = new
                record(
                    partner.organization,
                    None,
                    "update",
                    partner,
                    {"Nummer (doppelt, neu vergeben)": [old, new]},
                )
                changed += 1
    return changed


class PartnerAccess(OrgScopedMixin):
    read_permission = (PARTNERS_VIEW, BILLING_VIEW, FINANCE_VIEW)
    write_permission = (PARTNERS_EDIT, BILLING_EDIT, FINANCE_EDIT)
    allowed_org_types = ORG_TYPES


# Verweise höherer Bereiche auf Geschäftspartner (z. B. Auftritte der Musik), angemeldet in deren
# ``apps.py``: ``(Modell, Feld)``
_registered_references: list[tuple] = []


def register_references(*references: tuple) -> None:
    for ref in references:
        if ref not in _registered_references:
            _registered_references.append(ref)


# Verweise, die beim Zusammenführen auf den bleibenden Partner wandern
def _references():
    refs = [*_registered_references, (PartnerContact, "partner")]
    refs += extra_references()
    return refs


def extra_references():
    """Verweise aus Kasse (P2), Vereinbarungen (P4) und Dokumenten (P5); Rechnungen und
    Rechnungseingang meldet ``billing`` an (``register_references``)."""
    return [
        (PartnerAgreement, "partner"),
        (PartnerDocument, "partner"),
        (Booking, "partner"),
        (BankLine, "partner"),
        (CashReceipt, "partner"),
        (Donation, "partner"),
    ]


def _haystack(partner: BusinessPartner) -> str:
    details = partner.details or {}
    parts = [partner.name, partner.number, details.get("city", ""), details.get("email", "")]
    parts += [f"{c.first_name} {c.last_name} {c.function}" for c in partner.contacts.all()]
    return " ".join(p for p in parts if p).casefold()


def partner_vcards(partner: BusinessPartner) -> list[vcard.Card]:
    """Karte des Partners und je Ansprechpartner eine Karte (Hauptansprechpartner zuerst).

    Bei Privatpersonen ist der Partner selbst die Person; sonst erscheint er als Firma.
    Bankdaten, Steuerangaben und Notizen kommen nie in die Karte.
    """
    details = partner.details or {}
    name = (details.get("name") or partner.name or "").strip()
    country = (details.get("country") or "").strip()
    address = vcard.Address(
        street=details.get("street", ""),
        postal_code=details.get("postcode", ""),
        city=details.get("city", ""),
        country="" if country == "DE" else country,
    )
    person = partner.kind == BusinessPartner.Kind.PERSON
    first, last = "", ""
    if person:
        first, _, last = name.rpartition(" ")
    cards = [
        vcard.Card(
            name=name,
            first_name=first,
            last_name=last or name,
            company=not person,
            emails=[details.get("email", "")],
            phones=[details.get("phone", "")],
            address=address or None,
            url=details.get("website", "") or partner.website_url,
        )
    ]
    contacts = sorted(partner.contacts.all(), key=lambda c: (not c.is_primary, c.pk))
    for contact in contacts:
        full = " ".join(p for p in (contact.first_name, contact.last_name) if p).strip()
        if not full:
            continue
        cards.append(
            vcard.Card(
                name=full,
                first_name=contact.first_name,
                last_name=contact.last_name,
                organization="" if person else name,
                title=contact.function,
                emails=[contact.email],
                phones=[contact.phone],
            )
        )
    return cards
