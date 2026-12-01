"""Untereinheiten: Baum, Auswahl, Logo, Bild der Startseite und Ämter."""

from __future__ import annotations

from django.db import transaction
from django.db.models import Count, ProtectedError, RestrictedError
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import AuditMixin, OrgScopedMixin
from access.catalog import (
    ROLES_EDIT,
    ROLES_VIEW,
    SETTINGS_EDIT,
    SETTINGS_VIEW,
)
from access.reorder import reorder_response
from accounts import step_up
from audit.log import diff, record, snapshot
from core.tenancy import rls_bypass

from . import facts, homepage_preview, steps
from .models import Department, DepartmentRole, Organization
from .serializers import (
    DepartmentChoiceSerializer,
    DepartmentRoleSerializer,
    DepartmentSerializer,
    HomepageImageSerializer,
    current_members_q,
)
from .terms import fill
from .tree import UnitTree
from .views import (
    _LogoMixin,
)
from .workspace_role import ensure_workspace_role


def _check_move_locked(unit, new_parent: int) -> None:
    """Umhängen unter einer Sperre je Bereich erneut prüfen.

    Zwei gleichzeitige Anfragen, die A unter B und B unter A hängen, sahen sonst jede
    für sich einen gültigen Baum und erzeugten zusammen einen Kreis (Gesamtaudit 10.11.
    V02). Die Sperre gilt bis zum Ende der Transaktion; die zweite Anfrage prüft danach
    den neuen Stand und wird abgewiesen."""
    from django.db import connection

    with connection.cursor() as cursor:
        cursor.execute("SELECT pg_advisory_xact_lock(%s, %s)", [unit.organization_id, 400000])
    probe = Department(organization_id=unit.organization_id, parent_id=new_parent)
    probe.pk = unit.pk
    error = probe.parent_error()
    if error:
        raise serializers.ValidationError({"parent_unit": error})


