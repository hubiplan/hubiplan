"""API für Mitgliedsausweise mit QR-Code.

- Verein: Ausweis eines Mitglieds anzeigen, neu erzeugen, sperren; PDF für ein
  Mitglied, eine Abteilung oder alle aktuellen Mitglieder.
- Dachverband: PDF für alle aktuellen Mitglieder seiner Vereine (oder eines
  Vereins), nur mit Plattform-Freigabe für Mitgliedsdaten.
- Abteilung: dasselbe für die Mitglieder der Abteilung.
- Mitgliederbereich: der eigene Ausweis.
- Öffentlich: die Seite hinter dem QR-Code.
"""

from __future__ import annotations

import base64

from django.http import FileResponse, Http404, HttpResponse
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin, has_needed
from access.catalog import CARDS_MANAGE, CARDS_VIEW, DEPT_CARDS_MANAGE
from audit.log import record
from core.ratelimit import TooMany, client_ip, too_many
from core.tenancy import rls_bypass, tenant_context
from members.federation_views import federation_queryset, filter_federation
from members.listing import filter_members, member_queryset
from members.models import Membership
from members.personsearch import ordered
from portal.views import DepartmentScopedMixin, _portal_access

from . import apple, services, wallet
from .models import MemberCard

MAX_CARDS = 2000  # Obergrenze je PDF


def _with_qr(card: MemberCard | None) -> dict:
    data = services.card_info(card)
    if card is not None:
        svg = services.qr_svg(card.url).encode()
        data["qr"] = "data:image/svg+xml;base64," + base64.b64encode(svg).decode()
    return data


def _member_id(value) -> int:
    """``?mitglied=`` muss eine Nummer sein, sonst 400 statt 500 (Sicherheitsprüfung, L-09)."""
    try:
        return int(value)
    except (TypeError, ValueError):
        raise serializers.ValidationError({"mitglied": gettext("Ungültige Angabe.")}) from None


def _pdf_response(pdf: bytes, filename: str) -> HttpResponse:
    response = HttpResponse(pdf, content_type="application/pdf")
    response["Content-Disposition"] = f'attachment; filename="{filename}"'
    response["Cache-Control"] = "private, no-store"
    return response


class ActionSerializer(serializers.Serializer):
    action = serializers.ChoiceField(choices=["create", "renew", "revoke", "restore"])


ACTION_TEXT = {
    "create": "Mitgliedsausweis erstellt",
    "renew": "neuer QR-Code erzeugt (alter ungültig)",
    "revoke": "Mitgliedsausweis gesperrt",
    "restore": "Mitgliedsausweis wieder freigegeben",
}


def apply_action(club, membership: Membership, action: str, user) -> MemberCard:
    card = MemberCard.objects.filter(membership=membership).first()
    if card is None:
        card = services.ensure_card(membership, user)
    if action == "renew":
        services.renew(card)
    elif action == "revoke" and not card.revoked_at:
        card.revoked_at = timezone.now()
        card.save(update_fields=["revoked_at"])
    elif action == "restore" and card.revoked_at:
        card.revoked_at = None
        card.save(update_fields=["revoked_at"])
    record(
        club,
        user,
        "update",
        membership,
        {"Mitgliedsausweis": [None, ACTION_TEXT[action]]},
        person=membership.person,
    )
    return card


def cards_for(memberships: list[Membership], user, *, create: bool = True) -> list[MemberCard]:
    """Ausweise für alle Mitgliedschaften, gesperrte auslassen.

    Fehlende legt nur an, wer Ausweise bearbeiten darf (``create``); wer nur lesen darf,
    bekommt die vorhandenen (Audit 03.11. GA-F08)."""
    existing = {c.membership_id: c for c in MemberCard.objects.filter(membership__in=memberships)}
    result = []
    for m in memberships:
        card = existing.get(m.pk)
        if card is None:
            if not create:
                continue
            card = MemberCard.objects.create(
                membership=m, organization_id=m.organization_id, created_by=user
            )
        if card.revoked_at:
            continue
        card.membership = m
        result.append(card)
    return result


# --- Verein und Dachverband ---


class _CardOrgMixin(OrgScopedMixin):
    # Ansehen genügt zum Lesen (Audit 03.11. GA-F08)
    read_permission = (CARDS_VIEW, CARDS_MANAGE)
    write_permission = CARDS_MANAGE


