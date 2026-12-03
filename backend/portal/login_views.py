"""Anmeldelinks: anfordern und einlösen."""

from __future__ import annotations

from django.contrib.auth import login
from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.authentication import SessionAuthentication
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from core.ratelimit import TooMany, client_ip, too_many
from core.tenancy import set_rls

from . import services
from .models import LoginLink, hash_token
from .views import (
    RATE,
)


def _limit(request, kind: str) -> None:
    key = f"login-link:{kind}:{client_ip(request)}"
    if too_many(key, RATE[0], RATE[1]):
        raise TooMany(key)


class RequestLinkSerializer(serializers.Serializer):
    email = serializers.EmailField()


class LoginLinkRequestView(APIView):
    """Anmeldelink per E-Mail anfordern. Antwortet immer gleich (keine Kontosuche)."""

    authentication_classes: list = []
    permission_classes = [AllowAny]

    def post(self, request):
        _limit(request, "request")
        data = RequestLinkSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        email = data.validated_data["email"]
        # Versand im Hintergrund: Die Antwortzeit verrät nicht, ob es ein Konto gibt (H-09)
        from django.conf import settings

        from .tasks import send_requested_link

        if getattr(settings, "MAIL_IN_BACKGROUND", False):
            transaction.on_commit(
                lambda: send_requested_link.apply_async((email,), expires=settings.EILIG_EXPIRES),
                robust=True,
            )
        else:
            send_requested_link(email)
        return Response(
            {
                "detail": gettext(
                    "Wenn zu dieser Adresse ein Mitgliederzugang besteht, ist ein "
                    "Anmeldelink unterwegs."
                )
            }
        )


class LoginLinkUseView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    @transaction.atomic
    def post(self, request, token: str):
        # Ohne Anmeldeklassen prüft DRF kein CSRF. Hier ausdrücklich, damit keine fremde
        # Seite einen Browser mit einem eigenen Link in ein anderes Konto einloggt.
        SessionAuthentication().enforce_csrf(request)
        _limit(request, "use")
        link = (
            LoginLink.objects.select_related("user")
            .select_for_update(of=("self",))
            .filter(token_hash=hash_token(token))
            .first()
        )
        if link is None or not link.is_open:
            raise NotFound(
                gettext("Der Link ist ungültig oder abgelaufen. Bitte fordere einen neuen an.")
            )
        user = link.user
        set_rls(None, user.pk)
        if not services.link_login_allowed(user):
            raise PermissionDenied(
                gettext("Für dieses Konto ist die Anmeldung nur mit Passwort möglich.")
            )
        link.used_at = timezone.now()
        link.save(update_fields=["used_at"])
        # Der Link kam per Mail an dieselbe Adresse: kein Hinweis „neues Gerät“ dorthin
        from accounts import known_device

        known_device.skip_notice(request)
        login(request, user, backend="django.contrib.auth.backends.ModelBackend")
        from accounts.email_verified import mark_email_verified
        from accounts.step_up import record

        # Der Link kam an die Anmelde-E-Mail: Sie gilt als bestätigt (#599)
        mark_email_verified(user)
        # Anmeldeweg vermerken (für Anmeldebestätigungen an andere Instanzen)
        record(request, user, "link")
        return Response({"id": user.pk, "email": user.email, "display": user.get_full_name()})
