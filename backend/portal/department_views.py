"""Abteilungsbereich: Überblick, Mitglieder, Zugänge, Ämter und Amtsinhaber einer Untereinheit."""

from __future__ import annotations

from django.db import transaction
from django.db.models import Exists, OuterRef, Q
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import has_needed
from access.catalog import (
    LOGINS_EDIT,
    LOGINS_VIEW,
    MEMBERS_EDIT,
    MEMBERS_VIEW,
    ROLES_EDIT,
    ROLES_VIEW,
    catalog_for,
    effective,
)
from access.modules import MODULE_IDS, module_on
from accounts import step_up
from accounts.models import User
from audit.log import diff, record, snapshot
from core.tenancy import scope_of, set_rls
from core.versioning import lock_and_check
from memberaccess.models import PortalAccess
from members import services as member_services
from members.listing import filter_members, member_queryset, member_rows
from members.models import (
    DepartmentMembership,
    DepartmentRoleHolder,
    Membership,
    today,
)
from members.personsearch import ordered
from members.serializers import MemberUpdateSerializer
from members.update import check_member_version, update_member
from members.views import MemberPagination
from organizations.imprint import ensure as ensure_imprint
from organizations.models import DepartmentRole
from organizations.serializers import clean_department_permissions
from organizations.terms import department_terms
from organizations.theme import effective_theme
from organizations.tree import UnitTree, subtree_ids

from . import services
from .changes import dept_member_detail


class DepartmentScopedMixin:
    """API-Ansicht in einer Abteilung (URL-Parameter ``dept_id``)."""

    read_permission: str | None = MEMBERS_VIEW
    write_permission: str | None = MEMBERS_EDIT

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        ctx = services.department_contexts(request.user).get(int(kwargs["dept_id"]))
        if ctx is None:
            raise NotFound()
        needed = (
            self.read_permission
            if request.method in ("GET", "HEAD", "OPTIONS")
            else self.write_permission
        )
        if not has_needed(ctx.permissions, needed):
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))
        self.ctx = ctx
        self.dept = ctx.department
        self.org = ctx.club
        self.dept_permissions = ctx.permissions
        set_rls(self.org.pk, request.user.pk, scope_id=scope_of(self.org.pk))

    def dept_members(self):
        on = today()
        in_dept = DepartmentMembership.objects.filter(
            membership=OuterRef("pk"), department_id__in=subtree_ids(self.dept), valid_from__lte=on
        ).filter(Q(valid_until__isnull=True) | Q(valid_until__gte=on))
        return member_queryset(self.org).filter(Exists(in_dept), is_current=True)

    def get_member(self, pk: int) -> Membership:
        membership = self.dept_members().filter(pk=pk).select_related("person").first()
        if membership is None:
            raise NotFound()
        return membership


def _club_expenses(club) -> bool:
    from expenses.services import enabled

    return enabled(club)


def department_summary(ctx: services.DepartmentContext) -> dict:
    club = ctx.club
    return {
        "id": ctx.department.pk,
        "name": ctx.department.name,
        "display_name": ctx.department.display_name,
        "club_id": club.pk,
        "club_name": club.name,
        "club_display_name": club.display_name,
        # Bezeichnung dieser Einheit: Vorgabe der direkt übergeordneten Einheit
        "label": ctx.department.parent.department_label,
        "terms": department_terms(ctx.department.parent),
        "path": UnitTree.of(club.pk).path(ctx.department.pk),
        "date_precision": ctx.department.effective_date_precision,
        "permissions": sorted(ctx.permissions),
        "theme": effective_theme(ctx.department.ancestors()),
        "events_enabled": "events" in (club.enabled_modules or []),
        "material_enabled": "material" in (club.enabled_modules or []),
        "infrastructure_enabled": "infrastructure" in (club.enabled_modules or []),
        "meetings_enabled": "meetings" in (club.enabled_modules or []),
        "helpers_enabled": "helpers" in (club.enabled_modules or []),
        "surveys_enabled": "surveys" in (club.enabled_modules or []),
        "pinboard_enabled": "pinboard" in (club.enabled_modules or []),
        "training_enabled": "training" in (club.enabled_modules or []),
        "bookings_enabled": "bookings" in (club.enabled_modules or []),
        "expenses_enabled": _club_expenses(club),
        # Für diese Untereinheit wirksame Module (Teilmenge des Vereins, eigene Kasse usw.)
        "modules": [m for m in MODULE_IDS if module_on(ctx.department, m)],
        "imprint_key": ensure_imprint(ctx.department).public_key,
        # Anordnung des Menüs: die des Vereins (konzepte/menue-frei-anordnen.md, MF-5)
        "menu_layout": club.menu_layout,
    }


