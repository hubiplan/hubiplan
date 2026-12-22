"""Einstellungen › Mitarbeitende (Modul ``staff``): Beschäftigungen und Tätigkeitsrollen.

Lesen mit „Rollen und Rechte sehen“, ändern mit „Rollen festlegen und besetzen“; wer
Mitarbeitende aufnimmt, vergibt Rechte. Wie beim Besetzen einer Rolle verlangt jede Änderung
eine frische Bestätigung des zweiten Faktors (``accounts/step_up.py``).
"""

from __future__ import annotations

import datetime

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from drf_spectacular.utils import extend_schema
from rest_framework import generics, serializers, status
from rest_framework.exceptions import NotFound
from rest_framework.response import Response

from accounts import step_up

from . import staff
from .api_base import OrgScopedMixin
from .catalog import ROLES_EDIT, ROLES_VIEW
from .models import Employment
from .views import _keeps_roles_manage

STAFF_TYPES = ("club", "federation")


class _StaffBase(OrgScopedMixin, generics.GenericAPIView):
    serializer_class = None
    read_permission = (ROLES_VIEW, ROLES_EDIT)
    write_permission = ROLES_EDIT
    allowed_org_types = STAFF_TYPES
    module = staff.MODULE

    def _data(self) -> dict:
        data = self.request.data
        if not isinstance(data, dict):
            raise serializers.ValidationError(gettext("Ungültige Angaben."))
        return data

    def _row(self, employment: Employment) -> dict:
        return staff.as_dict(employment, staff.pledged_users(self.org))

    def _get(self, pk: int) -> Employment:
        employment = (
            Employment.objects.filter(organization=self.org, pk=pk)
            .select_related("user")
            .prefetch_related("assignments__role")
            .first()
        )
        if employment is None:
            raise NotFound()
        return employment


class StaffListView(_StaffBase):
    @extend_schema(request=None)
    def get(self, request, org_id: int):
        pledged = staff.pledged_users(self.org)
        rows = [staff.as_dict(e, pledged) for e in staff.listing(self.org)]
        return Response(
            {
                "employments": rows,
                "roles": [
                    {"id": r.pk, "name": r.name, "permissions": r.permissions}
                    for r in staff.activity_roles(self.org)
                ],
                "kinds": [
                    {"value": value, "label": str(label)}
                    for value, label in Employment.Kind.choices
                ],
            }
        )

    @extend_schema(request=None)
    @transaction.atomic
    def post(self, request, org_id: int):
        step_up.require(request)
        employment, invited = staff.create(self.org, request.user, self._data())
        row = self._row(employment)
        row["invited"] = invited
        return Response(row, status=status.HTTP_201_CREATED)


class StaffDetailView(_StaffBase):
    @extend_schema(request=None)
    def get(self, request, org_id: int, pk: int):
        return Response(self._row(self._get(pk)))

    @extend_schema(request=None)
    @transaction.atomic
    def patch(self, request, org_id: int, pk: int):
        step_up.require(request)
        with _keeps_roles_manage(request.user, self.org):
            staff.update(self.org, request.user, pk, self._data())
        return Response(self._row(self._get(pk)))


def _day(value) -> datetime.date:
    if value in (None, ""):
        return timezone.localdate()
    try:
        return datetime.date.fromisoformat(str(value))
    except ValueError:
        raise serializers.ValidationError({"day": gettext("Ungültiges Datum.")}) from None


class StaffEndView(_StaffBase):
    """GET: was am Tag ``?day=`` endet (Rückfrage). POST ``{"day"}``: beenden."""

    @extend_schema(request=None)
    def get(self, request, org_id: int, pk: int):
        employment = self._get(pk)
        return Response(staff.end_preview(self.org, employment, _day(request.GET.get("day"))))

    @extend_schema(request=None)
    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        step_up.require(request)
        day = _day(self._data().get("day"))
        with _keeps_roles_manage(request.user, self.org):
            employment = staff.end(self.org, request.user, pk, day)
        return Response(self._row(self._get(employment.pk)))


class StaffTemplatesView(_StaffBase):
    """Vorlagen für Tätigkeitsrollen; POST ``{"template"}`` legt eine Rolle daraus an."""

    @extend_schema(request=None)
    def get(self, request, org_id: int):
        return Response(staff.templates(self.org))

    @extend_schema(request=None)
    @transaction.atomic
    def post(self, request, org_id: int):
        step_up.require(request)
        role = staff.role_from_template(self.org, request.user, self._data().get("template"))
        return Response(
            {"id": role.pk, "name": role.name, "permissions": role.permissions},
            status=status.HTTP_201_CREATED,
        )
