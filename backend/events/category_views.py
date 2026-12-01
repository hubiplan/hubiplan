"""Kategorien der Termine."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import diff, record, snapshot
from organizations.terms import fill

from .models import (
    EventCategory,
)
from .serializers import (
    CategorySerializer,
)
from .views import (
    OrgCalendarMixin,
)


class _Categories(APIView):
    """Kategorien des eigenen Kalenders (Abteilungen nutzen die des Vereins)."""

    def get(self, request, **kwargs):
        cats = EventCategory.objects.filter(organization=self.viewer.org)
        return Response(CategorySerializer(cats, many=True).data)

    @transaction.atomic
    def post(self, request, **kwargs):
        self._only_org()
        data = CategorySerializer(data=request.data, context={"org": self.viewer.org})
        data.is_valid(raise_exception=True)
        cat = data.save(organization=self.viewer.org)
        record(self.viewer.org, request.user, "create", cat, diff({}, snapshot(cat)))
        return Response(CategorySerializer(cat).data, status=201)

    def _only_org(self) -> None:
        if self.viewer.kind != "org" or not self.viewer.can_manage:
            raise PermissionDenied(fill("Kategorien legt {e_nom} an.", self.viewer.org))


class _CategoryDetail(_Categories):
    @transaction.atomic
    def patch(self, request, pk: int, **kwargs):
        self._only_org()
        cat = get_object_or_404(EventCategory, organization=self.viewer.org, pk=pk)
        before = snapshot(cat)
        data = CategorySerializer(
            cat, data=request.data, partial=True, context={"org": self.viewer.org}
        )
        data.is_valid(raise_exception=True)
        cat = data.save()
        changes = diff(before, snapshot(cat))
        if changes:
            record(self.viewer.org, request.user, "update", cat, changes)
        return Response(CategorySerializer(cat).data)

    @transaction.atomic
    def delete(self, request, pk: int, **kwargs):
        self._only_org()
        cat = get_object_or_404(EventCategory, organization=self.viewer.org, pk=pk)
        record(self.viewer.org, request.user, "delete", cat, diff(snapshot(cat), {}))
        cat.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class OrgCategoriesView(OrgCalendarMixin, _Categories):
    pass


class OrgCategoryDetailView(OrgCalendarMixin, _CategoryDetail):
    pass
