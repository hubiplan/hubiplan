from __future__ import annotations

from django.conf import settings
from django.db import transaction
from django.db.models import Count, ProtectedError, RestrictedError
from django.shortcuts import get_object_or_404
from django.utils import translation
from django.utils.translation import gettext
from rest_framework import generics, mixins, serializers, status, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import BasePermission
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import AuditMixin, OrgScopedMixin
from access.catalog import (
    CLUBS_MANAGE,
    DEFAULT_MODULES,
    MEMBERS_VIEW,
    ORG_EDIT,
    ROLES_EDIT,
    ROLES_MANAGE,
    ROLES_VIEW,
    SETTINGS_VIEW,
    THEME_EDIT,
    THEME_VIEW,
    UNITS_VIEW,
    WEBCONTENT_EDIT,
    WEBSITE_EDIT,
    board_codes,
    effective,
)
from access.models import Role, RoleAssignment
from access.permissions import is_platform_admin
from access.reorder import reorder_response
from accounts import step_up
from accounts.models import User
from audit.log import diff, record, snapshot
from core import update_check, virenscan
from core.ratelimit import too_many
from core.tenancy import rls_bypass, set_rls, tenant_context

from . import facts, homepage_preview, steps
from .addresses import forget_hosts
from .models import Department, DepartmentRole, InstanceAddress, Organization, PlatformSettings
from .serializers import (
    DepartmentChoiceSerializer,
    DepartmentRoleSerializer,
    DepartmentSerializer,
    FederationClubSerializer,
    HomepageImageSerializer,
    InstanceAddressSerializer,
    LogoSerializer,
    MemberSettingsSerializer,
    OrganizationSerializer,
    PlatformOrganizationSerializer,
    PlatformSettingsSerializer,
    ThemeSerializer,
    current_members_q,
)
from .terms import fill
from .tree import UnitTree

DEFAULT_BOARD_ROLE = "Vorstand"


class OrganizationDetailView(OrgScopedMixin, AuditMixin, generics.RetrieveUpdateAPIView):
    """Verwaltung der Stammdaten: settings.view / settings.edit."""

    serializer_class = OrganizationSerializer
    read_permission = SETTINGS_VIEW
    write_permission = ORG_EDIT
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
    write_permission = ORG_EDIT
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


def ensure_workspace_role(unit: Department) -> None:
    """Neuer Arbeitsbereich: eine Vorstandsrolle mit allen Rechten der Untereinheit."""
    if not unit.own_workspace:
        return
    with tenant_context(unit.pk):
        if not Role.objects.filter(organization=unit).exists():
            # Webseite nur, wenn sie für die Untereinheit eingeschaltet ist (siehe unten)
            perms = [
                c
                for c in board_codes(unit.type)
                if c.split(".")[0] not in ("webcontent", "website")
            ]
            Role.objects.create(organization=unit, name=DEFAULT_BOARD_ROLE, permissions=perms)
        if "website" in (unit.enabled_modules or []):
            # Eigene Webseite: wer Rollen verwaltet, darf auch die Webseite pflegen
            for role in Role.objects.filter(organization=unit):
                perms = set(role.permissions or [])
                if ROLES_EDIT in perms and WEBSITE_EDIT not in perms:
                    role.permissions = sorted(perms | {WEBSITE_EDIT, WEBCONTENT_EDIT})
                    role.save(update_fields=["permissions"])


class DepartmentLogoView(OrgScopedMixin, _LogoMixin, APIView):
    write_permission = ORG_EDIT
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
    write_permission = ORG_EDIT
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
    write_permission = CLUBS_MANAGE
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


class PlatformOrganizationViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.CreateModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    """Dachverbände und Vereine verwalten und ausdrücklich vollständig löschen."""

    serializer_class = PlatformOrganizationSerializer
    permission_classes = [IsPlatformAdmin]
    http_method_names = ["get", "post", "patch", "options", "head"]

    def get_queryset(self):
        return (
            Organization.objects.exclude(type=Organization.Type.PLATFORM)
            .select_related("parent")
            .order_by("type", "name")
        )

    @action(detail=True, methods=["get"], url_path="erase-state")
    def erase_state(self, request, pk=None):
        """Zweistufiges Löschen (Gesamtaudit 10.11., F02): Vormerkung, Fristen, Hindernisse."""
        from .deletion import erase_state

        return Response(erase_state(self.get_object()))

    @action(detail=True, methods=["post"], url_path="erase-request")
    def erase_request(self, request, pk=None):
        """Stufe 1: stilllegen und Löschung vormerken (Daten bleiben)."""
        from .deletion import request_erase

        org = self.get_object()
        if request.data.get("confirmation") != org.name:
            raise serializers.ValidationError(
                {"detail": gettext("Bitte den vollständigen Namen der Einheit eingeben.")}
            )
        request_erase(org, request.user)
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=True, methods=["post"], url_path="erase-withdraw")
    def erase_withdraw(self, request, pk=None):
        from .deletion import withdraw_erase

        withdraw_erase(self.get_object(), request.user)
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=True, methods=["post"], url_path="erase")
    def erase(self, request, pk=None):
        """Stufe 2: endgültig löschen; zweite Bestätigung mit frischem Code (step_up)."""
        from .deletion import erase_organization, erase_state

        org = self.get_object()
        step_up.require(request)
        if request.data.get("confirmation") != org.name:
            raise serializers.ValidationError(
                {
                    "detail": gettext(
                        "Zum Löschen bitte den vollständigen Namen der Einheit eingeben."
                    )
                }
            )
        state = erase_state(org)
        if not state["can_erase"]:
            raise serializers.ValidationError({"detail": " ".join(state["blockers"])})
        confirmed_by = str(request.data.get("confirmed_by") or "").strip()[:200]
        if state["has_finance"] and not confirmed_by:
            raise serializers.ValidationError(
                {
                    "confirmed_by": gettext(
                        "Bitte angeben, wer die Aufbewahrungsfristen bestätigt hat "
                        "(z. B. Kassenprüfer oder Steuerberater)."
                    )
                }
            )
        erase_organization(org, request.user, confirmed_by=confirmed_by)
        return Response(status=status.HTTP_204_NO_CONTENT)

    @transaction.atomic
    def perform_create(self, serializer):
        org = serializer.save(
            enabled_modules=serializer.validated_data.get("enabled_modules", list(DEFAULT_MODULES))
        )
        # Jede neue Organisation bekommt eine Vorstandsrolle mit allen Rechten.
        with tenant_context(org.pk):
            Role.objects.create(
                organization=org,
                name=DEFAULT_BOARD_ROLE,
                description="Vollzugriff auf die Organisation",
                permissions=board_codes(org.type),
            )
        record(org, self.request.user, "create", org, diff({}, snapshot(org)))

    def update(self, request, *args, **kwargs):
        org = self.get_object()
        # Auch die Validierung braucht Zugriff auf die Kontaktrolle der Zielorganisation.
        with tenant_context(org.pk):
            return super().update(request, *args, **kwargs)

    def perform_update(self, serializer):
        if serializer.instance.is_remote:
            raise serializers.ValidationError(
                {"detail": gettext("Diese Einheit liegt auf einer anderen Instanz (Verbund).")}
            )
        before = snapshot(serializer.instance)
        org = serializer.save()
        changes = diff(before, snapshot(org))
        if changes:
            record(org, self.request.user, "update", org, changes)


class BoardMemberSerializer(serializers.Serializer):
    email = serializers.EmailField()
    # Name für ein neues Konto; ein bestehendes Konto behält seinen Namen
    first_name = serializers.CharField(required=False, allow_blank=True, max_length=150)
    last_name = serializers.CharField(required=False, allow_blank=True, max_length=150)


