# Changes to HUBIplan

Changes per release, newest first. Versions are named `YYYY.MM.N` (year, month, running
number within the month), see [docs/releases.md](docs/releases.md) (German).
Deutsch: [CHANGELOG.md](CHANGELOG.md).

<!-- Neue Versionen hier einfügen (scripts/release.sh) -->

## 2026.12.0 (2026-12-20)

The third release sums up almost four weeks of development since 2026.11.1 (226 pull requests).
The main changes are listed here by area; every single change is described in its pull request on
GitHub.

### New

- **Teams and matches:** teams per season with squad, coaches and season change; matches with
  availability replies (parents answer for their children), traffic light, selection and line-up;
  fixtures from the association via calendar link, including postponements and cancellations;
  results suited to the sport with season statistics, "player of the match" and date polls; home
  matches book the hall or pitch automatically. New website sections show teams and the weekend's
  matches.
- **Training and courses:** training groups and courses for a whole season, attendance per course
  day, coach hours with pay, tax allowance and collective payout of allowances; prospects and trial
  training with reminder and invitation to the online application.
- **New modules:** punch cards, consumption account (tally sheet billed by invoice), car pools,
  grants and funding with proof of use.
- **Money online and at the bank:** members and guests pay invoices, participation fees and tickets
  online (Mollie, Stripe or PayPal, money goes straight to the club); donations through the
  website. Direct debits (including B2B), bulk and instant transfers go to the bank via FinTS with
  TAN, with payee name check. PayPal accounts can be kept like a bank account.
- **Bookkeeping:** receipt recognition from photo or PDF on your own server, invoices without a
  booking in the invoice inbox, balance sheet and profit and loss statement, SKR 42/49 accounts for
  the DATEV export, VAT advance return as a file for Mein ELSTER, splitting costs among members.
  HUBIplan can also be set up as a plain cash book.
- **Members:** membership report to the state sports federation (DOSB interface), instant booking in
  the members' area, public club search, read receipts for circulars.
- **Data protection:** automatically generated data protection concept with measures, deletion
  concept, rights per role and approval with two-factor sign-in; confidentiality commitment; for
  operators a processor record and a data processing agreement template.
- **Menu and website:** arrange the menu yourself (Settings › Menu), also for the apps; website
  sections with a look from a gallery, side by side, with anchors, sidebar and table of contents,
  your own designs to share and a festival-time design; own posts under "News", name format per
  area, likes and comments from Instagram and Facebook.
- **Music:** performance types, uniforms with checklist, multi-day festivals with a contract and a
  fixed instrument list per unit.
- **Apps:** connection for accounts with a single role, phone notices for new tasks, today's events
  at the top of "To do" with the matching step (run meeting, admission, till).

### Improved

- **Menu reorganised:** own areas for website, sub-units, training and matches, equipment and
  divisions; "Club" is now "Settings" with every setting directly in the menu. Modules are grouped
  the same way under Settings › Modules and Platform › Modules; switched-off modules also disappear
  from the website and apps.
- **Simultaneous editing:** if two people save the same entry, the second no longer silently
  overwrites the first; HUBIplan reports the change instead. This applies to almost all areas.
- **Calmer and clearer:** editing opens right at the entry, form fields line up, messages name the
  missing field, menu items without two-factor sign-in stay visible as "paused", HUBIplan uses the
  informal "du" throughout, and on large screens the interface is centred and uses the width.
- **Faster:** the administration starts faster, especially on phones, and large cash books, letter
  templates and tasks open more quickly.
- **Help:** new guides and learning aids for all new modules and the new areas of the apps;
  screenshots with made-up sample data.

### Fixed

- Table headers no longer hide rows, pages with menu or task changes in the log no longer crash,
  the recipient list of circulars loads quickly again, and reloading no longer flashes other colours.
- Shortly after midnight, reserves, the ELSTER file and messages show the correct day.
- Nextcloud: signing out also takes effect in HUBIplan, and account sync gives the reason for
  deactivated accounts.
- Generated privacy notices name the person or company from Platform › Imprint as operator. Please
  regenerate and publish the texts.
