"""Views für die Verwaltung in der App (Fachlogik: ``admin_api.py``)."""

from __future__ import annotations

import datetime

from allauth.mfa.models import Authenticator
from allauth.mfa.totp.internal.auth import TOTP
from django.utils import timezone
from django.utils.translation import gettext
from drf_spectacular.utils import extend_schema
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from access.modules import module_on
from accounts.mfa_policy import has_mfa
from accounts.passkeys import usable_here
from admission.open_tasks import application_tasks
from billing.open_tasks import incoming_tasks
from bookings.open_tasks import booking_tasks
from core.ratelimit import TooMany, too_many
from events.open_tasks import event_tasks
from members.open_tasks import member_tasks
from portal.open_tasks import request_tasks
from todos.open_tasks import todo_tasks

from . import anlaesse, browser_unlock
from .admin_api import (
    UNLOCK_LIMIT,
    AdminScopedMixin,
    UnlockSerializer,
    admin_departments,
    admin_rights_paused,
    admin_state,
    admin_units,
    has_totp,
    logger,
)
from .auth import DeviceTokenAuthentication
from .models import ADMIN_DAYS, Device, hash_token


class AdminOverviewView(APIView):
    """Einheiten mit Verwaltungsrechten und Stand der Freischaltung (ohne Daten)."""

    authentication_classes = [DeviceTokenAuthentication]
    permission_classes = [IsAuthenticated]

    @extend_schema(responses=dict)
    def get(self, request):
        device: Device = request.auth
        return Response(
            {
                "units": admin_units(request.user),
                # B4: neu, ältere Apps lesen das Feld nicht
                "departments": admin_departments(request.user),
                "two_factor": has_totp(request.user),
                # Neu: Verwaltungsrechte ruhen, bis der zweite Faktor eingerichtet ist (S4);
                # ältere Apps lesen das Feld nicht
                "rights_paused": admin_rights_paused(request.user),
                # Freischalten mit Passkey möglich (Passkey für diese Adresse); neu, ältere
                # Apps lesen das Feld nicht
                "passkey": usable_here(request.user, request._request),
                **admin_state(device),
            }
        )


