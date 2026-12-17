---
key: guide.two_factor
titel: Set up two-factor authentication
routen: [/mein-konto/anmeldung]
reihe: 20
stichworte: [2FA, authenticator, phone, code, TOTP, security]
---

You need an authenticator app on your phone, for example FreeOTP, Aegis or Google Authenticator.

1. Open [Sign-in & security](/mein-konto/anmeldung) under **My account**.
2. In the **Two-factor authentication** section, scan the QR code with the app. If you set it up on
   the phone that runs the app, tap **Open in authenticator app** instead or copy the key.
3. Enter the **Code from the app** and **Your password for confirmation**.
4. Click **Activate**.
5. Keep the **Recovery codes** that appear in a safe place, for example printed. Each code
   works once if you don't have your phone. **Copy codes** and **Save as text file** let you
   store them straight away.

You can view the codes again later in the same section with **Show recovery codes**. If they are
used up or have fallen into the wrong hands, create new ones with **Generate new codes**; the
previous ones then stop working.

![The “Two-factor authentication” section with the QR code](bild:konto-zwei-faktor)

Club logo in the app: The QR code contains your club's logo. Some apps such as FreeOTP show it
as the icon. Others, for example Google Authenticator, Microsoft Authenticator, 2FAS or Aegis, show
the initials instead. In Aegis you can choose your own image for the entry, in 2FAS you can change
the letters and colour. An entry
you already set up only changes when you set up two-factor authentication again.

## Confirming sensitive actions

For some actions HUBIplan asks again for a current code from the app if your last code is
older than 10 minutes: full exports and spin-offs, assigning roles or extending their rights,
resetting another person's two-factor authentication, creating the QR code for the HUBIplan app
and permanent deletion (club, former member, name in the chronicle). A recovery code works too,
and with a passkey set up, the passkey (see “Sign in with a passkey”).
If you have not set up two-factor authentication yet, you confirm with your password during the
transition period.

Platform administration has no transition period: without two-factor authentication its
rights are paused until you set it up here. Anyone else with a permission in a club or
department has 3 days; the deadline is shown at the top of every page. During that time,
circulars, exports and posting in the treasury are already paused, afterwards all permissions.
The pages stay in the menu marked “paused” and give the reason, with the button
**Set up two-factor sign-in**. In the app, the Admin tab stays too and explains what to do. Your own member area does not need a second factor.
