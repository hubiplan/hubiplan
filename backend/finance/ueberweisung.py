"""Sammelüberweisung als SEPA-Datei (pain.001): Empfängerangaben, Aufbau und Prüfung.

Gemeinsamer Baustein für die Auszahlungen der Musik (``music/payout_runs.py``) und die
Erstattung von Auslagen (``expenses/transfer_runs.py``); der Verwendungszweck je Posten kommt
vom Bereich."""

from __future__ import annotations

import re
from decimal import Decimal
from pathlib import Path

from django.utils.translation import gettext
from lxml import etree
from rest_framework import serializers

from .models import iban_valid
from .sepa_zeichen import clean_iban, sepa_text

NS = "urn:iso:std:iso:20022:tech:xsd:pain.001.001.09"


class Payee(serializers.Serializer):
    holder = serializers.CharField(max_length=70)
    iban = serializers.CharField(max_length=50)
    bic = serializers.RegexField(
        r"^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$", required=False, allow_blank=True, default=""
    )

    def validate_iban(self, value):
        value = clean_iban(value)
        if not iban_valid(value) or not re.fullmatch(r"[A-Z]{2}[0-9]{2}[A-Z0-9]+", value):
            raise serializers.ValidationError(gettext("Die IBAN ist ungültig."))
        return value

    def validate_holder(self, value):
        if not sepa_text(value, 70):
            raise serializers.ValidationError(
                gettext("Bitte einen Kontoinhaber im SEPA-Zeichensatz angeben.")
            )
        return value


def xml(run, remittance, *, instant=False):
    """pain.001 einer Sammelüberweisung; ``remittance(posten, referenz)`` liefert den
    Verwendungszweck je Posten. ``instant`` kennzeichnet eine
    Echtzeitüberweisung (Lokalinstrument INST nach DK-Anlage 3)."""
    root = etree.Element(f"{{{NS}}}Document", nsmap={None: NS})

    def add(parent, name, text=None, **attrs):
        elem = etree.SubElement(parent, f"{{{NS}}}{name}", **attrs)
        if text is not None:
            elem.text = str(text)
        return elem

    items = list(run.items.order_by("pk"))
    reference = run.reference.hex
    init = add(root, "CstmrCdtTrfInitn")
    header = add(init, "GrpHdr")
    add(header, "MsgId", reference)
    add(header, "CreDtTm", run.created_at.isoformat())
    add(header, "NbOfTxs", len(items))
    add(header, "CtrlSum", f"{sum(item.amount for item in items):.2f}")
    add(add(header, "InitgPty"), "Nm", sepa_text(run.debtor["holder"], 70))
    payment = add(init, "PmtInf")
    add(payment, "PmtInfId", reference)
    add(payment, "PmtMtd", "TRF")
    add(payment, "BtchBookg", "false")
    add(payment, "NbOfTxs", len(items))
    add(payment, "CtrlSum", f"{sum(item.amount for item in items):.2f}")
    kind = add(payment, "PmtTpInf")
    add(add(kind, "SvcLvl"), "Cd", "SEPA")
    if instant:
        add(add(kind, "LclInstrm"), "Cd", "INST")
    add(add(payment, "ReqdExctnDt"), "Dt", run.execution_date.isoformat())
    add(add(payment, "Dbtr"), "Nm", sepa_text(run.debtor["holder"], 70))
    add(add(add(payment, "DbtrAcct"), "Id"), "IBAN", run.debtor["iban"])
    agent = add(add(payment, "DbtrAgt"), "FinInstnId")
    if run.debtor["bic"]:
        add(agent, "BICFI", run.debtor["bic"])
    else:
        add(add(agent, "Othr"), "Id", "NOTPROVIDED")
    add(payment, "ChrgBr", "SLEV")
    for item in items:
        tx = add(payment, "CdtTrfTxInf")
        add(add(tx, "PmtId"), "EndToEndId", f"{reference[:20]}-{item.pk}")
        add(add(tx, "Amt"), "InstdAmt", f"{item.amount:.2f}", Ccy="EUR")
        if item.payee["bic"]:
            add(add(add(tx, "CdtrAgt"), "FinInstnId"), "BICFI", item.payee["bic"])
        add(add(tx, "Cdtr"), "Nm", sepa_text(item.payee["holder"], 70))
        add(add(add(tx, "CdtrAcct"), "Id"), "IBAN", item.payee["iban"])
        add(add(tx, "RmtInf"), "Ustrd", sepa_text(remittance(item, reference), 140))
    validate(root)
    return etree.tostring(root, xml_declaration=True, encoding="UTF-8", pretty_print=True)


