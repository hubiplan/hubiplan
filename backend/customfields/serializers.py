"""Eingabeformen für die Definitionen eigener Felder."""

from __future__ import annotations

from django.utils.translation import gettext
from rest_framework import serializers

from access.api_base import ModelCleanMixin

from .models import TYPE_KEYS, FieldDefinition, make_key


class SubfieldSerializer(serializers.Serializer):
    key = serializers.SlugField(required=False, allow_blank=True)
    label = serializers.CharField(max_length=100)
    type = serializers.ChoiceField(choices=sorted(TYPE_KEYS))
    choices = serializers.ListField(child=serializers.CharField(max_length=100), required=False)


class FieldDefinitionSerializer(ModelCleanMixin, serializers.ModelSerializer):
    subfields = SubfieldSerializer(many=True, required=False)
    inherited = serializers.SerializerMethodField()
    owner_name = serializers.CharField(source="organization.display_name", read_only=True)
    in_use = serializers.SerializerMethodField()
    key = serializers.SlugField(required=False, allow_blank=True, max_length=50)

    class Meta:
        model = FieldDefinition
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
            "version",
        ]

    def get_inherited(self, obj) -> bool:
        return obj.organization_id != self.context["org"].pk

    def get_in_use(self, obj) -> bool:
        return obj.values.exists()

    def extra_clean_attrs(self) -> dict:
        return {"organization": self.context["org"]}

    def validate(self, attrs):
        if not attrs.get("key") and (self.instance is None or "label" in attrs):
            attrs["key"] = make_key(attrs.get("label") or self.instance.label)
        if attrs.get("key"):
            qs = self.Meta.model.objects.filter(organization=self.context["org"], key=attrs["key"])
            if self.instance:
                qs = qs.exclude(pk=self.instance.pk)
            if qs.exists():
                raise serializers.ValidationError(
                    {"label": gettext("Ein Feld mit dieser Bezeichnung gibt es schon.")}
                )
        subfields = attrs.get("subfields")
        if subfields is not None:
            attrs["subfields"] = [
                {
                    "key": sub.get("key") or make_key(sub["label"]),
                    "label": sub["label"],
                    "type": sub["type"],
                    "choices": sub.get("choices", []),
                }
                for sub in subfields
            ]
        if self.instance is not None:
            self._check_used_structure(attrs)
        return super().validate(attrs)

    def _check_used_structure(self, attrs) -> None:
        """Benutzte Felder: Struktur nur so ändern, dass keine Werte verloren gehen."""
        field = self.instance
        values = list(field.values.values_list("value", flat=True))
        if not values:
            return
        n = len(values)
        errors = {}
        if "repeatable" in attrs and attrs["repeatable"] != field.repeatable:
            errors["repeatable"] = gettext(
                "Das Feld ist bei {n} Personen ausgefüllt; „wiederholbar“ lässt "
                "sich nicht mehr umstellen. Bitte ein neues Feld anlegen und "
                "dieses archivieren."
            ).format(n=n)
        if (
            not field.repeatable
            and "field_type" in attrs
            and attrs["field_type"] != field.field_type
        ):
            errors["field_type"] = gettext(
                "Das Feld ist bei {n} Personen ausgefüllt; der Typ lässt sich "
                "nicht mehr ändern. Bitte ein neues Feld anlegen und dieses "
                "archivieren."
            ).format(n=n)
        if field.repeatable and "subfields" in attrs:
            new = {sub["key"]: sub for sub in attrs["subfields"]}
            drop = []
            for old in field.subfields:
                used = sum(
                    1
                    for rows in values
                    if isinstance(rows, list)
                    and any(
                        isinstance(r, dict) and r.get(old["key"]) not in (None, "") for r in rows
                    )
                )
                if not used:
                    continue
                if old["key"] not in new:
                    drop.append(old["key"])
                    if not self.context.get("with_values"):
                        errors["subfields"] = gettext(
                            "„{x0}“ ist bei {used} Personen ausgefüllt. Entfernen geht nur "
                            "ausdrücklich samt diesen Werten."
                        ).format(x0=old["label"], used=used)
                elif new[old["key"]]["type"] != old["type"]:
                    errors["subfields"] = gettext(
                        "„{x0}“ ist bei {used} Personen ausgefüllt; der Typ lässt sich "
                        "nicht mehr ändern."
                    ).format(x0=old["label"], used=used)
            self._drop_keys = drop
        if errors:
            raise serializers.ValidationError(errors)

    def update(self, instance, validated_data):
        instance = super().update(instance, validated_data)
        drop = getattr(self, "_drop_keys", [])
        if drop:
            # Ausdrücklich bestätigt: Werte entfernter Unterfelder löschen
            for value in instance.values.all():
                rows = [
                    {k: v for k, v in row.items() if k not in drop}
                    for row in (value.value or [])
                    if isinstance(row, dict)
                ]
                rows = [row for row in rows if any(v not in (None, "") for v in row.values())]
                if rows:
                    value.value = rows
                    value.save(update_fields=["value", "updated_at"])
                else:
                    value.delete()
        return instance
