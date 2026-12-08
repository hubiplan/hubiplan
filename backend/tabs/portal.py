"""Verzehrkonto im Mitgliederbereich und in der App (``/api/portal/<Zugang>/tabs/``).

Mitglieder sehen ihren offenen Betrag, die Obergrenze, die offenen Striche und die Rechnungen
ihres Verzehrkontos. Eintragen und Zurücknehmen geht nur in der Verwaltung.
"""

from __future__ import annotations

from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from access.modules import module_on
from core.tenancy import scope_of, set_rls, user_view
from memberaccess.access import _portal_access

from . import access as tab_access
from . import services


def portal_access(user, access_id):
    with user_view(user.pk):
        access = _portal_access(user, access_id)
    set_rls(access.organization_id, user.pk, scope_id=scope_of(access.organization_id))
    if not module_on(access.organization, tab_access.MODULE):
        raise NotFound()
    if not access.membership_id:
        raise NotFound()
    return access


class TabView(APIView):
    def get(self, request, access_id, **kwargs):
        access = portal_access(request.user, access_id)
        response = Response(services.member_view(access.organization, access.membership_id))
        response["Cache-Control"] = "private, no-store"
        return response
