"""Teile der Mitgliedsakte: Zeiträume, Untereinheiten, Ämter und Ansprechpartner."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers, viewsets

from accounts import step_up
from audit.log import diff, record, snapshot
from core.versioning import Versioned, lock_and_check

from . import services
from .models import (
    ContactPerson,
    DepartmentMembership,
    DepartmentRoleHolder,
    Membership,
    MembershipPeriod,
    Person,
)
from .serializers import (
    ContactPersonSerializer,
    DepartmentMembershipSerializer,
    DepartmentRoleHolderSerializer,
    PeriodSerializer,
)
from .views import (
    _ClubMixin,
)


class _MemberChildMixin(_ClubMixin):
    """Unterobjekte einer Mitgliedschaft (Zeiträume, Abteilungen, Rollen)."""

    child_model = None

    def get_membership(self) -> Membership:
        return get_object_or_404(Membership, organization=self.org, pk=self.kwargs["member_pk"])

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        if getattr(self, "org", None) is not None:
            ctx["membership"] = self.get_membership()
        return ctx

    def get_queryset(self):
        return self.child_model.objects.filter(
            organization=self.org, membership_id=self.kwargs["member_pk"]
        )

    def perform_create(self, serializer):
        membership = self.get_membership()
        instance = serializer.save(organization=self.org, membership=membership)
        record(
            self.org,
            self.request.user,
            "create",
            instance,
            diff({}, snapshot(instance)),
            person=membership.person,
        )

    def _check_version(self, instance) -> None:
        """Gleichzeitiges Bearbeiten: veraltete Fassung abweisen (core/versioning.py)."""
        if isinstance(instance, Versioned):
            lock_and_check(self.request, instance)

    def perform_update(self, serializer):
        self._check_version(serializer.instance)
        before = snapshot(serializer.instance)
        instance = serializer.save()
        changes = diff(before, snapshot(instance))
        if changes:
            record(
                self.org,
                self.request.user,
                "update",
                instance,
                changes,
                person=instance.membership.person,
            )

    def perform_destroy(self, instance):
        self._check_version(instance)
        record(
            self.org,
            self.request.user,
            "delete",
            instance,
            diff(snapshot(instance), {}),
            person=instance.membership.person,
        )
        instance.delete()


class PeriodViewSet(_MemberChildMixin, viewsets.ModelViewSet):
    """Zeiträume nachtragen (Altdaten) und korrigieren."""

    serializer_class = PeriodSerializer
    child_model = MembershipPeriod
    http_method_names = ["get", "post", "patch", "delete", "options", "head"]

    @transaction.atomic
    def perform_create(self, serializer):
        # Person sperren wie die Fach-Workflows: zwei Nachträge gleichzeitig prüfen nicht
        # beide gegen denselben alten Stand (Audit 31.10. M31-04, M31-R01)
        membership = self.get_membership()
        Person.objects.select_for_update().filter(pk=membership.person_id).first()
        Membership.objects.select_for_update().filter(pk=membership.pk).first()
        fresh = self.get_serializer(data=self.request.data)
        fresh.is_valid(raise_exception=True)
        super().perform_create(fresh)

    def perform_destroy(self, instance):
        if instance.membership.periods.count() <= 1:
            raise serializers.ValidationError(
                gettext("Der einzige Zeitraum kann nicht gelöscht werden.")
            )
        super().perform_destroy(instance)


class DepartmentMembershipViewSet(_MemberChildMixin, viewsets.ModelViewSet):
    serializer_class = DepartmentMembershipSerializer
    child_model = DepartmentMembership
    http_method_names = ["get", "post", "patch", "delete", "options", "head"]


class DepartmentRoleHolderViewSet(_MemberChildMixin, viewsets.ModelViewSet):
    # Mitgliederdatenpflege allein darf keine wirksamen Verwaltungsrollen vergeben.
    write_permission = "roles.edit"
    serializer_class = DepartmentRoleHolderSerializer
    child_model = DepartmentRoleHolder
    http_method_names = ["get", "post", "patch", "delete", "options", "head"]

    def perform_create(self, serializer):
        from access.terms import end_unit_predecessors

        if self.get_membership().person.is_organization:
            raise serializers.ValidationError(
                {"role": gettext("Ein Amt hat immer ein Mensch, keine Organisation.")}
            )
        # Ein Amt in einer Einheit gibt deren Rechte (Sicherheitsprüfung 29.11.2026, M-02)
        step_up.require(self.request)
        end_previous = serializer.validated_data.get("end_previous", False)
        super().perform_create(serializer)
        holder = serializer.instance
        holder._ended = (
            end_unit_predecessors(holder, self.org, self.request.user) if end_previous else []
        )


class ContactPersonViewSet(_MemberChildMixin, viewsets.ModelViewSet):
    """Ansprechpartner eines Organisationsmitglieds (J2). Entfernen löscht die Zeile
    samt Kontaktangaben; eingefrorene Namen in Belegen bleiben (Konzept J-9)."""

    serializer_class = ContactPersonSerializer
    child_model = ContactPerson
    http_method_names = ["get", "post", "patch", "delete", "options", "head"]

    def get_queryset(self):
        return super().get_queryset().select_related("person")

    def _check_organization(self, membership):
        """Organisationen: Ansprechpartner. Personen: Erziehungsberechtigte, solange das
        Mitglied minderjährig ist (H4) oder schon welche hat (Online-Antrag B3)."""
        from .guardians import is_minor

        person = membership.person
        if person.is_organization:
            return
        if not is_minor(person) and not membership.contact_persons.exists():
            raise serializers.ValidationError(
                {
                    "detail": gettext(
                        "Erziehungsberechtigte gibt es nur bei minderjährigen Mitgliedern "
                        "(mit Geburtsdatum)."
                    )
                }
            )

    @transaction.atomic
    def perform_create(self, serializer):
        membership = self.get_membership()
        self._check_organization(membership)
        Membership.objects.select_for_update().filter(pk=membership.pk).first()
        if serializer.validated_data.get("is_primary"):
            ContactPerson.objects.filter(membership=membership, is_primary=True).update(
                is_primary=False
            )
        super().perform_create(serializer)
        if not membership.person.is_organization:
            serializer.instance.is_guardian = True
            serializer.instance.save(update_fields=["is_guardian"])
        services.one_primary(serializer.instance)

    @transaction.atomic
    def perform_update(self, serializer):
        Membership.objects.select_for_update().filter(pk=serializer.instance.membership_id).first()
        if serializer.validated_data.get("is_primary"):
            ContactPerson.objects.filter(
                membership_id=serializer.instance.membership_id, is_primary=True
            ).exclude(pk=serializer.instance.pk).update(is_primary=False)
        super().perform_update(serializer)
        services.one_primary(serializer.instance)

    @transaction.atomic
    def perform_destroy(self, instance):
        membership_id, was_primary = instance.membership_id, instance.is_primary
        super().perform_destroy(instance)
        if was_primary:
            nxt = ContactPerson.objects.filter(membership_id=membership_id).order_by("pk").first()
            if nxt is not None:
                nxt.is_primary = True
                nxt.save(update_fields=["is_primary"])
