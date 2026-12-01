from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import generics, serializers, status
from rest_framework.exceptions import NotFound
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.catalog import (
    MEMBERS_EDIT,
    MEMBERS_VIEW,
)
from audit.log import diff, record, snapshot
from changes import idempotency
from core.versioning import lock_and_check
from organizations.models import Organization
from organizations.terms import fill

from . import services
from .listing import filter_members, member_queryset, member_rows
from .models import (
    BillingAddress,
    FederationMember,
    Gender,
    Membership,
)
from .serializers import (
    AdmitSerializer,
    BillingAddressSerializer,
    DuplicateSerializer,
    MemberUpdateSerializer,
    member_detail,
)
from .summary import member_summary
from .update import check_member_version, update_member


class _ClubMixin(OrgScopedMixin):
    """Mitgliedschaften der Einheit selbst: im Verein und, wenn eingeschaltet,
    in der obersten Einheit (eigene Mitglieder des Dachverbands)."""

    allowed_org_types = (Organization.Type.CLUB, Organization.Type.FEDERATION)
    read_permission = MEMBERS_VIEW
    write_permission = MEMBERS_EDIT

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not self.org.keeps_members:
            raise NotFound(fill("{e_Nom} führt keine eigenen Mitglieder.", self.org))

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["org"] = getattr(self, "org", None)
        return ctx


# --- Mitgliederliste ---


class MemberPagination(PageNumberPagination):
    page_size = 50
    page_size_query_param = "page_size"
    max_page_size = 200


class MemberListView(_ClubMixin, generics.GenericAPIView):
    pagination_class = MemberPagination

    @extend_schema(
        parameters=[
            OpenApiParameter("suche", str),
            OpenApiParameter("status", str, enum=["aktiv", "ehemalig", "alle"]),
            OpenApiParameter("art", int),
            OpenApiParameter("typ", str, enum=["person", "organisation"]),
            OpenApiParameter("geschlecht", str, enum=[*Gender.values, "ohne"]),
            OpenApiParameter("abteilung", int),
            OpenApiParameter("ehrentitel", str, description="Nummer oder „mit“ (beliebiger)"),
            OpenApiParameter("haushalt", str, description="Nummer, „mit“ oder „ohne“"),
            OpenApiParameter("sortierung", str),
        ]
    )
    def get(self, request, org_id: int):
        qs = filter_members(member_queryset(self.org), request.query_params, self.org, lazy=True)
        page = self.paginate_queryset(qs)
        return self.get_paginated_response(member_rows(page, self.org))


class DuplicateView(_ClubMixin, APIView):
    read_permission = MEMBERS_EDIT

    def get(self, request, org_id: int):
        params = request.query_params
        if params.get("typ") == "organisation":
            name = (params.get("name") or "").strip()
            found = (
                services.find_duplicates(self.org, name, "", None, organization=True)
                if name
                else []
            )
            return Response(DuplicateSerializer(found, many=True, context={"org": self.org}).data)
        if not params.get("geburtsdatum"):
            # Ohne Geburtsdatum nur eigene Mitglieder gleichen Namens zeigen
            found = services.club_namesakes(
                self.org, params.get("name", ""), params.get("vorname", "")
            )
            return Response(DuplicateSerializer(found, many=True, context={"org": self.org}).data)
        try:
            birth_date = serializers.DateField().to_internal_value(params.get("geburtsdatum"))
        except serializers.ValidationError:
            return Response([])
        found = services.find_duplicates(
            self.org, params.get("name", ""), params.get("vorname", ""), birth_date
        )
        return Response(DuplicateSerializer(found, many=True, context={"org": self.org}).data)


class AdmitView(_ClubMixin, APIView):
    @transaction.atomic
    def post(self, request, org_id: int):
        data = AdmitSerializer(data=request.data, context={"org": self.org})
        data.is_valid(raise_exception=True)
        # Dieselbe Aufnahme erneut gesendet: keine zweite Person anlegen
        claim = idempotency.claim(request, f"members.admit.{self.org.pk}")
        if claim.done:
            membership = get_object_or_404(
                Membership.objects.select_related("person"),
                organization=self.org,
                pk=claim.result.get("membership", 0),
            )
            return Response(member_detail(membership, self.org), status=status.HTTP_200_OK)
        # Vorhandene Person: gemeinsame Anschrift nicht überschreiben (Audit 02.11. GA-S01)
        membership = services.admit(self.org, data.validated_data, keep_contact=True)
        claim.remember({"membership": membership.pk})
        record(
            self.org,
            request.user,
            "create",
            membership,
            {"Mitgliedsart": [None, data.validated_data["member_type"].name]},
            person=membership.person,
        )
        return Response(member_detail(membership, self.org), status=status.HTTP_201_CREATED)


