"""Persönliche Proben und Noten unter den bestehenden Dokumentenfreigaben."""

from django.db import transaction
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import serializers
from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from access.modules import any_module_on, module_on
from core.tenancy import tenant_context
from documents import services as documents
from documents.models import Document
from events import recurrence
from memberaccess.access import _portal_access
from members.models import DepartmentMembership
from organizations.tree import with_ancestors

from . import score_files
from .availability import Availability, interval
from .models import (
    Musician,
    Rehearsal,
    RehearsalInvitation,
    ScoreDocument,
    ScoreFolder,
    ScoreFolderItem,
    ScoreLoan,
)
from .practice import loan_data, save_response, window
from .practice_programs import program_for, with_programs
from .scores import voice


def own_musician(access, modules=("music",)):
    """Eigenes Musikerprofil; Abwesenheiten gelten auch für Auftritte ohne Musik (F4)."""
    if not any_module_on(access.organization, *modules):
        return None
    if not access.membership.current_period() or access.membership.purged_at:
        return None
    return Musician.objects.filter(
        organization=access.organization, membership_id=access.membership_id, active=True
    ).first()


def practice_rows(musician, include_availability=False):
    if not module_on(musician.organization, "events"):
        return []
    invitations = list(
        musician.rehearsalinvitation_set.filter(active=True).prefetch_related("responses")
    )
    rehearsals = {
        r.pk: r
        for r in with_programs(
            Rehearsal.objects.filter(pk__in=[i.rehearsal_id for i in invitations]).select_related(
                "event"
            )
        )
    }
    rows = []
    for invite in invitations:
        rehearsal = rehearsals[invite.rehearsal_id]
        responses = {r.original_start: r.status for r in invite.responses.all()}
        for o in recurrence.occurrences([rehearsal.event], *window()):
            rows.append(
                {
                    "id": invite.pk,
                    "rehearsal": rehearsal.pk,
                    "title": rehearsal.event.title,
                    "original_start": o.original_start,
                    "starts_at": o.starts_at,
                    "ends_at": o.ends_at,
                    "location": rehearsal.event.location,
                    **program_for(rehearsal, o.original_start),
                    "cancelled": o.is_cancelled,
                    "can_respond": not o.is_cancelled and o.starts_at > timezone.now(),
                    "status": responses.get(o.original_start, "pending"),
                    **(
                        {
                            "availability": Availability(
                                musician.organization,
                                [musician],
                                rehearsal.event,
                                *interval(rehearsal.event, o.starts_at, o.ends_at),
                            ).reasons(musician)
                        }
                        if include_availability
                        else {}
                    ),
                }
            )
    return sorted(rows, key=lambda r: r["starts_at"])


def member_departments(access):
    today = timezone.localdate()
    return list(
        DepartmentMembership.objects.filter(
            membership_id=access.membership_id, valid_from__lte=today
        )
        .filter(Q(valid_until=None) | Q(valid_until__gte=today))
        .values_list("department_id", flat=True)
    )


def visible_folders(access, musician, departments=None):
    """Feste Notenmappen (Marschbuch, Repertoire) für diesen Musiker."""
    if not musician or not module_on(access.organization, "scores"):
        return ScoreFolder.objects.none()
    if departments is None:
        departments = member_departments(access)
    units = with_ancestors(access.organization_id, departments) | set(departments)
    return (
        ScoreFolder.objects.filter(organization=access.organization, active=True)
        .filter(Q(units=None) | Q(units__department_id__in=units))
        .distinct()
    )


def musician_voices(musician):
    voices = {voice(s.instrument, s.register) for s in musician.skills.all()}
    voices.update(
        voice(a.position.instrument, a.position.register)
        for a in musician.assignment_set.select_related("position")
    )
    return voices


def accessible_scores(access, musician, rehearsals=None):
    if not musician:
        return ScoreDocument.objects.none()
    departments = member_departments(access)
    folders = documents.member_viewer(access.organization, departments).all_folders()
    docs = Document.objects.filter(
        organization=access.organization, folder__in=folders, deleted_at=None
    )
    arrangements = set()
    if module_on(access.organization, "events"):
        arrangements.update(
            musician.assignment_set.exclude(status="declined")
            .filter(performance__event__is_cancelled=False)
            .values_list("performance__program_entries__arrangement_id", flat=True)
        )
        rows = practice_rows(musician) if rehearsals is None else rehearsals
        arrangements.update(
            item["arrangement"]
            for row in rows
            if not row["cancelled"] and row["status"] != "declined"
            for item in row["items"]
        )
    arrangements.update(
        ScoreFolderItem.objects.filter(
            folder__in=visible_folders(access, musician, departments), arrangement__active=True
        ).values_list("arrangement_id", flat=True)
    )
    arrangements.discard(None)
    voices = musician_voices(musician)
    candidates = ScoreDocument.objects.filter(
        organization=access.organization, arrangement_id__in=arrangements, document__in=docs
    ).select_related("part", "document", "arrangement__piece")
    ids = [
        r.pk
        for r in candidates
        if r.part_id is None or voice(r.part.instrument, r.part.register) in voices
    ]
    return candidates.filter(pk__in=ids).order_by("arrangement_id", "position", "pk")


