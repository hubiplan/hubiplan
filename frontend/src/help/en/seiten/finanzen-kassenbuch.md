---
key: page.finance_cashbook
titel: Finance › Cash book
modul: finance
rechte: [finance.view]
routen: [/finanzen/kassenbuch]
stichworte:
  [
    booking,
    receipt,
    income,
    expense,
    cash,
    split booking,
    split,
    receipt recognition,
    photo,
    till receipt,
  ]
---

The cash book records every income and expense with date, account, category and receipt. Bookings in a closed period can no longer be changed, only corrected with a reversing entry. This keeps the cash book auditable.

Booking requires two-factor sign-in. Without it, the page shows a note with the way to set it up instead of **New entry**; a new account is taken there once after the first sign-in. Reading works without it.

Cancel bookings with receipts instead of deleting them. Imported bank statements are retained; ignore unwanted transactions. Archive used categories and create a new category for new assignments. Reminders retain their archived version.

Name searches ignore letter case and normalize Unicode spelling variants; “ß” and “ss” are treated as equal. Other selected filters still apply.

After you change the selection, previous results are hidden until the new request finishes. If loading fails, **Reload** retries the same selection.

## In detail

If loading accounts or categories fails, **Reload** retries locally. Booking details you have already entered are retained when a refresh fails.

If two people edit the same booking, the change saved first applies. The second person sees “The booking has been changed in the meantime. Please reload.” and opens the booking again after reloading the page. This also applies to deleting, cancelling and splitting.

**Split** (split booking): If one payment belongs to several categories or tax areas, for example the caterer's settlement with drinks, admission and advertising, open the booking and choose **Split**. Each part gets a category, an amount and optionally an event and a description. Together the parts must add up exactly to the amount. Each part becomes a booking of its own with its own number. Date, account and payee or payer apply to all parts; receipts and the bank transaction stay with the first part. Splitting works as long as the booking is not locked and does not belong to a cancellation, a signed receipt, an invoice payment or a donation.

**Business partners**: in the payee or payer field your business partners (Administration › Business partners) come first. If you pick one, the booking is linked to it and an empty category gets its default category. You can still change the name freely. If the partner is marked as an artist, the expense counts for the artists' social insurance levy.

**Expense allowance to a person**: if the club pays a trainer or volunteer an allowance, choose trainer allowance or volunteer allowance on the expense and enter the member or recipient. The totals per person are under Finance › Allowances. The field is available with the Tax & charitable status module.

**VAT included in the amount**: if the club is liable for VAT, choose the tax rate for income and expenses (19 %, 7 %, tax-exempt or none). The amount stays gross; HUBIplan calculates net amount and tax. New bookings take the default of the category (Set up › Categories, column **VAT**). For expenses with mixed use, enter the business share under **Deductible input VAT (%)**. The totals are under Finance › Taxes › VAT.

**Record as fixed asset**: for an expense from €250, this button takes the amount, date and text into the fixed asset register (Finance › Fixed assets) and links the asset to the booking.

## Read receipt

**Read receipt (photo, PDF or e-invoice)**: for a new expense, choose the file and HUBIplan fills in the booking. An e-invoice (XML, ZUGFeRD) is read exactly. For a photo or another PDF, receipt recognition suggests amount, date, supplier and invoice number. It reads the text on the club's own server; no file goes to outside services. Text recognition can be wrong, so check every field. You choose account and category yourself. When you book, HUBIplan attaches the file as a receipt.

## Filters and views

Active filters appear as chips above the list; clicking one removes that filter. **Remember as view** stores a selection without the financial year under a name, such as “Cash without document”, and **View** brings it back in any year; this applies to this browser and your account.
