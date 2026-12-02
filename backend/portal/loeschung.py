"""Beitrag des Mitgliederbereichs zum Löschen einer Mitgliedschaft (``members/loeschung.py``)."""

from __future__ import annotations

from django.utils import timezone

from members import loeschung

from .models import CancellationRequest, ChangeRequest, LoginLink


def traces(entry: loeschung.Loeschung) -> None:
    """Meldungen leeren (offene gelten als erledigt, damit nichts später gelöschte Daten
    zurückschreibt) und den Zugang sperren: Mitgliederzugang und offene Anmeldelinks dieses
    Vereins, bei Organisationen die Zugänge aller Ansprechpartner (Gesamtaudit A-S03)."""
    membership, club = entry.membership, entry.club
    ChangeRequest.objects.filter(membership=membership).update(
        data={}, previous={}, message="", response=""
    )
    ChangeRequest.objects.filter(membership=membership, status=ChangeRequest.Status.PENDING).update(
        status=ChangeRequest.Status.REJECTED, decided_at=timezone.now()
    )
    CancellationRequest.objects.filter(membership=membership).update(message="", response="")
    CancellationRequest.objects.filter(
        membership=membership, status=CancellationRequest.Status.PENDING
    ).update(status=CancellationRequest.Status.REJECTED, decided_at=timezone.now())
    for access in membership.portal_accesses.all():
        LoginLink.objects.filter(
            user_id=access.user_id, organization=club, used_at__isnull=True
        ).update(used_at=timezone.now())
        access.delete()


def register() -> None:
    loeschung.register_trace_step("portal", traces)
