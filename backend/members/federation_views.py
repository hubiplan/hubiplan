"""Dachverbandsansicht über alle angeschlossenen Vereine (Meilenstein 6).

Nur wenn die Plattform den Zugriff für diesen Dachverband freigeschaltet hat
(„nur lesen“ oder „lesen und ändern“). Jeder Zugriff wird protokolliert – im
Dachverband und bei Einzelansichten zusätzlich im betroffenen Verein.
"""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.catalog import MEMBERS_EDIT, MEMBERS_VIEW
from audit.log import diff, record, snapshot

from . import services
from .federation import federation_queryset, federation_rows, filter_federation
from .models import Membership
from .serializers import MemberUpdateSerializer, member_detail
from .update import check_member_version
from .views import MemberPagination


class _FederationMixin(OrgScopedMixin):
    allowed_org_types = ("federation",)
    read_permission = MEMBERS_VIEW
    write_permission = MEMBERS_EDIT

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        access = self.org.federation_member_access
        if access == "none":
            raise PermissionDenied(
                gettext("Die Plattform hat den Zugriff auf Mitgliedsdaten nicht freigegeben.")
            )
        if request.method not in ("GET", "HEAD", "OPTIONS") and access != "write":
            raise PermissionDenied(gettext("Der Dachverband darf Mitgliedsdaten nur lesen."))


class FederationMemberListView(_FederationMixin, APIView):
    def get(self, request, org_id: int):
        qs = filter_federation(federation_queryset(self.org), request.query_params)
        paginator = MemberPagination()
        page = paginator.paginate_queryset(qs, request, view=self)
        record(
            self.org,
            request.user,
            "view",
            self.org,
            {"Mitgliederliste": [None, dict(request.query_params.items())]},
        )
        return paginator.get_paginated_response(federation_rows(page))


class FederationClubsView(_FederationMixin, APIView):
    def get(self, request, org_id: int):
        return Response(
            [
                {"id": c.pk, "name": c.display_name}
                for c in self.org.children.filter(type="club", is_active=True)
            ]
        )


class FederationMemberDetailView(_FederationMixin, APIView):
    def membership(self) -> Membership:
        return get_object_or_404(
            Membership.objects.select_related("person", "organization"),
            scope=self.org,
            pk=self.kwargs["pk"],
        )

    def get(self, request, org_id: int, pk: int):
        m = self.membership()
        data = member_detail(m, m.organization)
        data["club"] = m.organization.name
        # Ferne Vereine (Verbund): ändern nur dort, hier höchstens vorschlagen
        data["remote"] = m.organization.is_remote
        data["readonly"] = (
            self.org.federation_member_access != "write"
            or MEMBERS_EDIT not in self.org_permissions
            or m.organization.is_remote
        )
        # Zugriff protokollieren: im Dachverband und im betroffenen Verein
        changes = {"Zugriff durch Dachverband": [None, self.org.name]}
        record(self.org, request.user, "view", m, changes, person=m.person)
        record(m.organization, request.user, "view", m, changes, person=m.person)
        return Response(data)

    @transaction.atomic
    def patch(self, request, org_id: int, pk: int):
        m = self.membership()
        if m.organization.is_remote:
            raise PermissionDenied(
                gettext(
                    "Die Person gehört zu einer Einheit auf einer anderen Instanz. Bitte "
                    "eine Korrektur vorschlagen."
                )
            )
        # Gleichzeitiges Bearbeiten: dieselbe Fassung wie in der Akte des Vereins
        Membership.objects.select_for_update().filter(pk=m.pk).first()
        m.refresh_from_db(fields=["version"])
        check_member_version(request, m)
        data = MemberUpdateSerializer(data=request.data, partial=True)
        data.is_valid(raise_exception=True)
        values = data.validated_data
        person = m.person
        before = snapshot(person)
        for f in ("last_name", "first_name", "birth_date", "gender", "title"):
            if f in values:
                setattr(person, f, values[f])
        person.save()
        changes = diff(before, snapshot(person))
        contact = {k: values[k] for k in services.CONTACT_FIELDS if k in values}
        if contact:
            old = services.contact_for(person, m.organization)
            new = services.save_contact(person, m.organization, contact)
            changes.update(diff(snapshot(old) if old else {}, snapshot(new)))
        changes.pop("Verbandsbereich", None)
        changes.pop("person", None)
        if not changes:
            raise serializers.ValidationError(gettext("Keine Änderungen."))
        m.save(update_fields=["version", "updated_at"])
        changes["geändert durch Dachverband"] = [None, self.org.name]
        record(self.org, request.user, "update", m, changes, person=person)
        record(m.organization, request.user, "update", m, changes, person=person)
        detail = member_detail(m, m.organization)
        detail["club"] = m.organization.name
        detail["readonly"] = False
        return Response(detail)
