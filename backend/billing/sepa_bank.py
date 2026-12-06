"""Lastschriftlauf direkt bei der Bank einreichen (Bankanbindung FT2, FinTS).

Eingereicht wird genau die Datei des Laufs (``DebitRun.xml``), die auch zum Herunterladen
bereitsteht. FinTS nimmt je Sammelauftrag nur einen Block an (ein Verfahren, eine Sequenz,
ein Einzugsdatum); deshalb geht jeder Block der Datei als eigener Auftrag an die Bank, jeweils
mit Freigabe. Angenommene Blöcke stehen mit der Auftragsnummer der Bank in
``DebitRun.bank_orders``; ein zweites Einreichen schickt nur noch fehlende Blöcke.

Gebucht wird weiterhin erst, wenn das Geld da ist (Entscheidung FF-2): über „Als eingezogen
buchen“ bzw. den Abgleich der abgerufenen Umsätze, nicht beim Einreichen.
"""

from __future__ import annotations

import datetime
from decimal import Decimal
from xml.etree import ElementTree as ET

from defusedxml import ElementTree as SafeET
from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext

from audit.log import record
from finance import bank_fetch
from finance.bankweg import BankError

from .models import DebitRun
from .sepa import B2B, NS, next_bank_day, pain008, run_problems

FORMAT = "pain.008.001.08"
SUBJECT = "debitrun"


def run_xml(run: DebitRun) -> str:
    """Die Datei des Laufs; beim ersten Mal erzeugt und dann festgehalten."""
    if not run.xml:
        run.xml = pain008(run).decode()
        run.save(update_fields=["xml"])
    return run.xml


def _q(tag: str) -> str:
    return f"{{{NS}}}{tag}"


def blocks(xml: str) -> list[dict]:
    """Die Blöcke (PmtInf) der Datei als je eigene Datei mit passendem Kopf."""
    ET.register_namespace("", NS)
    root = SafeET.fromstring(xml.encode())
    initiation = root.find(_q("CstmrDrctDbtInitn"))
    head = initiation.find(_q("GrpHdr"))
    message_id = head.findtext(_q("MsgId"))
    out = []
    for number, info in enumerate(initiation.findall(_q("PmtInf")), start=1):
        count = info.findtext(_q("NbOfTxs"))
        total = info.findtext(_q("CtrlSum"))
        doc = ET.Element(_q("Document"))
        part = ET.SubElement(doc, _q("CstmrDrctDbtInitn"))
        new_head = ET.SubElement(part, _q("GrpHdr"))
        for child in head:
            copy = ET.SubElement(new_head, child.tag)
            copy.text = child.text
            copy.extend(list(child))
        new_head.find(_q("MsgId")).text = f"{message_id}-{number}"[:35]
        new_head.find(_q("NbOfTxs")).text = count
        new_head.find(_q("CtrlSum")).text = total
        part.append(info)
        tp = info.find(_q("PmtTpInf"))
        out.append(
            {
                "block": info.findtext(_q("PmtInfId")),
                "scheme": tp.findtext(f"{_q('LclInstrm')}/{_q('Cd')}"),
                "sequence": tp.findtext(_q("SeqTp")),
                "count": int(count),
                "sum": str(Decimal(total)),
                "xml": '<?xml version="1.0" encoding="UTF-8"?>\n'
                + ET.tostring(doc, encoding="unicode"),
            }
        )
    return out


def _access(run: DebitRun):
    access = run.account.bank_access if run.account_id else None
    if access is None or not access.ready or not bank_fetch.enabled(run.organization):
        return None
    return access


def connected(run: DebitRun) -> bool:
    """Das Einzugskonto hängt an einem eingerichteten Bankzugang."""
    return _access(run) is not None


def latest_collection_ok(run: DebitRun, today: datetime.date | None = None) -> bool:
    """Die Bank braucht den Auftrag spätestens einen Bankarbeitstag vor dem Einzug."""
    today = today or timezone.localdate()
    return run.collection_date >= next_bank_day(today + datetime.timedelta(days=1))


