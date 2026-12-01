"""Views der Plattformverwaltung für Köderdaten (Fachlogik: ``decoys.py``)."""

from __future__ import annotations

from drf_spectacular.utils import extend_schema
from rest_framework import serializers
from rest_framework.response import Response
from rest_framework.views import APIView

from core.tenancy import rls_bypass

from .decoys import create, delete, state
from .models import DecoyHit
from .views import IsPlatformAdmin


class _CreateSerializer(serializers.Serializer):
    email = serializers.CharField(required=False, allow_blank=True, max_length=254)


@extend_schema(request=_CreateSerializer, responses=dict)
class PlatformDecoysView(APIView):
    """GET: Köder und Auslösungen. POST: Köder anlegen."""

    permission_classes = [IsPlatformAdmin]

    def get(self, request):
        return Response(state())

    def post(self, request):
        data = _CreateSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        create(data.validated_data.get("email", ""))
        return Response(state(), status=201)


@extend_schema(request=None, responses=dict)
class PlatformDecoyView(APIView):
    """DELETE: einen Köder entfernen."""

    permission_classes = [IsPlatformAdmin]

    def delete(self, request, pk: int):
        delete(pk)
        return Response(state())


@extend_schema(request=None, responses=dict)
class PlatformDecoyHitsView(APIView):
    """DELETE: alle Auslösungen entfernen (geklärt)."""

    permission_classes = [IsPlatformAdmin]

    def delete(self, request):
        with rls_bypass():
            DecoyHit.objects.all().delete()
        return Response(state())
