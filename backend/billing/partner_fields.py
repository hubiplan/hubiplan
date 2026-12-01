"""Zusatzfelder für Geschäftspartner.

Aufgebaut wie die Zusatzfelder der Mitglieder (``customfields``): Typen, Auswahllisten,
wiederholbare Felder mit Unterfeldern, Archivieren und Löschen samt Werten. Die Felder
gehören einer Einheit; Werte stehen verschlüsselt je Partner in ``PartnerFieldValue``.

- ``…/billing/partner-fields/``: Felder (lesen mit Geschäftspartner-Leserecht, ändern mit
  Bearbeitungsrecht)
- ``…/billing/partners/<pk>/fields/``: Werte eines Partners lesen (GET) und speichern (PUT)
"""

from __future__ import annotations

from django.core.exceptions import ValidationError as DjangoValidationError
from django.utils.translation import gettext
from rest_framework import serializers

from customfields.models import TYPES, clean_value
from customfields.serializers import FieldDefinitionSerializer

from .models import BusinessPartner, PartnerField, PartnerFieldValue


class PartnerFieldSerializer(FieldDefinitionSerializer):
    class Meta:
        model = PartnerField
        fields = [
            "id",
            "label",
            "key",
            "field_type",
            "choices",
            "repeatable",
            "subfields",
            "federation_wide",
            "help_text",
            "sort_order",
            "is_archived",
            "inherited",
            "owner_name",
            "in_use",
        ]

    federation_wide = serializers.SerializerMethodField()
    field_type = serializers.ChoiceField(choices=TYPES, required=False)

    def get_federation_wide(self, obj) -> bool:
        return False

    def get_inherited(self, obj) -> bool:
        return False


def active_fields(org) -> list[PartnerField]:
    return list(PartnerField.objects.filter(organization=org, is_archived=False))


def save_values(org, partner, incoming: dict, definitions: dict) -> tuple[dict, dict]:
    """Werte prüfen und speichern. Gibt Fehler je Feld und Änderungen fürs Protokoll zurück."""
    errors, changes = {}, {}
    current = {v.definition_id: v for v in PartnerFieldValue.objects.filter(partner=partner)}
    for def_id, raw in incoming.items():
        definition = definitions.get(str(def_id))
        if definition is None:
            errors[str(def_id)] = gettext("Unbekanntes Feld.")
            continue
        try:
            value = clean_value(definition, raw)
        except DjangoValidationError as exc:
            errors[str(def_id)] = " ".join(exc.messages)
            continue
        row = current.get(definition.pk)
        old = row.value if row else None
        if value in (None, []):
            if row:
                row.delete()
        elif row:
            if row.value != value:
                row.value = value
                row.save(update_fields=["value", "updated_at"])
        else:
            PartnerFieldValue.objects.create(
                organization=org, definition=definition, partner=partner, value=value
            )
        if old != value and not (old is None and value in (None, [])):
            changes[definition.label] = [old, value]
    return errors, changes


def merge_values(keep: BusinessPartner, other: BusinessPartner) -> None:
    """Beim Zusammenführen: Werte des zweiten Eintrags übernehmen, wo der bleibende keine hat."""
    taken = set(
        PartnerFieldValue.objects.filter(partner=keep).values_list("definition_id", flat=True)
    )
    PartnerFieldValue.objects.filter(partner=other, definition_id__in=taken).delete()
    PartnerFieldValue.objects.filter(partner=other).update(partner=keep)


def merge(org, user, keep: BusinessPartner, other: BusinessPartner) -> int:
    """Einen doppelten Eintrag in ``keep`` übernehmen: Verweise wandern mit, Angaben werden
    ergänzt, ``other`` wird gelöscht. Gibt die Zahl der umgehängten Verweise zurück."""
    from audit.log import diff, record, snapshot

    from .partners import _references

    moved = 0
    merge_values(keep, other)
    for model, field in _references():
        moved += model.objects.filter(**{field: other}).update(**{field: keep})
    keep.roles = sorted(set(keep.roles or []) | set(other.roles or []))
    details = {**(other.details or {}), **{k: v for k, v in keep.details.items() if v}}
    keep.details = details
    if not keep.bank and other.bank:
        keep.bank = other.bank
    for field in ("first_contact_on", "first_contact_note", "liaison", "membership"):
        if not getattr(keep, field) and getattr(other, field):
            setattr(keep, field, getattr(other, field))
    if other.first_contact_on and keep.first_contact_on:
        keep.first_contact_on = min(keep.first_contact_on, other.first_contact_on)
    if other.notes:
        keep.notes = "\n\n".join(p for p in (keep.notes, other.notes) if p)[:5000]
    keep.save()
    record(
        org,
        user,
        "update",
        keep,
        {"Zusammengeführt mit": [None, f"{other.number} {other.name}".strip()]},
    )
    record(org, user, "delete", other, diff(snapshot(other), {}))
    other.delete()
    return moved
