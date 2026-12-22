---
key: page.training
titel: Training
modul: training
rechte: [training.view, training.edit]
routen: [/training]
stichworte: [
    training,
    practice evening,
    attendance,
    attendance list,
    check-in,
    QR code,
    coach,
    coach
    expenses,
    grant,
    trainer hours,
    training group,
    course,
    season,
    cancelled,
    shooting log,
    punch card,
    ten-visit card,
    credit,
    shooting record,
    firearms licence,
    WaffG,
  ]
---

Under **Training** you record who attended practice evenings, training sessions and rehearsals
(module “Practice and rehearsals”). A list belongs to the club or to a sub-unit such as the youth
section, a division or the band; the attendance list then only shows that sub-unit's members. So
one report counts all sections alike.

## Creating a session

**New training session** creates a practice evening or training session with date, time, place and leader.
If a matching event is in the calendar, **Take over from the calendar** copies its details with
one click; a music rehearsal comes with the type **Rehearsal**. HUBIplan calculates the hours
from start and end, for example for coach expenses.

## Recording attendance

In a session you tick off who is there. It is quicker with **Open check-in**: the page then shows
a QR code that members scan with the HUBIplan app or their phone camera. The code changes every 30
seconds, so a photo of it is no use to anyone who is not there. Check-in works on the day of the
session and on the day before or after. **Show code full screen** fills the screen, for example for a
TV in the clubhouse.

## Evaluation

**Evaluation** counts who attended how often in a period and shows the total hours. **Download as Excel** gives the attendance per member and the list of sessions, for example for grant
applications.

## Training groups over a season

Under **Groups**, **New group** creates a group that trains every week on the same day at the same
time, for example the youth training on Tuesdays. It has a season start and end and, if you like,
an hourly rate for the trainers. In the group you add participants and trainers.

**Create training sessions** creates a session for every week of the season, with place, time and
the group's trainers. Days that already exist stay as they are, so you can add more later. The
attendance list shows the group's participants first. If a session does not take place, tick
**Cancelled** in the session; it then counts neither in the report nor in the hours. If you delete
a group, its sessions stay with their attendance.

A group's trainers do not need a right in the administration for this: in the app they see their
groups under Training and the groups' sessions under "Lead training sessions". There they tick off
attendance and show the QR code for check-in. Creating or changing sessions still needs the right
to edit training. In the browser they find their sessions under What I lead. With the Staff module you can also choose employees without a membership as instructors.

## Trainer hours

**Trainer hours** shows for a period who led how many sessions, with hours and, if the group has a
rate, the amount. You set who led a session under **Trainers for the hours** in the session; the
free "Instructor" field does not count. The annual trainer allowance is shown for comparison.

**Create payout** (only with the right "Review expense claims" and the Expenses module switched on)
turns this into a batch payout: choose the type of allowance (trainer allowance or volunteer
allowance), category and purpose, check people and amounts, then **Create**. Each person gets an
allowance under Finance › Expenses. Another person approves it; then you pay it in cash, by single
transfer or by batch transfer, with the bank details from the SEPA mandate. The payout counts
towards the person's tax-free allowance, and HUBIplan points out when an amount exceeds it.

## Punch cards

With the **Punch cards** module you sell ten-visit or punch cards, for example for the shooting
range or a course. Under **Card types** you set the name, price, number of units, optionally the
validity in months, and what the card is valid for: any training, one training group or one kind
of session (e.g. competitions only).

Under **Sell card** you choose the card type, the member and the payment: **by invoice** (the
invoice is finalised right away and can also be paid online in the member area),
**cash into the till** (as income with the card type's category) or **without payment**.
Invoices also need the right for invoices, cash the right for the till.

When a member is marked present or checks in by QR code, HUBIplan automatically stamps the
matching card that expires first. If you remove the attendance again, the stamp is taken back. In
a card's **History** you can **Stamp by hand** and **Withdraw** stamps; withdrawn stamps stay
visible. The **Overview** shows valid cards with open units and their value, cards expiring in
the next 30 days and this year's sales per card type. Members see their cards in the member area
and in the app under training.

## Shooting log and shooting record

If the Shooting module is also switched on, there is the **Shooting log**. For the firearms
licence requirement (section 14 of the German Weapons Act, WaffG), sport shooters must prove that
they shoot regularly:

- Acquisition (para. 3): member for twelve months and, in the last twelve months, shot in
  every month or 18 times in total.
- Possession (para. 4): in the last 24 months once per quarter or six times in each
  twelve-month period, separately for handguns and long guns. After ten years, membership is
  enough.

Entries come about in three ways: a session marked as a shooting date records everyone
present with discipline and firearm. Anyone who checks in themselves by QR code is unconfirmed
at first: the supervisor confirms in the session with **Confirm shooting log** or **Confirm all**
that the person actually shot. People the supervisor records count at once. The board adds entries to a member's shooting log by hand.

A second person confirms your own participation (four-eyes principle): if you mark yourself as
present or add a date to your own shooting log, it is only reported at first, and **Confirm all**
leaves your own entry out. If no second supervisor was there, you can confirm it yourself one by
one; it then shows as "self-confirmed" in the shooting log and in the PDF.
Members report sessions outside training in the member area; the board confirms or rejects them
under **Reported shooting dates**.

Only confirmed sessions with firearms that need a licence count; air guns do not count. At most
one session per discipline counts per day. HUBIplan also points out breaks of more than four
months and more sessions in other clubs than in your own, as for example the BSSB guideline
expects.

**Create PDF** produces the confirmation of shooting dates for the last 24 months with the
status under section 14 WaffG. The board member authorised to represent the club signs and stamps
it; it is the attachment to the application to the association. The association's application
form is still needed. The association decides what it accepts.

## Rights and retention

Anyone with edit rights for “Training and attendance” can record attendance; roles that edit
events have it from the start. The module can be switched on and off under Settings › Modules.
HUBIplan deletes attendance and shooting log entries after ten years, and immediately when the
member's data is deleted.