class AdminUnlockView(APIView):
    """Verwaltung freischalten (Passwort + 2FA oder Passkey) bzw. auf diesem Gerät sperren."""

    authentication_classes = [DeviceTokenAuthentication]
    permission_classes = [IsAuthenticated]

    @extend_schema(request=UnlockSerializer, responses=dict)
    def post(self, request):
        device: Device = request.auth
        user = request.user
        key = f"app-admin-unlock:{device.pk}"
        if too_many(key, *UNLOCK_LIMIT):
            raise TooMany(key)
        if not admin_units(user) and not admin_departments(user):
            raise ValidationError({"detail": gettext("Dein Konto hat keine Verwaltungsrechte.")})
        data = UnlockSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        with_passkey = bool(v["passkey_challenge_id"])
        via_browser = v["browser"] or bool(v["browser_ticket"])
        totp = Authenticator.objects.filter(user=user, type=Authenticator.Type.TOTP).first()
        if (totp is None and not with_passkey and not via_browser) or (
            via_browser and not has_mfa(user)
        ):
            raise ValidationError(
                {
                    "detail": gettext(
                        "Für die Verwaltung in der App ist die Zwei-Faktor-Anmeldung nötig. "
                        "Bitte zuerst im Browser unter „Mein Konto“ einrichten."
                    )
                }
            )
        # Fachfrage 3 (31.10.b): Verwaltung nur mit Schlüsselbindung (Gerät und Vorstand)
        if not device.device_key or not v["admin_key"]:
            raise ValidationError(
                {
                    "detail": gettext(
                        "Für die Verwaltung in der App ist eine aktuelle App-Version nötig. "
                        "Bitte die App aktualisieren."
                    )
                }
            )
        if v["browser"]:
            # Schritt 1: Ticket für den Browser; freigeschaltet wird erst mit dem bestätigten
            ticket = browser_unlock.start(device, user, v["admin_key"], v["admin_pq_key"])
            return Response(
                {
                    "ticket": ticket,
                    "path": "/app/freischalten",
                    "expires_in": browser_unlock.TICKET_SECONDS,
                },
                status=202,
            )
        if v["browser_ticket"]:
            if not browser_unlock.redeem(
                v["browser_ticket"], device, v["admin_key"], v["admin_pq_key"]
            ):
                if too_many(f"app-admin-unlock-fail:{device.pk}", 3, 60 * 60):
                    from . import notify

                    notify.admin_unlock_failed(user, device)
                raise ValidationError(
                    {
                        "detail": gettext(
                            "Die Freischaltung ist abgelaufen. Bitte in der App noch einmal "
                            "beginnen."
                        )
                    }
                )
        elif with_passkey:
            # Ein Passkey zählt als volle Zwei-Faktor-Anmeldung (Gerät + Entsperren)
            from . import passkey

            try:
                _, authenticator = passkey.verify(
                    request, v["passkey_challenge_id"], v["passkey_credential"], user=user
                )
            except ValidationError:
                if too_many(f"app-admin-unlock-fail:{device.pk}", 3, 60 * 60):
                    from . import notify

                    notify.admin_unlock_failed(user, device)
                raise
            authenticator.record_usage()
        else:
            code = v["code"].replace(" ", "")
            if (
                not v["password"]
                or not code
                or not user.check_password(v["password"])
                or not TOTP(totp).validate_code(code)
            ):
                if too_many(f"app-admin-unlock-fail:{device.pk}", 3, 60 * 60):
                    from . import notify

                    notify.admin_unlock_failed(user, device)
                raise ValidationError({"detail": gettext("Passwort oder Code stimmt nicht.")})
        token = Device.new_admin_token()
        now = timezone.now()
        device.admin_token_hash = hash_token(token)
        device.admin_until = now + datetime.timedelta(days=ADMIN_DAYS)
        device.admin_used_at = now
        # Mit Schlüsselpaar muss ab jetzt jede Anfrage unterschrieben sein
        device.admin_key = v["admin_key"]
        device.admin_pq_key = v["admin_pq_key"]
        device.save(
            update_fields=[
                "admin_token_hash",
                "admin_until",
                "admin_used_at",
                "admin_key",
                "admin_pq_key",
            ]
        )
        logger.info("Verwaltung in der App freigeschaltet: Gerät %s", device.pk)
        from . import notify

        notify.admin_unlocked(user, device)
        return Response({"token": token, **admin_state(device)}, status=201)

    def delete(self, request):
        device: Device = request.auth
        device.lock_admin()
        return Response(admin_state(device))


class AdminTasksView(AdminScopedMixin, APIView):
    """Offene Aufgaben der Einheit (wie auf der Startseite im Browser)."""

    @extend_schema(responses=dict)
    def get(self, request, org_id: int):
        org, perms = self.org, self.org_permissions
        items: list[dict] = []
        if org.keeps_members and module_on(org, "members"):
            items += request_tasks(org, perms)
            items += member_tasks(org, perms)
        items += event_tasks(org, perms)
        # Beitrittsanträge und Belegungsanfragen (neu; ältere Apps zeigen sie als Text)
        if module_on(org, "members"):
            items += application_tasks(request.user, org, perms)
        items += booking_tasks(org, perms)
        # Rechnungseingang: auch in Einheiten, die nur das Kassenbuch nutzen
        items += incoming_tasks(org, perms)
        items += todo_tasks(request.user, org, perms)
        items.sort(key=lambda item: not item.get("highlight", False))
        return Response({"items": items})


class AdminTodayView(AdminScopedMixin, APIView):
    """Anlasskarten oben in „Zu tun“: was heute ansteht und welcher Schritt dazu erlaubt ist."""

    @extend_schema(responses=dict)
    def get(self, request, org_id: int):
        return Response({"items": anlaesse.heute(request.user, self.org, self.org_permissions)})