def _web_format(link):
    """Im Browser Notensatz als PDF öffnen statt als Notendatei herunterladen."""
    version = link.document.versions.order_by("-uploaded_at", "-pk").first()
    if version and "pdf" in score_files.formats_of(version.content_type):
        return "?format=pdf"
    return ""


def score_data(access, musician, rehearsals=None):
    return [
        {
            "id": s.pk,
            "arrangement": s.arrangement_id,
            "title": s.document.title,
            "piece": s.arrangement.piece.title,
            "usage_note": s.usage_note,
            "url": f"/api/portal/{access.pk}/music/files/{s.pk}/{_web_format(s)}",
        }
        for s in accessible_scores(access, musician, rehearsals)
    ]


class OwnPractice(APIView):
    def get(self, request, access_id):
        access = _portal_access(request.user, access_id)
        with tenant_context(access.organization_id, request.user.pk):
            musician = own_musician(access)
            if not musician:
                return Response({"rehearsals": [], "scores": [], "loans": []})
            rows = practice_rows(musician, include_availability=True)
            scores = score_data(access, musician, rows)
            for row in rows:
                arrangements = {i["arrangement"] for i in row["items"]}
                row["scores"] = (
                    [s for s in scores if s["arrangement"] in arrangements]
                    if (not row["cancelled"] and row["status"] != "declined")
                    else []
                )
            return Response(
                {
                    "rehearsals": rows,
                    "scores": scores,
                    "loans": [
                        loan_data(r)
                        for r in ScoreLoan.objects.filter(musician=musician)
                        .select_related("part__arrangement__piece")
                        .order_by("-pk")
                    ],
                }
            )

    @transaction.atomic
    def post(self, request, access_id):
        access = _portal_access(request.user, access_id)
        with tenant_context(access.organization_id, request.user.pk):
            musician = own_musician(access)
            if not musician or not module_on(access.organization, "events"):
                raise NotFound()
            pk = serializers.IntegerField(min_value=1).run_validation(request.data.get("id"))
            invite = get_object_or_404(
                RehearsalInvitation.objects.select_for_update(),
                pk=pk,
                musician=musician,
                active=True,
            )
            save_response(invite, request.data, request.user)
            return Response({"ok": True})


class OwnScoreFile(APIView):
    def get(self, request, access_id, pk):
        access = _portal_access(request.user, access_id)
        with tenant_context(access.organization_id, request.user.pk):
            musician = own_musician(access)
            link = get_object_or_404(accessible_scores(access, musician), pk=pk)
            version = link.document.versions.order_by("-uploaded_at", "-pk").first()
            if not version:
                raise NotFound()
            # Fassungskennung (ETag), eigene Stimme aus Partituren, PDF/MIDI aus Notensatz
            return score_files.respond(request, link, version)


def change_own_absence(org, user, musician, row, action: str, data) -> dict:
    """Eigene Abwesenheit speichern oder löschen (Mitgliederbereich). Rückgabe: die Antwort."""
    from types import SimpleNamespace

    from rest_framework.exceptions import NotFound

    from audit.log import record

    from .serializers import AbsenceSerializer

    if action == "delete":
        if row is None:
            raise NotFound()
        record(org, user, "delete", row, {"Abwesenheit": [row.pk, None]})
        row.delete()
        return {"ok": True}
    serializer = AbsenceSerializer(
        row,
        data={
            "musician": musician.pk,
            "starts_at": data.get("starts_at"),
            "ends_at": data.get("ends_at"),
        },
        context={"view": SimpleNamespace(org=org)},
    )
    serializer.is_valid(raise_exception=True)
    row = serializer.save(organization=org)
    record(
        org,
        user,
        "update",
        row,
        {
            "Abwesenheit": [
                None,
                {"starts_at": row.starts_at.isoformat(), "ends_at": row.ends_at.isoformat()},
            ]
        },
    )
    return dict(serializer.data)
