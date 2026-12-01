from __future__ import annotations

from django.utils.translation import gettext
from rest_framework import generics, mixins, serializers, status, viewsets
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import BasePermission
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import AuditMixin, OrgScopedMixin
from access.catalog import (
    MEMBERS_VIEW,
    SETTINGS_EDIT,
    SETTINGS_VIEW,
    THEME_EDIT,
    THEME_VIEW,
    UNITS_EDIT,
    UNITS_VIEW,
)
from access.permissions import is_platform_admin
from audit.log import diff, record, snapshot
from core.tenancy import set_rls

from .models import Organization
from .serializers import (
    FederationClubSerializer,
    LogoSerializer,
    MemberSettingsSerializer,
    OrganizationSerializer,
    ThemeSerializer,
)


class OrganizationDetailView(OrgScopedMixin, AuditMixin, generics.RetrieveUpdateAPIView):
    """Verwaltung der Stammdaten: settings.view / settings.edit."""

    serializer_class = OrganizationSerializer
    read_permission = SETTINGS_VIEW
    write_permission = SETTINGS_EDIT
    http_method_names = ["get", "patch", "options", "head"]

    def get_object(self):
        return self.org


class MemberSettingsView(OrganizationDetailView):
    """Nur die für Mitgliedermasken benötigten Einstellungen, keine Verwaltungsdaten."""

    serializer_class = MemberSettingsSerializer
    read_permission = (MEMBERS_VIEW, SETTINGS_VIEW)


class ThemeView(OrgScopedMixin, AuditMixin, generics.RetrieveUpdateAPIView):
    """Farben der Organisation; leere Werte erben von der übergeordneten Ebene."""

    serializer_class = ThemeSerializer
    read_permission = THEME_VIEW
    write_permission = THEME_EDIT
    http_method_names = ["get", "patch", "options", "head"]

    def get_object(self):
        return self.org


class _LogoMixin:
    parser_classes = [MultiPartParser, FormParser]
    # "logo" oder "logo_dark" (Logo für den Dunkelmodus, Ralf 10.11.2026)
    logo_field = "logo"

    def get_logo_owner(self):
        raise NotImplementedError

    def post(self, request, *args, **kwargs):
        owner = self.get_logo_owner()
        serializer = LogoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        before = snapshot(owner)
        current = getattr(owner, self.logo_field)
        if current:
            current.delete(save=False)
        setattr(owner, self.logo_field, serializer.validated_data["logo"])
        owner.save()
        record(self.org, request.user, "update", owner, diff(before, snapshot(owner)))
        return Response({f"{self.logo_field}_url": getattr(owner, self.logo_field).url})

    def delete(self, request, *args, **kwargs):
        owner = self.get_logo_owner()
        current = getattr(owner, self.logo_field)
        if current:
            before = snapshot(owner)
            current.delete(save=True)
            record(self.org, request.user, "update", owner, diff(before, snapshot(owner)))
        return Response(status=status.HTTP_204_NO_CONTENT)


class OrganizationLogoView(OrgScopedMixin, _LogoMixin, APIView):
    write_permission = THEME_EDIT

    def get_logo_owner(self):
        return self.org


class OrganizationLogoDarkView(OrganizationLogoView):
    logo_field = "logo_dark"


class FederationClubViewSet(
    OrgScopedMixin,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    """Dachverband: seine Vereine auflisten, Stammdaten ändern, (de)aktivieren.

    Gelöscht wird ein Verein nie, nur deaktiviert – seine Daten bleiben erhalten.
    """

    serializer_class = FederationClubSerializer
    read_permission = UNITS_VIEW
    write_permission = UNITS_EDIT
    allowed_org_types = (Organization.Type.FEDERATION,)
    http_method_names = ["get", "patch", "options", "head"]

    def get_queryset(self):
        return Organization.objects.filter(parent=self.org, type=Organization.Type.CLUB).order_by(
            "name"
        )

    def perform_update(self, serializer):
        if serializer.instance.is_remote:
            raise serializers.ValidationError(
                {
                    "detail": gettext(
                        "Diese Einheit liegt auf einer anderen Instanz und pflegt sich dort."
                    )
                }
            )
        before = snapshot(serializer.instance)
        club = serializer.save()
        changes = diff(before, snapshot(club))
        if changes:
            changes["geändert durch Dachverband"] = [None, self.org.name]
            record(self.org, self.request.user, "update", club, changes)
            record(club, self.request.user, "update", club, changes)


# --- Plattformbereich ---


class IsPlatformAdmin(BasePermission):
    message = "Nur für die Plattform-Administration."

    def has_permission(self, request, view) -> bool:
        if not request.user.is_authenticated or not is_platform_admin(request.user):
            return False
        set_rls(Organization.platform().pk, request.user.pk)
        return True


class _IconMixin:
    """Symbol hochladen oder entfernen (White Label W2/W7): quadratisch, 512 px."""

    parser_classes = [MultiPartParser, FormParser]

    def icon_owner(self):
        raise NotImplementedError

    def audit_org(self) -> Organization:
        raise NotImplementedError

    def get(self, request, *args, **kwargs):
        """Gespeichertes Symbol (512 px) für die Vorschau in den Einstellungen."""
        from django.http import Http404, HttpResponse

        owner = self.icon_owner()
        if not owner.brand_icon:
            raise Http404
        with owner.brand_icon.open("rb") as fh:
            response = HttpResponse(fh.read(), content_type="image/png")
        response["Cache-Control"] = "private, no-cache"
        return response

    def post(self, request, *args, **kwargs):
        from django.core.exceptions import ValidationError as DjangoValidationError
        from django.core.files.base import ContentFile

        from .brand_icon import clean_icon

        serializer = LogoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            data = clean_icon(serializer.validated_data["logo"].read())
        except DjangoValidationError as exc:
            return Response({"logo": exc.messages}, status=status.HTTP_400_BAD_REQUEST)
        owner = self.icon_owner()
        before = snapshot(owner)
        if owner.brand_icon:
            owner.brand_icon.delete(save=False)
        owner.brand_icon.save("symbol.png", ContentFile(data), save=True)
        record(self.audit_org(), request.user, "update", owner, diff(before, snapshot(owner)))
        return Response({"icon": True})

    def delete(self, request, *args, **kwargs):
        owner = self.icon_owner()
        if owner.brand_icon:
            before = snapshot(owner)
            owner.brand_icon.delete(save=True)
            record(self.audit_org(), request.user, "update", owner, diff(before, snapshot(owner)))
        return Response(status=status.HTTP_204_NO_CONTENT)


class OrganizationIconView(OrgScopedMixin, _IconMixin, APIView):
    """Symbol einer Einheit für ihre eigene Adresse (White Label W7)."""

    read_permission = THEME_VIEW
    write_permission = THEME_EDIT

    def icon_owner(self):
        return self.org

    def audit_org(self) -> Organization:
        return self.org
