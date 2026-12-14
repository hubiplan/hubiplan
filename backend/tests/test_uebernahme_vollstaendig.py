"""Vollübernahme: Jedes Modell mit Vereinsbezug kommt mit oder steht hier mit Grund
(Gesamtaudit 13.11., V-03).

Ein neues Modul fällt damit auf, statt beim Umzug eines Vereins still zu fehlen.
"""

import re
from pathlib import Path

from django.apps import apps

from datatransfer import tables

# Kommt bewusst nicht mit: Zugänge, Links und Schlüssel gelten nur auf der alten Instanz,
# Aufträge und Protokolle beschreiben deren Betrieb.
NICHT = {
    "music.GuestAccess": "Gastzugang (Link), wird am Ziel neu vergeben",
    "music.RehearsalGuestAccess": "Gastzugang (Link), wird am Ziel neu vergeben",
    "music.MusicReminderTask": "geplante Erinnerung, entsteht am Ziel neu",
    "music.RehearsalNotice": "versandte Benachrichtigung",
    "admission.KioskLink": "Link des Stand-Modus, höchstens sieben Tage gültig",
    "registrations.PendingRegistration": "unbestätigte Anmeldung, höchstens 24 Stunden gültig",
    "registrations.ScanLink": "Scan- oder Kassen-Link für Personal, am Ziel neu anlegen",
    "registrations.Redemption": "Einlösung vor Ort über einen Scan-Link der alten Instanz",
    "registrations.Handout": "Ausgabe und Rückgabe von Material vor Ort, bleibt auf der alten "
    "Instanz",
    "registrations.CashTake": "Kassenabschluss eines Kassen-Links; die Zahlungen stehen an der "
    "Rechnung",
    "core.DataKey": "Schlüssel der alten Instanz",
    "core.DataKeyRotation": "Schlüsselwechsel der alten Instanz",
    "organizations.InstanceAddress": "Adresse der alten Instanz",
    "audit.AuditEntry": "Protokoll bleibt auf der alten Instanz (Nachweis dort)",
    "audit.AuditCheck": "Prüfkette des Protokolls der alten Instanz",
    "privacy.ConfidentialityPledge": "Bestätigung hängt am Konto; am Ziel neu bestätigen",
    "privacy.ConceptVersion": "freigegebene Fassungen des Datenschutzkonzepts (PDF) beschreiben "
    "die alte Instanz; vorher als PDF sichern, am Ziel neu freigeben",
    "members.PhotoUploadLink": "Link, wird am Ziel neu vergeben",
    "exchange.ExportJob": "Auftrag der alten Instanz",
    "exchange.ImportJob": "Auftrag der alten Instanz",
    "outbox.OutgoingMail": "Postausgang der alten Instanz",
    "circulars.LetterJob": "Aufträge beim Briefdienst der alten Instanz",
    "memberaccess.PortalAccess": (
        "Zugänge hängen an Konten; Mitglieder werden am Ziel neu eingeladen"
    ),
    "portal.LoginLink": "Anmeldelink, kurzlebig",
    "incoming.IncomingMailbox": "Zugangsdaten des Postfachs, am Ziel neu einrichten",
    "circulars.LetterService": "Zugangsdaten des Briefdienstes, am Ziel neu einrichten",
    "finance.BankAccess": "Zugangsdaten zum Online-Banking, am Ziel neu einrichten",
    "onlinepay.ProviderConfig": "Zugangsdaten des Zahlungsanbieters, am Ziel neu einrichten",
    "onlinepay.OnlinePayment": "Bezahlvorgang beim Anbieter; die Zahlung steht an der Rechnung",
    "finance.BankTask": "Vorgang bei der Bank auf der alten Instanz, höchstens Minuten gültig",
    "incoming.IncomingMail": "Eingang des Postfachs der alten Instanz",
    "oidc.FileItem": "In der Nextcloud abgelegte Datei der alten Instanz (Frist dort); die "
    "Datei bleibt in der Nextcloud",
    "oidc.TalkRoom": "Videoraum im Talk der alten Instanz, am Ziel neu anlegen",
    "cards.MemberCard": "Ausweise tragen Schlüssel der alten Instanz, am Ziel neu ausstellen",
    "events.PersonalCalendar": "Kalender-Abo (Link), am Ziel neu abonnieren",
    "circulars.InboundMail": "Eingang der Verteiler der alten Instanz",
    "changes.ChangeSet": "Änderungsverlauf der alten Instanz",
    "changes.ChangeRecord": "Änderungsverlauf der alten Instanz",
    "website.WebsiteDomain": "Domain zeigt auf die alte Instanz, am Ziel neu verbinden",
    "website.PreviewLink": "Vorschau-Link, wird am Ziel neu vergeben",
    "website.DesignPackage": "eigenes Designpaket (#481), als ZIP sichern und neu einspielen",
    "meetings.Poll": "Online-Abstimmung; das Ergebnis steht im übernommenen Beschluss",
    "meetings.PollOption": "Online-Abstimmung; das Ergebnis steht im übernommenen Beschluss",
    "meetings.VoteCast": "Wer online abgestimmt hat; das Ergebnis steht im übernommenen Beschluss",
    "meetings.Ballot": "Stimmzettel, geheime ohne Person; das Ergebnis steht im Beschluss",
    "website.ImageUploadLink": "Hochladelink, wird am Ziel neu vergeben",
    "website.HeldMessage": "angehaltene Nachrichten des Kontaktformulars",
    "website.SectionTemplate": "Abschnittsvorlage mit Verweisen auf Bilder und Alben der alten "
    "Instanz, am Ziel aus den übernommenen Seiten neu speichern",
    "competitions.StandAccess": "Standzugang (Link), am Ziel neu vergeben",
    "peering.SpinOff": "Ausgründung, gehört zur Kopplung der alten Instanz",
    "oidc.Client": "Anmeldung für Nextcloud, am Ziel neu einrichten",
    "oidc.CalendarItem": "Abgleich mit dem Nextcloud-Kalender der alten Instanz, entsteht am "
    "Ziel neu",
    "mcpserver.McpGrant": "Freigabe der KI-Schnittstelle, am Ziel neu erteilen",
    "partnerapi.ApiAccess": "API-Zugang (Schlüssel der alten Instanz), am Ziel neu anlegen",
    "partnerapi.RecordRef": "Kennungen der API, hängen an den Zugängen der alten Instanz",
    "partnerapi.ReadLog": "Abrufprotokoll der API, nach 90 Tagen gelöscht",
    "partnerapi.WebhookDelivery": "Benachrichtigungen der API, kurzlebige Warteschlange",
    "partnerapi.WrittenRecord": "Einträge der API, hängen an den Zugängen der alten Instanz",
    "partnerapi.IdempotencyKey": "Wiederholungsschutz der API, nach 24 Stunden gelöscht",
    "letterhead.LetterheadProposal": "Vorschlag eines Assistenten, hängt an dessen Freigabe "
    "(McpGrant) und verfällt nach 30 Tagen",
    "todos.TodoShare": "Freigaben an Konten, am Ziel neu vergeben (wie SECRET_FIELDS todos)",
    "todos.TodoNotice": "versandte Benachrichtigung",
    "todos.TodoReminder": "geplante Erinnerung",
    "todos.TodoPortalGrant": "Freigabe an Zugänge, die nicht mitkommen",
    "todos.TodoRemoteShare": "Freigabe an eine Kopplung der alten Instanz",
    "todos.TodoRemoteTask": "Aufgabe einer Kopplung der alten Instanz",
    # Fachfrage 5 (13.11.): alles Übrige kommt mit, Online-Anträge ausdrücklich nicht
    "admission.ApplicationForm": "Einstellungen des Online-Antrags, am Ziel neu einrichten",
    "admission.Application": "Online-Anträge bleiben auf der alten Instanz",
    "admission.Approval": "Zustimmungen zu Online-Anträgen der alten Instanz",
    "admission.ApplicationEvent": "Verlauf der Online-Anträge der alten Instanz",
    "admission.Prospect": "Interessenten: kurze Löschfrist, Einwilligung nur für diesen Verein",
    "materials.MaterialRevision": "Änderungsverlauf der alten Instanz (wird dort auch gelöscht)",
    "music.MusicReminderPreference": "Einstellung eines Kontos; Konten kommen nicht mit",
    "todos.TodoReminderConfig": "Erinnerung eines Kontos; Konten kommen nicht mit",
    "todos.TodoProgress": "Verteilung an andere Einheiten, am Ziel neu verteilen",
    "todos.TodoPortalPublication": "Freigabe im Mitgliederbereich, am Ziel neu vergeben",
    # Umfragen sind kurzlebige Meinungsbilder; Ergebnisse vorher als PDF oder Excel sichern
    "pinboard.Notice": "Pinnwand-Beitrag, kurzlebig; bleibt auf der alten Instanz",
    "pinboard.NoticePhoto": "Foto eines Pinnwand-Beitrags, kommt mit dem Beitrag nicht mit",
    "pinboard.NoticeSeen": "Lesestand der Pinnwand je Mitglied",
    "orders.OrderCampaign": "Sammelbestellung, kurzlebig; Summen vorher als Excel sichern",
    "orders.OrderArticle": "Artikel einer Sammelbestellung, kommt mit ihr nicht mit",
    "orders.MemberOrder": "Bestellung eines Mitglieds, Rechnungen kommen über die Rechnungen mit",
    "orders.MemberOrderLine": "Position einer Bestellung, kommt mit ihr nicht mit",
    "surveys.Survey": "Umfrage (Meinungsbild, kein Beschluss), Ergebnis als PDF/Excel sichern",
    "surveys.SurveyQuestion": "Frage einer Umfrage, kommt mit der Umfrage nicht mit",
    "surveys.SurveyOption": "Antwortmöglichkeit einer Umfrage, kommt mit der Umfrage nicht mit",
    "surveys.SurveyParticipation": "Teilnahme an einer Umfrage der alten Instanz",
    "surveys.SurveyAnswer": "Antworten, anonyme ohne Person, bleiben auf der alten Instanz",
    # Auslagen vor dem Umzug abschließen; Auszahlungen kommen als Buchungen mit Belegen mit
    "expenses.ExpenseSettings": "Einstellungen der Auslagen, am Ziel neu einrichten",
    "expenses.ExpenseClaim": "Auslagen vorher abschließen; Auszahlungen stehen in den Buchungen",
    "expenses.ExpenseLine": "Position einer Auslage, kommt mit der Auslage nicht mit",
    "expenses.ExpenseFile": "Beleg einer Auslage; ausgezahlte Belege stehen an der Buchung",
    "expenses.ExpenseEvent": "Verlauf einer Auslage der alten Instanz",
    "expenses.ExpenseLink": "Persönlicher Link der alten Instanz, am Ziel neu ausstellen",
    "expenses.TransferRun": "Sammelüberweisung der alten Instanz (Datei ist heruntergeladen)",
    "expenses.TransferItem": "Posten einer Sammelüberweisung der alten Instanz",
    "feeproofs.ProofNotice": "versandte Erinnerung der alten Instanz",
    "feeproofs.ProofLink": "Persönlicher Link der alten Instanz, verfällt",
    "feeproofs.ApplicationProof": "Nachweis zu einem Online-Antrag; Anträge bleiben auf der alten "
    "Instanz",
}


def _fehlend() -> set[str]:
    source = "".join(
        p.read_text(encoding="utf-8") for p in Path(tables.__file__).parent.glob("*.py")
    )
    have = {m.lower() for m in tables.MODULE_MODELS}
    missing = set()
    for model in apps.get_models():
        if not any(f.name == "organization" for f in model._meta.concrete_fields):
            continue
        label = model._meta.label
        # Kernbestand (Mitglieder, Rollen, Einheiten …) hat eigene Export-Bausteine
        # Ganzes Wort: „AvailabilityPoll“ zählt nicht für „Poll“
        if label.lower() in have or re.search(rf"\b{model.__name__}\b", source):
            continue
        missing.add(label)
    return missing


def test_jedes_vereinsmodell_kommt_mit_oder_ist_begruendet():
    assert _fehlend() - set(NICHT) == set()


def test_listen_sind_aktuell():
    # was inzwischen mitkommt, fliegt aus den Listen
    assert set(NICHT) - _fehlend() == set()
