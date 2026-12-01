"""Einen Export anlegen und starten; auch die Ausgliederung im Verbund ruft das auf."""

from __future__ import annotations

from django.db import transaction

from audit.log import record
from core import jobquota
from core.tasks import enqueue
from organizations.models import Organization

from . import tasks
from .models import TransferJob


def _capacity(org) -> None:
    jobquota.ensure_capacity(
        TransferJob.objects.filter(organization=org),
        org_id=org.pk,
        active_statuses=[TransferJob.Status.PENDING, TransferJob.Status.RUNNING],
        max_active=2,
        max_per_hour=10,
        what="vollständige Exporte oder Importe",
    )


def start_export(
    org, user, *, kind, with_files, department=None, subject=None, extra=None
) -> TransferJob:
    _capacity(org)
    job = TransferJob.objects.create(
        organization=org,
        direction=TransferJob.Direction.EXPORT,
        kind=kind,
        department=department,
        subject=subject,
        with_files=with_files,
        options={"by_platform": org.type == Organization.Type.PLATFORM, **(extra or {})},
        created_by=user,
    )
    what = (department or subject or org).name
    # Jeder vollständige Export wird protokolliert
    for log_org in {org, subject or org, department.organization if department else org}:
        record(
            log_org,
            user,
            "create",
            job,
            {
                "Vollständiger Export": [None, what],
                "mit Dateien": [None, "ja" if with_files else "nein"],
                "durch": [None, org.name],
            },
        )
    transaction.on_commit(
        lambda: enqueue(tasks.run_export, job, failed_status=TransferJob.Status.FAILED)
    )
    return job
