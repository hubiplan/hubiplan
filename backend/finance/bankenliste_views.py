"""Plattformverwaltung: FinTS-Bankenliste des Betreibers einspielen.

Nur für die Plattform-Administration und nur, wenn die Bankanbindung auf der Instanz eingerichtet
ist. Hochladen und Löschen verlangen einen frischen zweiten Faktor. Angenommen wird die ZIP der
Deutschen Kreditwirtschaft oder die CSV daraus. Die Liste wird nie ausgeliefert; die Antwort
nennt nur, ob eine vorliegt, seit wann und wie viele Banken sie mit FinTS-Adresse enthält.
Fachlogik: ``bankenliste.py``.
"""

from __future__ import annotations

from django.utils.translation import gettext
from drf_spectacular.utils import extend_schema
from rest_framework import serializers, status
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts import step_up
from audit.log import record
from organizations.models import Organization, PlatformSettings
from organizations.views import IsPlatformAdmin

from . import bankenliste
from .bankweg import fints_available


class _UploadSerializer(serializers.Serializer):
    file = serializers.FileField()


def _log(request, text: str) -> None:
    record(
        Organization.platform(),
        request.user,
        "update",
        PlatformSettings.load(),
        {"FinTS-Bankenliste": [None, text]},
    )


@extend_schema(request=_UploadSerializer, responses=dict)
class PlatformBankListView(APIView):
    """GET: Zustand. POST: Bankenliste einspielen (ZIP oder CSV). DELETE: Bankenliste löschen."""

    permission_classes = [IsPlatformAdmin]
    parser_classes = [MultiPartParser, FormParser]

    def _require_available(self):
        if not fints_available():
            raise serializers.ValidationError(
                gettext("Die Bankanbindung ist auf diesem Server nicht eingerichtet.")
            )

    def get(self, request):
        return Response(bankenliste.status())

    def post(self, request):
        self._require_available()
        step_up.require(request)
        data = _UploadSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        upload = data.validated_data["file"]
        if upload.size > bankenliste.MAX_UPLOAD:
            return Response(
                {"file": [gettext("Die Datei ist zu groß.")]}, status=status.HTTP_400_BAD_REQUEST
            )
        try:
            count = bankenliste.store(bankenliste.csv_from_upload(upload.read()))
        except bankenliste.ListError as exc:
            return Response({"file": [exc.message]}, status=status.HTTP_400_BAD_REQUEST)
        _log(request, f"eingespielt ({count} Banken)")
        return Response(bankenliste.status())

    def delete(self, request):
        step_up.require(request)
        try:
            removed = bankenliste.remove()
        except bankenliste.ListError as exc:
            return Response({"detail": exc.message}, status=status.HTTP_400_BAD_REQUEST)
        if removed:
            _log(request, "gelöscht")
        return Response(bankenliste.status())