def _tell_board(org, user, role_name: str, actor) -> None:
    """Fachfrage 16 (31.10.b): vergibt die Plattform eine Rolle in einer Einheit, erfährt es
    deren Vorstand sofort (alle mit Rollenverwaltung dort, außer der neuen Person)."""
    from core.alarm import send_alert
    from core.i18n import user_language
    from outbox import mail

    with tenant_context(org.pk):
        holders = (
            RoleAssignment.objects.active()
            .filter(organization=org)
            .exclude(user=user)
            .select_related("role", "user")
        )
        users = {
            a.user for a in holders if a.user and ROLES_MANAGE in effective(a.role.permissions)
        }
    # Je Sprache eine Mail (Nutzersprache der Empfänger)
    by_language: dict[str, list[str]] = {}
    for holder in users:
        by_language.setdefault(user_language(holder), []).append(holder.email)
    for language, emails in by_language.items():
        to = sorted(emails)
        with translation.override(language):
            text = (
                gettext("Guten Tag,")
                + "\n\n"
                + gettext(
                    "die Plattformverwaltung ({actor}) hat bei {org} die Rolle „{role}“ an "
                    "{email} vergeben."
                ).format(actor=actor.email, org=org.name, role=role_name, email=user.email)
                + "\n\n"
                + gettext(
                    "Wenn das nicht abgesprochen war, entzieht die Rolle bitte unter „Rollen“ "
                    "und meldet euch beim Betreiber. Der Eintrag steht im Protokoll."
                )
                + "\n"
            )
            subject = gettext("Rolle bei {org} durch die Plattform vergeben").format(org=org.name)
        transaction.on_commit(
            lambda to=to, subject=subject, text=text, language=language: mail.send(
                to, subject, text, organization=org, kind="zugang", language=language
            )
        )
    transaction.on_commit(
        lambda: send_alert(
            "Rolle durch die Plattform vergeben",
            [f"Einheit: {org.name}", f"Rolle: {role_name} an {user.email}", f"Von: {actor.email}"],
        )
    )


class PlatformBoardView(APIView):
    """Ersten Vorstand einer Organisation festlegen: Benutzer bekommt die Rolle „Vorstand“."""

    permission_classes = [IsPlatformAdmin]

    @transaction.atomic
    def post(self, request, pk: int):
        step_up.require(request)
        org = get_object_or_404(
            Organization.objects.exclude(type=Organization.Type.PLATFORM), pk=pk
        )
        data = BoardMemberSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        email = data.validated_data["email"].lower()
        user, created = User.objects.get_or_create(email=email)
        if created:
            user.set_unusable_password()
            user.first_name = data.validated_data.get("first_name", "").strip()
            user.last_name = data.validated_data.get("last_name", "").strip()
            user.save(update_fields=["password", "first_name", "last_name"])
        with tenant_context(org.pk):
            role, _ = Role.objects.get_or_create(
                organization=org,
                name=DEFAULT_BOARD_ROLE,
                defaults={"permissions": board_codes(org.type)},
            )
            assignment = RoleAssignment.objects.create(organization=org, role=role, user=user)
        record(
            org,
            request.user,
            "create",
            assignment,
            {**diff({}, snapshot(assignment)), "vergeben durch": [None, "Plattformverwaltung"]},
        )
        _tell_board(org, user, role.name, request.user)
        invited = False
        if created:
            from accounts.invitations import send_invitation

            invited = send_invitation(user, org, role.name)
        return Response(
            {
                "email": user.email,
                "role": role.name,
                "invited": invited,
                "new_account": created,
            },
            status=status.HTTP_201_CREATED,
        )


