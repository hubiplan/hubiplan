---
key: page.finance_invoice_settings
titel: Finance › Set up › Invoice & payment
modul: billing
rechte: [billing.edit]
routen: [/finanzen/einrichtung/rechnung]
siehe: [guide.invoice_single, guide.invoice_cancel]
stichworte:
  [
    invoice,
    payment term,
    creditor ID,
    e-invoice,
    online payment,
    Mollie,
    Stripe,
    PayPal,
    credit card,
    online donation,
    donation page,
  ]
---

This holds the details that appear on every invoice: payment term, bank details, creditor ID for direct debits and the number range.

Under **E-invoices for public authorities** you can have invoices to members with a Leitweg-ID (e.g. a town or district as a member) created as XRechnung. Enter the Leitweg-ID in the member’s billing address. When finalising, HUBIplan validates the XRechnung; if something is missing, such as the club’s address, contact, phone or an account with IBAN, the invoice stays a draft and the message names what is missing. Membership fees appear in it as not subject to VAT. The invoice email carries the XRechnung as an attachment.

## Online payment

Under **Online payment** you choose a provider (Mollie, Stripe or PayPal) and enter the credentials of your own account there: the API key for Mollie, the secret key for Stripe, and the client ID and secret of your own app for PayPal. The money goes from the provider directly to you. HUBIplan stores the credentials encrypted and never shows them again; to change them, enter them anew.

You also choose the **Account in the cash book** on which payments are received, ideally a separate account for the provider without IBAN. **Store and check credentials** asks the provider and tells you whether it is a test or a live account. Only then can **Offer online payment in the members' area** be switched on.

Members then see the button **Pay online now** on open invoices. Once the payment has arrived at the provider, HUBIplan marks the invoice as paid and books the amount to the chosen account. If the provider states the fee right away (Stripe, PayPal), it is booked with the chosen category as a separate expense. Book the payout from the provider to your bank account as a transfer.

**Online payments** lists the latest transactions with their status. **Check open ones now** asks the provider immediately; otherwise this happens every 15 minutes. If a payment arrives for an invoice that was already paid, a note is shown; refund the amount at the provider.

## Donations via the website

Under **Donations via the website** choose a **Category for donations** (an income category) and switch on **Accept donations via the website**. HUBIplan then provides its own donation page; its address is shown below. The **Call for donations** block on your website automatically shows the “Donate online” button leading there.

On the donation page, donors choose an amount (€1 to €10,000), give their name and pay at the provider. Once the donation has arrived, HUBIplan books it as income with the chosen category on the provider's account. If the **Donation receipts** module is switched on, the donation also appears there; if you have entered an exemption notice, donors can request a donation receipt and then have to give their address. You issue the receipt as usual under donations. In the **Online payments** list, donations show “Donation” instead of an invoice number.

Cancel bookings with receipts instead of deleting them. Imported bank statements are retained; ignore unwanted transactions. Archive used categories and create a new category for new assignments. Reminders retain their archived version.