class DepartmentViewSet(OrgScopedMixin, AuditMixin, viewsets.ModelViewSet):
    serializer_class = DepartmentSerializer
    read_permission = SETTINGS_VIEW
    write_permission = SETTINGS_EDIT
    allowed_org_types = (Organization.Type.CLUB,)

    def get_queryset(self):
        return (
            Department.objects.filter(organization=self.org)
            .select_related("organization__parent__parent")
            .prefetch_related("unit_roles__assignments__membership__person")
            .annotate(
                current_member_count=Count(
                    "unit_memberships__membership",
                    filter=current_members_q("unit_memberships__"),
                    distinct=True,
                )
            )
        )

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["org"] = getattr(self, "org", None)
        return ctx

    def list(self, request, *args, **kwargs):
        # Baumreihenfolge: jede Einheit vor ihren Untereinheiten
        units = list(self.filter_queryset(self.get_queryset()))
        tree = UnitTree.of(self.org.pk)
        order = {pk: i for i, pk in enumerate(tree.ordered())}
        units.sort(key=lambda u: order.get(u.pk, len(order)))
        context = {**self.get_serializer_context(), "tree": tree}
        return Response(self.get_serializer_class()(units, many=True, context=context).data)

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org}

    def perform_create(self, serializer):
        super().perform_create(serializer)
        ensure_workspace_role(serializer.instance)
        homepage_preview.schedule(serializer.instance)

    @action(detail=False, methods=["post"])
    def reorder(self, request, *args, **kwargs):
        """Reihenfolge der Untereinheiten unter einer Einheit (``parent``; leer: oberste Ebene)."""
        parent = request.data.get("parent") or self.org.pk
        if not isinstance(parent, int):
            raise serializers.ValidationError({"parent": gettext("Unbekannte Einheit.")})
        return reorder_response(
            request,
            self.org,
            Department.objects.filter(organization=self.org, parent_id=parent),
            "sort_order",
        )

    @action(detail=True, methods=["post"])
    def manager(self, request, *args, **kwargs):
        """Ersten Verwalter einrichten: Rolle „Leitung“ mit allen Rechten + Zugang."""
        if ROLES_EDIT not in self.org_permissions:
            from rest_framework.exceptions import PermissionDenied

            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))
        # Vergibt eine Leitungs- bzw. Vorstandsrolle (Sicherheitsprüfung 29.11.2026, M-02)
        step_up.require(request)

        unit = self.get_object()
        _not_remote(unit)
        member_id = request.data.get("member")
        membership = (
            facts.ask("members.record", self.org, member_id) if str(member_id).isdigit() else None
        )
        if membership is None:
            raise serializers.ValidationError({"member": gettext("Unbekanntes Mitglied.")})
        result = steps.run("portal.setup_unit_manager", self.org, unit, membership, request.user)
        return Response(
            {
                "email": result.email,
                "role": result.role,
                "workspace_role": result.workspace_role,
                "mail": result.mail,
            }
        )

    def perform_update(self, serializer):
        _not_remote(serializer.instance)
        old_parent = serializer.instance.parent_id
        with transaction.atomic():
            new_parent = serializer.validated_data.get("parent_id", old_parent)
            if new_parent != old_parent:
                _check_move_locked(serializer.instance, new_parent)
            super().perform_update(serializer)
        unit = serializer.instance
        if unit.parent_id != old_parent:
            # Umgehängt: Bezeichnung nach der Vorgabe der neuen übergeordneten Einheit
            above = Organization.objects.get(pk=unit.parent_id)
            unit.label = above.department_label
            unit.label_plural = above.department_label_plural
            unit.label_gender = above.department_label_gender
            unit.label_genitive = above.department_label_genitive
            unit.label_en = above.department_label_en
            unit.label_plural_en = above.department_label_plural_en
            unit.save(
                update_fields=[
                    "label",
                    "label_plural",
                    "label_gender",
                    "label_genitive",
                    "label_en",
                    "label_plural_en",
                ]
            )
        ensure_workspace_role(unit)
        # Neue Homepage: Vorschaubild einmal im Hintergrund holen
        homepage_preview.schedule(unit)

    @transaction.atomic
    def perform_destroy(self, instance):
        if instance.is_remote:
            raise serializers.ValidationError(
                gettext(
                    "Diese Einheit liegt auf einer anderen Instanz. Zum Entfernen die "
                    "Kopplung unter Verbund lösen."
                )
            )
        if Department.objects.filter(parent=instance).exists():
            raise serializers.ValidationError(
                fill(
                    "{e_Diese} hat noch {pl} und kann deshalb nicht gelöscht werden.",
                    instance,
                )
            )
        if what := facts.ask("finance.records_of", instance):
            raise serializers.ValidationError(
                fill(
                    "{e_Diese} hat " + what + " und kann deshalb nicht gelöscht werden "
                    "(Aufbewahrungspflicht). Setze {e_akk} stattdessen auf inaktiv.",
                    instance,
                )
            )
        try:
            # Ohne RLS-Sicht, damit auch Rollen, Konten und Einstellungen im eigenen
            # Arbeitsbereich der Einheit mitgelöscht werden (sonst Fremdschlüsselfehler).
            # Mitglieder, Untereinheiten und Finanzdaten sind oben bzw. per PROTECT geprüft.
            with transaction.atomic(), rls_bypass():
                super().perform_destroy(instance)
        except (ProtectedError, RestrictedError) as exc:
            raise serializers.ValidationError(
                fill(
                    "{e_Diese} hat noch (auch frühere) Mitglieder oder Rolleninhaber und kann "
                    "deshalb nicht gelöscht werden. Setze {e_akk} stattdessen auf inaktiv.",
                    instance,
                )
            ) from exc


class DepartmentChoicesViewSet(DepartmentViewSet):
    """Untereinheiten für Auswahlfelder, ohne Zugriff auf ihre Verwaltung."""

    serializer_class = DepartmentChoiceSerializer
    read_permission = None  # Die explizit begrenzte Basisauskunft reicht jeder aktiven Rolle.
    http_method_names = ["get", "head", "options"]

    def get_queryset(self):
        qs = Department.objects.filter(organization=self.org).select_related(
            "organization__parent__parent"
        )
        if ROLES_VIEW in self.org_permissions:
            qs = qs.prefetch_related("unit_roles__assignments__membership__person")
        return qs


