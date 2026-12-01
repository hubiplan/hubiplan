"""Views für Ehrentitel und ihre Verleihungen (Fachlogik: ``honorary.py``)."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response

from access.api_base import AuditMixin, OrgScopedMixin
from access.catalog import MEMBERS_EDIT, MEMBERS_VIEW, SETTINGS_EDIT
from access.reorder import reorder_response
from audit.log import diff, record, snapshot
from core.versioning import lock_and_check
from organizations.models import Organization

from .honorary import AwardSerializer, HonoraryTitleSerializer, stale_award, visible_orgs
from .models import HonoraryTitle, HonoraryTitleAward, Membership


class HonoraryTitleViewSet(OrgScopedMixin, AuditMixin, viewsets.ModelViewSet):
    """Ehrungen der Organisation (lesen: jede Rolle; ändern: Organisation bearbeiten).

    ``?alle=1`` liefert im Verein zusätzlich die Ehrungen des Dachverbands (nur lesen).
    """

    serializer_class = HonoraryTitleSerializer
    allowed_org_types = (Organization.Type.CLUB, Organization.Type.FEDERATION)
    write_permission = SETTINGS_EDIT

    def get_queryset(self):
        qs = HonoraryTitle.objects.select_related("organization")
        if self.action == "list" and self.request.query_params.get("alle") == "1":
            return qs.filter(organization_id__in=visible_orgs(self.org)).order_by(
                "organization__type", "sort_order", "name"
            )
        return qs.filter(organization=self.org)

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["org"] = getattr(self, "org", None)
        return ctx

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org}

    @action(detail=False, methods=["post"])
    def reorder(self, request, *args, **kwargs):
        return reorder_response(
            request, self.org, HonoraryTitle.objects.filter(organization=self.org), "sort_order"
        )

    @action(detail=True, methods=["get"])
    def usage(self, request, org_id: int, pk: int):
        title = self.get_object()
        count = title.awards.count()
        return Response(
            {
                "deletable": count == 0,
                "reasons": [f"{count} Mal verliehen (auch frühere Verleihungen)"] if count else [],
                "is_archived": title.is_archived,
            }
        )

    @transaction.atomic
    def destroy(self, request, *args, **kwargs):
        title = self.get_object()
        if title.awards.exists():
            return Response(
                {
                    "detail": gettext(
                        "„{name}“ ist verliehen und kann nur archiviert werden."
                    ).format(name=title.name),
                    "can_archive": not title.is_archived,
                },
                status=status.HTTP_409_CONFLICT,
            )
        self.perform_destroy(title)
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def archive(self, request, org_id: int, pk: int):
        return self._set_archived(True)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def restore(self, request, org_id: int, pk: int):
        return self._set_archived(False)

    def _set_archived(self, archived: bool):
        title = self.get_object()
        if title.is_archived != archived:
            title.is_archived = archived
            title.save(update_fields=["is_archived"])
            record(
                self.org,
                self.request.user,
                "update",
                title,
                {"archiviert": [not archived, archived]},
            )
        return Response(self.get_serializer(title).data)


class _AwardViewSet(viewsets.ModelViewSet):
    serializer_class = AwardSerializer
    http_method_names = ["get", "post", "patch", "delete", "options", "head"]

    def get_membership(self) -> Membership:  # pragma: no cover - je Unterklasse
        raise NotImplementedError

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        if getattr(self, "org", None) is not None:
            ctx["org"] = self.org
            ctx["person_id"] = self.get_membership().person_id
        return ctx

    def get_queryset(self):
        return HonoraryTitleAward.objects.filter(
            organization=self.org, person_id=self.get_membership().person_id
        ).select_related("title", "organization")

    def audit_orgs(self, membership: Membership) -> list[Organization]:
        return [self.org]

    def _record(self, action_: str, instance, changes: dict):
        membership = self.get_membership()
        for org in self.audit_orgs(membership):
            record(org, self.request.user, action_, instance, changes, person=membership.person)

    def perform_create(self, serializer):
        membership = self.get_membership()
        instance = serializer.save(organization=self.org, person_id=membership.person_id)
        self._record("create", instance, diff({}, snapshot(instance)))

    @transaction.atomic
    def perform_update(self, serializer):
        lock_and_check(self.request, serializer.instance, stale_award())
        before = snapshot(serializer.instance)
        instance = serializer.save()
        changes = diff(before, snapshot(instance))
        if changes:
            self._record("update", instance, changes)

    @transaction.atomic
    def perform_destroy(self, instance):
        lock_and_check(self.request, instance, stale_award())
        self._record("delete", instance, diff(snapshot(instance), {}))
        instance.delete()


class MemberAwardViewSet(OrgScopedMixin, _AwardViewSet):
    """Ehrungen des Vereins an einem Mitglied, auch an eigenen Mitgliedern eines
    Dachverbands (Audit 31.10. M31-02; die Freigabe für Vereinsdaten gilt dafür nicht)."""

    allowed_org_types = (Organization.Type.CLUB, Organization.Type.FEDERATION)
    read_permission = MEMBERS_VIEW
    write_permission = MEMBERS_EDIT

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not self.org.keeps_members:
            raise NotFound()

    def get_membership(self) -> Membership:
        if not hasattr(self, "_membership"):
            self._membership = get_object_or_404(
                Membership.objects.select_related("person"),
                organization=self.org,
                pk=self.kwargs["member_pk"],
            )
        return self._membership


class FederationAwardViewSet(OrgScopedMixin, _AwardViewSet):
    """Ehrungen des Dachverbands an einem Mitglied eines seiner Vereine.

    Die Ehrungen gehören dem Dachverband; dafür genügt der Lesezugriff auf die
    Mitgliedsdaten der Vereine.
    """

    allowed_org_types = (Organization.Type.FEDERATION,)
    read_permission = MEMBERS_VIEW
    write_permission = MEMBERS_EDIT

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if self.org.federation_member_access == "none":
            raise PermissionDenied(
                gettext("Die Plattform hat den Zugriff auf Mitgliedsdaten nicht freigegeben.")
            )

    def audit_orgs(self, membership: Membership) -> list[Organization]:
        return [self.org, membership.organization]

    def get_membership(self) -> Membership:
        if not hasattr(self, "_membership"):
            self._membership = get_object_or_404(
                Membership.objects.select_related("person", "organization"),
                scope=self.org,
                pk=self.kwargs["member_pk"],
            )
        return self._membership
