"""Gemeinsame Testvoraussetzungen, vorher in test_kontoauszug.py."""

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile

from tests.vorrat.m9_billing import c, club, setup  # noqa: F401

IBAN = "DE89370400440532013000"  # Girokonto aus setup


def entry(
    amount,
    credit=True,
    *,
    date="2025-03-03",
    name="Erika Muster",
    iban="DE02120300000000202051",
    purpose="",
    ref="",
    e2e="",
    ret="",
    status="BOOK",
):
    role = "Dbtr" if credit else "Cdtr"
    rtr = f"<RtrInf><Rsn><Cd>{ret}</Cd></Rsn></RtrInf>" if ret else ""
    return f"""
      <Ntry>
        <Amt Ccy="EUR">{amount}</Amt>
        <CdtDbtInd>{"CRDT" if credit else "DBIT"}</CdtDbtInd>
        <Sts><Cd>{status}</Cd></Sts>
        <BookgDt><Dt>{date}</Dt></BookgDt>
        <ValDt><Dt>{date}</Dt></ValDt>
        <AcctSvcrRef>{ref}</AcctSvcrRef>
        <NtryDtls><TxDtls>
          <Refs><EndToEndId>{e2e or "NOTPROVIDED"}</EndToEndId></Refs>
          <RltdPties><{role}><Nm>{name}</Nm></{role}><{role}Acct><Id><IBAN>{iban}</IBAN></Id></{role}Acct></RltdPties>
          <RmtInf><Ustrd>{purpose}</Ustrd></RmtInf>
          {rtr}
        </TxDtls></NtryDtls>
      </Ntry>"""


def camt_xml(entries, *, iban=IBAN, opening="0.00", closing=None, version="08"):
    closing_xml = (
        f"""<Bal><Tp><CdOrPrtry><Cd>CLBD</Cd></CdOrPrtry></Tp><Amt Ccy="EUR">{closing}</Amt>
        <CdtDbtInd>CRDT</CdtDbtInd><Dt><Dt>2025-03-31</Dt></Dt></Bal>"""
        if closing is not None
        else ""
    )
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.{version}">
  <BkToCstmrStmt>
    <GrpHdr><MsgId>M1</MsgId><CreDtTm>2025-04-01T08:00:00</CreDtTm></GrpHdr>
    <Stmt>
      <Id>2025-03</Id>
      <FrToDt><FrDtTm>2025-03-01T00:00:00</FrDtTm><ToDtTm>2025-03-31T23:59:59</ToDtTm></FrToDt>
      <Acct><Id><IBAN>{iban}</IBAN></Id><Ccy>EUR</Ccy></Acct>
      <Bal><Tp><CdOrPrtry><Cd>OPBD</Cd></CdOrPrtry></Tp><Amt Ccy="EUR">{opening}</Amt>
        <CdtDbtInd>CRDT</CdtDbtInd><Dt><Dt>2025-03-01</Dt></Dt></Bal>
      {closing_xml}
      {"".join(entries)}
    </Stmt>
  </BkToCstmrStmt>
</Document>""".encode()


@pytest.fixture
def fin(club, setup):
    return f"/api/orgs/{club.pk}/finance"


def upload(c, fin, data, name="auszug.xml", **extra):
    return c.post(
        f"{fin}/bank-statements/",
        {"file": SimpleUploadedFile(name, data, content_type="application/xml"), **extra},
    )


def lines(c, fin, **params):
    return c.get(f"{fin}/bank-lines/", params).json()["results"]