class DepartmentInfoView(DepartmentScopedMixin, APIView):
    read_permission = None

    def get(self, request, dept_id: int):
        return Response(department_summary(self.ctx))


class DepartmentMemberListView(DepartmentScopedMixin, APIView):
    def get(self, request, dept_id: int):
        params = request.query_params.copy()
        params["status"] = "alle"  # schon auf aktuelle Mitglieder begrenzt
        qs = filter_members(self.dept_members(), params, self.org, lazy=True)
        paginator = MemberPagination()
        page = paginator.paginate_queryset(qs, request, view=self)
        return paginator.get_paginated_response(member_rows(page, self.org))


class DepartmentMemberDetailView(DepartmentScopedMixin, APIView):
    def get(self, request, dept_id: int, pk: int):
        membership = self.get_member(pk)
        return Response(
            dept_member_detail(self.org, membership, LOGINS_VIEW in self.dept_permissions)
        )

    @transaction.atomic
    def patch(self, request, dept_id: int, pk: int):
        membership = self.get_member(pk)
        # Sperren und Fassung frisch lesen: zwei gleichzeitige Änderungen nacheinander prüfen
        list(Membership.objects.select_for_update().filter(pk=membership.pk).values_list("pk"))
        membership.refresh_from_db(fields=["version"])
        check_member_version(request, membership)
        data = MemberUpdateSerializer(data=request.data, partial=True)
        data.is_valid(raise_exception=True)
        values = dict(data.validated_data)
        values.pop("club_number", None)  # Vereinsnummer vergibt der Verein
        update_member(self.org, membership, values, request.user)
        return Response(
            dept_member_detail(self.org, membership, LOGINS_VIEW in self.dept_permissions)
        )


class DepartmentMemberAccessView(DepartmentScopedMixin, APIView):
    read_permission = LOGINS_VIEW
    write_permission = LOGINS_EDIT

    @transaction.atomic
    def post(self, request, dept_id: int, pk: int):
        membership = self.get_member(pk)
        before = (
            PortalAccess.objects.filter(membership=membership, contact_person__isnull=True)
            .select_related("user")
            .first()
        )
        old_email = before.user.email if before else None
        transfer = bool(request.data.get("transfer"))
        access = services.ensure_access(self.org, membership, request.user, transfer=transfer)
        kind = services.send_access_mail(self.org, access, request.user)
        changes = {"Zugang": [None, f"Link an {access.user.email} gesendet ({self.dept.name})"]}
        if old_email and old_email != access.user.email:
            changes["Zugang übertragen"] = [old_email, access.user.email]
        record(self.org, request.user, "update", membership, changes, person=membership.person)
        return Response({"access": services.access_info(access), "sent": kind})

    def delete(self, request, dept_id: int, pk: int):
        membership = self.get_member(pk)
        PortalAccess.objects.filter(membership=membership, contact_person__isnull=True).delete()
        record(
            self.org,
            request.user,
            "update",
            membership,
            {"Zugang": ["vorhanden", None]},
            person=membership.person,
        )
        return Response(status=status.HTTP_204_NO_CONTENT)


