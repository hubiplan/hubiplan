---
key: guide.expense_review
titel: Review and pay out an expense claim
modul: expenses
rechte: [expenses.edit]
routen: [/finanzen/auslagen]
reihe: 10
stichworte: [expense, approve, pay out, category, booking, batch transfer, verification of payee]
---

1. Open [Finances › Expenses](/finanzen/auslagen) and choose a claim under **To review**.
2. Look at the receipt and notes and choose the category for each item.
3. Click **Approve**, or **Send a query** if something is missing.
4. Under **Approved** choose account or cash box and date and click **Paid out: book**.

Several transfers at once: create a SEPA file for online banking under **Batch transfer**.

## Submit a batch transfer directly to the bank

If the account is linked to a set-up bank access (see “Fetch transactions directly from the bank”), the run shows **Submit to bank**:

1. Enter the PIN for online banking and click **Submit**.
2. The bank checks whether the name and IBAN of each payee match (verification of payee). For each payee you see “Name matches”, “Name almost matches” (with the name known to the bank), “Name does not match” or “cannot be checked”.
3. If not everything matches, check the details. If you want to transfer anyway, tick the confirmation; if the money then goes to the wrong account, the bank is not liable. Otherwise **Cancel**, correct the bank details in the claim and create the run again.
4. Click **Continue to approval** and approve the order with a TAN or in your bank's app.

Once the bank accepts the order, HUBIplan books each claim on the execution date. The file can then no longer be downloaded, so nothing is transferred twice.

If the money should arrive right away, tick **Submit as instant transfer** before submitting. The bank then executes immediately, even in the evening and at weekends; the execution date becomes today. If the bank does not offer this through the bank access, HUBIplan tells you, and you submit it as a normal transfer.
