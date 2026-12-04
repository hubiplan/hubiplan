"""Eigene Designs und Hausstil unter Webseite › Design und Farben (webseite-individueller W5).

Lesen und anlegen darf, wer die Webseite verwaltet. Gewählt wird ein eigenes Design in der
Oberfläche: seine Werte kommen in den Entwurf wie beim Laden einer Gestaltungsdatei. Hausstile
(ohne Einheit) legen nur Plattformverwalter an und löschen nur sie.
"""

from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext as _
from rest_framework.exceptions import NotFound, PermissionDenied, ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from access.catalog import WEBSITE_EDIT
from audit.log import record

from . import designs, own_designs
from .design_install import installation_write
from .models import OwnDesign
from .options import can_import_designs
from .views import _WebsiteMixin


def design_data(item: OwnDesign, org, can_delete: bool) -> dict:
    return {
        "id": item.pk,
        "name": item.name,
        "hint": item.hint,
        "values": item.values,
        "fixed": item.fixed if item.organization_id is None else [],
        "house_style": item.organization_id is None,
        # Von einer Einheit darüber (z. B. Verein für seine Abteilungen)
        "inherited": item.organization_id not in (None, org.pk),
        "can_delete": can_delete,
    }


class _OwnDesignMixin(_WebsiteMixin):
    def require_manage(self):
        if WEBSITE_EDIT not in self.org_permissions:
            raise PermissionDenied(_("Eigene Designs legt an, wer die Webseite verwaltet."))

    def is_admin(self) -> bool:
        return can_import_designs(self.request.user)

    def can_delete(self, item: OwnDesign) -> bool:
        return item.organization_id == self.org.pk or (
            item.organization_id is None and self.is_admin()
        )


class OwnDesignListView(_OwnDesignMixin, APIView):
    """GET: wählbare eigene Designs und Hausstile · POST: aktuellen Stand speichern."""

    def get(self, request, org_id: int):
        self.require_manage()
        self.website()
        items = OwnDesign.objects.filter(own_designs.visible(self.org))
        return Response(
            {
                "designs": [design_data(x, self.org, self.can_delete(x)) for x in items],
                "can_share": self.is_admin(),
            }
        )

    @transaction.atomic
    def post(self, request, org_id: int):
        self.require_manage()
        website = self.website()
        data = request.data if isinstance(request.data, dict) else {}
        name = " ".join(str(data.get("name") or "").split())[: own_designs.NAME_MAX]
        hint = " ".join(str(data.get("hint") or "").split())[: own_designs.HINT_MAX]
        if not name:
            raise ValidationError({"name": [_("Bitte einen Namen angeben.")]})
        for_all = data.get("house_style") is True
        if for_all and not self.is_admin():
            raise PermissionDenied(_("Einen Hausstil legen nur Plattformverwalter an."))
        if (
            not for_all
            and OwnDesign.objects.filter(organization=self.org).count() >= own_designs.MAX_PER_ORG
        ):
            raise ValidationError(
                {"name": [_("Höchstens {n} eigene Designs.").format(n=own_designs.MAX_PER_ORG)]}
            )
        # Ein Hausstil gilt überall, also nur auf Grundlage der Standarddesigns
        choices = set(designs.DESIGNS) if for_all else website.design_choices()
        roles = None if for_all else designs.package_roles(website.packages())
        try:
            values = own_designs.clean(data.get("values"), choices, roles)
        except ValueError as exc:
            raise ValidationError({"values": [str(exc)]}) from exc
        fixed = own_designs.clean_fixed(data.get("fixed"), values) if for_all else []
        with installation_write(for_all):
            item = OwnDesign.objects.create(
                organization=None if for_all else self.org,
                name=name,
                hint=hint,
                values=values,
                fixed=fixed,
                created_by=request.user,
            )
        record(self.org, request.user, "create", item, {"Eigenes Design": [None, name]})
        return Response(design_data(item, self.org, True), status=201)


class OwnDesignDetailView(_OwnDesignMixin, APIView):
    """DELETE: eigenes Design oder Hausstil löschen."""

    @transaction.atomic
    def delete(self, request, org_id: int, pk: int):
        self.require_manage()
        self.website()
        item = OwnDesign.objects.filter(own_designs.visible(self.org), pk=pk).first()
        if item is None:
            raise NotFound(_("Dieses Design gibt es nicht."))
        if not self.can_delete(item):
            raise PermissionDenied(_("Dieses Design löscht nur, wer es angelegt hat."))
        record(self.org, request.user, "delete", item, {"Eigenes Design": [item.name, None]})
        with installation_write(item.organization_id is None):
            item.delete()
        return Response(status=204)
