"""View für die Erinnerungen an verliehene Instrumente (Fachlogik: ``custody_reminders.py``)."""

from __future__ import annotations

from django.db import transaction
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.modules import module_on

from .custody_reminders import PreferenceInput, synchronize
from .models import MusicReminderPreference


class CustodyReminderView(OrgScopedMixin, APIView):
    allowed_org_types = ("club", "federation")
    read_permission = "music.view"
    write_permission = "todos.edit"

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not module_on(self.org, "music"):
            raise NotFound()
        if not {"music.view", "todos.view"} <= self.org_permissions:
            raise PermissionDenied()

    def get(self, request, org_id):
        pref = MusicReminderPreference.objects.filter(
            organization=self.org, user=request.user
        ).first()
        return Response(
            PreferenceInput(pref).data
            if pref
            else {"enabled": False, "days_ahead": 7, "scores": True, "equipment": True}
        )

    @transaction.atomic
    def post(self, request, org_id):
        form = PreferenceInput(data=request.data)
        form.is_valid(raise_exception=True)
        pref, _ = MusicReminderPreference.objects.get_or_create(
            organization=self.org, user=request.user
        )
        MusicReminderPreference.objects.select_for_update().get(pk=pref.pk)
        for name, value in form.validated_data.items():
            setattr(pref, name, value)
        pref.save()
        synchronize(pref.pk)
        return Response(PreferenceInput(pref).data)
