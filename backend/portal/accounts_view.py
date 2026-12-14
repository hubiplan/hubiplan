"""Einstellungen › Konten: alle Konten der Einheit mit Rollen, Mitgliederbereich und Anmeldung.

Rollen-Vorschlag R4 (konzepte/rollen-zugaenge.md). Konten mit Rollen der Einheit
(Vorstandskonten) sieht nur, wer Rollen lesen darf; Konten nur für den Mitgliederbereich
sieht, wer die Konten der Mitglieder lesen darf. Sammelaktion: Anmeldelink erneut senden.
"""

from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin, has_needed
from access.catalog import LOGINS_EDIT, LOGINS_VIEW, ROLES_EDIT, ROLES_VIEW
from accounts.invitations import send_invitation
from accounts.mfa_policy import preload_mfa
from accounts.tokens import is_invitation
from audit.log import record

from .accounts import account_data, collect

ROLES_WRITE = (ROLES_EDIT,)
MAX_RESEND = 200


class AccountsView(OrgScopedMixin, APIView):
    """GET: alle Konten der Einheit."""

    read_permission = (LOGINS_VIEW, ROLES_VIEW)

    def get(self, request, org_id: int):
        rows = collect(self.org, self.org_permissions)
        preload_mfa([r["user"] for r in rows.values()])
        data = [account_data(r) for r in rows.values()]
        data.sort(key=lambda d: (d["name"].lower(), d["email"]))
        return Response(data)


class ResendSerializer(serializers.Serializer):
    users = serializers.ListField(
        child=serializers.IntegerField(), allow_empty=False, max_length=MAX_RESEND
    )


class AccountsResendView(OrgScopedMixin, APIView):
    """POST: Anmeldelink bzw. Einladung an die gewählten Konten erneut senden."""

    write_permission = (LOGINS_EDIT, *ROLES_WRITE)

    @transaction.atomic
    def post(self, request, org_id: int):

        from .services import send_access_mail

        data = ResendSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        perms = self.org_permissions
        rows = collect(self.org, perms)
        sent, skipped = [], []
        for user_id in dict.fromkeys(data.validated_data["users"]):
            r = rows.get(user_id)
            if r is None:
                raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))
            user = r["user"]
            if r["assignment"] is not None:
                # Konto mit Rolle: nur die Einladung, solange kein Passwort festgelegt ist
                if not has_needed(perms, ROLES_WRITE) or not is_invitation(user):
                    skipped.append(user.email)
                    continue
                ok = send_invitation(user, self.org, r["assignment"].role.name)
                target = r["assignment"]
            elif r["access"] is not None:
                if not has_needed(perms, LOGINS_EDIT):
                    skipped.append(user.email)
                    continue
                send_access_mail(self.org, r["access"], request.user)
                ok = True
                target = r["access"].membership
            else:
                skipped.append(user.email)
                continue
            if not ok:
                skipped.append(user.email)
                continue
            record(
                self.org,
                request.user,
                "update",
                target,
                {"Anmeldelink": [None, f"erneut an {user.email} gesendet"]},
                person=getattr(target, "person", None),
            )
            sent.append(user.email)
        return Response({"sent": sent, "skipped": skipped})