class MemberCardView(_CardOrgMixin, APIView):
    allowed_org_types = ("club",)

    def membership(self) -> Membership:
        return get_object_or_404(
            Membership.objects.select_related("person"),
            organization=self.org,
            pk=self.kwargs["pk"],
            purged_at__isnull=True,
        )

    def get(self, request, org_id: int, pk: int):
        membership = self.membership()
        return Response(_with_qr(MemberCard.objects.filter(membership=membership).first()))

    def post(self, request, org_id: int, pk: int):
        data = ActionSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        membership = self.membership()
        card = apply_action(self.org, membership, data.validated_data["action"], request.user)
        return Response(_with_qr(card))


class OrgCardsPdfView(_CardOrgMixin, APIView):
    """PDF zum Drucken.

    Verein: ?mitglied=, ?abteilung=, ?art=; Dachverband: ?verein=, ?mitglied=.
    """

    allowed_org_types = ("club", "federation")

    def get(self, request, org_id: int):
        params = request.query_params.copy()
        params["status"] = "aktiv"
        if self.org.type == "federation":
            if self.org.federation_member_access == "none":
                raise PermissionDenied(
                    gettext("Die Plattform hat den Zugriff auf Mitgliedsdaten nicht freigegeben.")
                )
            qs = filter_federation(federation_queryset(self.org), params)
        else:
            qs = filter_members(member_queryset(self.org), params, self.org)
        qs = qs.filter(purged_at__isnull=True)
        if params.get("mitglied"):
            qs = qs.filter(pk=_member_id(params["mitglied"]))
        memberships = list(qs.select_related("person", "organization__parent__parent")[:MAX_CARDS])
        # Ausweise gehören dem jeweiligen Verein; der Dachverband legt sie stellvertretend an
        may_create = has_needed(self.org_permissions, self.write_permission)
        with rls_bypass():
            cards = cards_for(memberships, request.user, create=may_create)
            entries = services.card_entries(cards)
        record(
            self.org,
            request.user,
            "view",
            self.org,
            {"Mitgliedsausweise": [None, f"{len(entries)} Ausweise als PDF"]},
        )
        return _pdf_response(services.render_pdf(entries), "mitgliedsausweise.pdf")


# --- Abteilung ---


class _DeptCardMixin(DepartmentScopedMixin):
    read_permission = (CARDS_VIEW, DEPT_CARDS_MANAGE)
    write_permission = DEPT_CARDS_MANAGE


class DeptMemberCardView(_DeptCardMixin, APIView):
    def get(self, request, dept_id: int, pk: int):
        membership = self.get_member(pk)
        return Response(_with_qr(MemberCard.objects.filter(membership=membership).first()))

    def post(self, request, dept_id: int, pk: int):
        data = ActionSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        membership = self.get_member(pk)
        card = apply_action(self.org, membership, data.validated_data["action"], request.user)
        return Response(_with_qr(card))


class DeptCardsPdfView(_DeptCardMixin, APIView):
    def get(self, request, dept_id: int):
        qs = self.dept_members().filter(purged_at__isnull=True)
        if request.query_params.get("mitglied"):
            qs = qs.filter(pk=_member_id(request.query_params["mitglied"]))
        memberships = list(
            ordered(qs.select_related("person", "organization__parent__parent"), limit=MAX_CARDS)
        )
        may_create = has_needed(self.dept_permissions, self.write_permission)
        cards = cards_for(memberships, request.user, create=may_create)
        entries = services.card_entries(cards)
        record(
            self.org,
            request.user,
            "view",
            self.org,
            {"Mitgliedsausweise": [None, f"{len(entries)} Ausweise ({self.dept.name}) als PDF"]},
        )
        return _pdf_response(services.render_pdf(entries), "mitgliedsausweise.pdf")


# --- Mitgliederbereich ---


class PortalCardView(APIView):
    """Eigener Ausweis. Wird beim ersten Aufruf angelegt, solange die Mitgliedschaft gilt."""

    def get(self, request, access_id: int):
        access = _portal_access(request.user, access_id)
        club = access.organization
        with tenant_context(club.pk, request.user.pk):
            membership = (
                Membership.objects.select_related("person")
                .filter(pk=access.membership_id, purged_at__isnull=True)
                .first()
            )
            if membership is None:
                raise NotFound()
            card = MemberCard.objects.filter(membership=membership).first()
            if card is None and membership.current_period():
                card = services.ensure_card(membership, request.user)
            data = _with_qr(card)
            data.pop("token", None)
            if card is not None and not card.revoked_at:
                # Für die App: alles, was der Ausweis zeigt, damit sie ihn auch ohne Netz
                # anzeigen kann (QR-Code erzeugt sie selbst aus der Adresse).
                display = services.public_data(card)
                display["club_number"] = membership.club_number or ""
                data["display"] = display
                offered = display["status"] == "active" and club.card_wallet_enabled
                data["wallet"] = {
                    "google": wallet.enabled() and offered,
                    "apple": apple.enabled() and offered,
                }
        return Response(data)