class MemberDetailView(_ClubMixin, APIView):
    def get_membership(self) -> Membership:
        return get_object_or_404(
            Membership.objects.select_related("person"),
            organization=self.org,
            pk=self.kwargs["pk"],
        )

    def get(self, request, org_id: int, pk: int):
        membership = self.get_membership()
        data = member_detail(membership, self.org)
        # Nur beim Aufruf der Akte, nicht bei jedem Speichern (S-03 A3)
        data["summary"] = member_summary(membership, self.org, self.org_permissions)
        return Response(data)

    @transaction.atomic
    def patch(self, request, org_id: int, pk: int):
        # Gesperrt und frisch gelesen: gleichzeitige Änderungen anderer Felder bleiben
        membership = get_object_or_404(
            Membership.objects.select_related("person").select_for_update(),
            organization=self.org,
            pk=self.kwargs["pk"],
        )
        check_member_version(request, membership)
        data = MemberUpdateSerializer(data=request.data, partial=True)
        data.is_valid(raise_exception=True)
        if membership.managed_by_id:
            locked = sorted(
                set(data.validated_data)
                & {
                    "last_name",
                    "first_name",
                    "birth_date",
                    "gender",
                    "title",
                    *services.ORGANIZATION_FIELDS,
                    "size",
                    *services.CONTACT_FIELDS,
                }
            )
            if locked:
                raise serializers.ValidationError(
                    {
                        "detail": gettext(
                            "Stammdaten und Kontakt pflegt die ausgegliederte Untereinheit "
                            "auf ihrer "
                            "Instanz. Bitte eine Korrektur vorschlagen."
                        )
                    }
                )
        update_member(self.org, membership, data.validated_data, request.user)
        return Response(member_detail(membership, self.org))


class FederationEntrySerializer(serializers.Serializer):
    manual_entry_date = serializers.DateField(allow_null=True)


class BillingAddressView(_ClubMixin, APIView):
    """Abweichende Rechnungsanschrift einer Mitgliedschaft setzen oder entfernen (J3)."""

    @transaction.atomic
    def put(self, request, org_id: int, pk: int):
        membership = get_object_or_404(
            Membership.objects.select_related("person").select_for_update(),
            organization=self.org,
            pk=pk,
        )
        instance = BillingAddress.objects.filter(membership=membership).first()
        if instance is not None:
            lock_and_check(request, instance)
        before = snapshot(instance) if instance else {}
        data = BillingAddressSerializer(instance, data=request.data, partial=instance is not None)
        data.is_valid(raise_exception=True)
        saved = data.save(organization=self.org, membership=membership)
        record(
            self.org,
            request.user,
            "update" if instance else "create",
            saved,
            diff(before, snapshot(saved)),
            person=membership.person,
        )
        return Response(member_detail(membership, self.org))

    @transaction.atomic
    def delete(self, request, org_id: int, pk: int):
        membership = get_object_or_404(
            Membership.objects.select_related("person"), organization=self.org, pk=pk
        )
        instance = BillingAddress.objects.filter(membership=membership).first()
        if instance is not None:
            lock_and_check(request, instance)
            record(
                self.org,
                request.user,
                "delete",
                instance,
                diff(snapshot(instance), {}),
                person=membership.person,
            )
            instance.delete()
            membership = Membership.objects.select_related("person").get(pk=membership.pk)
        return Response(member_detail(membership, self.org))


class FederationEntryView(_ClubMixin, APIView):
    """Eintritt in den Dachverband von Hand setzen (Altdaten)."""

    def patch(self, request, org_id: int, pk: int):
        membership = get_object_or_404(Membership, organization=self.org, pk=pk)
        fm = FederationMember.objects.filter(person=membership.person).first()
        if fm is None:
            raise serializers.ValidationError(
                gettext("Die Person ist (noch) kein Verbandsmitglied.")
            )
        data = FederationEntrySerializer(data=request.data)
        data.is_valid(raise_exception=True)
        before = snapshot(fm)
        fm.manual_entry_date = data.validated_data["manual_entry_date"]
        fm.save()
        record(
            self.org,
            request.user,
            "update",
            fm,
            diff(before, snapshot(fm)),
            person=membership.person,
        )
        return Response(member_detail(membership, self.org))
