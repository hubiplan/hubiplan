"""Rückgängig in der Kasse: Sperren und Nachprüfung (angemeldet in changes/undo.py).

Rückgängig speichert Modelle direkt; Regeln wie „Barkasse nie unter null“ und „Rücklage nie
unter null“ prüfen sonst nur die normalen Schnittstellen (Gesamtaudit 01.11., GA-S08).
"""

from __future__ import annotations

import datetime

from django.core.exceptions import ValidationError

from finance.models import Account, Booking, Reserve
from finance.reserves import _never_negative
from finance.services import ensure_cash_ok


def sperren(records) -> None:
    """Gleiche Reihenfolge wie normale Buchungsänderungen: erst Buchung, dann Zuwendung.
    Nach dem Warten muss der aktuelle Bestätigungsstatus gelten."""
    booking_ids = [r.object_id for r in records if r.model == "finance.booking"]
    list(
        Booking._base_manager.select_for_update()
        .filter(pk__in=booking_ids)
        .order_by("pk")
        .values_list("pk", flat=True)
    )


def nachpruefen(records) -> list[str]:
    """Kassenstand und Rücklagen nach dem Zurückspielen erneut prüfen."""
    account_ids: set[int] = set()
    reserve_ids: set[int] = set()
    since: datetime.date | None = None
    for rec in records:
        rows = [r for r in (rec.before, rec.after) if r]
        if rec.model == "finance.booking":
            for row in rows:
                account_ids.update(
                    v for v in (row.get("account_id"), row.get("to_account_id")) if v
                )
                if row.get("date"):
                    day = datetime.date.fromisoformat(str(row["date"])[:10])
                    since = day if since is None else min(since, day)
        elif rec.model == "finance.account":
            account_ids.add(rec.object_id)
            since = datetime.date.min
        elif rec.model == "finance.reservemovement":
            reserve_ids.update(row["reserve_id"] for row in rows if row.get("reserve_id"))
    problems: list[str] = []
    try:
        if account_ids:
            accounts = list(Account._base_manager.filter(pk__in=account_ids))
            ensure_cash_ok(accounts, since or datetime.date.min)
        if reserve_ids:
            for reserve in Reserve._base_manager.filter(pk__in=reserve_ids).order_by("pk"):
                _never_negative(reserve, [])
    except ValidationError as exc:
        problems.extend(exc.messages)
    return problems
