"""Öffentliche View für die Teilnahme per Link (Fachlogik: ``link.py``)."""

from __future__ import annotations

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework.exceptions import NotFound
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from access.modules import module_on
from core.ratelimit import TooMany, client_ip, too_many
from core.tenancy import rls_bypass
from members.models import Membership
from organizations.imprint import ensure as ensure_imprint

from . import services
from .link import GRACE, RATE, _no_store, parse
from .models import Survey, SurveyParticipation


class PublicSurveyView(APIView):
    """GET: Umfrage, eigene Antwort, Ergebnis · POST: Antworten speichern."""

    authentication_classes: list = []
    permission_classes = [AllowAny]

    def resolve(self, request, value: str, *, lock: bool = False):
        key = f"survey-link:{client_ip(request)}"
        if too_many(key, RATE[0], RATE[1]):
            raise TooMany(key, "aufrufe")
        ids = parse(value)
        invalid = gettext("Dieser Link ist ungültig oder abgelaufen.")
        if ids is None:
            raise NotFound(invalid)
        survey_id, membership_id = ids
        with rls_bypass():
            qs = Survey.objects.select_related("organization", "department", "event")
            if lock:
                qs = qs.select_for_update(of=("self",))
            survey = qs.filter(pk=survey_id).first()
            if (
                survey is None
                or not survey.organization.is_active
                or not module_on(survey.organization, "surveys")
                or survey.status == Survey.Status.DRAFT
                or (survey.closes_at and survey.closes_at + GRACE < timezone.now())
                or not services.is_eligible(survey, membership_id)
            ):
                raise NotFound(invalid)
            membership = Membership.objects.select_related("person", "organization").get(
                pk=membership_id
            )
        return survey, membership

    def data(self, survey: Survey, membership: Membership) -> dict:
        from .portal import survey_data

        with rls_bypass():
            row = survey_data(survey, membership.pk)
            imprint_key = ensure_imprint(survey.organization).public_key
        return {
            "club": survey.organization.name,
            "imprint_key": imprint_key,
            "first_name": membership.person.first_name,
            "survey": row,
        }

    def get(self, request, token: str):
        survey, membership = self.resolve(request, token)
        return _no_store(Response(self.data(survey, membership)))

    @transaction.atomic
    def post(self, request, token: str):
        survey, membership = self.resolve(request, token, lock=True)
        with rls_bypass():
            services.save_answers(
                survey,
                membership,
                request.data.get("answers"),
                source=SurveyParticipation.Source.LINK,
            )
        return _no_store(Response(self.data(survey, membership)))
