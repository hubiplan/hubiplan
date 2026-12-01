"""Angaben zum Mitgliedsfoto für Antworten der Schnittstelle."""

from __future__ import annotations

from .models import Membership
from .photo_models import MemberPhoto


def photo_info(membership: Membership, org_id: int) -> dict:
    """Foto-Angaben für die Mitgliedsakte."""
    result = {"approved": None, "pending": None}
    for photo in MemberPhoto.objects.filter(membership=membership):
        version = int(photo.updated_at.timestamp())
        base = (
            f"/api/orgs/{org_id}/members/{membership.pk}/photo/?status={photo.status}&v={version}"
        )
        result[photo.status] = {
            "url": base,
            "thumbnail_url": f"{base}&size=thumb",
            "source": photo.source,
            "source_label": photo.get_source_display(),
            "uploaded_at": photo.updated_at,
        }
    return result
