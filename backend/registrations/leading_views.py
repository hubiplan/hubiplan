"""Ansichten der Kursleitung im Mitgliederbereich und für Mitarbeitende (``leading.py``)."""

from __future__ import annotations

from django.shortcuts import get_object_or_404
from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from access import leads
from core.tenancy import scope_of, set_rls, user_view
from memberaccess.access import _portal_access

from . import leading, services
from .models import RegistrationSetup


def member_access(user, access_id):
    with user_view(user.pk):
        found = _portal_access(user, access_id)
    set_rls(found.organization_id, user.pk, scope_id=scope_of(found.organization_id))
    # Leiten kann nur das Mitglied selbst, nicht seine Ansprechpartner
    if found.contact_person_id is not None or found.membership_id is None:
        raise NotFound()
    if not found.membership.current_period():
        raise NotFound()
    if not services.module_on(found.organization):
        raise NotFound()
    return found


class Base(APIView):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if "employment_id" in kwargs:
            self.access = leads.staff_access(request.user, kwargs["employment_id"], services.MODULE)
        else:
            self.access = member_access(request.user, kwargs["access_id"])

    def finalize_response(self, request, response, *args, **kwargs):
        response = super().finalize_response(request, response, *args, **kwargs)
        response.setdefault("Cache-Control", "private, no-store")
        return response

    def led_setup(self, pk) -> RegistrationSetup:
        ids = [s.pk for s in leading.led_setups(self.access)]
        return get_object_or_404(
            RegistrationSetup.objects.select_related("event", "organization"),
            pk__in=ids,
            event_id=pk,
        )


class CourseListView(Base):
    def get(self, request, **kwargs):
        return Response(
            {"courses": [leading.course_row(s) for s in leading.led_setups(self.access)]}
        )


class LedCourseView(Base):
    def get(self, request, pk: int, **kwargs):
        return Response(leading.lead_data(self.led_setup(pk)))

    def put(self, request, pk: int, **kwargs):
        setup = self.led_setup(pk)
        leading.save_day(self.access.organization, request.user, setup, request.data)
        return Response(leading.lead_data(setup))