- Postponed or cancelled matches and events send reminders again and handle registrations
  correctly.

### Security

- Results of several security reviews: email on sign-in from a new device, passwords with Argon2id,
  `security.txt`, honeypot data for operators, fresh confirmation for important account changes,
  stricter rights for contact persons and organisations, encrypted personal data in change requests
  and direct debit files, protection against very many requests.
- Cash book and minutes: closed years, locked entries and approved minutes are also protected
  against changes in the database; minutes and one's own shooting record entries are confirmed by a
  second person (four-eyes principle).
- Post-quantum methods for exchange between connected instances and for the apps' device keys;
  HTTPS certificates with RSA 4096; Django 5.2.20.
- Short messages from the app now require unlocked administration; please update the app.
- The database, web server and backup now run with updated packages that close known security vulnerabilities.

### For operators

- **Existing links between HUBIplan instances must be set up again** (post-quantum methods).
- Platform administrators see the changes of all new releases before a self-update, can skip the
  backup beforehand and can go back to the previous version for seven days.
- Deployments check pending migrations, health and unencrypted legacy data. restic error mails go to
  the configured address.
- Receipt recognition brings Tesseract in the backend image. New and optional in `.env`:
  `OFFENE_ANFRAGEN_JE_MINUTE`. The bank list for FinTS is uploaded under Platform › Settings.
- The Caddy web server is now rebuilt with a fixed Go version during deployment. The first time this takes about two
  minutes longer, and the server needs access to proxy.golang.org and sum.golang.org.

Database migrations: 124


## 2026.11.1 (2026-11-22)

The second release sums up almost three weeks of development since 2026.11.0 (562 pull requests).
The main changes are listed here by area; every single change is described in its pull request on
GitHub.

### New

- **New interface:** seven areas with a common page header (path, title, main action top right),
  quick search (Ctrl+K), a start page that shows what needs doing first, and freely chosen quick
  actions and tiles. Members who also help run the club switch between "My club" and the
  administration at the top. On phones the most important areas sit in a bar at the bottom;
  members get a dark mode.
- **Tasks:** personal and shared tasks with assignees, due dates, reminders by email and push,
  attachments, recurring series and tasks across several units.
- **Registrations with fees:** price tiers, waiting list, cancellation stages, extras,
  registration for non-members, tickets with QR code, admission and box office by phone, name
  badges and certificates of attendance, bulk registration through the umbrella association and
  an event page on the website.
- **More modules:** polls and opinion surveys, training with attendance and shooting record,
  group orders, notice board, deadline calendar, qualifications with expiry date, equipment and
  facilities with booking calendar, rental price and invoice, volunteer shifts, chronicle as its
  own module.
- **Music clubs:** musicians and guests, performances with line-ups, quotes and settlement, sheet
  music archive with parts, folders and MusicXML, rehearsals with programmes, absences.
- **Members:** organisations as members (with contact persons, a vote at meetings, business
  direct debit and graded fees), households, separate billing address, academic title, automatic
  membership number, online membership application, cancellation in the member area, membership
  card in Google Wallet and Apple Wallet, reference-date statistics as a report file,
  congratulations on birthdays and anniversaries.
- **Finance:** fetch transactions directly from the bank (FinTS), business partners, incoming
  invoices with an invoice mailbox, XRechnung for services and for members with a routing ID,
  cancellation invoices, split bookings, volunteer allowances, asset register, cash audit, artists'
  social insurance levy, statement of assets, reserves, budget, tax report, simplified donation
  receipt, earmarked donations, expense reimbursement, reduced fees with proof, work hours with
  substitute fee, pro-rata fee on joining.
- **Club website:** start page and text pages built from sections with many new section types
  (including countdown, FAQ, partners), gallery with albums, header images, title photo as a stage,
  fine-tuning by page area, new fonts, changes as drafts with versions, image credits, booking
  display.
- **Events:** places with rooms, attachments and documents on events, circulars to everyone
  invited, create events from Outlook, Thunderbird or the phone, board calendar feed, sync with
  the Nextcloud calendar.
- **Meetings:** attendance by QR code, sub-items in the agenda, take over an election result
  directly into the office.
