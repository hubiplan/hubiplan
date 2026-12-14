"""Nachgebauter FinTS-Server für Tests (ohne echte Bank).

Abgeleitet aus ``tests/conftest.py`` von python-fints (Raphael Michel und Mitwirkende,
LGPL-3.0-or-later, https://github.com/raphaelm/python-fints). Ergänzt um: Umsätze mit
Zeitraum, Saldo (HKSAL), TAN für den Umsatzabruf (``options["tan"]``) und das Mitschneiden
der empfangenen Nachrichten (``state["messages"]``), damit Tests prüfen können, wo die PIN
auftaucht.

Für Zahlungsaufträge (FT2): Sammellastschriften (HKDME, Firmenlastschriften HKBME) mit TAN;
angenommene Aufträge stehen in ``state["orders"]``, ihre Geschäftsvorfälle in
``state["codes"]``. ``options["pain08"] = False`` lässt pain.008.001.08 aus den Formaten der
Bank weg, ``options["b2b"] = False`` die Firmenlastschrift, ``options["reject_order"] = n``
lehnt den n-ten Auftrag (ab 1) ab.

Für Überweisungen (FT3): Sammelüberweisungen (HKCCM) mit TAN; ``options["pain09"] = False``
lässt pain.001.001.09 weg. ``options["vop"] = {IBAN: Code}`` schaltet die Empfängerüberprüfung
ein (HIVPPS für HKCCM; ohne Eintrag RCVC), ``options["vop_pending"] = n`` meldet die ersten n
Male „noch in Prüfung“. Angenommene Überweisungen stehen auch in ``state["transfers"]``.
``options["instant"] = True`` bietet zusätzlich die Echtzeit-Sammelüberweisung (HKIPM) an.
"""
# ruff: noqa  (übernommener Testcode, bewusst nah am Original)

import base64
import http.server
import random
import re
import threading
import uuid

from fints.formals import (
    BankIdentifier,
    EncryptionAlgorithm,
    KeyName,
    SecurityDateTime,
    SecurityIdentificationDetails,
    SecurityProfile,
)
from fints.segments.message import HNHBK3, HNHBS1, HNVSD1, HNVSK3
from fints.types import SegmentSequence

IBAN = "DE111234567800000001"
TAN = "123456"


def pain002(pain: str, results: dict) -> bytes:
    """Bericht zur Empfängerüberprüfung: je Posten das Ergebnis aus ``results`` (IBAN → Code,
    sonst RCVC); bei RVMC mit abweichendem Namen."""
    rows = []
    for tx in re.findall(r"<CdtTrfTxInf>.*?</CdtTrfTxInf>", pain, re.S):
        ref = re.search(r"<EndToEndId>([^<]+)</EndToEndId>", tx).group(1)
        iban = re.search(r"<CdtrAcct>\s*<Id>\s*<IBAN>([^<]+)</IBAN>", tx).group(1)
        code = results.get(iban, "RCVC")
        name = (
            "<OrgnlTxRef><Cdtr><Pty><Nm>Erika Beispiel-Muster</Nm></Pty></Cdtr></OrgnlTxRef>"
            if code == "RVMC"
            else ""
        )
        rows.append(
            "<TxInfAndSts><OrgnlEndToEndId>{}</OrgnlEndToEndId><TxSts>{}</TxSts>{}"
            "</TxInfAndSts>".format(ref, code, name)
        )
    return (
        (
            '<?xml version="1.0" encoding="UTF-8"?><Document '
            'xmlns="urn:iso:std:iso:20022:tech:xsd:pain.002.001.10"><CstmrPmtStsRpt><GrpHdr>'
            "<MsgId>VOP-1</MsgId></GrpHdr><OrgnlGrpInfAndSts><OrgnlMsgId>X</OrgnlMsgId>"
            "<OrgnlMsgNmId>pain.001</OrgnlMsgNmId></OrgnlGrpInfAndSts><OrgnlPmtInfAndSts>"
            "<OrgnlPmtInfId>X</OrgnlPmtInfId>{}</OrgnlPmtInfAndSts></CstmrPmtStsRpt></Document>"
        )
        .format("".join(rows))
        .encode("utf-8")
    )


