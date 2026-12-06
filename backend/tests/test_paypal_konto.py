"""PayPal-Konto: Umsätze aus dem CSV-Export von PayPal einlesen."""

import datetime
from decimal import Decimal

import pytest

from finance import camt, paypal
from finance.models import Account
from tests.vorrat.app_verwaltung_b5 import offen  # noqa: F401
from tests.vorrat.kontoauszug import (
    fin,  # noqa: F401
    lines,
    upload,
)
from tests.vorrat.m9_billing import JSON, base, c, club, members, setup, zug  # noqa: F401

pytestmark = pytest.mark.django_db

KOPF_DE = (
    '"Datum","Uhrzeit","Zeitzone","Name","Beschreibung","Status","Währung","Brutto","Entgelt",'
    '"Netto","Absender E-Mail-Adresse","Empfänger E-Mail-Adresse","Transaktionscode",'
    '"Zugehöriger Transaktionscode","Rechnungsnummer","Guthaben","Betreff","Hinweis",'
    '"Auswirkung auf Guthaben"'
)


def zeile(
    datum,
    name,
    art,
    status,
    brutto,
    entgelt,
    netto,
    code,
    rechnung="",
    betreff="",
    waehrung="EUR",
    wirkung="Haben",
):
    felder = [
        datum,
        "12:00:00",
        "MEZ",
        name,
        art,
        status,
        waehrung,
        brutto,
        entgelt,
        netto,
        "",
        "",
        code,
        "",
        rechnung,
        "0,00",
        betreff,
        "",
        wirkung,
    ]
    return ",".join(f'"{f}"' for f in felder)


def csv_de(*zeilen):
    return ("﻿" + "\n".join([KOPF_DE, *zeilen]) + "\n").encode("utf-8")


class TestLesen:
    def test_deutsch_mit_entgelt(self):
        data = csv_de(
            zeile(
                "02.03.2026",
                "Erika Beispiel",
                "Spendenzahlung",
                "Abgeschlossen",
                "50,00",
                "-1,74",
                "48,26",
                "1AB23456CD789012E",
                betreff="Spende Jugend",
            ),
            zeile(
                "03.03.2026",
                "Max Muster",
                "Zahlung",
                "Ausstehend",
                "10,00",
                "0,00",
                "10,00",
                "2AB23456CD789012E",
            ),
            zeile(
                "04.03.2026",
                "",
                "Allgemeine Abbuchung – Bankkonto",
                "Abgeschlossen",
                "-1.000,00",
                "0,00",
                "-1.000,00",
                "3AB23456CD789012E",
                wirkung="Soll",
            ),
        )
        assert paypal.looks_like(data)
        st = paypal.parse(data)[0]
        assert st.iban == ""
        assert [(str(x.amount), x.credit, x.name) for x in st.lines] == [
            ("50.00", True, "Erika Beispiel"),
            ("1.74", False, "PayPal"),
            ("1000.00", False, ""),
        ]
        assert "Spende Jugend" in st.lines[0].purpose
        assert st.lines[0].bank_ref == "1AB23456CD789012E"
        assert st.lines[1].bank_ref == "1AB23456CD789012E-E"
        assert str(st.date_from) == "2026-03-02" and str(st.date_to) == "2026-03-04"

    def test_englisch(self):
        kopf = (
            '"Date","Time","TimeZone","Name","Type","Status","Currency","Gross","Fee","Net",'
            '"Transaction ID","Invoice Number"'
        )
        data = (
            kopf + '\n"03/15/2026","10:00:00","CET","Jane Doe","Payment","Completed","EUR",'
            '"1,234.50","-20.00","1,214.50","9XY","R2026-0003"\n'
        ).encode()
        st = paypal.parse(data)[0]
        assert [str(x.amount) for x in st.lines] == ["1234.50", "20.00"]
        assert st.lines[0].purpose.startswith("R2026-0003")
        assert str(st.lines[0].date) == "2026-03-15"

    def test_fremde_waehrung_bricht_ab(self):
        data = csv_de(
            zeile(
                "02.03.2026",
                "Jane",
                "Zahlung",
                "Abgeschlossen",
                "5,00",
                "0,00",
                "5,00",
                "4AB",
                waehrung="USD",
            ),
        )
        with pytest.raises(camt.CamtError, match="USD"):
            paypal.parse(data)

    def test_camt_ist_kein_paypal(self):
        assert not paypal.looks_like(b'<?xml version="1.0"?><Document/>')


class TestEinlesen:
    def test_paypal_konto_einlesen(self, c, fin, offen, club):
        number = offen.display_number
        account = Account.objects.create(
            organization=club, name="PayPal", opening_date=datetime.date(2020, 1, 1)
        )
        data = csv_de(
            zeile(
                "02.03.2026",
                "Erika Beispiel",
                "Zahlung",
                "Abgeschlossen",
                "60,00",
                "-2,05",
                "57,95",
                "5AB23456CD789012E",
                rechnung=number,
            ),
        )
        # Ohne Kontowahl geht es nicht (PayPal hat keine IBAN)
        missing = upload(c, fin, data, name="paypal.csv")
        assert missing.status_code == 400
        assert "account" in missing.json()
        resp = upload(c, fin, data, name="paypal.csv", account=account.pk)
        assert resp.status_code == 201, resp.json()
        assert resp.json()["lines"] == 2
        rows = lines(c, fin)
        pay = next(r for r in rows if r["credit"])
        assert pay["suggestion"] == "invoice"
        assert pay["suggested"]["invoice"]["number"] == number
        fee = next(r for r in rows if not r["credit"])
        assert Decimal(fee["amount"]) == Decimal("2.05")
        # Zweites Einlesen: nichts doppelt
        again = upload(c, fin, data, name="paypal.csv", account=account.pk).json()
        assert again["lines"] == 0 and again["duplicates"] == 2
        resp = c.post(
            f"{fin}/bank-lines/{pay['id']}/assign/", {"action": "suggestion"}, content_type=JSON
        )
        assert resp.status_code == 200, resp.json()
