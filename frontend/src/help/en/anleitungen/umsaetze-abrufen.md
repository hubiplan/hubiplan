---
key: guide.bank_fetch
titel: Fetch transactions directly from the bank
modul: finance
rechte: [finance.edit]
routen: [/finanzen/kontoauszuege]
reihe: 105
stichworte: [bank, FinTS, HBCI, transactions, fetch, PIN, TAN, bank access, online banking]
---

Instead of downloading a file from online banking, HUBIplan can fetch the transactions from the bank itself. For this the bank connection must be set up on the server and switched on for the club under Settings › Modules.

## Set up once

1. Under Finance › Accounts, enter the IBAN for the bank account.
2. Open [Finance › Bank statements](/finanzen/kontoauszuege) and click **Add bank access**.
3. Enter a name, the bank code (BLZ), the FinTS address of your bank and your login name for online banking. The bank states the FinTS address (also “HBCI with PIN/TAN”) on its website or by phone. If the operator of your server has provided the bank list, HUBIplan suggests the address from the bank code; you can change it.
4. Enter your PIN and click **Sign in to the bank**. If the bank offers several approval methods, choose the one you also use in online banking.

HUBIplan then links the accounts whose IBAN the bank lists for this access.

## Fetch transactions

1. Click **Fetch transactions** next to the bank access and enter your PIN.
2. If the bank asks for an approval, type in the TAN or confirm in your bank’s app. With approval in the app, HUBIplan continues by itself.
3. The new transactions then appear as a statement in the list, with suggestions as for an imported file.

HUBIplan fetches from the last fetch onwards, the first time the last 90 days. Transactions that have already been imported, also from a file, are not added twice.

## Reminder to fetch

HUBIplan does not fetch by itself because it does not know your PIN. So that no fetch is forgotten, choose after how many days under **Remind me if nothing was fetched** when you click **Edit** on the bank access. When the time comes, a note with the date of the last fetch appears under “To do”.

Banks usually ask for a new approval for fetching every 90 days. HUBIplan remembers your last approval and shows it with the bank access. If it was almost 90 days ago, the reminder says so, so that you keep your TAN device or your bank’s app at hand.

If the bank refused a login, this also appears under “To do”, even without a reminder set.

## Your PIN

Your PIN is entered anew for every fetch. HUBIplan does not store it. If the bank rejects the sign-in, HUBIplan asks before the next attempt; after two rejections the access is paused for 24 hours so that the bank does not block it.

## Submit direct debits

With a set-up bank access you can also submit direct debit runs directly to the bank, see “Create a direct debit and submit it to the bank”. If only a second person should be allowed to do this, tick “Orders only by a second person (four-eyes principle)” under **Edit** for the bank access.

## Submit transfers

You can also submit batch transfers of expenses directly, see “Review and pay out an expense claim”. Before approval HUBIplan shows the result of the bank's verification of payee; the TAN follows only after your confirmation. The four-eyes principle applies here as well.
