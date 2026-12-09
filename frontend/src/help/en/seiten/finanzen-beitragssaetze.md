---
key: page.finance_rates
titel: Finance › Set up › Fee rates
modul: billing
rechte: [billing.edit]
routen: [/finanzen/einrichtung/beitraege]
stichworte:
  [
    fee,
    fee rate,
    membership type,
    reduction,
    size,
    bands,
    work hours,
    required hours,
    substitute fee,
  ]
---

Fee rates define who pays how much, usually per membership type and period. A fee run uses them to calculate the invoices.

With **Fees by size**, organisation members pay a fee based on their size, e.g. number of employees or inhabitants. Each band has a minimum and/or maximum size and an annual fee; a band for a specific membership type takes precedence over a general one. Enter the size in the member file. Organisations without a size pay the fee of their membership type.

![“Fees by size” card](bild:beitragsstaffel-groesse)

## In detail

The **Family and company fee** applies to invoices to a household or company (see Members › Households and companies). Both sit side by side in one form with a shared **Save**. For each kind you choose a type: **Maximum** (the sum of the individual fees on an invoice is capped), **Flat rate** (exactly this amount, never more than the sum) or **Graduated** (the second person pays a percentage less, from the third a further one). Amounts are per year and are split across instalments like fees. With **from persons** and **only with at least one adult** you limit when the reduction applies. The invoice keeps the individual fees; the reduction is a separate line below them.

You set up the substitute fee for missing work hours in the work hours module under Members › Setup › **Work hours**; the fee run takes it from there.