def _not_remote(unit) -> None:
    if unit.is_remote:
        raise serializers.ValidationError(
            {
                "detail": gettext(
                    "Diese Einheit liegt auf einer anderen Instanz und pflegt sich dort."
                )
            }
        )


class DepartmentLogoView(OrgScopedMixin, _LogoMixin, APIView):
    write_permission = SETTINGS_EDIT
    allowed_org_types = (Organization.Type.CLUB,)

    def get_logo_owner(self):
        unit = get_object_or_404(Department, organization=self.org, pk=self.kwargs["pk"])
        _not_remote(unit)
        return unit


class DepartmentLogoDarkView(DepartmentLogoView):
    logo_field = "logo_dark"


class DepartmentHomepageImageView(OrgScopedMixin, APIView):
    """Eigenes Vorschaubild der Homepage (Ersatz, wenn die Homepage keins liefert).

    POST lädt ein eigenes Bild hoch, das nie automatisch ersetzt wird. DELETE
    entfernt das Bild und holt es neu von der Homepage.
    """

    parser_classes = [MultiPartParser, FormParser]
    write_permission = SETTINGS_EDIT
    allowed_org_types = (Organization.Type.CLUB,)

    def unit(self) -> Department:
        unit = get_object_or_404(Department, organization=self.org, pk=self.kwargs["pk"])
        _not_remote(unit)
        return unit

    def post(self, request, *args, **kwargs):
        unit = self.unit()
        serializer = HomepageImageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        before = snapshot(unit)
        if unit.website_image:
            unit.website_image.delete(save=False)
        unit.website_image = serializer.validated_data["image"]
        unit.website_image_custom = True
        unit.save()
        record(self.org, request.user, "update", unit, diff(before, snapshot(unit)))
        return Response({"website_image_url": unit.website_image.url})

    def delete(self, request, *args, **kwargs):
        """Eigenes Bild weg und sofort neu von der Homepage holen (dauert wenige
        Sekunden); die Antwort sagt, warum kein Bild kam."""
        unit = self.unit()
        before = snapshot(unit)
        if unit.website_image:
            unit.website_image.delete(save=False)
        unit.website_image = ""
        unit.website_image_custom = False
        unit.website_image_for = ""
        unit.save()
        reason = homepage_preview.refresh(unit)
        record(self.org, request.user, "update", unit, diff(before, snapshot(unit)))
        return Response(
            {
                "website_image_url": unit.website_image.url if unit.website_image else None,
                "message": reason,
            }
        )


class DepartmentRoleViewSet(OrgScopedMixin, AuditMixin, viewsets.ModelViewSet):
    serializer_class = DepartmentRoleSerializer
    read_permission = ROLES_VIEW
    write_permission = ROLES_EDIT
    allowed_org_types = (Organization.Type.CLUB,)

    def get_queryset(self):
        return (
            DepartmentRole.objects.filter(organization=self.org)
            .select_related("department")
            .prefetch_related("assignments__membership__person")
        )

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["org"] = getattr(self, "org", None)
        return ctx

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org}

    @action(detail=False, methods=["post"])
    def reorder(self, request, *args, **kwargs):
        """Reihenfolge der Rollen einer Untereinheit (``department``)."""
        department = request.data.get("department")
        if not isinstance(department, int):
            raise serializers.ValidationError({"department": gettext("Unbekannte Einheit.")})
        return reorder_response(
            request,
            self.org,
            DepartmentRole.objects.filter(organization=self.org, department_id=department),
            "position",
            also=("website_position",),
        )

    def perform_update(self, serializer):
        # Rechte einer Einheitsrolle ändern wie Rollen der Einheit nur mit frischer Bestätigung
        # (Sicherheitsprüfung 29.11.2026, M-02)
        wanted = serializer.validated_data.get("permissions")
        if wanted is not None and set(wanted) != set(serializer.instance.permissions or []):
            step_up.require(self.request)
        super().perform_update(serializer)

    @transaction.atomic
    def perform_destroy(self, instance):
        # Die Rolle verschwindet auch bei ihren (früheren) Inhabern
        steps.run("members.remove_role_holders", self.org, self.request.user, instance)
        super().perform_destroy(instance)
