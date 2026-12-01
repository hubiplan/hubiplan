"""Weitergabe der Termine nach oben und unten und Veröffentlichung des Kalenders."""

from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import diff, snapshot
from organizations.models import Organization
from organizations.terms import fill

from . import (
    services,
)
from .data import (
    publication_data,
)
from .models import (
    CalendarPublication,
)
from .views import (
    DeptCalendarMixin,
    OrgCalendarMixin,
)


class SharingSerializer(serializers.Serializer):
    share_up = serializers.BooleanField(required=False)
    share_down = serializers.BooleanField(required=False)


class UnitSharingSerializer(SharingSerializer):
    id = serializers.IntegerField()


class _Sharing(APIView):
    """GET: Voreinstellung der Weitergabe · PATCH: ändern.

    Die Einheit entscheidet selbst. Untereinheiten ohne eigene Verwaltung des
    Kalenders stellt die Einheit darüber ein (``units``).
    """

    def owner(self):
        return self.viewer.department or self.viewer.org

    def owner_editable(self) -> bool:
        if not self.viewer.can_manage:
            return False
        if self.viewer.department is not None:
            return services.has_own_calendar_admin(self.viewer.department)
        return True

    def managed_units(self) -> list:
        """Untereinheiten direkt darunter, über die diese Sicht entscheidet."""
        from organizations.models import Department

        if not self.viewer.can_manage:
            return []
        org = self.viewer.org
        if self.viewer.department is None:
            if org.type != Organization.Type.CLUB:
                return []
            units = Department.objects.filter(organization=org, parent=org)
        else:
            units = Department.objects.filter(organization=org, parent=self.viewer.department)
        return [u for u in units.order_by("sort_order", "name") if u.is_active]

    def data(self) -> dict:
        owner = self.owner()
        org = self.viewer.org
        if self.viewer.department is None:
            up_possible = bool(
                org.type == Organization.Type.CLUB
                and org.parent
                and org.parent.type == Organization.Type.FEDERATION
            )
            down_possible = org.children.exists()
        else:
            up_possible = True
            down_possible = owner.children.exists()
        units = [
            {
                "id": u.pk,
                "name": u.display_name,
                "share_up": u.events_share_up,
                "share_down": u.events_share_down,
                "has_children": u.children.exists(),
                "own_admin": services.has_own_calendar_admin(u),
            }
            for u in self.managed_units()
        ]
        return {
            "share_up": owner.events_share_up,
            "share_down": owner.events_share_down,
            "up_possible": up_possible,
            "down_possible": down_possible,
            "editable": self.owner_editable(),
            "units": units,
        }

    def get(self, request, **kwargs):
        return Response(self.data())

    @transaction.atomic
    def patch(self, request, **kwargs):
        self.require_manage()
        ser = SharingSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        if ser.validated_data:
            if not self.owner_editable():
                raise PermissionDenied(
                    gettext(
                        "Das entscheidet die übergeordnete Einheit, solange es hier keine eigene "
                        "Verwaltung des Kalenders gibt."
                    )
                )
            self._apply(self.owner(), ser.validated_data)
        units = request.data.get("units") or []
        if units:
            useries = UnitSharingSerializer(data=units, many=True)
            useries.is_valid(raise_exception=True)
            managed = {u.pk: u for u in self.managed_units()}
            for item in useries.validated_data:
                unit = managed.get(item["id"])
                if unit is None:
                    raise NotFound()
                if services.has_own_calendar_admin(unit):
                    raise PermissionDenied(
                        fill("{e_Diese} entscheidet selbst über ihre Termine.", unit)
                    )
                self._apply(unit, {k: v for k, v in item.items() if k != "id"})
        return Response(self.data())

    def _apply(self, owner, values: dict) -> None:
        before = snapshot(owner)
        for key, value in values.items():
            setattr(owner, f"events_{key}", value)
        owner.save(update_fields=[f"events_{k}" for k in values])
        changes = diff(before, snapshot(owner))
        if changes:
            self.audit("update", owner, changes)


class PublicationSerializer(serializers.Serializer):
    is_public = serializers.BooleanField()
    renew = serializers.BooleanField(default=False)


class _Publication(APIView):
    """Öffentlichen Link ein- oder ausschalten oder erneuern."""

    def get(self, request, **kwargs):
        pub = services.publication(self.viewer.org, self.viewer.department)
        return Response(publication_data(request, pub))

    @transaction.atomic
    def put(self, request, **kwargs):
        self.require_manage()
        data = PublicationSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        pub = services.publication(self.viewer.org, self.viewer.department, create=True)
        new = data.validated_data["is_public"]
        label = f" ({self.viewer.department.name})" if self.viewer.department else ""
        if data.validated_data["renew"]:
            pub.public_key = CalendarPublication.new_key()
            self.audit("update", pub, {f"Kalender-Link{label}": ["alt", "erneuert"]})
        if pub.is_public != new:
            self.audit("update", pub, {f"Kalender öffentlich{label}": [pub.is_public, new]})
            pub.is_public = new
        pub.save()
        return Response(publication_data(request, pub))


# Vorstand
class OrgSharingView(OrgCalendarMixin, _Sharing):
    pass


class DeptSharingView(DeptCalendarMixin, _Sharing):
    pass


class OrgPublicationView(OrgCalendarMixin, _Publication):
    pass


class DeptPublicationView(DeptCalendarMixin, _Publication):
    pass
