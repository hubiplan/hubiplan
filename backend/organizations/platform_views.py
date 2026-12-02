"""Plattformbereich: Organisationen, Vorstand einsetzen, Aktualisierung, Symbol, Adressen der
Instanz und Einstellungen."""

from __future__ import annotations

from django.conf import settings
from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils import translation
from django.utils.translation import gettext
from rest_framework import generics, mixins, serializers, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView

from access.catalog import (
    DEFAULT_MODULES,
    ROLES_EDIT,
    board_codes,
    effective,
)
from access.models import Role, RoleAssignment
from accounts import step_up
from audit.log import diff, record, snapshot
from core import backup_status, update_check, virenscan
from core.ratelimit import too_many
from core.tenancy import tenant_context

from . import workspace_role
from .addresses import forget_hosts
from .models import InstanceAddress, Organization, PlatformSettings
from .serializers import (
    InstanceAddressSerializer,
    PlatformOrganizationSerializer,
    PlatformSettingsSerializer,
)
from .views import (
    IsPlatformAdmin,
    _IconMixin,
)
from .workspace_role import DEFAULT_BOARD_ROLE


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
        users = {a.user for a in holders if a.user and ROLES_EDIT in effective(a.role.permissions)}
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
        user, created, role = workspace_role.add_board_member(
            org,
            request.user,
            email,
            data.validated_data.get("first_name", ""),
            data.validated_data.get("last_name", ""),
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
    """Neueres HUBIplan-Release (E9) und Selbstupdate (konzepte/selbstupdate.md,
    konzepte/update-ueber-weboberflaeche.md).

    GET: verfügbares Release mit Changelog und Marken, Stand der Sicherung, Stand des
    Selbstupdates und möglicher Rückweg. POST {version, password, backup, manual_done}: Auftrag
    an den Aktualisierer; POST {action: "rollback", password}: zurück zur vorigen Fassung. Nur
    mit Zwei-Faktor-Anmeldung, frischem Code und Passwort. Was ausgeführt wird, entscheidet der
    Aktualisierer auf dem Server; die Prüfungen hier sind nur für eine klare Rückmeldung.
    """

    permission_classes = [IsPlatformAdmin]

    @staticmethod
    def _plan(update: dict | None) -> dict | None:
        """Was vor dem Knopf zu sehen ist (U1, U2)."""
        if not update:
            return None
        plan = update_check.pending_releases(update)
        backup = backup_status.last_backup()
        reasons = []
        if plan["no_way_back"]:
            reasons.append("no_way_back")
        if not plan["complete"] or len(plan["releases"]) > 1:
            reasons.append("skip")
        if not backup or not backup["fresh"]:
            reasons.append("backup_old")
        return {**plan, "backup": backup, "backup_required": reasons}

    def get(self, request):
        update = update_check.available()
        return Response(
            {
                "enabled": settings.UPDATE_CHECK,
                "update": update,
                "plan": self._plan(update),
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
        if status_now["pending"]:
            return Response(
                {"detail": gettext("Es läuft schon eine Aktualisierung.")},
                status=status.HTTP_409_CONFLICT,
            )
        if request.data.get("action") == "rollback":
            return self._rollback(request, status_now, alarm)

        update = update_check.available()
        version = str(request.data.get("version") or "")
        if not update or update["version"] != version:
            return Response(
                {"detail": gettext("Diese Version ist nicht als Update verfügbar.")},
                status=status.HTTP_400_BAD_REQUEST,
            )
        plan = self._plan(update)
        backup = request.data.get("backup", True) is not False
        if not backup and plan["backup_required"]:
            return Response(
                {"detail": gettext("Für dieses Update ist eine Sicherung vorher nötig.")},
                status=status.HTTP_400_BAD_REQUEST,
            )
        if plan["manual"] and request.data.get("manual_done") is not True:
            return Response(
                {
                    "detail": gettext(
                        "Dieses Update braucht Schritte von Hand. Bitte erst bestätigen, dass sie "
                        "erledigt sind."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )
        update_check.auftrag_anlegen(version, request.user.email, sicherung=backup)
        record(
            Organization.platform(),
            request.user,
            "update",
            PlatformSettings.load(),
            {
                "Selbstupdate angestoßen": [update["running"], version],
                **({} if backup else {"Ohne Sicherung vorher": [None, True]}),
            },
        )
        alarm.send_alert(
            "Selbstupdate angestoßen",
            [
                f"{request.user.email} hat das Update auf HUBIplan {version} angestoßen"
                + ("." if backup else ", ohne Sicherung vorher."),
                f"Bisher lief {update['running']}. Der Server aktualisiert gleich.",
            ],
        )
        return Response(update_check.selbstupdate_status(), status=status.HTTP_202_ACCEPTED)

    @staticmethod
    def _rollback(request, status_now, alarm):
        rollback = status_now.get("rollback")
        if not rollback:
            return Response(
                {"detail": gettext("Für den laufenden Stand gibt es keinen Rückweg mehr.")},
                status=status.HTTP_400_BAD_REQUEST,
            )
        update_check.rueckweg_anlegen(request.user.email)
        record(
            Organization.platform(),
            request.user,
            "update",
            PlatformSettings.load(),
            {"Zurück zur vorigen Version angestoßen": [None, rollback["version"]]},
        )
        alarm.send_alert(
            "Rückweg angestoßen",
            [
                f"{request.user.email} hat die Rückkehr zu HUBIplan {rollback['version']} "
                "angestoßen. Der Server wechselt gleich zurück.",
            ],
        )
        return Response(update_check.selbstupdate_status(), status=status.HTTP_202_ACCEPTED)


class PlatformIconView(_IconMixin, APIView):
    """Symbol der Instanz (White Label W2)."""

    permission_classes = [IsPlatformAdmin]

    def icon_owner(self):
        return PlatformSettings.load()

    def audit_org(self) -> Organization:
        return Organization.platform()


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
