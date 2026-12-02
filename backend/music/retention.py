"""Abrechnungen der Musik in der Aufbewahrung der Kasse (``finance/retention.py``).

Auftragsunterlagen gehen mit den Belegen nach 8 Jahren; Auftritte, Ansprüche und
Auszahlungen werden mit den Büchern nach 10 Jahren anonymisiert.
"""

from __future__ import annotations

from core.encfields import update_encrypted
from finance import retention
from finance.retention import ANON

from .models import (
    EngagementDocument,
    MusicianClaim,
    PayoutItem,
    PayoutRun,
    PerformanceAccount,
    PerformanceExpense,
)


def documents(org, start, end, delete_file) -> dict[str, int]:
    """Dateien der Auftragsunterlagen des Geschäftsjahres."""
    for document in EngagementDocument.objects.filter(
        organization=org, created_at__date__range=(start, end)
    ).exclude(file=""):
        delete_file(document.file)
        document.file = ""
        document.save(update_fields=["file"])
    return {}


def records(org, start, end, bookings, ids) -> dict[str, int]:
    """Auftragsunterlagen, Auszahlungen, Auftritte und Ansprüche anonymisieren."""
    update_encrypted(
        ids(
            EngagementDocument.objects.filter(
                organization=org, created_at__date__range=(start, end)
            ),
            "engagementdocument",
        ),
        snapshot={},
        acceptance_note="",
        resolution_note="",
    )

    payout_runs = PayoutRun.objects.filter(organization=org, execution_date__range=(start, end))
    update_encrypted(ids(payout_runs, "payoutrun"), debtor={"holder": ANON, "iban": "", "bic": ""})
    update_encrypted(
        ids(PayoutItem.objects.filter(organization=org, run__in=payout_runs), "payoutitem"),
        payee={"holder": ANON, "iban": "", "bic": ""},
    )

    update_encrypted(
        ids(
            PerformanceAccount.objects.filter(organization=org, date__range=(start, end)),
            "performanceaccount",
        ),
        note="",
    )
    update_encrypted(
        ids(
            MusicianClaim.objects.filter(
                organization=org,
                assignment__performance__performanceaccount__date__range=(start, end),
            ),
            "musicianclaim",
        ),
        note="",
    )
    return {}


def register() -> None:
    retention.register(
        "music",
        30,
        retention.Holding(
            sources=(
                (EngagementDocument, "created_at__date"),
                (PayoutRun, "execution_date"),
                (PerformanceAccount, "date"),
                (MusicianClaim, "assignment__performance__performanceaccount__date"),
                (PerformanceExpense, "booking__date"),
            ),
            drafts=(PerformanceAccount, MusicianClaim),
            days=(
                (EngagementDocument, "created_at__date"),
                (PayoutRun, "execution_date"),
                (PerformanceAccount, "date"),
            ),
            documents=documents,
            records=records,
        ),
    )