def obstacle(run: DebitRun, user) -> str:
    """Warum dieser Nutzer den Lauf jetzt nicht einreichen kann; leer, wenn es geht."""
    if run.status != DebitRun.Status.CREATED:
        return gettext("Nur offene Läufe lassen sich einreichen.")
    if run.bank_submitted_at:
        return gettext("Der Lauf ist schon bei der Bank eingereicht.")
    access = _access(run)
    if access is None:
        return gettext(
            "Das Einzugskonto ist mit keinem eingerichteten Bankzugang verbunden "
            "(Finanzen › Kontoauszüge › Bankzugang)."
        )
    if access.four_eyes and user is not None and run.created_by_id == user.pk:
        return gettext(
            "Vier-Augen-Prinzip: Den Lauf reicht eine andere Person ein als die, die ihn "
            "erstellt hat."
        )
    if not latest_collection_ok(run):
        return gettext(
            "Das Einzugsdatum ist zu nah, die Bank braucht den Auftrag mindestens einen "
            "Bankarbeitstag vorher. Bitte den Lauf verwerfen und neu erstellen."
        )
    if run_problems(run):
        return gettext("Die Datei passt nicht mehr zum Stand. Bitte den Lauf verwerfen.")
    if any(item.mandate.scheme == B2B for item in run.items.all()):
        return gettext(
            "Firmenlastschriften (B2B) lassen sich nicht direkt einreichen. Bitte die Datei "
            "herunterladen und im Online-Banking hochladen."
        )
    return ""


def submit(run: DebitRun, user, pin: str, *, confirm_retry=False, confirm_download=False) -> dict:
    """Die noch fehlenden Blöcke des Laufs bei der Bank einreichen."""
    reason = obstacle(run, user)
    if reason:
        raise BankError("order", reason)
    if run.downloaded_at and not confirm_download:
        raise BankError(
            "downloaded",
            gettext(
                "Die Datei wurde am {date} heruntergeladen. Ist sie schon im Online-Banking "
                "hochgeladen, würde zweimal eingezogen. Bitte bestätigen, dass sie dort nicht "
                "eingereicht ist."
            ).format(date=timezone.localtime(run.downloaded_at).strftime("%d.%m.%Y %H:%M")),
        )
    done = {o["block"] for o in run.bank_orders}
    orders = [
        {
            "block": b["block"],
            "type": "debit",
            "format": FORMAT,
            "xml": b["xml"],
            "count": b["count"],
            "sum": b["sum"],
        }
        for b in blocks(run_xml(run))
        if b["block"] not in done
    ]
    access = _access(run)
    return bank_fetch.begin_order(
        run.organization,
        access,
        user,
        pin,
        subject=f"{SUBJECT}:{run.pk}",
        iban=run.account.iban.replace(" ", "").upper(),
        orders=orders,
        confirm_retry=confirm_retry,
    )


def _result(org, task, user, accepted: list[dict], error) -> dict:
    """Ergebnis eines Vorgangs bei der Bank festhalten (auch teilweise)."""
    run_id = int(task.subject.split(":", 1)[1])
    with transaction.atomic():
        run = DebitRun.objects.select_for_update().get(organization=org, pk=run_id)
        known = {o["block"] for o in run.bank_orders}
        sizes = {b["block"]: b for b in blocks(run_xml(run))}
        now = timezone.now()
        added = []
        for order in accepted:
            block = order.get("block")
            if block in known or block not in sizes:
                continue
            entry = {
                "block": block,
                "order": order.get("order", ""),
                "count": sizes[block]["count"],
                "sum": sizes[block]["sum"],
                "at": now.isoformat(),
                "task": task.pk,
            }
            run.bank_orders.append(entry)
            added.append(entry)
            known.add(block)
        complete = bool(sizes) and set(sizes) <= known
        fields = ["bank_orders"]
        if complete and not run.bank_submitted_at:
            run.bank_submitted_at = now
            run.bank_submitted_by = user
            fields += ["bank_submitted_at", "bank_submitted_by"]
        if added:
            run.save(update_fields=fields)
            count = sum(e["count"] for e in added)
            record(
                org,
                user,
                "update",
                run,
                {
                    "Lastschriftlauf": [
                        "erstellt",
                        f"bei der Bank eingereicht ({count} Lastschriften"
                        + ("" if complete else ", noch nicht alle Blöcke")
                        + ")",
                    ]
                },
            )
    return {"run": run.pk, "complete": complete, "accepted": len(added)}


def register() -> None:
    bank_fetch.register_order(SUBJECT, _result)