class PlatformUpdateView(APIView):
    """Neueres HUBIplan-Release (E9) und Selbstupdate (konzepte/selbstupdate.md).

    GET: verfügbares Release und Stand des Selbstupdates. POST {version, password}: Auftrag
    an den Aktualisierer auf dem Server; nur mit Zwei-Faktor-Anmeldung und Passwort.
    """

    permission_classes = [IsPlatformAdmin]

    def get(self, request):
        return Response(
            {
                "enabled": settings.UPDATE_CHECK,
                "update": update_check.available(),
                "selfupdate": update_check.selbstupdate_status(),
                # Hinweis für den Betreiber, wenn Weitergegebenes ungeprüft bleibt (F-02)
                "virus_scan": {
                    "enabled": virenscan.enabled(),
                    "required": virenscan.required(),
                    # Eingehende Dateien in Quarantäne (Gesamtaudit 10.11., Fachfrage 2)
                    "quarantine": virenscan.counts(),
                },
            }
        )

    def post(self, request):
        from accounts.mfa_policy import has_mfa
        from core import alarm

        status_now = update_check.selbstupdate_status()
        if not status_now["enabled"]:
            return Response(
                {"detail": gettext("Das Selbstupdate ist auf diesem Server nicht eingeschaltet.")},
                status=status.HTTP_400_BAD_REQUEST,
            )
        if not has_mfa(request.user):
            return Response(
                {"detail": gettext("Für das Aktualisieren brauchst du die Zwei-Faktor-Anmeldung.")},
                status=status.HTTP_403_FORBIDDEN,
            )
        step_up.require(request)
        if too_many(f"selbstupdate:{request.user.pk}", 5, 3600) or not request.user.check_password(
            str(request.data.get("password") or "")
        ):
            return Response(
                {"detail": gettext("Das Passwort stimmt nicht.")},
                status=status.HTTP_403_FORBIDDEN,
            )
        update = update_check.available()
        version = str(request.data.get("version") or "")
        if not update or update["version"] != version:
            return Response(
                {"detail": gettext("Diese Version ist nicht als Update verfügbar.")},
                status=status.HTTP_400_BAD_REQUEST,
            )
        if status_now["pending"]:
            return Response(
                {"detail": gettext("Es läuft schon eine Aktualisierung.")},
                status=status.HTTP_409_CONFLICT,
            )
        update_check.auftrag_anlegen(version, request.user.email)
        record(
            Organization.platform(),
            request.user,
            "update",
            PlatformSettings.load(),
            {"Selbstupdate angestoßen": [update["running"], version]},
        )
        alarm.send_alert(
            "Selbstupdate angestoßen",
            [
                f"{request.user.email} hat das Update auf HUBIplan {version} angestoßen.",
                f"Bisher lief {update['running']}. Der Server aktualisiert gleich.",
            ],
        )
        return Response(update_check.selbstupdate_status(), status=status.HTTP_202_ACCEPTED)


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


class PlatformIconView(_IconMixin, APIView):
    """Symbol der Instanz (White Label W2)."""

    permission_classes = [IsPlatformAdmin]

    def icon_owner(self):
        return PlatformSettings.load()

    def audit_org(self) -> Organization:
        return Organization.platform()


class OrganizationIconView(OrgScopedMixin, _IconMixin, APIView):
    """Symbol einer Einheit für ihre eigene Adresse (White Label W7)."""

    read_permission = THEME_VIEW
    write_permission = THEME_EDIT

    def icon_owner(self):
        return self.org

    def audit_org(self) -> Organization:
        return self.org


class InstanceAddressViewSet(
    mixins.ListModelMixin,
    mixins.CreateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    """Weitere Adressen der Instanz je Einheit (White Label W7), nur Plattformverwaltung."""

    serializer_class = InstanceAddressSerializer
    permission_classes = [IsPlatformAdmin]
    queryset = InstanceAddress.objects.select_related("organization")

    def perform_create(self, serializer):
        obj = serializer.save()
        forget_hosts()
        record(
            Organization.platform(),
            self.request.user,
            "create",
            obj,
            {"Adresse": [None, f"{obj.hostname} → {obj.organization.name}"]},
        )

    def perform_destroy(self, instance):
        record(
            Organization.platform(),
            self.request.user,
            "delete",
            instance,
            {"Adresse": [f"{instance.hostname} → {instance.organization.name}", None]},
        )
        instance.delete()
        forget_hosts()


class PlatformSettingsView(generics.RetrieveUpdateAPIView):
    serializer_class = PlatformSettingsSerializer
    permission_classes = [IsPlatformAdmin]
    http_method_names = ["get", "patch", "options", "head"]

    def get_object(self):
        return PlatformSettings.load()

    def perform_update(self, serializer):
        before = snapshot(serializer.instance)
        obj = serializer.save()
        changes = diff(before, snapshot(obj))
        if changes:
            record(Organization.platform(), self.request.user, "update", obj, changes)
