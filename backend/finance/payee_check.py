"""Empfängerüberprüfung (Verification of Payee) für Sammelüberweisungen über FinTS.

Seit dem 9. Oktober 2025 prüft die Bank vor jeder Überweisung, ob Name und IBAN des Empfängers
zusammenpassen (Verordnung (EU) 2024/886). Bei einer Sammelüberweisung liefert die Bank das
Ergebnis für jeden Posten als Bericht im Format pain.002; python-fints 5.0.1 wertet nur das
Ergebnis einer Einzelüberweisung aus. Deshalb sendet dieses Modul den Auftrag selbst:

1. Prüfauftrag (HKVPP) mit der Sammelüberweisung (HKCCM) und TAN-Anforderung, solange die Bank
   „noch in Prüfung“ meldet, wenige Male erneut mit ihrer Abfragekennung,
2. das Ergebnis geht an den Nutzer (``summary``); er bestätigt es oder bricht ab,
3. nach der Bestätigung geht der Auftrag mit der Prüfkennung (HKVPA) an die Bank, die dann wie
   gewohnt eine TAN verlangt (``approve``).

Ohne Prüfpflicht der Bank (keine Angabe HIVPPS für HKCCM) geht der Auftrag direkt zur TAN.
"""

from __future__ import annotations

import time
from decimal import Decimal

from defusedxml import ElementTree
from django.utils.translation import gettext

from .bankweg import BankError

# Wie oft und wie lange höchstens auf ein Ergebnis gewartet wird, das die Bank noch prüft
POLLS = 3
MAX_WAIT = 5
# Ergebniscodes der Bank
MATCH = "RCVC"
CLOSE = "RVMC"
NO_MATCH = "RVNM"
NOT_POSSIBLE = "RVNA"
PENDING = "PDNG"
KNOWN = (MATCH, CLOSE, NO_MATCH, NOT_POSSIBLE, PENDING)


def transfer(client, account, xml: str, total: Decimal, descriptor: str, *, instant=False):
    """Sammelüberweisung senden, mit ``instant`` als Echtzeit-Sammelüberweisung (HKIPM).
    Liefert ``NeedVOPResponse`` (Ergebnis bestätigen), ``NeedTANResponse`` (ohne Prüfpflicht)
    oder die Antwort der Bank."""
    from fints.exceptions import FinTSUnsupportedOperation
    from fints.segments.transfer import HKCCM1, HKIPM1

    with client._get_dialog() as dialog:
        try:
            _params, hkccm = client._find_highest_supported_command(
                HKIPM1 if instant else HKCCM1, return_parameter_segment=True
            )
        except FinTSUnsupportedOperation as exc:
            if not instant:
                raise
            raise BankError(
                "unsupported",
                gettext(
                    "Die Bank bietet über diesen Zugang keine Echtzeit-Sammelüberweisung an. "
                    "Bitte als normale Überweisung einreichen."
                ),
            ) from exc
        seg = hkccm(
            account=hkccm._fields["account"].type.from_sepa_account(account),
            sepa_descriptor=descriptor,
            sepa_pain_message=xml.encode(),
        )
        seg.sum_amount.amount = total
        seg.sum_amount.currency = "EUR"
        standard = client._find_vop_format_for_segment(seg)
        if not standard or not client._need_twostep_tan_for_segment(seg):
            return client._send_with_possible_retry(dialog, seg, client._continue_sepa_transfer)
        return _check(client, dialog, seg, standard)


def _check(client, dialog, seg, standard: str):
    from fints.client import NeedTANResponse, NeedVOPResponse
    from fints.segments.auth import HIVPP1, HKVPP1, PSRD1

    tan_seg = client._get_tan_segment(seg, "4")

    def ask(polling_id=None):
        request = HKVPP1(supported_reports=PSRD1(psrd=[standard]))
        if polling_id:
            request.polling_id = polling_id
        response = dialog.send(request, seg, tan_seg)
        return response, response.find_segment_first(HIVPP1)

    response, hivpp = ask()
    for _ in range(POLLS):
        if hivpp is None or not _pending(hivpp):
            break
        time.sleep(min(max(int(hivpp.wait_for_seconds or 1), 1), MAX_WAIT))
        response, hivpp = ask(hivpp.polling_id)
    if hivpp is not None and _pending(hivpp):
        raise BankError(
            "vop",
            gettext(
                "Die Bank hat die Empfängerüberprüfung noch nicht abgeschlossen. Bitte in einigen "
                "Minuten erneut einreichen."
            ),
        )
    if hivpp is not None:
        return NeedVOPResponse(
            vop_result=hivpp, command_seg=seg, resume_method="_continue_sepa_transfer"
        )
    # Die Bank hat ohne Prüfergebnis gleich die Freigabe verlangt
    for resp in response.responses(tan_seg):
        if resp.code in ("0030", "3955"):
            return NeedTANResponse(
                seg,
                response.find_segment_first("HITAN"),
                "_continue_sepa_transfer",
                client.is_challenge_structured(),
                resp.code == "3955",
            )
    return client._continue_sepa_transfer(seg, response)