class PortalCardWalletView(APIView):
    """Bewusste Ausgabe des eigenen Ausweises, niemals über einen öffentlichen Link."""

    def post(self, request, access_id: int, provider: str):
        access = _portal_access(request.user, access_id)
        if provider != "google" or not wallet.enabled():
            raise NotFound()
        with tenant_context(access.organization_id, request.user.pk):
            card = MemberCard.objects.filter(
                membership_id=access.membership_id, revoked_at__isnull=True
            ).first()
            if card is None or not wallet.offered(card):
                raise NotFound()
            try:
                url = wallet.issue_google(card.pk)
            except wallet.WalletError:
                return Response(
                    {
                        "detail": gettext(
                            "Google Wallet ist gerade nicht verfügbar. "
                            "Bitte später erneut versuchen."
                        )
                    },
                    status=503,
                    headers={"Cache-Control": "no-store"},
                )
        return Response(
            {"url": url},
            headers={
                "Cache-Control": "no-store",
                "Referrer-Policy": "no-referrer",
            },
        )

    def get(self, request, access_id: int, provider: str):
        access = _portal_access(request.user, access_id)
        if provider != "apple" or not apple.enabled():
            raise NotFound()
        with tenant_context(access.organization_id, request.user.pk):
            card = (
                MemberCard.objects.select_related("membership__person", "organization")
                .filter(membership_id=access.membership_id, revoked_at__isnull=True)
                .first()
            )
            if card is None or not wallet.offered(card):
                raise NotFound()
            try:
                content = apple.render_pass(card)
            except wallet.WalletError:
                return Response(
                    {
                        "detail": gettext(
                            "Apple Wallet ist gerade nicht verfügbar. "
                            "Bitte später erneut versuchen."
                        )
                    },
                    status=503,
                    headers={"Cache-Control": "no-store"},
                )
        response = HttpResponse(content, content_type="application/vnd.apple.pkpass")
        response["Content-Disposition"] = 'attachment; filename="mitgliedsausweis.pkpass"'
        response["Cache-Control"] = "private, no-store"
        response["Referrer-Policy"] = "no-referrer"
        return response


class PortalCardPdfView(APIView):
    def get(self, request, access_id: int):
        access = _portal_access(request.user, access_id)
        club = access.organization
        with tenant_context(club.pk, request.user.pk):
            card = (
                MemberCard.objects.select_related(
                    "membership__person", "organization__parent__parent"
                )
                .filter(membership_id=access.membership_id, revoked_at__isnull=True)
                .first()
            )
            # Nur für Mitglieder: nach Austritt oder Löschung kein druckbarer Ausweis mehr
            # (Sicherheitsprüfung 29.11.2026, M-07)
            if card is None or card.membership.purged_at or not card.membership.current_period():
                raise NotFound()
            entries = services.card_entries([card])
        return _pdf_response(services.render_pdf(entries), "mitgliedsausweis.pdf")


# --- Öffentliche Seite hinter dem QR-Code ---

RATE = (60, 600)  # 60 Aufrufe je 10 Minuten und IP


def _limit(request, kind: str = "card") -> None:
    key = f"{kind}:{client_ip(request)}"
    if too_many(key, RATE[0], RATE[1]):
        raise TooMany(key, "aufrufe")


class PublicCardView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def get(self, request, token: str):
        _limit(request)
        card = services.find_valid(token)
        if card is None:
            raise Http404
        response = Response(services.public_data(card))
        response["Cache-Control"] = "no-store"
        response["X-Robots-Tag"] = "noindex, nofollow"
        return response


class PublicCardPhotoView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def get(self, request, token: str):
        # Eigene Grenze, damit das Bild nicht die Abfragen des Ausweises mitzählt (L-10)
        _limit(request, "card-foto")
        card = services.find_valid(token)
        if card is None:
            raise Http404
        with rls_bypass():
            if not card.membership.current_period():
                raise Http404
            photo = services.has_public_photo(card.membership)
            if photo is None:
                raise Http404
            response = FileResponse(photo.image.open("rb"), content_type="image/jpeg")
        response["Cache-Control"] = "private, max-age=600"
        response["X-Robots-Tag"] = "noindex, nofollow"
        return response
