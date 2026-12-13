"""Mitgliederbereich und App: eigenes Foto hochladen, ansehen und zurückziehen."""

from __future__ import annotations

from django.db import transaction
from django.http import FileResponse, Http404
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.exceptions import PermissionDenied
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record
from core.ratelimit import TooMany, too_many
from core.tenancy import tenant_context
from memberaccess.access import _portal_access
from members import photos
from members.guardians import needs_guardian_consent
from members.models import Membership
from members.photo_models import MemberPhoto
from portal import services

RATE_PORTAL = (5, 600)  # 5 Uploads je 10 Minuten und Konto


class _PortalPhotoMixin:
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        self.access = _portal_access(request.user, kwargs["access_id"])
        self.club = self.access.organization

    def membership(self) -> Membership:
        return Membership.objects.select_related("person").get(pk=self.access.membership_id)

    def state(self) -> dict:
        with tenant_context(self.club.pk, self.request.user.pk):
            m = self.membership()
            base = f"/api/portal/{self.access.pk}/photo/image/"
            out: dict = {
                "consent_at": m.photo_consent_at,
                "consent_source": m.photo_consent_source,
                # Fotos aus der App gibt der Vorstand immer erst frei
                "needs_approval": True,
                "organization": self.club.name,
                "approved": None,
                "pending": None,
            }
            for photo in MemberPhoto.objects.filter(membership=m):
                version = int(photo.updated_at.timestamp())
                out[photo.status] = {
                    "url": f"{base}?status={photo.status}&v={version}",
                    "thumbnail_url": f"{base}?status={photo.status}&size=thumb&v={version}",
                    "uploaded_at": photo.updated_at,
                }
        return out


class PortalPhotoView(_PortalPhotoMixin, APIView):
    """Eigenes Foto: GET Stand · POST hochladen (mit Einwilligung, wartet auf Freigabe) ·
    DELETE Einwilligung widerrufen und alle Fotos löschen."""

    parser_classes = [MultiPartParser, FormParser]

    def get(self, request, access_id: int):
        return Response(self.state())

    def _require_representative(self) -> None:
        # Foto und Einwilligung gibt das Mitglied selbst oder wer es vertritt, nicht etwa ein
        # reiner Rechnungsansprechpartner (Sicherheitsprüfung 13.12.2026, M-01)
        if not services.contact_may(self.access, self.request.user, represent=True):
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))

    def post(self, request, access_id: int):
        self._require_representative()
        key = f"portal-photo:{request.user.pk}"
        if too_many(key, RATE_PORTAL[0], RATE_PORTAL[1]):
            raise TooMany(key)
        if str(request.data.get("consent", "")).lower() not in ("1", "true", "on"):
            raise serializers.ValidationError(
                {"consent": gettext("Bitte stimme der Verwendung des Fotos zu.")}
            )
        upload = request.FILES.get("file")
        if upload is None:
            raise serializers.ValidationError({"file": gettext("Bitte ein Bild wählen.")})
        processed = photos.process(upload)
        with tenant_context(self.club.pk, request.user.pk), transaction.atomic():
            m = self.membership()
            photos.store(
                m, processed, MemberPhoto.Status.PENDING, MemberPhoto.Source.APP, request.user
            )
            # Unter 16 zählt die Einwilligung nur über den Zugang eines Erziehungsberechtigten
            child = (
                needs_guardian_consent(m.person)
                and not (self.access.contact_person_id and self.access.contact_person.is_guardian)
                and not m.photo_consent_at
            )
            if not child:
                Membership.objects.filter(pk=m.pk).update(
                    photo_consent_at=timezone.localdate(), photo_consent_source="app"
                )
            changes = {"Foto": [None, "vom Mitglied in der App hochgeladen (wartet auf Freigabe)"]}
            # Einwilligung nur vermerken, wenn sie hier gesetzt wurde: nicht bei Kindern unter 16
            # (Sicherheitsprüfung 29.11.2026, L-11)
            if not child:
                changes["Foto-Einwilligung"] = [
                    None,
                    f"{timezone.localdate():%d.%m.%Y} (Mitglied, App)",
                ]
            record(self.club, request.user, "update", m, changes, person=m.person)
        return Response(self.state(), status=status.HTTP_201_CREATED)

    def delete(self, request, access_id: int):
        self._require_representative()
        with tenant_context(self.club.pk, request.user.pk), transaction.atomic():
            m = self.membership()
            photos.withdraw(self.club, request.user, m)
        return Response(self.state())


class PortalPhotoImageView(_PortalPhotoMixin, APIView):
    """Eigenes Foto als Bild (freigegeben oder wartend)."""

    def get(self, request, access_id: int):
        status_ = request.query_params.get("status", "approved")
        with tenant_context(self.club.pk, request.user.pk):
            photo = MemberPhoto.objects.filter(
                membership_id=self.access.membership_id, status=status_
            ).first()
            if photo is None:
                raise Http404
            field = photo.thumbnail if request.query_params.get("size") == "thumb" else photo.image
            response = FileResponse(field.open("rb"), content_type="image/jpeg")
        response["Cache-Control"] = "private, max-age=86400"
        return response