def _single(hivpp):
    """Ergebnis einer Einzelprüfung; die Bibliothek legt die Gruppe auch leer an."""
    single = hivpp.vop_single_result
    return single if single is not None and single.result else None


def _pending(hivpp) -> bool:
    return bool(hivpp.polling_id and not hivpp.payment_status_report and _single(hivpp) is None)


def approve(client, challenge):
    """Bestätigtes Ergebnis an die Bank (HKVPA mit dem Auftrag); sie verlangt dann die TAN."""
    from fints.client import NeedTANResponse

    value = client.approve_vop_response(challenge)
    if isinstance(value, NeedTANResponse):
        # Die Prüfkennung ist schon gesendet. Die Bibliothek würde sie sonst beim Senden der TAN
        # erneut aus dem Einzelergebnis lesen, das es bei Sammelüberweisungen nicht gibt.
        value.vop_result = None
    return value


# --- Ergebnis lesen ------------------------------------------------------------------------


def _local(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def _children(elem, name: str) -> list:
    return [child for child in elem if _local(child.tag) == name]


def _first_text(elem, *path: str) -> str:
    current = [elem]
    for name in path:
        current = [c for e in current for c in _children(e, name)]
    return (current[0].text or "").strip() if current else ""


def _payees(xml: str) -> dict[str, dict]:
    """Posten der eigenen Datei (pain.001): Ende-zu-Ende-Kennung → Name, IBAN, Betrag."""
    out = {}
    root = ElementTree.fromstring(xml.encode() if isinstance(xml, str) else xml)
    for tx in root.iter():
        if _local(tx.tag) != "CdtTrfTxInf":
            continue
        ref = _first_text(tx, "PmtId", "EndToEndId")
        out[ref] = {
            "name": _first_text(tx, "Cdtr", "Nm"),
            "iban": _first_text(tx, "CdtrAcct", "Id", "IBAN"),
            "amount": _first_text(tx, "Amt", "InstdAmt"),
        }
    return out


def _report(raw: bytes) -> tuple[str, dict[str, dict]]:
    """Bericht der Bank (pain.002): Gesamtergebnis und Ergebnis je Ende-zu-Ende-Kennung."""
    root = ElementTree.fromstring(raw)
    group = ""
    rows: dict[str, dict] = {}
    for elem in root.iter():
        name = _local(elem.tag)
        if name == "GrpSts" and not group:
            group = (elem.text or "").strip()
        if name != "TxInfAndSts":
            continue
        names = [
            (n.text or "").strip()
            for c in _children(elem, "OrgnlTxRef")
            for cdtr in _children(c, "Cdtr")
            for n in cdtr.iter()
            if _local(n.tag) == "Nm"
        ]
        reasons = [
            (n.text or "").strip()
            for r in _children(elem, "StsRsnInf")
            for n in _children(r, "AddtlInf")
            if (n.text or "").strip()
        ]
        rows[_first_text(elem, "OrgnlEndToEndId")] = {
            "status": _first_text(elem, "TxSts"),
            "bank_name": names[0] if names else "",
            "reason": " ".join(reasons)[:300],
        }
    return group, rows


def summary(challenge, order: dict) -> dict:
    """Ergebnis für die Anzeige: je Posten Name, IBAN (gekürzt), Betrag und Prüfergebnis."""
    hivpp = challenge.vop_result
    payees = _payees(order["xml"])
    group, rows = "", {}
    single = _single(hivpp)
    if hivpp.payment_status_report:
        try:
            group, rows = _report(bytes(hivpp.payment_status_report))
        except (ElementTree.ParseError, ValueError):  # auch DefusedXmlException
            group, rows = "", {}
    elif single is not None and len(payees) == 1:
        ref = next(iter(payees))
        rows = {
            ref: {
                "status": str(single.result or ""),
                "bank_name": str(single.close_match_name or ""),
                "reason": str(single.na_reason or "")[:300],
            }
        }
    results = []
    for ref, payee in payees.items():
        row = rows.get(ref) or {"status": group, "bank_name": "", "reason": ""}
        status = row["status"] if row["status"] in KNOWN else ""
        results.append(
            {
                "ref": ref,
                "name": payee["name"],
                "iban": _mask(payee["iban"]),
                "amount": payee["amount"],
                "status": status,
                "bank_name": row["bank_name"][:140],
                "reason": row["reason"],
            }
        )
    counts: dict[str, int] = {}
    for row in results:
        counts[row["status"] or "unknown"] = counts.get(row["status"] or "unknown", 0) + 1
    return {
        "block": order["block"],
        "results": results,
        "counts": counts,
        "all_match": bool(results) and all(r["status"] == MATCH for r in results),
        "notice": str(hivpp.manual_authorization_notice or "")[:2000],
    }


def _mask(iban: str) -> str:
    return f"{iban[:4]} … {iban[-4:]}" if len(iban) > 8 else iban
