"""Abwesenheitszeiträume für die Musikverwaltung und den eigenen Mitgliederzugang."""

from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import serializers
from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import revalidate
from core import idempotency
from core.tenancy import tenant_context
from memberaccess.access import _portal_access

from .models import Musician, MusicianAbsence
from .practice_portal import change_own_absence, own_musician
from .serializers import AbsenceSerializer
from .views import MusicViewSet


class AbsenceViewSet(MusicViewSet):
    serializer_class = AbsenceSerializer
    http_method_names = [*MusicViewSet.http_method_names, "delete"]

    def get_queryset(self):
        return super().get_queryset().order_by("starts_at", "pk")

    @transaction.atomic
    def create(self, request, *args, **kwargs):
        key = idempotency.claim(request, f"music.absence.{self.org.pk}", required=True)
        if key.done:
            return Response(key.result, status=201)
        response = super().create(request, *args, **kwargs)
        key.remember(response.data)
        return response

    @transaction.atomic
    def perform_create(self, serializer):
        Musician.objects.select_for_update().get(pk=serializer.validated_data["musician"].pk)
        fresh = revalidate(serializer)
        super().perform_create(fresh)
        serializer.instance = fresh.instance

    @transaction.atomic
    def perform_update(self, serializer):
        Musician.objects.select_for_update().get(pk=serializer.instance.musician_id)
        self._lock_and_refresh(serializer.instance)
        super().perform_update(revalidate(serializer))

    @transaction.atomic
    def perform_destroy(self, instance):
        Musician.objects.select_for_update().get(pk=instance.musician_id)
        super().perform_destroy(instance)


class OwnAbsences(APIView):
    def get(self, request, access_id):
        access = _portal_access(request.user, access_id)
        with tenant_context(access.organization_id, request.user.pk):
            musician = own_musician(access, ("music", "performances"))
            return Response(
                {
                    "enabled": bool(musician),
                    "items": AbsenceSerializer(musician.absences.all(), many=True).data
                    if musician
                    else [],
                }
            )

    @transaction.atomic
    def post(self, request, access_id):
        access = _portal_access(request.user, access_id)
        with tenant_context(access.organization_id, request.user.pk):
            musician = own_musician(access, ("music", "performances"))
            if not musician:
                raise NotFound()
            Musician.objects.select_for_update().get(pk=musician.pk)
            key = idempotency.claim(request, f"music.own_absence.{access.pk}", required=True)
            if key.done:
                return Response(key.result)
            action = serializers.ChoiceField(choices=["save", "delete"]).run_validation(
                request.data.get("action")
            )
            row = None
            if request.data.get("id") is not None:
                pk = serializers.IntegerField(min_value=1).run_validation(request.data["id"])
                row = get_object_or_404(
                    MusicianAbsence.objects.select_for_update(),
                    pk=pk,
                    musician=musician,
                    organization=access.organization,
                )
            result = change_own_absence(
                access.organization, request.user, musician, row, action, request.data
            )
            key.remember(result)
            return Response(result)
