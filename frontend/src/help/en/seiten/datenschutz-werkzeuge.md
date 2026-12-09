---
key: page.dsgvo
titel: Data protection tools
rechte: [privacy.view, privacy.edit]
routen: [/dsgvo, /dsgvo/konzept, /dsgvo/auftragsverarbeiter, /dsgvo/datenpannen, /vertraulichkeit]
stichworte:
  [
    GDPR,
    Data protection,
    Record of processing,
    Record of processing activities,
    Art. 30,
    Processor,
    Data processing agreement,
    DPA,
    Data breach,
    Reporting obligation,
    Supervisory authority,
    TOM,
    Impact assessment,
    Confidentiality,
    Approval,
    Deletion plan,
    Permissions,
    Third country,
    Recipients,
  ]
---

Under **GDPR** (in the settings under “Legal”) the board keeps the documents the GDPR requires from every club that
holds member data: the record of processing activities, the list of processors and the
log of data breaches. The privacy notices for members and the website remain under
Settings › Data protection.

Record: For every enabled module HUBIplan suggests a processing activity with purpose, legal
basis, data subjects, data, recipients and erasure period. The periods match what HUBIplan
actually erases. Check the details; remove what the club does not use with **Hide**. Add what the
club processes outside HUBIplan, such as photos in a messenger group, with **Own activity**. **Record as PDF** creates the record for filing or for the supervisory authority.

## In detail

Recipients and periods: Erasure periods appear in the record with the values set, such as the
erasure period for former members. Connected services appear among the recipients by themselves:
online payment (Mollie, Stripe, PayPal), card in the wallet, social media, AI assistants, bank
retrieval, Nextcloud and push to the app. If a provider or its group is based outside the EU, it
is listed under “Transfers to third countries” with a request to check the transfer mechanism;
HUBIplan does not assess it.

Controller and measures: Name, address and representatives come from the legal notice. Add the
data protection officer if there is one, and who runs the server. The technical and
organisational measures are prefilled with what HUBIplan itself provides; add what the club does
beyond that.

## Data protection concept

Measures and deletion plan: The **Measures and deletion plan** tab shows what HUBIplan can measure
itself: encryption, backups, virus scanning, whether the erasure runs are on schedule and, for the
club, how many accounts with a role have set up two-factor sign-in. Weak points are marked
“please check”. The deletion plan lists the period for each activity and, where HUBIplan erases by
itself, the last successful run. Below it you see which role may view or edit which area.

Approval: At the top of the tab, **Draft as PDF** combines the record, measures, deletion plan,
processors and permissions into one data protection concept. Only persons whose role represents
the club under § 26 BGB and who have set up two-factor sign-in may **Approve** it. Every version
is filed with name, date and checksum and stays available for three years, the latest always.
If the details change afterwards, for example through a new module, **To do** asks for a new
approval.

Confidentiality: Everyone with a role in the club confirms the confidentiality pledge once.
After the concept has been approved for the first time, the request appears under **To do**, the
button is **Confirm pledge**. This works without the right to the data protection tools. On the
**Measures and deletion plan** tab you see how many have confirmed and switch the pledge off per
role, for example for roles without access to personal data.

Preliminary check: On the same tab HUBIplan lists signs of a high risk, such as health data in
registrations, inspection of certificates of conduct, data of children, the website or AI
assistants. Whether a data protection impact assessment is needed is for the club to decide.
Below, you see whether a data protection officer may be required under § 38 BDSG; HUBIplan
counts the accounts with a role for this.

## Processors and data breaches

Processors: This lists all business partners with the role **Processor** and whether a valid
**Data processing agreement** is on file. You maintain partners and agreements under
[Business partners](/geschaeftspartner); an agreement is valid until its end date. The platform
operator is always listed; **Contract template as PDF** creates a data processing agreement
with the details of the club and the operator.

Data breaches: **Record a data breach** documents what happened, which data and persons are
concerned, how high you rate the risk and what you did about it. From the time the breach was
discovered, there are 72 hours to report it to the supervisory authority. Open breaches appear on
the home page under **To do** until the report and closure are entered. Without a risk to the
persons concerned there is no need to report, but the breach is still documented. Closing is
only possible once the report is entered or you explain why it was not reported. **PDF** creates
the log of one breach. Description, data, consequences and measures are stored encrypted.

Permissions: Everyone with “View data protection” may read, everyone with “Edit data protection”
may maintain. Roles that can edit the settings have this permission from the start. The
suggestions are a working aid, not legal advice.