class DeptRoleSerializer(serializers.ModelSerializer):
    permissions = serializers.ListField(
        child=serializers.CharField(), required=False, allow_empty=True
    )
    holder_count = serializers.SerializerMethodField()

    class Meta:
        model = DepartmentRole
        fields = ["id", "name", "permissions", "holder_count", "version"]

    def get_holder_count(self, obj) -> int:
        on = today()
        return (
            obj.holders.filter(valid_from__lte=on)
            .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=on))
            .count()
        )

    def validate_permissions(self, value):
        return clean_department_permissions(
            value,
            org=self.context["dept"].organization,
            stored=self.instance.permissions if self.instance else [],
        )

    def validate_name(self, value):
        dept = self.context["dept"]
        qs = DepartmentRole.objects.filter(department=dept, name__iexact=value)
        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)
        if qs.exists():
            raise serializers.ValidationError(gettext("Diese Rolle gibt es schon."))
        return value


class DepartmentRolesView(DepartmentScopedMixin, APIView):
    read_permission = ROLES_VIEW
    write_permission = ROLES_EDIT

    def get(self, request, dept_id: int):
        roles = DepartmentRole.objects.filter(department=self.dept)
        return Response(
            {
                "roles": DeptRoleSerializer(roles, many=True).data,
                "catalog": catalog_for("department", self.org),
            }
        )

    def post(self, request, dept_id: int):
        data = DeptRoleSerializer(data=request.data, context={"dept": self.dept})
        data.is_valid(raise_exception=True)
        role = data.save(department=self.dept, organization=self.org)
        record(self.org, request.user, "create", role, diff({}, snapshot(role)))
        return Response(DeptRoleSerializer(role).data, status=status.HTTP_201_CREATED)


class DepartmentRoleOrderView(DepartmentScopedMixin, APIView):
    """POST: Reihenfolge der Rollen der Untereinheit (per Ziehen)."""

    read_permission = ROLES_VIEW
    write_permission = ROLES_EDIT

    def post(self, request, dept_id: int):
        from access.reorder import reorder_response

        return reorder_response(
            request,
            self.org,
            DepartmentRole.objects.filter(department=self.dept),
            "position",
            also=("website_position",),
        )


class DepartmentRoleDetailView(DepartmentScopedMixin, APIView):
    read_permission = ROLES_VIEW
    write_permission = ROLES_EDIT

    def get_role(self, pk: int) -> DepartmentRole:
        return get_object_or_404(DepartmentRole, department=self.dept, pk=pk)

    def _keeps_own_admin(self, role: DepartmentRole, new_perms: list[str] | None) -> bool:
        """Verhindert, dass man sich die Rollenverwaltung selbst entzieht.

        Läuft in der Transaktion der Änderung; gleichzeitige Änderungen desselben
        Benutzers warten aufeinander (Gesamtaudit 31.10.b, AT-V05)."""
        User.objects.select_for_update().filter(pk=self.request.user.pk).values_list("pk").first()
        # Nur heute wirksame Rollen: eine erst künftig beginnende ersetzt die heutige
        # nicht (Audit 29.10. ID-F01)
        own_roles = DepartmentRoleHolder.objects.filter(
            membership_id=self.ctx.membership_id,
            role__department=self.dept,
            valid_from__lte=today(),
        ).filter(Q(valid_until__isnull=True) | Q(valid_until__gte=today()))
        others = [
            h.role
            for h in own_roles.select_related("role")
            if h.role_id != role.pk and ROLES_EDIT in effective(h.role.permissions)
        ]
        holds = own_roles.filter(role=role).exists()
        if not holds or others:
            return True
        return new_perms is not None and ROLES_EDIT in effective(new_perms)

    @transaction.atomic
    def patch(self, request, dept_id: int, pk: int):
        role = self.get_role(pk)
        lock_and_check(request, role)
        data = DeptRoleSerializer(
            role, data=request.data, partial=True, context={"dept": self.dept}
        )
        data.is_valid(raise_exception=True)
        new_perms = data.validated_data.get("permissions", role.permissions)
        if set(new_perms or []) != set(role.permissions or []):
            # Sicherheitsprüfung 29.11.2026, M-02
            step_up.require(request)
        if not self._keeps_own_admin(role, new_perms):
            raise serializers.ValidationError(
                gettext("Du kannst dir die Rollenverwaltung nicht selbst entziehen.")
            )
        before = snapshot(role)
        role = data.save()
        changes = diff(before, snapshot(role))
        if changes:
            record(self.org, request.user, "update", role, changes)
        return Response(DeptRoleSerializer(role).data)

    @transaction.atomic
    def delete(self, request, dept_id: int, pk: int):
        role = self.get_role(pk)
        lock_and_check(request, role)
        if not self._keeps_own_admin(role, None):
            raise serializers.ValidationError(
                gettext("Du kannst dir die Rollenverwaltung nicht selbst entziehen.")
            )
        with transaction.atomic():
            member_services.remove_role_holders(self.org, request.user, role)
            record(self.org, request.user, "delete", role, diff(snapshot(role), {}))
            role.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class HolderSerializer(serializers.Serializer):
    member = serializers.IntegerField()
    role = serializers.IntegerField()
    valid_from = serializers.DateField(required=False)
    # Vorgänger in derselben Rolle zum Vortag beenden (Rollen-Vorschlag R3)
    end_previous = serializers.BooleanField(required=False, default=False)


