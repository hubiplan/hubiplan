"""Übungsleiter ohne Verwaltungsrecht leiten ihre Trainings im Mitgliederbereich und in der App
(Lückenliste 09.12.2026, Punkt 5).

Wer in einer Trainingsgruppe als Übungsleiter eingetragen ist oder an einem Training als
Leitung steht, sieht im Mitgliederbereich „Meine Gruppen“ und führt für diese Trainings die
Anwesenheit und das Einchecken per QR-Code, auch ohne das Recht ``training.edit``. Trainings
anlegen oder ändern bleibt beim Recht.
"""

from __future__ import annotations

import datetime

from django.db.models import Q, QuerySet

from .models import GroupMember, SessionLeader, TrainingGroup, TrainingSession
from .services import today

# Gruppen bleiben nach Saisonende noch so lange sichtbar (Anwesenheit nachtragen)
AFTER_SEASON_DAYS = 30
# Einzelne Trainings mit Leitung ab so vielen Tagen zurück (wie die Liste zum Leiten)
LEAD_DAYS = 60


def led_groups(membership) -> QuerySet[TrainingGroup]:
    """Laufende Gruppen, in denen die Mitgliedschaft Übungsleiter ist."""
    return TrainingGroup.objects.filter(
        organization=membership.organization,
        season_end__gte=today() - datetime.timedelta(days=AFTER_SEASON_DAYS),
        pk__in=GroupMember.objects.filter(
            membership=membership, role=GroupMember.Role.LEADER
        ).values("group_id"),
    ).select_related("department")


def led_sessions(membership) -> Q:
    """Trainings, die die Mitgliedschaft leitet: aus ihren Gruppen oder als eingetragene Leitung."""
    group_ids = list(led_groups(membership).values_list("pk", flat=True))
    leader_of = SessionLeader.objects.filter(membership=membership).values("session_id")
    return Q(group_id__in=group_ids) | Q(pk__in=leader_of)


def leads(membership) -> bool:
    """Leitet die Mitgliedschaft gerade etwas (Gruppe oder Training in den letzten 60 Tagen)?"""
    if led_groups(membership).exists():
        return True
    return SessionLeader.objects.filter(
        membership=membership,
        session__date__gte=today() - datetime.timedelta(days=LEAD_DAYS),
    ).exists()


def group_rows(membership) -> list[dict]:
    """„Meine Gruppen“: Name, Untereinheit, Wochentag und Zeit, nächstes Training."""
    rows = []
    on = today()
    for group in led_groups(membership).order_by("weekday", "starts_at", "name"):
        upcoming = (
            TrainingSession.objects.filter(group=group, date__gte=on, cancelled=False)
            .order_by("date")
            .values_list("date", flat=True)
            .first()
        )
        rows.append(
            {
                "id": group.pk,
                "name": group.name,
                "department_name": group.department.name if group.department_id else "",
                "weekday": group.weekday,
                "starts_at": group.starts_at.strftime("%H:%M"),
                "ends_at": group.ends_at.strftime("%H:%M"),
                "location": group.location,
                "next_date": upcoming,
            }
        )
    return rows