def start(options=None):
    """Startet den Server. Liefert (Adresse, Zustand, Stopp-Funktion)."""
    options = options if options is not None else {}
    state = {"messages": [], "options": options, "orders": [], "vop_polls": 0}

    def vop_answer(segno: str, pain: str, datadict) -> bytes:
        from fints.segments.auth import HIVPP1
        from fints.types import SegmentSequence as Seq

        if state["vop_polls"] < options.get("vop_pending", 0):
            state["vop_polls"] += 1
            seg = HIVPP1(polling_id=b"POLL-1", wait_for_seconds=1)
        else:
            seg = HIVPP1(
                vop_id=b"VOP-1",
                payment_status_report_descriptor="urn:iso:std:iso:20022:tech:xsd:pain.002.001.10",
                payment_status_report=pain002(pain, options.get("vop") or {}),
                manual_authorization_notice="Bitte pruefen Sie die Empfaenger.",
            )
        seg.header.reference = int(segno)
        return Seq([seg]).render_bytes()

    dialog_prefix = base64.b64encode(uuid.uuid4().bytes, altchars=b"_/").decode("us-ascii")
    system_prefix = base64.b64encode(uuid.uuid4().bytes, altchars=b"_/").decode("us-ascii")
    dialogs = {}
    systems = {}

    def statement_answer(segno, startat):
        transactions = [
            [
                b"-",
                b":20:STARTUMS",
                b":25:12345678/0000000001",
                b":28C:0",
                b":60F:C150101EUR1041,23",
                b":61:150101C182,34NMSCNONREF",
                b":86:166?00GUTSCHRIFT?109310?20EREF+R2015-0001?21SVWZ+Beitrag 2015 R2015-0001?30GENODE11XXX?31DE11000001000000012340?32Erika Muster",
                b":62F:C150101EUR1223,57",
                b"-",
            ],
            [
                b"-",
                b":20:STARTUMS",
                b":25:12345678/0000000001",
                b":28C:0",
                b":60F:C150301EUR1223,57",
                b":61:150301C100,03NMSCNONREF",
                b":86:166?00GUTSCHRIFT?109310?20SVWZ+Spende Fahne?30GENODE11XXX?31DE11000001000000012340?32Max Beispiel",
                b":61:1503010301D50,00NMSCNONREF",
                b":86:116?00UEBERWEISUNG?109310?20SVWZ+Rechnung 4711 Getraenke?30GENODE11XXX?31DE11000001000000099990?32Getraenke Muster GmbH",
                b":62F:C150301EUR1273,60",
                b"-",
            ],
        ]
        out = []
        if startat + 1 < len(transactions):
            out.append(
                "HIRMS::2:{}+3040::Es liegen weitere Informationen vor: {}'".format(
                    segno, startat + 1
                ).encode("iso-8859-1")
            )
        tx = b"\r\n".join([b""] + transactions[startat] + [b""])
        out.append("HIKAZ::7:{}+@{}@".format(segno, len(tx)).encode("us-ascii") + tx + b"'")
        return out

    class FinTSHandler(http.server.BaseHTTPRequestHandler):
        def log_message(self, *args):  # still
            pass

        def make_answer(self, dialog_id, message):
            datadict = dialogs[dialog_id]

            pin = None
            tan = None
            pinmatch = re.search(
                rb"HNSHA:\d+:\d+\+[^+]*\+[^+]*\+([^:+?']+)(?::([^:+?']+))?'", message
            )
            if pinmatch:
                pin = pinmatch.group(1).decode("us-ascii")

                if pinmatch.group(2):
                    tan = pinmatch.group(2).decode("us-ascii")

            if pin not in (options.get("pin", "1234"), "3938"):
                return "HIRMG::2+9910::Pin ungültig'".encode("utf-8")

            result = []

            result.append(b"HIRMG::2+0010::Nachricht entgegengenommen'")

            hkvvb = re.search(rb"'HKVVB:(\d+):3\+(\d+)\+(\d+)", message)
            if hkvvb:
                responses = [hkvvb.group(1)]
                segments = []

                if hkvvb.group(2) != b"78":
                    responses.append(b"3050::BPD nicht mehr aktuell, aktuelle Version enthalten.")
                    segments.append(
                        "HIBPA:6:3:4+78+280:12345678+Test Bank+1+1+300+500'HIKOM:7:4:4+280:12345678+1+3:http?://{host}?:{port}/'HISHV:8:3:4+J+RDH:3+PIN:1+RDH:9+RDH:10+RDH:7'HIEKAS:9:5:4+1+1+1+J:J:N:3'HIKAZS:10:4:4+1+1+365:J'HIKAZS:11:5:4+1+1+365:J:N'HIKAZS:12:6:4+1+1+1+365:J:N'HIKAZS:13:7:4+1+1+1+365:J:N'HIPPDS:14:1:4+1+1+1+1:Telekom:prepaid:N:::15;30;50:2:Vodafone:prepaid:N:::15;25;50:3:E-Plus:prepaid:N:::15;20;30:4:O2:prepaid:N:::15;20;30:5:Congstar:prepaid:N:::15;30;50:6:Blau:prepaid:N:::15;20;30'HIPAES:15:1:4+1+1+1'HIPROS:16:3:4+1+1'HIPSPS:17:1:4+1+1+1'HIQTGS:18:1:4+1+1+1'HISALS:19:5:4+3+1'HISALS:20:7:4+1+1+1'HISLAS:21:4:4+1+1+500:14:04:05'HICSBS:22:1:4+1+1+1+N:N'HICSLS:23:1:4+1+1+1+J'HICSES:24:1:4+1+1+1+1:400'HISUBS:25:4:4+1+1+500:14:51:53:54:56:67:68:69'HITUAS:26:2:4+1+1+1:400:14:51:53:54:56:67:68:69'HITUBS:27:1:4+1+1+J'HITUES:28:2:4+1+1+1:400:14:51:53:54:56:67:68:69'HITULS:29:1:4+1+1'HICCSS:30:1:4+1+1+1'HISPAS:31:1:4+1+1+1+J:J:N:sepade?:xsd?:pain.001.001.02.xsd:sepade?:xsd?:pain.001.002.02.xsd:sepade?:xsd?:pain.001.002.03.xsd:sepade?:xsd?:pain.001.003.03.xsd:sepade?:xsd?:pain.008.002.02.xsd:sepade?:xsd?:pain.008.003.02.xsd'HICCMS:32:1:4+1+1+1+500:N:N'HIDSES:33:1:4+1+1+1+3:45:6:45'HIBSES:34:1:4+1+1+1+2:45:2:45'HIDMES:35:1:4+1+1+1+3:45:6:45:500:N:N'HIBMES:36:1:4+1+1+1+2:45:2:45:500:N:N'HIUEBS:37:3:4+1+1+14:51:53:54:56:67:68:69'HIUMBS:38:1:4+1+1+14:51'HICDBS:39:1:4+1+1+1+N'HICDLS:40:1:4+1+1+1+0:0:N:J'HIPPDS:41:2:4+1+1+1+1:Telekom:prepaid:N:::15;30;50:2:Vodafone:prepaid:N:::15;25;50:3:E-plus:prepaid:N:::15;20;30:4:O2:prepaid:N:::15;20;30:5:Congstar:prepaid:N:::15;30;50:6:Blau:prepaid:N:::15;20;30'HICDNS:42:1:4+1+1+1+0:1:3650:J:J:J:J:N:J:J:J:J:0000:0000'HIDSBS:43:1:4+1+1+1+N:N:9999'HICUBS:44:1:4+1+1+1+N'HICUMS:45:1:4+1+1+1+OTHR'HICDES:46:1:4+1+1+1+4:1:3650:000:0000'HIDSWS:47:1:4+1+1+1+J'HIDMCS:48:1:4+1+1+1+500:N:N:2:45:2:45::sepade?:xsd?:pain.008.003.02.xsd'HIDSCS:49:1:4+1+1+1+2:45:2:45::sepade?:xsd?:pain.008.003.02.xsd'HIECAS:50:1:4+1+1+1+J:N:N:urn?:iso?:std?:iso?:20022?:tech?:xsd?:camt.053.001.02'GIVPUS:51:1:4+1+1+1+N'GIVPDS:52:1:4+1+1+1+1'HITANS:53:5:4+1+1+1+J:N:0:942:2:MTAN2:mobileTAN::mobile TAN:6:1:SMS:3:1:J:1:0:N:0:2:N:J:00:1:1:962:2:HHD1.4:HHD:1.4:Smart-TAN plus manuell:6:1:Challenge:3:1:J:1:0:N:0:2:N:J:00:1:1:972:2:HHD1.4OPT:HHDOPT1:1.4:Smart-TAN plus optisch:6:1:Challenge:3:1:J:1:0:N:0:2:N:J:00:1:1'HIPINS:54:1:4+1+1+1+5:20:6:Benutzer ID::HKSPA:N:HKKAZ:N:HKKAZ:N:HKSAL:N:HKSLA:J:HKSUB:J:HKTUA:J:HKTUB:N:HKTUE:J:HKTUL:J:HKUEB:J:HKUMB:J:HKPRO:N:HKEKA:N:HKKAZ:N:HKKAZ:N:HKPPD:J:HKPAE:J:HKPSP:N:HKQTG:N:HKSAL:N:HKCSB:N:HKCSL:J:HKCSE:J:HKCCS:J:HKCCM:J:HKDSE:J:HKBSE:J:HKDME:J:HKBME:J:HKCDB:N:HKCDL:J:HKPPD:J:HKCDN:J:HKDSB:N:HKCUB:N:HKCUM:J:HKCDE:J:HKDSW:J:HKDMC:J:HKDSC:J:HKECA:N:GKVPU:N:GKVPD:N:HKTAN:N:HKTAN:N'HIAZSS:55:1:4+1+1+1+1:N:::::::::::HKTUA;2;0;1;811:HKDSC;1;0;1;811:HKPPD;2;0;1;811:HKDSE;1;0;1;811:HKSLA;4;0;1;811:HKTUE;2;0;1;811:HKSUB;4;0;1;811:HKCDL;1;0;1;811:HKCDB;1;0;1;811:HKKAZ;6;0;1;811:HKCSE;1;0;1;811:HKSAL;4;0;1;811:HKQTG;1;0;1;811:GKVPU;1;0;1;811:HKUMB;1;0;1;811:HKECA;1;0;1;811:HKDMC;1;0;1;811:HKDME;1;0;1;811:HKSAL;7;0;1;811:HKSPA;1;0;1;811:HKEKA;5;0;1;811:HKKAZ;4;0;1;811:HKPSP;1;0;1;811:HKKAZ;5;0;1;811:HKCSL;1;0;1;811:HKCDN;1;0;1;811:HKTUL;1;0;1;811:HKPPD;1;0;1;811:HKPAE;1;0;1;811:HKCCM;1;0;1;811:HKIDN;2;0;1;811:HKDSW;1;0;1;811:HKCUM;1;0;1;811:HKPRO;3;0;1;811:GKVPD;1;0;1;811:HKCDE;1;0;1;811:HKBSE;1;0;1;811:HKCSB;1;0;1;811:HKCCS;1;0;1;811:HKDSB;1;0;1;811:HKBME;1;0;1;811:HKCUB;1;0;1;811:HKUEB;3;0;1;811:HKTUB;1;0;1;811:HKKAZ;7;0;1;811'HIVISS:56:1:4+1+1+1+1;;;;'".format(
                            host=server.server_address[0], port=server.server_address[1]
                        )
                        .encode("us-ascii")
                        .replace(b"HKKAZ:N", b"HKKAZ:J" if options.get("tan") else b"HKKAZ:N")
                        .replace(
                            b"pain.008.003.02.xsd'HICCMS",
                            b"pain.008.003.02.xsd:urn?:iso?:std?:iso?:20022?:tech?:xsd?:pain.008.001.08'HICCMS"
                            if options.get("pain08", True)
                            else b"pain.008.003.02.xsd'HICCMS",
                        )
                        .replace(
                            b"pain.001.003.03.xsd:",
                            b"pain.001.003.03.xsd:urn?:iso?:std?:iso?:20022?:tech?:xsd?:pain.001.001.09:"
                            if options.get("pain09", True)
                            else b"pain.001.003.03.xsd:",
                        )
                        .replace(
                            b"'HIVISS:",
                            b"'HIVPPS:98:1:4+1+1+0+1000:N:V:J:N:sepade.pain.002.001.10.xsd:HKCCM"
                            + (b":HKIPM" if options.get("instant") else b"")
                            + b"'HIVISS:"
                            if options.get("vop") is not None
                            else b"'HIVISS:",
                        )
                        .replace(
                            b"'HIDSES:",
                            b"'HIIPMS:99:1:4+1+1+1+500:N:N'HIDSES:"
                            if options.get("instant")
                            else b"'HIDSES:",
                        )
                        .replace(
                            b"HKCCM:J:",
                            b"HKCCM:J:HKIPM:J:" if options.get("instant") else b"HKCCM:J:",
                        )
                        .replace(
                            b"'HIBMES:36:1:4+1+1+1+2:45:2:45:500:N:N'",
                            b"'HIBMES:36:1:4+1+1+1+2:45:2:45:500:N:N'"
                            if options.get("b2b", True)
                            else b"'",
                        )
                    )

                if hkvvb.group(3) != b"3":
                    responses.append(b"3050::UPD nicht mehr aktuell, aktuelle Version enthalten.")
                    segments.append(
                        b"HIUPA:57:4:4+test1+3+0'HIUPD:58:6:4+1::280:12345678+DE111234567800000001+test1++EUR+Fullname++Girokonto++HKSAK:1+HKISA:1+HKSSP:1+HKSAL:1+HKKAZ:1+HKEKA:1+HKCDB:1+HKPSP:1+HKCSL:1+HKCDL:1+HKPAE:1+HKPPD:1+HKCDN:1+HKCSB:1+HKCUB:1+HKQTG:1+HKSPA:1+HKDSB:1+HKCCM:1+HKCUM:1+HKCCS:1+HKCDE:1+HKCSE:1+HKDSW:1+HKPRO:1+HKSAL:1+HKKAZ:1+HKTUL:1+HKTUB:1+HKPRO:1+GKVPU:1+GKVPD:1'HIUPD:59:6:4+2::280:12345678+DE111234567800000002+test1++EUR+Fullname++Tagesgeld++HKSAK:1+HKISA:1+HKSSP:1+HKSAL:1+HKKAZ:1+HKEKA:1+HKPSP:1+HKCSL:1+HKPAE:1+HKCSB:1+HKCUB:1+HKQTG:1+HKSPA:1+HKCUM:1+HKCCS:1+HKCSE:1+HKPRO:1+HKSAL:1+HKKAZ:1+HKTUL:1+HKTUB:1+HKPRO:1+GKVPU:1+GKVPD:1'"
                    )

                if pin == "3938":
                    responses.append(
                        "3938::Ihr Zugang ist vorläufig gesperrt - Bitte PIN-Sperre aufheben.".encode(
                            "iso-8859-1"
                        )
                    )
                else:
                    responses.append(b"3920::Zugelassene TAN-Verfahren fur den Benutzer:942")
                    responses.append(b"0901::*PIN gultig.")
                responses.append(b"0020::*Dialoginitialisierung erfolgreich")

                result.append(b"HIRMS::2:" + b"+".join(responses) + b"'")
                result.extend(segments)

            if b"'HKSYN:" in message:
                system_id = "{};{:05d}".format(system_prefix, len(systems) + 1)
                systems[system_id] = {}
                result.append("HISYN::4:5+{}'".format(system_id).encode("us-ascii"))

            if b"'HKSPA:" in message:
                result.append(
                    b"HISPA::1:4+J:DE111234567800000001:GENODE23X42:00001::280:1234567890'"
                )

            hkkaz = re.search(
                rb"'HKKAZ:(\d+):7\+[^+]+\+N(?:\+([^+']*))?(?:\+([^+']*))?(?:\+([^+']*))?(?:\+([^+']*))?'",
                message,
            )
            if hkkaz:
                segno = hkkaz.group(1).decode("us-ascii")
                startat = int((hkkaz.group(5) or b"0").decode("us-ascii"), 10)
                hktan4 = re.search(rb"'HKTAN:(\d+):(\d+)\+4", message)
                if options.get("tan") and startat == 0 and hktan4:
                    ref = uuid.uuid4().hex
                    datadict.setdefault("pending", {})[ref] = {
                        "kind": "kaz",
                        "seg": segno,
                        "tan": TAN,
                    }
                    result.append(
                        "HIRMS::2:{}+0030::Auftragsfreigabe erforderlich'".format(
                            hktan4.group(1).decode("us-ascii")
                        ).encode("us-ascii")
                    )
                    result.append(
                        "HITAN::{}:{}+4++{}+Bitte TAN eingeben'".format(
                            hktan4.group(2).decode("us-ascii"),
                            hktan4.group(1).decode("us-ascii"),
                            ref,
                        ).encode("us-ascii")
                    )
                else:
                    result.extend(statement_answer(segno, startat))

            hksal = re.search(rb"'HKSAL:(\d+):(\d+)\+", message)
            if hksal:
                result.append(
                    "HISAL::{}:{}+{}:GENODE23X42:1::280:12345678+Girokonto+EUR+C:1273,6:EUR:20150301'".format(
                        hksal.group(2).decode("us-ascii"), hksal.group(1).decode("us-ascii"), IBAN
                    ).encode("us-ascii")
                )

            hkccs = re.search(rb"'HKCCS:(\d+):1.*@\d+@(.*)/Document>'", message)
            if hkccs:
                segno = hkccs.group(1).decode("us-ascii")
                pain = hkccs.group(2).decode("utf-8")

                memomatch = re.search(r"<RmtInf[^>]*>\s*<Ustrd[^>]*>\s*([^<]+)\s*</Ustrd", pain)
                recvrmatch = re.search(
                    r"<CdtrAcct[^>]*>\s*<Id[^>]*>\s*<IBAN[^>]*>\s*([^<]+)\s*</IBAN", pain
                )
                amountmatch = re.search(r"<Amt[^>]*><InstdAmt[^>]*>\s*([^<]+)\s*</InstdAmt", pain)

                if memomatch and recvrmatch and amountmatch:
                    if memomatch.group(1).endswith("1step"):
                        result.append(
                            "HIRMS::2:{}+0010::Transfer {} to {} re {}'".format(
                                segno,
                                amountmatch.group(1),
                                recvrmatch.group(1),
                                repr(memomatch.group(1)).replace("'", "?'"),
                            ).encode("iso-8859-1")
                        )
                    else:
                        hktan = re.search(rb"'HKTAN:(\d+):(\d+)", message)
                        if hktan:
                            ref = uuid.uuid4().hex

                            if "hhduc" in memomatch.group(1):
                                newtan = "881" + str(random.randint(10000, 99999))
                                tanmsg = "CHLGUC  00312908{}1012345678900523,42CHLGTEXT0034Geben Sie den Startcode als TAN an".format(
                                    newtan
                                )
                            else:
                                newtan = "123456"
                                tanmsg = "Geben Sie TAN {} an".format(newtan)

                            datadict.setdefault("pending", {})[ref] = {
                                "seg": segno,
                                "pain": pain,
                                "memo": memomatch.group(1),
                                "recv": recvrmatch.group(1),
                                "amount": amountmatch.group(1),
                                "tan": newtan,
                            }
                            result.append(
                                "HIRMS::2:{}+0030::Auftragsfreigabe erforderlich'".format(
                                    hktan.group(1).decode("us-ascii")
                                ).encode("us-ascii")
                            )
                            result.append(
                                "HITAN::{}:{}+2++{}+{}'".format(
                                    hktan.group(2).decode("us-ascii"),
                                    hktan.group(1).decode("us-ascii"),
                                    ref,
                                    tanmsg,
                                ).encode("us-ascii")
                            )

            hkdme = re.search(rb"'HK(DME|BME):(\d+):(\d+)\+.*?@(\d+)@", message, re.S)
            if hkdme:
                start = hkdme.end()
                pain = message[start : start + int(hkdme.group(4))].decode("utf-8")
                hktan4 = re.search(rb"'HKTAN:(\d+):(\d+)\+4", message)
                ref = uuid.uuid4().hex
                datadict.setdefault("pending", {})[ref] = {
                    "kind": "dme",
                    "code": hkdme.group(1).decode("us-ascii"),
                    "seg": hkdme.group(2).decode("us-ascii"),
                    "pain": pain,
                    "tan": TAN,
                }
                result.append(
                    "HIRMS::2:{}+0030::Auftragsfreigabe erforderlich'".format(
                        hktan4.group(1).decode("us-ascii")
                    ).encode("us-ascii")
                )
                result.append(
                    "HITAN::{}:{}+4++{}+Bitte TAN eingeben'".format(
                        hktan4.group(2).decode("us-ascii"),
                        hktan4.group(1).decode("us-ascii"),
                        ref,
                    ).encode("us-ascii")
                )

            hkccm = re.search(rb"'HK(CCM|IPM):(\d+):(\d+)\+.*?@(\d+)@", message, re.S)
            if hkccm:
                start = hkccm.end()
                instant = hkccm.group(1) == b"IPM"
                pain = message[start : start + int(hkccm.group(4))].decode("utf-8")
                hktan4 = re.search(rb"'HKTAN:(\d+):(\d+)\+4", message)
                hkvpp = re.search(rb"'HKVPP:(\d+):1\+", message)
                if hkvpp and b"'HKVPA:" not in message:
                    # Empfängerüberprüfung: erst das Ergebnis, die Freigabe folgt nach HKVPA
                    result.append(vop_answer(hkvpp.group(1).decode("us-ascii"), pain, datadict))
                else:
                    ref = uuid.uuid4().hex
                    datadict.setdefault("pending", {})[ref] = {
                        "kind": "ccm",
                        "seg": hkccm.group(2).decode("us-ascii"),
                        "instant": instant,
                        "pain": pain,
                        "tan": TAN,
                        "vop": b"'HKVPA:" in message,
                    }
                    result.append(
                        "HIRMS::2:{}+0030::Auftragsfreigabe erforderlich'".format(
                            hktan4.group(1).decode("us-ascii")
                        ).encode("us-ascii")
                    )
                    result.append(
                        "HITAN::{}:{}+4++{}+Bitte TAN eingeben'".format(
                            hktan4.group(2).decode("us-ascii"),
                            hktan4.group(1).decode("us-ascii"),
                            ref,
                        ).encode("us-ascii")
                    )

            hktan = re.search(rb"'HKTAN:(\d+):(\d+)\+2\+\+\+\+([^+]+)\+", message)
            if hktan:
                segno = hktan.group(1).decode("us-ascii")
                tanver = hktan.group(2).decode("us-ascii")
                ref = hktan.group(3).decode("us-ascii")

                task = datadict.setdefault("pending", {}).get(ref, None)
                if task and task.get("kind") == "dme":
                    number = len(state["orders"]) + 1
                    if tan != task["tan"]:
                        result.append(
                            "HIRMS::2:{}+9941::TAN ungueltig'".format(segno).encode("iso-8859-1")
                        )
                    elif options.get("reject_order") == number:
                        state["orders"].append(None)
                        result.append(
                            "HIRMS::2:{}+9050::Auftrag abgelehnt'".format(segno).encode(
                                "iso-8859-1"
                            )
                        )
                    else:
                        state["orders"].append(task["pain"])
                        state.setdefault("codes", []).append(task["code"])
                        result.append(
                            "HIRMS::2:{}+0020::Auftrag ausgefuehrt'".format(segno).encode(
                                "iso-8859-1"
                            )
                        )
                        result.append(
                            "HI{}::1:{}+AUFTRAG-{}'".format(
                                task["code"], task["seg"], number
                            ).encode("us-ascii")
                        )
                elif task and task.get("kind") == "ccm":
                    if tan != task["tan"]:
                        result.append(
                            "HIRMS::2:{}+9941::TAN ungueltig'".format(segno).encode("iso-8859-1")
                        )
                    else:
                        state["orders"].append(task["pain"])
                        state.setdefault("transfers", []).append(
                            {
                                "pain": task["pain"],
                                "vop_confirmed": task["vop"],
                                "instant": task["instant"],
                            }
                        )
                        result.append(
                            "HIRMS::2:{}+0020::Auftrag ausgefuehrt'".format(segno).encode(
                                "iso-8859-1"
                            )
                        )
                elif task and task.get("kind") == "kaz":
                    if tan == task["tan"]:
                        result.extend(statement_answer(task["seg"], 0))
                    else:
                        result.append(
                            "HIRMS::2:{}+9941::TAN ungueltig'".format(segno).encode("iso-8859-1")
                        )
                elif task:
                    if tan == task["tan"]:
                        result.append(
                            "HIRMS::2:{}+0010::Transfer {} to {} re {}'".format(
                                segno,
                                task["amount"],
                                task["recv"],
                                repr(task["memo"]).replace("'", "?'"),
                            ).encode("iso-8859-1")
                        )
                    else:
                        result.append(
                            "HIRMS::2:{}+9941::TAN ungültig'".format(segno).encode("iso-8859-1")
                        )

                datadict["pending"].pop(ref, None)

            return b"".join(result)

        def process_message(self, message):
            incoming_dialog_id = re.match(rb"HNHBK:1:3\+\d+\+300\+([^+]+)", message)

            if incoming_dialog_id:
                dialog_id = incoming_dialog_id.group(1).decode("us-ascii")
                if dialog_id == "0":
                    dialog_id = "{};{:05d}".format(dialog_prefix, len(dialogs) + 1)
                    dialogs[dialog_id] = {"in_messages": []}

                datadict = dialogs[dialog_id]
                datadict["in_messages"].append(message)

                answer = self.make_answer(dialog_id, message)

                retval = SegmentSequence(
                    [
                        HNHBK3(
                            hbci_version=300,
                            dialog_id=dialog_id,
                            message_number=len(datadict["in_messages"]),
                        ),
                        HNVSK3(
                            SecurityProfile("PIN", "1"),
                            "998",
                            "1",
                            SecurityIdentificationDetails("1", None, "0"),
                            SecurityDateTime("1"),
                            EncryptionAlgorithm("2", "2", "13", None, "5", "1"),
                            KeyName(BankIdentifier("280", "1234567890"), "0", "S", 0, 0),
                            "0",
                        ),
                        HNVSD1(),
                        HNHBS1(message_number=len(datadict["in_messages"])),
                    ]
                )
                retval.segments[2].data = answer

                for i, seg in enumerate(
                    retval.find_segments(callback=lambda s: s.header.type not in ("HNVSK", "HNVSD"))
                ):
                    seg.header.number = i

                return retval.render_bytes()

            return b""

        def do_POST(self):
            content_length = int(self.headers["Content-Length"])
            post_data = self.rfile.read(content_length)
            message = base64.b64decode(post_data)

            state["messages"].append(message)
            response = self.process_message(message)

            content_data = base64.b64encode(response)
            self.send_response(200)
            self.send_header("Content-Length", len(content_data))
            self.end_headers()
            self.wfile.write(content_data)

    server = http.server.HTTPServer(("127.0.0.1", 0), FinTSHandler)
    thread = threading.Thread(target=server.serve_forever, name="fints_server", daemon=True)
    thread.start()

    def stop():
        server.shutdown()
        thread.join()
        server.server_close()

    return "http://{0}:{1}/".format(*server.server_address), state, stop