- **Connections:** sign in with a passkey (web and apps), AI assistants (e.g. Claude) with sign-in
  via `/api/mcp/` for help, website, branding and chronicle, a public API for other programs with
  read and write access, deeper Nextcloud integration (groups, files, video room) and data
  protection tools under Administration › GDPR.
- **Apps:** board members decide on applications and booking requests and run meetings in the
  app; look up business partners; range access for range officers.
- **Help:** news for every version under Help › What's new, many new guides and learning aids,
  "Did this help?" under every help text.
- **Self-hosting:** own name, colours, logo and icon for the installation, own addresses per club,
  notice of new releases and updating from the platform administration.

### Improved

- Member record, finance, the event dialog, monthly calendar and competitions are laid out more
  clearly; buttons, fields and confirmations are consistent everywhere.
- Meeting details and many dialogs save automatically.
- Member list, member search, calendar and calendar feeds are much faster for large clubs; HUBIplan
  loads faster when first opened.
- Modules can be enabled per club and sub-unit; disabled modules disappear from menus, roles and
  settings.
- Date of birth is optional. Many small improvements from the usability review.

### Fixed

- The English interface is translated more completely.
- Background jobs such as sending mail start reliably; large attachments also arrive through the
  federation.
- Data protection: the Art. 15 GDPR access report is complete, objection to public naming applies
  everywhere, deletion and anonymisation also cover SEPA mandates and Nextcloud accounts.
- Further fixes on the start page, tasks, umbrella association export and calendar, financial
  reports and display.

### Security

- Every administrative permission requires two-factor sign-in; sensitive steps such as full
  exports, assigning roles or permanent deletion require a fresh code. Notification mails on
  changes to sign-in and password.
- Names and further personal data are additionally stored encrypted; data keys can be rotated per
  club.
- Locked bookings, receipts and cash locks are also protected in the database; cash auditors get a
  weekly checksum.
- Secret ballots and anonymous polls are stored so that answers cannot be linked to anyone.
- Sign-in lockouts only affect the attacker; protection against takeover through a second email
  address and against intercepted app codes; AI assistants are more tightly limited.
- Uploaded files, imports and exports are hardened against manipulated content; if the virus
  scanner is unavailable, files are held instead of rejected.

### For operators

- Updates without database changes run without interruption. Self-update from the platform
  administration (off by default); the daily release notice can be turned off with
  `HUBIPLAN_UPDATE_CHECK=0`. Release tags are signed.
- Daily background jobs run at fixed night times, with an email if one is missed.
- The technical admin area `/admin/` is off by default (`DJANGO_ADMIN_ENABLED`).
- Behind your own proxy, `HUBIPLAN_PROXY_HOSTS` must be set.
- Clubs are deleted in two stages (first suspended, permanently at the earliest 30 days later).
- The backup reads the database with its own read-only account; restic can also back up the
  mailboxes. Deployment checks that the source code is public.
- The apps check the minimum version separately for Android and iOS.

Database migrations: 298


## 2026.11.0 (2026-11-03)

First release of HUBIplan. It sums up the state after publication as free software (AGPL);
from here on, each release lists its changes in this file.

### New

- Membership management with memberships, membership types, custom fields, honours,
  anniversaries, titles and offices with history, membership card, import and export
- Roles with freely chosen permissions per unit (areas with “no access”, “read”, “edit”),
  “view as role”, two-factor login, login to the club's Nextcloud
- Fees, invoices, SEPA direct debit, GoBD-compliant cash book with bank statements and
  digital receipts, donation receipts, annual closing
- Events with RSVPs, calendar subscription and external calendars (Vereinsplaner, iCal)
- Competitions and entries, range mode, target catalogue, live tables
- Circulars, mailing lists, letter templates, document storage, statutes
- Club website content with a timeline chronicle, design packages and preview
- API for the Android app, interface in German and English, help and learning aids
- The running version is shown on the “Licences” page

### For operators

- Deployment with a way back (`deploy/zurueck.sh`), lock against parallel runs and a
  rollout log; versions and releases see `docs/releases.md`
- Data encrypted per club, daily backup with restore test

