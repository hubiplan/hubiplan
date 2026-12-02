"""Ansichten in einer Untereinheit, für die das Konto dort ein Amt hat.

Grundlage für die Abteilungsbereiche vieler Fachmodule (Termine, Rundschreiben, Dokumente,
Ausweise, Rechnungen, Rückgängig …); der Mitgliederbereich (``portal``) baut darauf auf.
"""

from __future__ import annotations

from django.db.models import Exists, OuterRef, Q
from django.utils.translation import gettext
from rest_framework.exceptions import NotFound, PermissionDenied

from access.api_base import has_needed
from access.catalog import MEMBERS_EDIT, MEMBERS_VIEW
from core.tenancy import scope_of, set_rls
from members.listing import member_queryset
from members.models import DepartmentMembership, Membership, today
from organizations.tree import subtree_ids

from .services import department_contexts


class DepartmentScopedMixin:
    """API-Ansicht in einer Abteilung (URL-Parameter ``dept_id``)."""

    read_permission: str | None = MEMBERS_VIEW
    write_permission: str | None = MEMBERS_EDIT

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        ctx = department_contexts(request.user).get(int(kwargs["dept_id"]))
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
