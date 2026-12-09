"""Music custody and maintenance reuse inventory identity, permissions and revisions."""

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.modules import modules_on
from audit.log import record
from core import idempotency
from materials import access, loans, services

from . import equipment_actions as actions
from .instrument_list import InstrumentField
from .models import Equipment, Musician


def name(musician):
    return str(musician.membership.person) if musician.membership_id else musician.name


def data(equipment, include_location=False):
    """Musikausstattung: Material mit Ausgaben und Wartungen aus dem Material (F4)."""
    item = equipment.item
    rows = loans.loan_rows(item, include_location)
    musicians = dict(
        Musician.objects.filter(
            organization_id=equipment.organization_id,
            membership_id__in=[r["member"] for r in rows["loans"] if r["member"]],
        ).values_list("membership_id", "pk")
    )
    for row in rows["loans"]:
        row["musician"] = musicians.get(row.pop("member"))
    return {
        "id": equipment.pk,
        "item": item.pk,
        "number": item.inventory_number,
        "title": item.title,
        "kind": equipment.kind,
        "instrument": equipment.instrument,
        "version": item.version,
        "condition": item.condition,
        "condition_note": item.condition_note,
        **rows,
    }


class EquipmentInput(serializers.Serializer):
    kind = serializers.ChoiceField(choices=["instrument", "uniform"])
    instrument = InstrumentField(allow_blank=True, default="")
    size = serializers.CharField(max_length=100, allow_blank=True, default="")
    maintenance_due = serializers.DateField(allow_null=True, default=None)


class EquipmentView(OrgScopedMixin, APIView):
    read_permission = "music.view"
    write_permission = "music.edit"
    allowed_org_types = ("club", "federation")

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not modules_on(self.org, "music", "material"):
            raise NotFound()
        write = request.method not in ["GET", "HEAD", "OPTIONS"]
        if ("material.edit" if write else "material.view") not in self.org_permissions:
            raise PermissionDenied()
        self.scope = access.scope_for(request.user, self.org.pk, write=write)

    def rows(self):
        return Equipment.objects.filter(
            organization=self.org, item__in=access.items(self.scope)
        ).select_related("item")

    def get(self, request, org_id):
        return Response(
            {
                "items": [
                    data(row, {"music.edit", "material.edit"} <= self.org_permissions)
                    for row in self.rows().order_by("pk")
                ],
                "available": [
                    {
                        "id": row.pk,
                        "title": row.title,
                        "number": row.inventory_number,
                        "version": row.version,
                    }
                    for row in access.items(self.scope)
                    .filter(music_equipment__isnull=True)
                    .order_by("pk")
                ],
                "musicians": [
                    {"id": row.pk, "name": name(row)}
                    for row in Musician.objects.filter(
                        organization=self.org, active=True
                    ).select_related("membership__person")
                ],
            }
        )

    @transaction.atomic
    def post(self, request, org_id):
        action = serializers.ChoiceField(
            choices=["register", "profile", "issue", "return", "maintenance"]
        ).run_validation(request.data.get("action"))
        key = idempotency.claim(request, f"music.equipment.{org_id}", required=True)
        if key.done:
            return Response(key.result)
        identifier = serializers.IntegerField(min_value=1).run_validation(request.data.get("item"))
        item = get_object_or_404(access.items(self.scope).select_for_update(), pk=identifier)
        services.expected(item, request.data.get("version"))
        before = services.snapshot(item)
        equipment = self.rows().filter(item=item).first()
        if action in ["register", "profile"]:
            form = EquipmentInput(data=request.data)
            form.is_valid(raise_exception=True)
            if action == "register" and equipment:
                raise serializers.ValidationError(
                    gettext("Dieses Material gehört bereits zur Musikausstattung.")
                )
            if not equipment:
                if action != "register":
                    raise NotFound()
                equipment = Equipment(organization=self.org, item=item)
            values = dict(form.validated_data)
            item.size = values.pop("size")
            item.maintenance_due = values.pop("maintenance_due")
            for field, value in values.items():
                setattr(equipment, field, value)
            equipment.save()
        else:
            if not equipment:
                raise NotFound()
            if action == "issue":
                actions.issue(self.org, request.user, self.scope, item, equipment, request.data)
            elif action == "return":
                actions.take_back(request.user, self.scope, item, equipment, request.data)
            else:
                actions.maintain(self.org, request.user, item, equipment, request.data)
        services.changed(item, request.user, before, "music_" + action)
        record(self.org, request.user, "update", equipment, {"Musikausstattung": [None, action]})
        key.remember({"id": equipment.pk})
        return Response({"id": equipment.pk})
