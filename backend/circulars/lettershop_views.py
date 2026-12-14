"""Briefversand über einen Dienstleister: Zugang der Einheit und Einreichen der Briefe.

- ``orgs/<id>/circulars/lettershop/`` GET Zugang (ohne Schlüssel), PUT speichern, DELETE
  entfernen (Recht „Rundschreiben versenden“).
- ``…/circulars/<id>/lettershop/`` GET Kosten der offenen Briefe, POST einreichen.
"""

from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.catalog import CIRCULARS_EDIT, CIRCULARS_VIEW
from audit.log import record
from organizations.models import Organization

from . import lettershop
from .lettershop_models import LetterService


class LetterServiceSerializer(serializers.Serializer):
    username = serializers.CharField(max_length=100, allow_blank=True, required=False)
    api_key = serializers.CharField(
        max_length=200, allow_blank=True, required=False, write_only=True
    )
    live = serializers.BooleanField(required=False)
    color = serializers.BooleanField(required=False)
    duplex = serializers.BooleanField(required=False)


def service_data(service: LetterService | None) -> dict:
    if service is None:
        return {
            "configured": False,
            "provider": "letterxpress",
            "username": "",
            "has_key": False,
            "live": False,
            "color": False,
            "duplex": True,
        }
    return {
        "configured": bool(service.username and service.api_key),
        "provider": service.provider,
        "username": service.username,
        "has_key": bool(service.api_key),
        "live": service.live,
        "color": service.color,
        "duplex": service.duplex,
    }


class LetterServiceView(OrgScopedMixin, APIView):
    """Zugang zum Briefdienstleister der Einheit; der Schlüssel geht nie wieder hinaus."""

    read_permission = CIRCULARS_VIEW
    write_permission = CIRCULARS_EDIT
    allowed_org_types = (Organization.Type.FEDERATION, Organization.Type.CLUB)

    def get(self, request, org_id: int):
        return Response(service_data(LetterService.objects.filter(organization=self.org).first()))

    @transaction.atomic
    def put(self, request, org_id: int):
        ser = LetterServiceSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        data = dict(ser.validated_data)
        service, created = LetterService.objects.get_or_create(organization=self.org)
        key = (data.pop("api_key", "") or "").strip()
        if key:
            service.api_key = key
        for field, value in data.items():
            setattr(service, field, value.strip() if isinstance(value, str) else value)
        service.save()
        changes = {k: [None, v] for k, v in data.items()}
        if key:
            changes["API-Schlüssel"] = [None, "neu hinterlegt"]
        record(self.org, request.user, "create" if created else "update", service, changes)
        return Response(service_data(service))

    @transaction.atomic
    def delete(self, request, org_id: int):
        service = LetterService.objects.filter(organization=self.org).first()
        if service is not None:
            record(self.org, request.user, "delete", service, {"Briefdienst": ["hinterlegt", None]})
            service.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class _LetterShop(APIView):
    """GET: Kosten der offenen Briefe · POST: offene Briefe beim Dienstleister einreichen."""

    def get(self, request, pk: int, **kwargs):
        circular = self.get_circular(pk)
        self.check_audience(circular)
        try:
            return Response(lettershop.quote(circular))
        except lettershop.LetterError as exc:
            raise ValidationError({"detail": exc.message}) from exc

    def post(self, request, pk: int, **kwargs):
        circular = self.get_circular(pk)
        self.check_audience(circular)
        if request.data.get("confirm") is not True:
            raise ValidationError({"confirm": [gettext("Bitte das Einreichen bestätigen.")]})
        try:
            result = lettershop.submit(circular, request.user)
        except lettershop.LetterError as exc:
            raise ValidationError({"detail": exc.message}) from exc
        if result["submitted"]:
            self.audit(
                "update",
                circular,
                {"Briefe beim Briefdienst": [None, f"{result['submitted']} eingereicht"]},
            )
        return Response({**result, **lettershop.quote(circular)})
