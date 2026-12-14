---
key: guide.debit_run
titel: Create a direct debit and submit it to the bank
modul: billing
rechte: [billing.edit]
routen: [/finanzen/lastschrift]
reihe: 50
stichworte: [SEPA, direct debit, collection, bank, XML, FinTS, submit, four-eyes principle]
---

Before you start: the creditor ID is set under Set up › Invoice & payment, and the members have a SEPA mandate.

1. Open [Finance › Direct debits](/finanzen/lastschrift).
2. Check the list “Before the direct debit run”, for example expiring mandates.
3. Choose the collection date and click the button to create the direct debits.
4. Submit the run to the bank: if the collection account is linked to a bank access, click **Submit to bank**, enter your PIN and approve the orders. Otherwise download the file and submit it in online banking. Never both, or the bank collects twice.
5. Once the bank has collected, click **Book as collected** and then **Book payments**. The invoices are then marked as paid.

The collection date must be a bank business day: not a weekend and none of the TARGET2 holidays (1 January, Good Friday, Easter Monday, 1 May, 25 and 26 December). Otherwise HUBIplan names the next bank business day.

## Submit directly to the bank

This needs a set-up bank access for the collection account (see “Fetch transactions directly from the bank”) and permission to edit the cash book. First and recurring direct debits go to the bank as separate orders; each needs its own approval. Afterwards the run shows when and by whom it was submitted, with the bank’s order number. Submitting a second time is blocked.

- The bank needs the order at least one bank business day before the collection.
- If the file has already been downloaded, HUBIplan asks whether it really has not been submitted in online banking.
- If the bank rejects one of the orders, the rest stays submitted. If you submit again, only the missing ones are sent.
- Business direct debits (B2B) go to the bank as a separate order. If the bank does not offer this via FinTS, use the file for them.
- Booking still happens only with **Book as collected**, once the money has arrived.
- If “Orders only by a second person” is ticked for the bank access, someone other than the person who created the run submits it.

![Starting point: Create a direct debit and submit it to the bank](bild:lastschrift)
