"""View für die erneute Bestätigung vor heiklen Schritten (Fachlogik: ``step_up.py``)."""

from __future__ import annotations

from django.utils.translation import gettext
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from core.ratelimit import TooMany, too_many

from .mfa_policy import has_mfa
from .step_up import RATE, check_second_factor, is_fresh, needs, passkey_here, record


class StepUpView(APIView):
    """POST ``{"code": …}`` oder ``{"password": …}``: heikle Aktionen kurz freigeben.

    GET sagt, womit bestätigt wird und ob die letzte Bestätigung noch frisch ist."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response(
            {
                "step_up": needs(user),
                "fresh": is_fresh(request._request, user),
                "passkey": passkey_here(request._request, user),
            }
        )

    def post(self, request):
        user = request.user
        key = f"step-up:{user.pk}"
        if too_many(key, RATE[0], RATE[1]):
            raise TooMany(key)
        if has_mfa(user):
            if not check_second_factor(user, str(request.data.get("code") or "")):
                raise PermissionDenied(gettext("Der Code stimmt nicht."))
            record(request._request, user, "mfa", type="totp")
        else:
            if not user.check_password(str(request.data.get("password") or "")):
                raise PermissionDenied(gettext("Das Passwort stimmt nicht."))
            record(request._request, user, "password")
        return Response({"fresh": True})
