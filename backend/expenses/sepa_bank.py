"""Sammelüberweisung der Auslagen direkt bei der Bank einreichen (Bankanbindung FT3, FinTS).

Eingereicht wird genau die Datei des Laufs (pain.001, ``music.sepa_transfer.xml``) als ein
Sammelauftrag. Vorher prüft die Bank Name und IBAN jedes Empfängers (Empfängerüberprüfung,
``finance.payee_check``); das Ergebnis sieht der Nutzer und bestätigt es, erst dann folgt die
Freigabe mit TAN. Das bestätigte Ergebnis steht mit der Auftragsnummer der Bank in
``TransferRun.bank_orders``.

Gebucht wird wie beim Herunterladen der Datei: Nimmt die Bank den Auftrag an, wird jede
Auslage am Ausführungstag als Ausgabe gebucht (``transfer_runs.book_run``).
"""

from __future__ import annotations

import logging

from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from audit.log import record
from finance import bank_fetch
from finance.bankweg import BankError
from finance.services import lock_bank_sources
from music.sepa_transfer import xml

from .models import TransferRun
from .transfer_runs import book_run, changed, remittance

logger = logging.getLogger(__name__)

FORMAT = "pain.001.001.09"
SUBJECT = "transferrun"
BLOCK = "1"


def _access(run: TransferRun):
    access = run.bank_account.bank_access if run.bank_account_id else None
    if access is None or not access.ready or not bank_fetch.enabled(run.organization):
        return None
    return access


def connected(run: TransferRun) -> bool:
    """Das Konto des Laufs hängt an einem eingerichteten Bankzugang."""
    return _access(run) is not None


def obstacle(run: TransferRun, user) -> str:
    """Warum dieser Nutzer den Lauf jetzt nicht einreichen kann; leer, wenn es geht."""
    if run.cancelled_at:
        return gettext("Der Lauf ist aufgehoben.")
    if run.bank_submitted_at:
        return gettext("Der Lauf ist schon bei der Bank eingereicht.")
    access = _access(run)
    if access is None:
        return gettext(
            "Das Konto ist mit keinem eingerichteten Bankzugang verbunden "
            "(Finanzen › Kontoauszüge › Bankzugang)."
        )
    if access.four_eyes and user is not None and run.created_by_id == user.pk:
        return gettext(
            "Vier-Augen-Prinzip: Den Lauf reicht eine andere Person ein als die, die ihn "
            "angelegt hat."
        )
    if run.execution_date < timezone.localdate():
        return gettext(
            "Der Ausführungstag liegt in der Vergangenheit. Bitte den Lauf aufheben und neu "
            "anlegen."
        )
    if not run.exported_at:
        number = changed(run)
        if number:
            return gettext(
                "{number} hat sich geändert. Bitte den Lauf aufheben und neu anlegen."
            ).format(number=number)
    return ""


def submit(
    run: TransferRun, user, pin: str, *, confirm_retry=False, confirm_download=False, instant=False
):
    """Den Lauf als einen Sammelauftrag bei der Bank einreichen; mit ``instant`` als
    Echtzeitüberweisung, die die Bank sofort ausführt (Ausführungstag wird heute)."""
    reason = obstacle(run, user)
    if reason:
        raise BankError("order", reason)
    if run.exported_at and not confirm_download:
        raise BankError(
            "downloaded",
            gettext(
                "Die Datei wurde am {date} heruntergeladen. Ist sie schon im Online-Banking "
                "hochgeladen, würde zweimal überwiesen. Bitte bestätigen, dass sie dort nicht "
                "eingereicht ist."
            ).format(date=timezone.localtime(run.exported_at).strftime("%d.%m.%Y %H:%M")),
        )
    today = timezone.localdate()
    if instant and run.execution_date != today:
        # Eine Echtzeitüberweisung führt die Bank sofort aus; gebucht wird dann auch heute
        run.execution_date = today
        run.save(update_fields=["execution_date"])
    items = list(run.items.order_by("pk"))
    content = xml(run, remittance, instant=instant).decode()
    order = {
        "block": BLOCK,
        "type": "transfer",
        "format": FORMAT,
        "xml": content,
        "count": len(items),
        "sum": str(sum(item.amount for item in items)),
        "instant": bool(instant),
    }
    return bank_fetch.begin_order(
        run.organization,
        _access(run),
        user,
        pin,
        subject=f"{SUBJECT}:{run.pk}",
        iban=run.debtor["iban"],
        orders=[order],
        confirm_retry=confirm_retry,
    )


def _result(org, task, user, accepted: list[dict], error) -> dict:
    """Angenommenen Auftrag festhalten und die Auslagen buchen."""
    run_id = int(task.subject.split(":", 1)[1])
    order = next((o for o in accepted if o.get("block") == BLOCK), None)
    if order is None:
        return {"run": run_id, "complete": False, "accepted": 0}
    with transaction.atomic():
        lock_bank_sources(org)
        run = TransferRun.objects.select_for_update().get(organization=org, pk=run_id)
        if run.bank_submitted_at:
            return {"run": run.pk, "complete": True, "accepted": 0}
        now = timezone.now()
        run.bank_orders = [
            {
                "block": BLOCK,
                "order": order.get("order", ""),
                "count": run.items.count(),
                "at": now.isoformat(),
                "task": task.pk,
                "instant": bool(order.get("instant")),
                # Bestätigtes Ergebnis der Empfängerüberprüfung, ohne IBAN
                "vop": [
                    {"name": r.get("name", ""), "status": r.get("status", "")}
                    for r in order.get("vop") or []
                ],
            }
        ]
        run.bank_submitted_at = now
        run.bank_submitted_by = user
        run.save(update_fields=["bank_orders", "bank_submitted_at", "bank_submitted_by"])
        record(org, user, "update", run, {"Sammelüberweisung": ["angelegt", "bei der Bank"]})
        booked = True
        try:
            with transaction.atomic():
                book_run(org, user, run, via="Bei der Bank eingereicht")
        except serializers.ValidationError as exc:
            # Der Auftrag ist bei der Bank; die Buchung bleibt dann Handarbeit
            logger.warning("Sammelüberweisung %s nicht gebucht: %s", run.pk, exc.detail)
            booked = False
    return {"run": run.pk, "complete": True, "accepted": 1, "booked": booked}


def register() -> None:
    bank_fetch.register_order(SUBJECT, _result)
