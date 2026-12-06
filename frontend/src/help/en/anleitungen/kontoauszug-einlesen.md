---
key: guide.bank_statement
titel: Import and match a bank statement
modul: finance
rechte: [finance.edit]
routen: [/finanzen/kontoauszuege]
reihe: 110
stichworte: [bank statement, CAMT, bank, transactions, matching, PayPal, CSV]
---

1. In online banking, download the bank statement as CAMT.053 (often “CAMT export”, XML or ZIP).
2. Open [Finance › Bank statements](/finanzen/kontoauszuege), choose the file and click **Import**.
3. HUBIplan suggests what each transaction belongs to. Check the suggestions and click **Apply**, or **Apply all suggestions**.
4. For transactions without a suggestion, choose **Assign invoice** or **New entry**.

**PayPal account:** Under [Finance › Set up › Bank accounts and cash](/finanzen/einrichtung/konten), create a bank account "PayPal" without an IBAN.
In PayPal, download the transactions as CSV under Activity › Statements › Activity download
(only euro and only completed payments are taken over). When importing, choose the PayPal
account under **Account**. Each payment comes in with its full amount; the PayPal fee appears
as a separate transaction next to it and is booked with an expense category (e.g. account
fees). If the payment carries the invoice number, HUBIplan suggests the invoice. Book the
transfer from PayPal to your bank account as a transfer between accounts.

This way HUBIplan needs no bank credentials. If the bank connection is switched on, you can also [fetch the transactions directly from the bank](/hilfe/umsaetze-abrufen).

![Starting point: Import and match a bank statement](bild:kontoauszug-einlesen)
