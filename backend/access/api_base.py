"""Gemeinsame Bausteine für die organisationsbezogene API."""

from __future__ import annotations

import copy

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import NotFound, PermissionDenied

from access.catalog import effective, enabled_codes_for
from access.modules import module_on
from access.permissions import allowed_codes, permissions_in
from audit.log import diff, record, snapshot
from core.tenancy import federation_access, scope_of, set_rls
from core.versioning import Versioned, check_request, stale_text
from organizations.models import Organization


def has_needed(perms: set[str], needed: str | tuple[str, ...] | None) -> bool:
    """Genügen die Rechte? ``needed``: ein Code, ein Tupel (eines genügt) oder None."""
    if not needed:
        return True
    if isinstance(needed, str):
        return needed in perms
    return bool(perms & set(needed))


def revalidate(serializer):
    """Auf dem frischen Stand erneut prüfen: Zwei einzeln gültige Änderungen (z. B.
    Tag 30 und Monat Februar) dürfen zusammen keinen ungültigen Stand ergeben."""
    fresh = type(serializer)(
        serializer.instance,
        data=serializer.initial_data,
        partial=serializer.partial,
        context=serializer.context,
    )
    fresh.is_valid(raise_exception=True)
    return fresh


class OrgScopedMixin:
    """API-Ansicht innerhalb einer Organisation (URL-Parameter ``org_id``).

    1. Organisation laden und prüfen, dass der Benutzer dort eine aktive Rolle hat.
       Sonst 404 – fremde Organisationen sollen nicht einmal sichtbar sein.
    2. Lesen: ``read_permission`` (None = jede Rolle der Organisation genügt).
       Schreiben: ``write_permission``. Ein Tupel heißt: eines davon genügt.
    3. Erst dann die RLS-Variable ``app.org_id`` setzen.

    ``module``: Ist dieses Modul aus, antwortet die Ansicht vor der Rechteprüfung mit 404
    (``module_text`` als Hinweis), wie ``memberaccess.bereich.zugang``.
    """

    read_permission: str | tuple[str, ...] | None = None
    write_permission: str | tuple[str, ...] | None = None
    allowed_org_types: tuple[str, ...] | None = None
    module: str | None = None
    module_text: str | None = None

    org: Organization
    org_permissions: set[str]

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        org = get_object_or_404(Organization, pk=kwargs["org_id"])
        perms = permissions_in(request.user, org)
        if not perms:
            raise NotFound()
        if self.allowed_org_types and org.type not in self.allowed_org_types:
            raise NotFound(gettext("Für diese Art von Organisation nicht verfügbar."))
        if self.module and not module_on(org, self.module):
            raise NotFound(self.module_text and gettext(self.module_text))
        needed = (
            self.read_permission
            if request.method in ("GET", "HEAD", "OPTIONS")
            else self.write_permission
        )
        if not has_needed(perms, needed):
            # Abgeschaltete Module bleiben wie an den bisherigen Modul-Prüfstellen
            # unsichtbar (404); bei fehlendem Rollenrecht gilt weiter 403.
            if has_needed(allowed_codes(org.type), needed) and not has_needed(
                effective(enabled_codes_for(org)), needed
            ):
                raise NotFound()
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))
        self.org = org
        self.org_permissions = perms
        # Dachverband: Zugriff auf Mitgliedsdaten seiner Vereine nur gemäß Plattform-Freigabe
        set_rls(
            org.pk, request.user.pk, scope_id=scope_of(org.pk), fed_access=federation_access(org)
        )


class AuditMixin:
    """Schreibt Anlegen, Ändern und Löschen ins Änderungsprotokoll."""

    # Erbt das Modell von ``Versioned`` (core/versioning.py), prüfen Ändern und Löschen die
    # mitgeschickte Fassung und lehnen ab, wenn der Datensatz inzwischen geändert wurde.
    # Hier steht dafür ein eigener übersetzbarer Text; ohne ihn gilt der allgemeine.
    version_conflict = None

    def audit_org(self, instance):
        return self.org

    def _check_version(self, instance) -> None:
        """Nach dem Sperren und Neulesen aufrufen."""
        if isinstance(instance, Versioned):
            check_request(self.request, instance, self.version_conflict or stale_text())

    @transaction.atomic
    def perform_create(self, serializer):
        # Speichern und Protokoll gemeinsam: scheitert das Protokoll, bleibt nichts halb
        instance = serializer.save(**self.get_create_kwargs())
        record(
            self.audit_org(instance),
            self.request.user,
            "create",
            instance,
            diff({}, snapshot(instance)),
        )

    def get_create_kwargs(self) -> dict:
        return {}

    def perform_update(self, serializer):
        with transaction.atomic():
            changed = self._lock_and_refresh(serializer.instance)
            self._check_version(serializer.instance)
            if changed:
                serializer = revalidate(serializer)
            self._update(serializer)

    @staticmethod
    def _lock_and_refresh(instance) -> bool:
        """Zeile sperren und frisch lesen: Eine gleichzeitige Änderung anderer Felder
        bleibt erhalten, statt vom veralteten Stand dieser Anfrage überschrieben zu werden.
        Gibt zurück, ob sich die Zeile seit dem Lesen geändert hat."""
        model = type(instance)
        fields = [f.attname for f in model._meta.concrete_fields]
        seen = {name: getattr(instance, name, None) for name in fields}
        list(model._base_manager.select_for_update().filter(pk=instance.pk).values_list("pk"))
        instance.refresh_from_db()
        return any(getattr(instance, name, None) != seen[name] for name in fields)

    def _update(self, serializer):
        before = snapshot(serializer.instance)
        instance = serializer.save()
        changes = diff(before, snapshot(instance))
        if changes:
            record(self.audit_org(instance), self.request.user, "update", instance, changes)

    @transaction.atomic
    def perform_destroy(self, instance):
        if isinstance(instance, Versioned):
            self._lock_and_refresh(instance)
            self._check_version(instance)
        record(
            self.audit_org(instance),
            self.request.user,
            "delete",
            instance,
            diff(snapshot(instance), {}),
        )
        instance.delete()


class ModelCleanMixin:
    """Führt ``Model.clean()`` bei der Validierung aus (DRF tut das nicht)."""

    def extra_clean_attrs(self) -> dict:
        return {}

    def validate(self, attrs):
        attrs = super().validate(attrs)
        model = self.Meta.model
        instance = copy.copy(self.instance) if self.instance is not None else model()
        for key, value in {**self.extra_clean_attrs(), **attrs}.items():
            setattr(instance, key, value)
        try:
            instance.clean()
        except DjangoValidationError as exc:
            raise serializers.ValidationError(
                exc.message_dict if hasattr(exc, "error_dict") else exc.messages
            ) from exc
        return attrs
