"""Abschnitts- und Seitenvorlagen unter Webseite › Startseite und Textseiten (webseite-
individueller W9): eigene Vorlagen anlegen und löschen, Startvorlagen je Vereinsart lesen.

Lesen und anlegen darf, wer die Webseite verwaltet. Vorlagen für alle Einheiten (ohne Einheit)
legen nur Plattformverwalter an und löschen nur sie.
"""

from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext as _
from rest_framework.exceptions import NotFound, PermissionDenied, ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from access.catalog import WEBSITE_EDIT
from audit.log import record

from . import home, section_templates
from .design_install import installation_write
from .models import SectionTemplate
from .options import can_import_designs
from .views import _WebsiteMixin


def template_data(item: SectionTemplate, can_delete: bool) -> dict:
    return {
        "id": item.pk,
        "name": item.name,
        "kind": item.kind,
        "sections": item.sections,
        "for_all": item.organization_id is None,
        "can_delete": can_delete,
        "created_at": item.created_at,
    }


class _TemplateMixin(_WebsiteMixin):
    def require_manage(self):
        if WEBSITE_EDIT not in self.org_permissions:
            raise PermissionDenied(_("Vorlagen legt an, wer die Webseite verwaltet."))

    def is_admin(self) -> bool:
        return can_import_designs(self.request.user)

    def can_delete(self, item: SectionTemplate) -> bool:
        return item.organization_id == self.org.pk or self.is_admin()


class SectionTemplateListView(_TemplateMixin, APIView):
    """GET: eigene Vorlagen, Vorlagen für alle und Startvorlagen · POST: Vorlage anlegen."""

    def get(self, request, org_id: int):
        self.require_manage()
        self.website()
        own = SectionTemplate.objects.filter(organization=self.org)
        shared = SectionTemplate.objects.filter(organization__isnull=True)
        return Response(
            {
                "templates": [template_data(t, self.can_delete(t)) for t in [*own, *shared]],
                "starters": section_templates.starters(),
                "suggested": section_templates.suggested(self.org),
                "can_share": self.is_admin(),
            }
        )

    @transaction.atomic
    def post(self, request, org_id: int):
        self.require_manage()
        website = self.website()
        data = request.data if isinstance(request.data, dict) else {}
        name = " ".join(str(data.get("name") or "").split())[: section_templates.NAME_MAX]
        if not name:
            raise ValidationError({"name": [_("Bitte einen Namen angeben.")]})
        kind = data.get("kind")
        for_all = data.get("for_all") is True
        if for_all and not self.is_admin():
            raise PermissionDenied(_("Vorlagen für alle geben nur Plattformverwalter frei."))
        if (
            not for_all
            and SectionTemplate.objects.filter(organization=self.org).count()
            >= section_templates.MAX_TEMPLATES
        ):
            raise ValidationError(
                {"name": [_("Höchstens {n} Vorlagen.").format(n=section_templates.MAX_TEMPLATES)]}
            )
        try:
            sections = section_templates.clean(kind, data.get("sections"), website, for_all)
        except home.Invalid as exc:
            raise ValidationError({"sections": [str(exc)]}) from exc
        with installation_write(for_all):
            item = SectionTemplate.objects.create(
                organization=None if for_all else self.org,
                name=name,
                kind=kind,
                sections=sections,
                created_by=request.user,
            )
        record(self.org, request.user, "create", item, {"Vorlage": [None, name]})
        return Response(template_data(item, True), status=201)


class SectionTemplateDetailView(_TemplateMixin, APIView):
    """DELETE: Vorlage löschen."""

    @transaction.atomic
    def delete(self, request, org_id: int, pk: int):
        self.require_manage()
        self.website()
        item = SectionTemplate.objects.filter(pk=pk).first()
        if item is None or (item.organization_id not in (None, self.org.pk)):
            raise NotFound(_("Diese Vorlage gibt es nicht."))
        if not self.can_delete(item):
            raise PermissionDenied(_("Vorlagen für alle löschen nur Plattformverwalter."))
        record(self.org, request.user, "delete", item, {"Vorlage": [item.name, None]})
        with installation_write(item.organization_id is None):
            item.delete()
        return Response(status=204)