# Unverändertes ISO-20022-Originalschema (schemas/README.md). Die strengeren Regeln der
# Deutschen Kreditwirtschaft (GBIC 5) prüft dk_rules selbst; deren Schemadatei liegt nicht
# mehr im Repo, weil eine Erlaubnis zur Weitergabe fehlt (Lizenzaudit 10.11.2026, L04).
SCHEMA = Path(__file__).parent / "schemas" / "pain.001.001.09.xsd"


_SEPA_TEXT = re.compile(r"[A-Za-z0-9/?:().,'+\- ]*")


_AMOUNT = re.compile(r"(0|[1-9][0-9]{0,8})\.[0-9]{2}")


# Element → höchste Länge nach DK-Anlage 3 (GBIC 5) für Überweisungen
_DK_LENGTH = {"MsgId": 35, "PmtInfId": 35, "EndToEndId": 35, "Nm": 70, "Ustrd": 140}


def dk_rules(root) -> list[str]:
    """Regeln aus dem DK-Datenformat (GBIC 5), die über das ISO-Schema hinausgehen:
    SEPA-Zeichensatz und Längen der Texte, nur Euro mit zwei Nachkommastellen, Betrag bis
    999.999.999,99, Service-Level SEPA, Entgelt SLEV, Anzahl und Kontrollsumme stimmig.
    Gibt die Verstöße als technische Angaben fürs Protokoll zurück (leer: in Ordnung); sie
    erscheinen nie in der Oberfläche, ein Verstoß bricht den Zahlungslauf mit Serverfehler ab,
    weil HUBIplan die Datei selbst erzeugt."""

    def local(elem):
        return etree.QName(elem).localname

    faults = []
    for elem in root.iter():
        name, text = local(elem), elem.text or ""
        if name in _DK_LENGTH:
            if not text or len(text) > _DK_LENGTH[name] or not _SEPA_TEXT.fullmatch(text):
                faults.append(f"{name}: Länge oder Zeichensatz")
            if name in ("MsgId", "PmtInfId", "EndToEndId") and (
                text.startswith("/") or "//" in text
            ):
                faults.append(f"{name}: Schrägstrich")
        if name == "InstdAmt":
            if elem.get("Ccy") != "EUR" or not _AMOUNT.fullmatch(text) or Decimal(text) <= 0:
                faults.append("InstdAmt: nur Euro, 0,01 bis 999.999.999,99")
    find = root.xpath
    for code, path in (
        ("SEPA", "//*[local-name()='SvcLvl']/*[local-name()='Cd']"),
        ("SLEV", "//*[local-name()='ChrgBr']"),
    ):
        if [e.text for e in find(path)] != [code]:
            faults.append(f"nur {code} erlaubt")
    amounts = [Decimal(e.text) for e in find("//*[local-name()='InstdAmt']") if e.text]
    for scope in find("//*[local-name()='GrpHdr'] | //*[local-name()='PmtInf']"):
        count = scope.xpath("string(*[local-name()='NbOfTxs'])")
        ctrl = scope.xpath("string(*[local-name()='CtrlSum'])")
        if count != str(len(amounts)) or ctrl != f"{sum(amounts, Decimal(0)):.2f}":
            faults.append(f"{local(scope)}: Anzahl oder Kontrollsumme")
    return faults


def validate(root) -> None:
    """ISO-Schema und DK-Regeln; Fehler bricht den Zahlungslauf ab."""
    etree.XMLSchema(etree.parse(str(SCHEMA))).assertValid(root)
    faults = dk_rules(root)
    if faults:
        raise ValueError("pain.001 verletzt DK-Regeln: " + "; ".join(faults))
