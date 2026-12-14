---
key: page.circulars
titel: Circulars
modul: circulars
routen: [/rundschreiben, /rundschreiben/brief, /rundschreiben/empfangen]
stichworte:
  [
    mailing,
    letter,
    letter dispatch,
    LetterXpress,
    newsletter,
    distribution list,
    invitation,
    read receipt,
    read,
  ]
---

Circulars go by email, letter or to the app to members, boards or holders of certain roles. You choose the type: everyone receives official notices such as invitations, while members can unsubscribe from “information”. Sent circulars remain available to read.

## Organisations and households

For organisations as members, the circular goes to every contact person marked “receives circulars”. Without such an address it goes to the organisation's email address or as a letter marked “attn.” of the primary contact. The placeholder {Organisation} inserts the organisation's name; the salutation addresses the contact person.

If members belong to a household at the same address, they get one joint letter, and emails to the same address become one email. The preview shows the others as “im gemeinsamen Schreiben an den Haushalt” (in the joint letter to the household). Under **Recipient** you switch this off with **Combine letters per household**. The placeholder {Haushalt} inserts the household name. You create households under [Members › Households and companies](/mitglieder/haushalte).

## Letter

For a single letter, Circulars › Letter creates a Word template with the club letterhead and your sender details. The board designs the letterhead under Settings › Letterhead; you store your signature under My account.

## Having letters printed

You print letters to members without email yourself as a PDF, or have LetterXpress print and post them. To do so, create a customer account there and enter the user name and API key under Circulars › Letter in **Letter dispatch**. The key is stored encrypted and never shown again. A sent circular then has a button to post the letters next to the PDF; beforehand HUBIplan shows the number of letters and the provider's price.

As long as **Live mode** is off, letters only go to the provider's cart and are not printed. You pay LetterXpress directly. Each letter is submitted only once; a second click sends only the missing ones.

## Mailing lists

A mailing list turns a mail sent to a club address into a circular. Anyone may write to an open mailing list. So that outsiders cannot reach many members unchecked, their mails go out directly only up to an adjustable number of recipients (50 by default) and up to a number per day. Anything beyond that is kept as a draft. Those allowed to write to the list are notified and release or delete the mail.

## Events from your email program

If someone with the events permission invites a mailing list to an event in their email program, for example `vorstand@…` in Outlook, Thunderbird, the Nextcloud calendar or on a phone, HUBIplan creates an event from it. As with circulars, a confirmation link comes first; only **Take over and inform** creates the event and sends the list's recipients an invitation with time, place and video link. The sender's calendar then shows the list as “accepted”.

For lists to role holders the event is “board only”, otherwise visible to members, never public. Replies exist only for member events. A video link in the invitation (Talk, Teams, Zoom, Jitsi) is taken over; if there is none and **Create a video room if the invitation has no video link** is on, HUBIplan creates a new room in Nextcloud Talk. Changes and cancellations from the email program arrive the same way. General meetings with a formal notice are still created in HUBIplan.

## Lists

Name lists use a fixed alphabetical order: accented letters are placed with their base letter. Identical names keep their relative order when paging through the list.

If two people edit the same draft or mailing list, the change saved first applies. The second person sees “The circular has been changed in the meantime. Please reload.” and reloads the page. Sending also only works for the version you currently see.

## Read

When a member opens the circular in the member area or in the app, HUBIplan counts it as read.
The **Delivery log** shows how many have read it this way, and “read on” with date and time for
each person. HUBIplan cannot tell whether someone read an email or a letter; emails deliberately
contain no invisible tracking images for this.

## Circular for an event

You create a circular about an event in the open event with **Write a circular about it** in the button bar; it is then listed there under **For this event**. It goes to those invited to the event, optionally only to those with a certain reply. For an event with registrations, an information letter goes to the registrants, including guests (see Events).

## Received

If the club belongs to an umbrella association, the **Received** tab shows its circulars to the boards. Without an umbrella association this tab does not exist.

Received circulars and their attachments are also available in the member area under **Circulars**. The Android app calls this shared inbox “Messages”. Changes to information emails are confirmed and keyboard focus is kept while saving. Further changes are blocked during the request; official notices are unaffected.