def holder_data(h: DepartmentRoleHolder) -> dict:
    person = h.membership.person
    return {
        "id": h.pk,
        "member_id": h.membership_id,
        "member_name": f"{person.first_name} {person.last_name}",
        "role": h.role_id,
        "role_name": h.role.name,
        "valid_from": h.valid_from,
        "valid_until": h.valid_until,
    }


class DepartmentHoldersView(DepartmentScopedMixin, APIView):
    read_permission = ROLES_VIEW
    write_permission = ROLES_EDIT

    def get(self, request, dept_id: int):
        on = today()
        holders = ordered(
            DepartmentRoleHolder.objects.filter(role__department=self.dept)
            .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=on))
            .select_related("membership__person", "role"),
            "role__position",
            "role__name",
            "membership__person__last_name",
        )
        return Response([holder_data(h) for h in holders])

    @transaction.atomic
    def post(self, request, dept_id: int):
        data = HolderSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        # Sicherheitsprüfung 29.11.2026, M-02
        step_up.require(request)
        membership = self.get_member(data.validated_data["member"])
        role = get_object_or_404(
            DepartmentRole, department=self.dept, pk=data.validated_data["role"]
        )
        holder = DepartmentRoleHolder.objects.create(
            organization=self.org,
            membership=membership,
            role=role,
            valid_from=data.validated_data.get("valid_from") or today(),
        )
        record(
            self.org,
            request.user,
            "create",
            holder,
            {"Abteilungsrolle": [None, role.name]},
            person=membership.person,
        )
        ended = []
        if data.validated_data["end_previous"]:
            from access.terms import end_unit_predecessors

            # Die eigene Rollenverwaltung bleibt, wie beim Beenden (siehe unten)
            keep = self.ctx.membership_id if ROLES_EDIT in effective(role.permissions) else None
            ended = end_unit_predecessors(holder, self.org, request.user, keep=keep)
        return Response({**holder_data(holder), "ended": ended}, status=status.HTTP_201_CREATED)


class DepartmentHolderEndView(DepartmentScopedMixin, APIView):
    read_permission = ROLES_EDIT
    write_permission = ROLES_EDIT

    def post(self, request, dept_id: int, pk: int):
        holder = get_object_or_404(
            DepartmentRoleHolder.objects.select_related("membership__person", "role"),
            role__department=self.dept,
            pk=pk,
        )
        if holder.membership_id == self.ctx.membership_id and ROLES_EDIT in effective(
            holder.role.permissions
        ):
            raise serializers.ValidationError(
                gettext("Du kannst dir die Rollenverwaltung nicht selbst entziehen.")
            )
        end = today()
        holder.valid_until = max(end, holder.valid_from)
        holder.save(update_fields=["valid_until"])
        record(
            self.org,
            request.user,
            "update",
            holder,
            {"bis": [None, holder.valid_until.isoformat()]},
            person=holder.membership.person,
        )
        return Response(holder_data(holder))
