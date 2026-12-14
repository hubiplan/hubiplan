"""Modultabellen (Kasse, Beiträge, …) allgemein exportieren und importieren.

Jede Tabelle hier hat eine Spalte ``organization``. Exportiert werden alle
Spalten außer Nummer, Organisation und Protokollfeldern. Fremdschlüssel werden
als Nummern der Quelle geschrieben und beim Import über ``IdMap`` auf die neuen
Nummern umgesetzt. Neue Module tragen ihre Modelle in ``MODULE_MODELS`` ein, in
der Reihenfolge, in der sie angelegt werden müssen (Verweisziele zuerst).
"""

from __future__ import annotations

import base64
import binascii
import datetime
from decimal import Decimal

from django.apps import apps
from django.core.exceptions import ValidationError
from django.db import models
from django.utils.translation import gettext

from circulars import inbound
from circulars.models import LOCAL_PART_MAX
from core.filecheck import sniff
from documents.models import Folder
from events.models import CalendarPublication
from honors.models import ReignPhoto
from statutes.models import StatutePublication
from website.home import remap as remap_sections
from website.models import Website, WebsiteDocument, WebsiteImage, header_ids, header_value
from website.social_models import SocialPostImage
from website.timeline import entry_images, with_images

from .validation import validate_url_data, validate_urls

MODULE_MODELS = (
    # Instrumentenliste vor den Fähigkeiten (gleiche Schreibweise, konzepte/instrumente.md)
    "music.Instrument",
    "music.Musician",
    "music.MusicianAbsence",
    "music.Skill",
    "todos.TodoSeries",
    "todos.Todo",
    # Aufräumregel der Aufgaben je Einheit
    "todos.TodoCleanupSetting",
    "finance.Account",
    "finance.Category",
    "finance.ProjectSeries",
    "finance.Project",
    # Haushaltsplan nach Kategorien
    "finance.Budget",
    "finance.BudgetLine",
    # Zweckbindungen vor Buchungen und Zuwendungen (beide verweisen darauf)
    "finance.Earmark",
    # Zuschüsse vor Buchungen (Buchungen verweisen darauf)
    "finance.Grant",
    "finance.YearEndItem",
    "finance.Booking",
    "finance.Receipt",
    "finance.YearClosing",
    # Aufgehobene Abschlüsse bleiben als Nachweis (GoBD)
    "finance.ReopenedClosing",
    "finance.DonationSettings",
    "finance.DonationStatement",
    "finance.Donation",
    # Haushalte und Firmen (H1) vor Rechnungen und Mandaten (Verweise darauf)
    "members.Household",
    "members.HouseholdMember",
    "billing.BillingSettings",
    "billing.FeeRate",
    "billing.AgeRate",
    "billing.SizeRate",
    "billing.WorkHourRule",
    "billing.FeeRun",
    "partners.BusinessPartner",
    "partners.PartnerField",
    "partners.PartnerFieldValue",
    "partners.PartnerContact",
    "partners.PartnerAgreement",
    "partners.PartnerDocument",
    "billing.Invoice",
    "billing.InvoiceArtifact",
    "billing.InvoiceHybridArtifact",
    "billing.InvoiceDelivery",
    "incoming.IncomingInvoice",
    "incoming.IncomingValidation",
    "billing.InvoiceLine",
    "billing.Payment",
    "billing.InvoiceAdvance",
    # Quittungen nach Buchung, Beleg (PDF), Rechnung und Zahlung (Gesamtaudit 30.10., B-F01)
    "finance.CashReceipt",
    "billing.DunningLevel",
    "billing.Dunning",
    "billing.Mandate",
    "billing.DebitRun",
    "billing.DebitItem",
    # Zahler und Familienbeitrag (H2/H3)
    "billing.HouseholdPayer",
    "billing.HouseholdFeeRule",
    "finance.BankStatement",
    "finance.BankLine",
    # Rücklagen (Finanzamt-Prüfung C4)
    "finance.Reserve",
    "finance.ReserveMovement",
    # Kassenzählungen/Festberichte mit Original-PDF (Gesamtaudit 01.11., GA-F08)
    "finance.CashCount",
    "statutes.StatuteVersion",
    "statutes.StatutePublication",
    "documents.Folder",
    "documents.Document",
    "documents.DocumentVersion",
    "todos.TodoAttachment",
    "members.HonoraryTitle",
    "members.HonoraryTitleAward",
    # Qualifikationen vor den Helferdiensten (ein Dienst kann eine voraussetzen)
    "qualifications.QualificationType",
    "qualifications.Qualification",
    # Ermäßigung mit Nachweis: Ermäßigungen vor Zuordnungen und Nachweisen (Vermerke)
    "feeproofs.ProofSettings",
    "feeproofs.ProofDiscount",
    "feeproofs.DiscountAssignment",
    "feeproofs.FeeProof",
    # Ansprechpartner von Organisationsmitgliedern (J2)
    "members.ContactPerson",
    "members.BillingAddress",
    "honors.Dignity",
    "honors.Reign",
    "honors.Companion",
    "honors.ReignPhoto",
    # Orte vor der Webseite (Abschnitt „Anfahrt“ verweist darauf)
    "places.Place",
    "events.EventCategory",
    # Fremde Kalender vor den Terminen (Verweis der Kopien); Token und Link kommen nicht mit
    "events.ExternalCalendar",
    "events.Event",
    "events.EventException",
    "events.EventAttachment",
    "events.CalendarPublication",
    "events.EventResponse",
    # Fahrgemeinschaften nach Terminen und Mitgliedschaften
    "events.Ride",
    "events.RidePassenger",
    "events.RideRequest",
    "music.Uniform",
    "music.PerformanceKind",
    "music.Performance",
    "music.EnsembleTemplate",
    "music.EnsembleTemplatePosition",
    "music.Position",
    "music.Assignment",
    "music.PerformanceNotice",
    "music.PerformanceAccount",
    "music.EngagementDocument",
    "music.FeeTemplate",
    "music.MusicianClaim",
    "music.PerformanceExpense",
    "music.PayoutRun",
    "music.PayoutItem",
    "music.PreviousPerformanceInvoice",
    "music.Piece",
    "music.Arrangement",
    "music.ScorePart",
    "music.ScoreDocument",
    "music.ScoreFolder",
    "music.ScoreFolderUnit",
    "music.ScoreFolderItem",
    "music.ProgramEntry",
    "music.Rehearsal",
    "music.RehearsalItem",
    "music.MusicLeader",
    "music.RehearsalProgram",
    "music.RehearsalProgramItem",
    "music.RehearsalInvitation",
    "music.RehearsalResponse",
    "music.ScoreLoan",
    "music.ScoreReturn",
    "materials.MaterialItem",
    "materials.MaterialLoan",
    "materials.MaterialMaintenance",
    "music.Equipment",
    "materials.MaterialEventLink",
    "materials.MaterialTodoLink",
    "materials.MaterialDocumentLink",
    "materials.MaterialPhoto",
    # Anlagenverzeichnis nach Buchungen und Inventar (Verweise auf beide)
    "finance.FixedAsset",
    # Wettbewerbe nach den Terminen (Verweis auf den Termin)
    "competitions.Series",
    "competitions.Trophy",
    "competitions.CertificateTemplate",
    "competitions.Competition",
    "competitions.ShootingProgram",
    "competitions.Scoring",
    "competitions.Starter",
    "competitions.Score",
    "competitions.Hit",
    "competitions.ShootOff",
    "competitions.ShootOffEntry",
    "competitions.Shot",
    "competitions.Prize",
    "competitions.Team",
    "competitions.TeamMember",
    "competitions.Placing",
    "competitions.Award",
    "competitions.AwardGrant",
    # Einwilligung des Vereins und gesammelte Spiegelausschnitte (ohne Namen)
    "competitions.PhotoSampleConsent",
    "competitions.PhotoSample",
    # Meldungen nach den Wettbewerben (Verweise auf Wettbewerb, Mannschaft und Starter)
    "entries.Call",
    "entries.CallBlock",
    "entries.Entry",
    "entries.EntryTeam",
    "entries.EntryPerson",
    "entries.EntryAnswer",
    "entries.EntryVersion",
    # Buchungskalender nach Material, Terminen und Wettbewerben; Belegungen (BookingSlot)
    # werden nach dem Import neu ausgerechnet
    "bookings.Booking",
    "bookings.BookingException",
    # Versammlungen nach den Terminen (jede Versammlung hat ihren Termin)
    "meetings.MeetingKind",
    "meetings.Meeting",
    "meetings.AgendaItem",
    "meetings.Resolution",
    "meetings.Attendance",
    "meetings.MinutesVersion",
    "meetings.Motion",
    # Training nach den Terminen (ein Training kann an einem Termin hängen), Gruppen vor ihren
    # Trainings; Anwesenheit, Leitung und Schießbuch nach ihrem Training
    "training.TrainingGroup",
    "training.GroupMember",
    "training.TrainingSession",
    "training.SessionLeader",
    "training.Attendance",
    "training.ShootingEntry",
    # Punktekarten nach Kategorien, Rechnungen und Buchungen (stehen weiter oben); Stempel nach
    # Karten, Trainings und Anwesenheit
    "training.CardType",
    "training.PunchCard",
    "training.Stamp",
    # Verzehrkonto nach Kategorien, Terminen und Rechnungen (stehen weiter oben)
    "tabs.TabSettings",
    "tabs.TabItem",
    "tabs.TabEntry",
    # Mannschaften nach Abteilungen, Mitgliedern und Trainingsgruppen (stehen weiter oben)
    "teams.Team",
    "teams.TeamMember",
    "teams.TeamTraining",
    "teams.Match",
    "teams.MatchReply",
    "teams.MatchSquad",
    "teams.MatchScorer",
    "teams.MatchChange",
    "teams.MatchVote",
    "teams.AvailabilityPoll",
    "teams.AvailabilityOption",
    "teams.AvailabilityAnswer",
    # Kassenprüfung nach den Versammlungen (Verknüpfung zum Bericht der Kassenprüfer)
    "finance.CashAudit",
    "finance.CashAuditSample",
    "finance.CashAuditAccount",
    # Helferdienste nach den Terminen (ein Plan kann an einem Termin hängen)
    "helpers.HelperPlan",
    "helpers.Duty",
    "helpers.Shift",
    "helpers.ShiftQuota",
    "helpers.ShiftAssignment",
    # Anmeldungen nach Terminen und Rechnungen (eine Anmeldung verweist auf ihre Rechnung)
    "registrations.RegistrationSetup",
    "registrations.PriceOption",
    "registrations.PriceStep",
    "registrations.AddOn",
    "registrations.AddOnChoice",
    "registrations.Question",
    "registrations.Registration",
    "registrations.Participant",
    "registrations.Booking",
    # Material zur Ausgabe vor Ort (Ausgaben selbst bleiben auf der alten Instanz)
    "registrations.Material",
    # Fristenkalender: Pflichten vor ihrem Verlauf
    "obligations.Obligation",
    "obligations.ObligationDone",
    "circulars.CircularTemplate",
    "circulars.Circular",
    "circulars.CircularAttachment",
    "circulars.CircularRecipient",
    # Verteiler nach ihrem Muster-Rundschreiben; Absender (Konten) kommen nicht mit
    "circulars.MailingList",
    # Glückwünsche nach ihren Rundschreiben
    "greetings.GreetingSettings",
    "greetings.GreetingBatch",
    # Datenschutz-Werkzeuge
    "privacy.PrivacySettings",
    "privacy.ProcessingActivity",
    "privacy.DataBreach",
    "website.Website",
    "website.WebsiteImage",
    "website.WebsiteText",
    "website.WebsiteRevision",
    # Galerie (Ralf 05.11.2026): Alben vor ihren Bildern
    "website.GalleryAlbum",
    "website.GalleryItem",
    # Pressespiegel und eigene Dokumente (Ralf 05.11.)
    "website.WebsiteDocument",
    "website.PublicationConsent",
    # Social-Media-Beiträge mit Freigabe/Ausblendung (Audit 31.10. D31-03); Zugangsdaten
    # zu Meta kommen nicht mit (SECRET_FIELDS), der Kanal muss neu verbunden werden
    "website.SocialFeed",
    "website.SocialPost",
    "website.SocialPostImage",
    "website.SocialComment",
    # Frühere Fassungen der Gestaltung und Entwürfe für Beiträge: nach Bildern, Alben und
    # Dokumenten (Verweise darauf werden umgestellt)
    "website.DesignVersion",
    "website.SocialDraft",
    # Eigene Designs (webseite-individueller W5): nur Werte ohne Verweise; Hausstile ohne Einheit
    # gehören der Plattform und bleiben
    "website.OwnDesign",
    # Eigene Beiträge unter „Aktuelles“ (#707): nach Bildern und Untereinheiten
    "website.NewsPost",
    # Änderungs- und Kündigungswünsche aus dem Mitgliederbereich (nach den Mitgliedschaften)
    "portal.ChangeRequest",
    "portal.CancellationRequest",
    # Vorlagen für Export und Import zuletzt: ihre Filter verweisen auf Mitgliedsarten,
    # Untereinheiten, Ehrentitel und Haushalte
    "exchange.ExportTemplate",
    "exchange.ImportTemplate",
)

# Diese Tabellen gehören zu jeder Organisation und zu Abteilungen (Spalte department),
# nicht zum Kassen- und Beitragsbereich: Sie kommen immer mit.
PUBLIC_MODELS = {"statutes.statuteversion", "statutes.statutepublication"}
# Die Dokumentenablage kommt im vollständigen Export und im Export einer Abteilung
# mit, nicht aber im Dachverbands-Export der Vereine.
DEPARTMENT_MODELS = {
    "meetings.meetingkind",
    "meetings.meeting",
    "meetings.agendaitem",
    "meetings.resolution",
    "meetings.minutesversion",
    "helpers.helperplan",
    "helpers.duty",
    "helpers.shift",
    "helpers.shiftquota",
    "bookings.booking",
    "bookings.bookingexception",
    "materials.materialitem",
    "materials.materialeventlink",
    "materials.materialtodolink",
    "materials.materialdocumentlink",
    "materials.materialphoto",
    "materials.materialloan",
    "materials.materialmaintenance",
    "todos.todoseries",
    "documents.folder",
    "documents.document",
    "documents.documentversion",
    "todos.todo",
    "todos.todoattachment",
}
# Mitgliederbezogene Tabellen: kommen mit, wenn die Mitgliedsdaten mitkommen
# (nicht im Export einer Abteilung).
MEMBER_MODELS = {
    "members.honorarytitle",
    "members.honorarytitleaward",
    "qualifications.qualificationtype",
    "qualifications.qualification",
    "feeproofs.discountassignment",
    "feeproofs.feeproof",
    "training.attendance",
    "training.shootingentry",
    "training.groupmember",
    "training.sessionleader",
    "training.punchcard",
    "training.stamp",
    "tabs.tabentry",
    "teams.teammember",
    "teams.matchreply",
    "teams.matchsquad",
    "teams.matchscorer",
    "teams.availabilityanswer",
    "teams.matchvote",
    "events.eventresponse",
    "events.ride",
    "events.ridepassenger",
    "events.riderequest",
    "circulars.circularrecipient",
    "website.publicationconsent",
    "honors.dignity",
    "honors.reign",
    "honors.companion",
    "honors.reignphoto",
    # Wettbewerbe verweisen auf Mitgliedschaften (Starter, Schützen im Stechen)
    "competitions.competition",
    "competitions.scoring",
    "competitions.starter",
    "competitions.score",
    "competitions.hit",
    "competitions.shootoff",
    "competitions.shootoffentry",
    "competitions.shot",
    "competitions.prize",
    "competitions.team",
    "competitions.teammember",
    "competitions.placing",
    "competitions.series",
    "competitions.trophy",
    "competitions.certificatetemplate",
    "competitions.award",
    "competitions.awardgrant",
    # Meldungen nennen Mitglieder (gemeldete Personen, Fassungen mit Angaben je Person)
    "entries.entry",
    "entries.entryteam",
    "entries.entryperson",
    "entries.entryanswer",
    "entries.entryversion",
    # Anwesenheit nennt Mitglieder (Name, Vertretung)
    "meetings.attendance",
    # Anträge nennen das Mitglied, das sie gestellt hat
    "meetings.motion",
    # Einteilungen nennen Mitglieder und Externe mit Telefon
    "helpers.shiftassignment",
    # Anmeldungen nennen Mitglieder, Gäste und ihre Angaben
    "registrations.registration",
    "registrations.participant",
    # Wünsche aus dem Mitgliederbereich nennen das Mitglied und seine Angaben
    "portal.changerequest",
    "portal.cancellationrequest",
}
# Ein Abteilungsimport legt eine neue Untereinheit im bestehenden Verein an. Er darf nur
# die Tabellen schreiben, die auch der Export einer Abteilung enthält, nie Kasse oder
# Beiträge des Vereins (dafür fehlen dem Importierenden ggf. die Rechte).
DEPARTMENT_IMPORT_MODELS = PUBLIC_MODELS | DEPARTMENT_MODELS
# Abteilung in einen Verein (Gesamtaudit 15.11., AZ-05): ohne Satzung, die gehört dem Verein
DEPARTMENT_INTO_CLUB_MODELS = DEPARTMENT_MODELS
# Rechte, die der Abteilungsimport je Bereich der Datei zusätzlich zu „Einstellungen“ verlangt
DEPARTMENT_IMPORT_PERMISSIONS = {
    "meetings": "meetings.edit",
    "helpers": "helpers.edit",
    "bookings": "bookings.edit",
    "materials": "material.edit",
    "todos": "todos.edit",
    "documents": "docs.edit",
}


# Umgezogene Modelle: ältere Exportdateien nennen sie noch mit dem früheren Bereich
MOVED_TABLES = {
    **{
        f"billing.{name}": f"partners.{name}"
        for name in (
            "businesspartner",
            "partnercontact",
            "partnerfield",
            "partnerfieldvalue",
            "partneragreement",
            "partnerdocument",
        )
    },
    **{
        f"billing.{name}": f"incoming.{name}"
        for name in ("incominginvoice", "incomingvalidation", "incomingmail", "incomingmailbox")
    },
}


def rename_moved_tables(doc) -> None:
    """In allen ``tables``/``workspace_tables`` der Datei frühere Namen umstellen."""
    if isinstance(doc, list):
        for item in doc:
            rename_moved_tables(item)
        return
    if not isinstance(doc, dict):
        return
    for key, value in list(doc.items()):
        if key in ("tables", "workspace_tables") and isinstance(value, dict):
            for old, new in MOVED_TABLES.items():
                for name in [k for k in value if k.lower() == old]:
                    value[new] = value.pop(name)
        elif isinstance(value, (dict, list)):
            rename_moved_tables(value)


def convert_equipment_loans(doc) -> None:
    """Ältere Dateien: Ausgaben und Wartungen der Musikausstattung werden Ausgaben und
    Wartungen des Materials (Prüfung der Modularisierung 08.12.2026, F4). Der Musiker wird zur
    Mitgliedschaft, ein Gastmusiker zum Namen; Größe und nächste Wartung kommen ans Material."""
    if isinstance(doc, list):
        for entry in doc:
            convert_equipment_loans(entry)
        return
    if not isinstance(doc, dict):
        return
    for key, value in list(doc.items()):
        if key in ("tables", "workspace_tables") and isinstance(value, dict):
            _convert_equipment_tables(value)
        elif isinstance(value, (dict, list)):
            convert_equipment_loans(value)


def _convert_equipment_tables(tables: dict) -> None:
    def take(name):
        for key in [k for k in tables if k.lower() == name]:
            return tables.pop(key) or []
        return []

    loans, maintenance = take("music.equipmentloan"), take("music.equipmentmaintenance")
    equipment = {
        row.get("id"): row
        for key, rows in tables.items()
        if key.lower() == "music.equipment"
        for row in rows or []
        if isinstance(row, dict)
    }
    if not equipment:
        return
    items = {
        row.get("id"): row
        for key, rows in tables.items()
        if key.lower() == "materials.materialitem"
        for row in rows or []
        if isinstance(row, dict)
    }
    musicians = {
        row.get("id"): row
        for key, rows in tables.items()
        if key.lower() == "music.musician"
        for row in rows or []
        if isinstance(row, dict)
    }
    for row in equipment.values():
        item = items.get(row.get("item"))
        size, due = row.pop("size", ""), row.pop("maintenance_due", None)
        if item is not None:
            item.setdefault("size", size or "")
            item.setdefault("maintenance_due", due)
    new_loans, new_maintenance = [], []
    for row in loans:
        piece = equipment.get(row.get("equipment"))
        item = items.get(piece.get("item")) if piece else None
        if not isinstance(row, dict) or item is None:
            continue
        musician = musicians.get(row.get("musician")) or {}
        member = musician.get("membership")
        new_loans.append(
            {
                **{k: v for k, v in row.items() if k not in ("equipment", "musician")},
                "item": item["id"],
                "department": item.get("department"),
                "member": member,
                "borrower_name": "" if member else (musician.get("name") or ""),
            }
        )
    for row in maintenance:
        piece = equipment.get(row.get("equipment"))
        item = items.get(piece.get("item")) if piece else None
        if not isinstance(row, dict) or item is None:
            continue
        new_maintenance.append(
            {
                **{k: v for k, v in row.items() if k != "equipment"},
                "item": item["id"],
                "department": item.get("department"),
            }
        )
    if new_loans:
        tables.setdefault("materials.MaterialLoan", []).extend(new_loans)
    if new_maintenance:
        tables.setdefault("materials.MaterialMaintenance", []).extend(new_maintenance)


def department_field(model):
    """Spalte ``department`` (Verweis auf eine Abteilung) eines Modells oder None."""
    for f in model._meta.concrete_fields:
        if (
            f.name == "department"
            and f.is_relation
            and label(f.related_model) == "organizations.department"
        ):
            return f
    return None


# Zeilen, deren Verweis auf diese Spalte in der Datei fehlt, fallen beim Import weg
# (z. B. Ehrungen des Dachverbands an Personen, deren Daten nicht exportiert wurden).
DROP_IF_MISSING = {
    "bookings.booking": "item",
    "bookings.bookingexception": "booking",
    "materials.materialeventlink": "item",
    "materials.materialtodolink": "todo",
    "materials.materialdocumentlink": "document",
    "materials.materialphoto": "item",
    "materials.materialloan": "item",
    "materials.materialmaintenance": "item",
    "todos.todoattachment": "todo",
    "members.honorarytitleaward": "person",
    "qualifications.qualification": "person",
    "feeproofs.discountassignment": "membership",
    "feeproofs.feeproof": "membership",
    "training.attendance": "membership",
    "training.shootingentry": "membership",
    "training.groupmember": "membership",
    "training.sessionleader": "membership",
    "events.eventresponse": "membership",
    # Empfänger in anderen Vereinen (Rundschreiben des Dachverbands) kommen nicht mit
    "circulars.circularrecipient": "club",
    # Bild nicht in der Datei (Export ohne Dateien): fällt aus dem Album
    "website.galleryitem": "image",
    "portal.changerequest": "membership",
    "portal.cancellationrequest": "membership",
}


def _new_statute_key():

    return StatutePublication.new_key()


# Werte, die beim Import neu entstehen müssen (z. B. eindeutige öffentliche Schlüssel)
def _new_folder_key():

    return Folder.new_key()


def _new_social_key():

    return SocialPostImage.new_key()


def _new_calendar_key():

    return CalendarPublication.new_key()


def _new_website_key():

    return Website.new_key()


def _new_photo_key():

    return ReignPhoto.new_key()


def _new_registration_key():
    import secrets

    return secrets.token_urlsafe(12)


FRESH_VALUES = {
    "statutes.statutepublication": {"public_key": _new_statute_key},
    "documents.folder": {"public_key": _new_folder_key},
    "events.calendarpublication": {"public_key": _new_calendar_key},
    # Eine übernommene Webseite startet in der Wartung; Domains und Vorschau-Links
    # kommen nicht mit, die Auswahl der Untereinheiten verweist auf alte Nummern.
    "honors.reignphoto": {"key": _new_photo_key},
    "website.website": {
        "public_key": _new_website_key,
        "state": lambda: "maintenance",
        "unit_ids": list,
        "units_mode": lambda: "all",
    },
    "website.socialpostimage": {"key": _new_social_key},
    # Öffentliches Anmeldeformular: neuer Link; Links „Anmeldung ansehen“ der alten Instanz
    # gelten am Ziel nicht (anderer Signaturschlüssel)
    "registrations.registrationsetup": {"public_key": _new_registration_key},
    "registrations.registration": {"access_nonce": str},
}

# Nie exportiert: Zugangsdaten und Anmeldezustand (Social-Media-Kanäle)
SECRET_FIELDS = {
    "todos.todoseries": {"owner", "source_series", "shares", "documents"},
    # Zugriffsrechte werden am Ziel ausdrücklich neu vergeben, keine fremden Kontonummern.
    "todos.todo": {
        "origin",
        "remote_origin",
        "remote_mode",
        "owner",
        "done_by",
        "shared",
        "per_unit",
        "distributed",
        "central_attachment_ids",
    },
    # Herkunft aus dem Rechnungspostfach (#374) bleibt auf der alten Instanz
    "incoming.incominginvoice": {"mail"},
    # Freigaben gelten nur für die lokale Kopplung, nie für importierte Nummern.
    "competitions.starter": {"result_coupling"},
    "events.externalcalendar": {
        "token",
        "secret",
        "last_error",
        "last_sync_at",
        "last_successful_sync_at",
    },
    "website.socialfeed": {
        "sync_job_id",
        "sync_requested_at",
        "app_secret",
        "access_token",
        "token_expires_at",
        "token_refreshed_at",
        "pending_pages",
        "oauth_state",
        "oauth_started_at",
        "oauth_user",
        "connected_at",
        "status",
        "last_error",
        "last_sync_at",
        "warned_at",
        "comments_granted",
    },
    # Konten kommen nicht mit; die Namen stehen bei aufgehobenen Abschlüssen in eigenen Feldern
    "finance.reopenedclosing": {"reopened_by"},
    # Bankzugänge werden am Ziel neu eingerichtet; der nächste Abruf dort beginnt von vorn
    "finance.account": {"bank_access", "bank_fetched_until"},
    "website.designversion": {"published_by"},
    "portal.changerequest": {"user", "decided_by"},
    "portal.cancellationrequest": {"user", "decided_by"},
    # Einchecken per QR-Code gilt nur auf der alten Instanz; Bestätigt-von bleibt als Name
    "training.trainingsession": {"checkin_open", "checkin_key"},
    "training.shootingentry": {"confirmed_by"},
}

# Zeitpunkte, die der Import sonst neu setzen würde (``auto_now_add``/``auto_now``), die aber
# etwas belegen: Eingang einer Kündigung, Aufhebung eines Abschlusses, Einwilligung.
KEEP_DATES = {
    "finance.reopenedclosing": ("reopened_at",),
    "portal.changerequest": ("created_at",),
    "portal.cancellationrequest": ("created_at",),
    "competitions.photosampleconsent": ("changed_at",),
    "competitions.photosample": ("created_on",),
    "website.socialdraft": ("created_at",),
}

SKIP = {
    "id",
    "organization",
    "created_by",
    "uploaded_by",
    "closed_by",
    "deleted_by",
    "recorded_by",
    "created_at",
    "updated_at",
}

# Ziele von Fremdschlüsseln, die aus dem übrigen Export kommen
CORE_TARGETS = {
    "organizations.organization": "organization",
    "organizations.department": "department",
    "members.membership": "membership",
    "members.membertype": "member_type",
    "members.person": "person",
}


# Erlaubte Dateiarten je Tabelle (am Inhalt erkannt, wie beim normalen Hochladen)
FILE_TYPES = {
    "materials.materialphoto": {"image/jpeg"},
    "finance.receipt": {
        "application/pdf",
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/heic",
    },
    "statutes.statuteversion": {"application/pdf"},
    "finance.donationstatement": {"application/pdf"},
    "billing.invoice": {"application/pdf"},
    "events.eventattachment": {"application/pdf", "image/jpeg", "image/png"},
    "circulars.circularattachment": {"application/pdf"},
    "website.websiteimage": {"image/jpeg", "image/png"},
    "website.websitedocument": {"application/pdf", "image/jpeg", "image/png"},
    "website.socialpostimage": {"image/jpeg", "image/png", "image/webp"},
    "honors.reignphoto": {"image/jpeg", "image/png"},
    "finance.cashcount": {"application/pdf"},
}

# Versammlungsdaten ohne eigene Spalte für die Untereinheit
MEETING_CHILDREN = ("meetings.agendaitem", "meetings.resolution", "meetings.minutesversion")
HELPER_CHILDREN = {
    "helpers.duty": "plan__department",
    "helpers.shift": "duty__plan__department",
    "helpers.shiftquota": "shift__duty__plan__department",
}
# Dateien mit gespeicherter Prüfsumme: Inhalt muss unverändert sein
FILE_HASHES = {
    "finance.cashcount": "pdf_sha256",
    "finance.bankstatement": "source_sha256",
    "meetings.minutesversion": "sha256",
}


def check_file(name: str, obj, content: bytes, path: str, field_name: str = "") -> None:
    """Datei aus dem Import prüfen; die Dateiart kommt aus dem Inhalt, nicht aus der Datei."""
    from django.core.exceptions import ValidationError

    if name in {
        "billing.invoiceartifact",
        "incoming.incominginvoice",
        "incoming.incomingvalidation",
        "billing.invoicehybridartifact",
    }:
        import hashlib
        from xml.etree.ElementTree import ParseError

        from defusedxml import ElementTree
        from defusedxml.common import DefusedXmlException

        if len(content) > 15 * 1024 * 1024:
            raise ValidationError(gettext("Die Datei ist größer als 15 MB."))
        hash_field = {
            "original": "sha256",
            "xml": "sha256" if name == "billing.invoiceartifact" else "",
            "cancellation_xml": "cancellation_sha256",
        }.get(field_name)
        if name == "billing.invoicehybridartifact":
            hash_field = {"pdf": "sha256", "xml": "xml_sha256"}.get(field_name)
        if hash_field and hashlib.sha256(content).hexdigest() != getattr(obj, hash_field):
            raise ValidationError(gettext("Die Prüfsumme des Rechnungsoriginals stimmt nicht."))
        if name == "billing.invoicehybridartifact" and field_name == "pdf":
            if sniff(content) != "application/pdf":
                raise ValidationError(gettext("Die Datei ist keine PDF-Datei."))
            return
        # Ungültige Eingänge bleiben absichtlich als unveränderte, private Originale
        # erhalten. Reports und ausgegebene Rechnungen müssen sich sicher lesen lassen.
        if name == "incoming.incominginvoice" and field_name in {"original", "xml"}:
            return
        try:
            ElementTree.fromstring(content, forbid_dtd=True)
        except (ParseError, DefusedXmlException, ValueError, LookupError) as exc:
            raise ValidationError(gettext("Die Datei ist kein gültiges XML.")) from exc
        return
    if name == "finance.receipt" and getattr(obj, "content_type", "") in {
        "text/xml",
        "application/xml",
    }:
        from finance.einvoice import EInvoiceError, parse_xml

        try:
            parse_xml(content)
        except EInvoiceError as exc:
            raise ValidationError(str(exc)) from exc
        return

    if name in {"documents.documentversion", "todos.todoattachment"}:
        from documents import notation
        from documents.services import ALLOWED_TYPES

        fname = getattr(obj, "name", "") or path
        ext = fname.rsplit(".", 1)[-1].lower() if "." in fname else ""
        if name == "documents.documentversion" and ext in notation.NOTATION_TYPES:
            ctype, magic = notation.NOTATION_TYPES[ext]
            if magic and not content.startswith(magic):
                raise ValidationError(
                    gettext("Datei „{fname}“: Inhalt und Dateiendung passen nicht.").format(
                        fname=fname
                    )
                )
            try:
                notation.check(content, ctype)
            except ValidationError as exc:
                raise ValidationError(
                    gettext("Datei „{fname}“: Die Notendatei lässt sich nicht lesen.").format(
                        fname=fname
                    )
                ) from exc
            obj.content_type = ctype
            return
        if ext not in ALLOWED_TYPES:
            raise ValidationError(
                gettext("Datei „{fname}“: Diese Dateiart ist nicht erlaubt.").format(fname=fname)
            )
        ctype, magic = ALLOWED_TYPES[ext]
        if magic is None:
            if b"\x00" in content[:4096]:
                raise ValidationError(
                    gettext("Datei „{fname}“ ist keine Textdatei.").format(fname=fname)
                )
        elif not content.startswith(magic):
            raise ValidationError(
                gettext("Datei „{fname}“: Inhalt und Dateiendung passen nicht.").format(fname=fname)
            )
        obj.content_type = ctype
        if name == "todos.todoattachment":
            from documents.models import MAX_DOCUMENT_BYTES
            from documents.services import check_budget

            if len(content) > MAX_DOCUMENT_BYTES:
                raise ValidationError(gettext("Die Datei ist größer als 20 MB."))
            check_budget(obj.organization, len(content))
            obj.size = len(content)
            obj.kind = "file"
            obj.document_id = None
        return
    hash_field = FILE_HASHES.get(name)
    if hash_field and getattr(obj, hash_field, ""):
        import hashlib

        if hashlib.sha256(content).hexdigest() != getattr(obj, hash_field):
            raise ValidationError(
                gettext("Datei „{path}“ passt nicht zu ihrer Prüfsumme.").format(path=path)
            )
    if name == "finance.bankstatement":
        # Original eines Kontoauszugs (CAMT als XML oder ZIP), Gesamtaudit 01.11., GA-F09
        from finance import camt

        try:
            camt.parse(content)
        except camt.CamtError as exc:
            raise ValidationError(
                gettext("Datei „{path}“ ist kein lesbarer Kontoauszug.").format(path=path)
            ) from exc
        return
    allowed = FILE_TYPES.get(name)
    if allowed is None:
        raise ValidationError(
            gettext("Datei „{path}“ wird hier nicht übernommen.").format(path=path)
        )
    ctype = sniff(content)
    if ctype not in allowed:
        raise ValidationError(
            gettext("Datei „{path}“: Diese Dateiart ist nicht erlaubt.").format(path=path)
        )
    if hasattr(obj, "content_type"):
        obj.content_type = ctype


def fix_json_ids(name: str, obj, ids: IdMap) -> None:
    """Kennungen in JSON-Feldern auf die neuen Zeilen umstellen (GA-F08)."""
    if name == "finance.cashcount":
        obj.booking_ids = [
            new for old in obj.booking_ids or [] if (new := ids.get("finance.booking", old))
        ]
        lines = []
        for line in obj.lines or []:
            line = dict(line)
            line["category"] = ids.get("finance.category", line.get("category"))
            lines.append(line)
        obj.lines = lines
    if name == "meetings.meetingkind":
        obj.voter_types = [
            new for old in obj.voter_types or [] if (new := ids.get("member_type", old))
        ]
    if name == "website.socialdraft":
        # Bilder sind Nummern aus der Bilderverwaltung der Webseite
        obj.images = [
            new
            for old in (obj.images if isinstance(obj.images, list) else [])
            if isinstance(old, int) and (new := ids.get("website.websiteimage", old))
        ]
    if name == "website.newspost":
        # Bilder und Vorschaubilder der Videos sind Nummern aus der Bilderverwaltung
        def image(old):
            return ids.get("website.websiteimage", old) if isinstance(old, int) else None

        for field in ("images", "published_images"):
            value = getattr(obj, field)
            setattr(
                obj,
                field,
                [new for old in (value if isinstance(value, list) else []) if (new := image(old))],
            )
        for field in ("videos", "published_videos"):
            value = getattr(obj, field)
            setattr(
                obj,
                field,
                [
                    {**v, "image": image(v.get("image"))}
                    for v in (value if isinstance(value, list) else [])
                    if isinstance(v, dict)
                ],
            )
    if name == "website.designversion":
        obj.data = remap_design(obj.data, ids)
    if name == "exchange.exporttemplate":
        obj.filters = _remap_values(obj.filters, EXPORT_FILTER_TARGETS, ids)
    if name == "exchange.importtemplate":
        mapping = obj.value_mapping if isinstance(obj.value_mapping, dict) else {}
        obj.value_mapping = {
            target: _remap_values(values, dict.fromkeys(values, table), ids)
            if (table := IMPORT_VALUE_TARGETS.get(target)) and isinstance(values, dict)
            else values
            for target, values in mapping.items()
        }


# Filter gespeicherter Exportvorlagen, die Nummern tragen (members.listing.filter_members)
EXPORT_FILTER_TARGETS = {
    "art": "member_type",
    "abteilung": "department",
    "ehrentitel": "members.honorarytitle",
    "haushalt": "members.household",
}
# Wertzuordnung gespeicherter Importvorlagen: Ziel → Tabelle der zugeordneten Nummern
IMPORT_VALUE_TARGETS = {
    "member_type": "member_type",
    "departments": "department",
    "board_role": "role",
}


def _remap_values(values, targets: dict, ids: IdMap) -> dict:
    """Nummern in einem Wörterbuch umstellen; was am Ziel fehlt, fällt weg. Werte, die keine
    Nummer sind (z. B. „mit“/„ohne“), bleiben."""
    if not isinstance(values, dict):
        return {}
    result = {}
    for key, value in values.items():
        table = targets.get(key)
        if table is None or not str(value).isdigit():
            result[key] = value
            continue
        new = ids.get(table, int(value))
        if new is not None:
            result[key] = str(new) if isinstance(value, str) else new
    return result


def _binary(value) -> bytes:
    """Binärspalte aus der Datei (Base64); Unlesbares wird leer."""
    try:
        return base64.b64decode(value, validate=True) if isinstance(value, str) else b""
    except (binascii.Error, ValueError):
        return b""


def _is_jpeg(content) -> bool:

    return bool(content) and sniff(bytes(content)) == "image/jpeg"


def fix_mailing_list(obj) -> None:
    """Adressen von Verteilern sind auf der ganzen Instanz eindeutig. Ist eine am Ziel schon
    vergeben oder ungültig, bekommt der Verteiler eine freie und bleibt aus, bis jemand
    die Adresse geprüft hat."""
    from rest_framework import serializers

    def free(value) -> str | None:
        try:
            return inbound.clean_local_part(value) if isinstance(value, str) else None
        except serializers.ValidationError:
            return None

    wanted = free(obj.local_part)
    if wanted is None:
        base = inbound.plain_local(obj.local_part if isinstance(obj.local_part, str) else "")
        if not inbound.LOCAL_RE.match(base) or ".." in base or base in inbound.RESERVED:
            base = "verteiler"
        base = base[: LOCAL_PART_MAX - 4].rstrip("._-") or "verteiler"
        wanted = next((c for n in range(2, 1000) if (c := free(f"{base}-{n}"))), None)
        if wanted is None:
            raise ValidationError(
                gettext("Für den Verteiler „{name}“ ist keine Adresse frei.").format(name=obj.name)
            )
        obj.is_active = False
    obj.local_part = wanted
    aliases = []
    for value in obj.aliases if isinstance(obj.aliases, list) else []:
        local = free(value)
        if local and local != wanted and local not in aliases:
            aliases.append(local)
    obj.aliases = aliases[: inbound.MAX_ALIASES]


def _menu_key(ids: IdMap):
    """Menüpunkte verweisen mit ``dignity:<Nummer>`` auf Würden und mit
    ``membertype:<Nummer>`` auf Mitgliedsarten: neue Nummern, sonst None."""
    targets = {"dignity": "honors.dignity", "membertype": "member_type"}

    def remap(key):
        prefix = key.split(":", 1)[0] if isinstance(key, str) else None
        if prefix not in targets:
            return key
        try:
            new = ids.get(targets[prefix], key.split(":", 1)[1])
        except ValueError:
            return None
        return f"{prefix}:{new}" if new is not None else None

    return remap


def _remap_menu(menu, remap) -> list:
    return [
        {
            **node,
            "key": remap(node.get("key")),
            "children": [
                {**c, "key": remap(c.get("key"))}
                for c in node.get("children") or []
                if isinstance(c, dict) and remap(c.get("key")) is not None
            ],
        }
        for node in menu
        if isinstance(node, dict) and remap(node.get("key")) is not None
    ]


def remap_design(data, ids: IdMap) -> dict:
    """Frühere Fassung der Gestaltung: Bilder, Abschnitte und Menü auf neue Nummern."""

    if not isinstance(data, dict):
        return {}
    data = dict(data)
    remap = _menu_key(ids)

    for key in ("header_image", "header_image_narrow"):
        if key in data:
            # eine Nummer oder seit #480 eine Liste
            new = (ids.get("website.websiteimage", old) for old in header_ids(data[key]))
            data[key] = header_value([n for n in new if n is not None])
    if "home_sections" in data:
        data["home_sections"] = remap_sections(data["home_sections"], ids.get)
    if isinstance(data.get("menu"), list):
        data["menu"] = _remap_menu(data["menu"], remap)
    if isinstance(data.get("block_names"), dict):
        data["block_names"] = {
            remap(k): v for k, v in data["block_names"].items() if remap(k) is not None
        }
    if data.get("menu_button"):
        data["menu_button"] = remap(data["menu_button"]) or ""
    if isinstance(data.get("menu_places"), dict):
        data["menu_places"] = {
            remap(k): v for k, v in data["menu_places"].items() if remap(k) is not None
        }
    return data


def fix_website_keys(name: str, obj, ids: IdMap) -> None:
    """Bilder der Webseite behalten ihre Kennung (Texte verweisen mit ``bild:<key>``
    darauf). Ist sie hier schon vergeben, bekommt das Bild eine neue, und die Texte
    werden angepasst."""

    renamed = ids.maps.setdefault("website.imagekey", {})
    if name == "website.websitedocument":
        if not obj.key or WebsiteDocument.objects.filter(key=obj.key).exists():
            obj.key = WebsiteDocument.new_key()
    elif name == "website.websiteimage":
        if not obj.key or WebsiteImage.objects.filter(key=obj.key).exists():
            new = WebsiteImage.new_key()
            if obj.key:
                renamed[obj.key] = new
            obj.key = new
    elif name == "website.website":
        remap = _menu_key(ids)
        if isinstance(obj.blocks, dict):
            obj.blocks = {remap(k): v for k, v in obj.blocks.items() if remap(k) is not None}
        if isinstance(obj.menu, list):
            obj.menu = _remap_menu(obj.menu, remap)
        if isinstance(obj.block_names, dict):
            obj.block_names = {
                remap(k): v for k, v in obj.block_names.items() if remap(k) is not None
            }
        # Hervorgehobener Menüpunkt (z. B. eine Textseite) zeigt auf die neue Nummer
        if getattr(obj, "menu_button", ""):
            obj.menu_button = remap(obj.menu_button) or ""
        # Platz im Fuß (Webseite #75): Textseiten und Links mit neuer Nummer
        if isinstance(getattr(obj, "menu_places", None), dict):
            obj.menu_places = {
                remap(k): v for k, v in obj.menu_places.items() if remap(k) is not None
            }
        # Ziel der Hinweisleiste (G6): Menüpunkt oder Termin mit neuer Nummer
        target = getattr(obj, "notice_target", None)
        if isinstance(target, dict) and "page" in target:
            page = remap(target["page"])
            obj.notice_target = {"page": page} if page else {}
        elif isinstance(target, dict) and "event" in target:
            try:
                new = ids.get("events.event", target["event"])
            except (TypeError, ValueError):
                new = None
            obj.notice_target = {"event": new} if new is not None else {}
        # Entwurf der Gestaltung verweist auf Bildnummern des alten Servers: nicht übernehmen
        obj.draft = {}
        # Abschnitte der Startseite: Bilder kommen erst nach der Webseite, ihre Verweise
        # fallen weg (der Abschnitt bleibt und lässt sich neu bestücken)
        from website.home import remap as remap_sections

        obj.home_sections = remap_sections(obj.home_sections, ids.get)
    elif name == "website.newspost":
        # Bilder im Text eigener Beiträge (#707) mit ``bild:<key>``
        for old, new in renamed.items():
            for field in ("body", "published_body"):
                setattr(obj, field, getattr(obj, field).replace(f"bild:{old}", f"bild:{new}"))
    elif name in ("website.websitetext", "website.websiterevision"):
        # Abschnitte (G3/G4) verweisen mit Nummern auf Bilder, Alben, Termine und Rollen
        from website.home import remap as remap_sections

        for field in ("sections", "published_sections"):
            if isinstance(getattr(obj, field, None), list):
                setattr(obj, field, remap_sections(getattr(obj, field), ids.get))
        for old, new in renamed.items():
            for field in ("body", "published_body"):
                if hasattr(obj, field):
                    setattr(obj, field, getattr(obj, field).replace(f"bild:{old}", f"bild:{new}"))
        # Bilderkarussell verweist mit Nummern auf die Bilder: auf die neuen umstellen
        for field in ("gallery", "published_gallery"):
            if isinstance(getattr(obj, field, None), list):
                mapped = [ids.get("website.websiteimage", pk) for pk in getattr(obj, field)]
                setattr(obj, field, [pk for pk in mapped if pk is not None])
        # Zeitleiste der Chronik: Bildnummern ebenso umstellen
        for field in ("timeline", "published_timeline"):
            entries = getattr(obj, field, None)
            if isinstance(entries, list):
                setattr(
                    obj,
                    field,
                    [
                        with_images(
                            e,
                            [
                                pk
                                for pk in (
                                    ids.get("website.websiteimage", i) for i in entry_images(e)
                                )
                                if pk is not None
                            ],
                        )
                        if isinstance(e, dict)
                        else e
                        for e in entries
                    ],
                )


def check_cash_receipts(tables: dict, warn) -> None:
    """Ältere Exporte enthalten keine Quittungen: darauf hinweisen (Gesamtaudit 30.10.)."""
    if not isinstance(tables, dict) or tables.get("finance.cashreceipt"):
        return
    quittung = [
        b
        for b in tables.get("finance.booking") or []
        if isinstance(b, dict) and b.get("reference") == "Quittung"
    ]
    if quittung:
        warn(
            f"Die Datei enthält {len(quittung)} Buchung(en) aus Quittungen, aber keine "
            "Quittungen (älterer Export). Unterschriften und Stornomöglichkeit fehlen danach; "
            "die Buchungen sind nicht gegen Änderungen gesperrt."
        )


def label(model) -> str:
    return model._meta.label_lower


def module_models() -> list[type[models.Model]]:
    result = []
    for name in MODULE_MODELS:
        app_label, model_name = name.split(".")
        if not apps.is_installed(app_label):
            continue
        try:
            result.append(apps.get_model(app_label, model_name))
        except LookupError:
            continue
    return result


def _plain(value):
    if isinstance(value, Decimal):
        return str(value)
    if isinstance(value, datetime.date | datetime.datetime):
        return value.isoformat()
    return value


def row_fields(model) -> list:
    """Spalten, die mitkommen: alles außer Protokollfeldern und Geheimem."""
    name = label(model)
    leave = (SKIP - set(KEEP_DATES.get(name, ()))) | SECRET_FIELDS.get(name, set())
    return [f for f in model._meta.concrete_fields if f.name not in leave]


def dump_rows(model, org, packer, department=None) -> list[dict]:
    rows = []
    fields = row_fields(model)
    qs = model.objects.filter(organization=org)
    if model._meta.app_label == "materials":
        from materials.exports import rows as material_rows

        qs = material_rows(model, org, department)
    if model._meta.app_label == "bookings":
        from materials.exports import rows as material_rows
        from materials.models import MaterialItem

        items = material_rows(MaterialItem, org, department)
        qs = qs.filter(
            **{"item__in" if label(model) == "bookings.booking" else "booking__item__in": items}
        )
    if label(model) == "todos.todo":
        from todos.exports import shared_rows

        qs = shared_rows(org, department)
    elif label(model) == "todos.todoseries":
        from todos.exports import series_rows

        qs = series_rows(org, department)
    elif label(model) == "todos.todoattachment":
        from todos.exports import attachment_rows

        qs = attachment_rows(org, department)
    if department is not None and label(model) in MEETING_CHILDREN:
        qs = qs.filter(meeting__department=department)
    elif department is not None and label(model) in HELPER_CHILDREN:
        qs = qs.filter(**{HELPER_CHILDREN[label(model)]: department})
    elif department is not None and label(model) != "bookings.bookingexception":
        # Ausfälle hängen an der Buchung; die ist oben schon auf die Abteilung begrenzt
        qs = qs.filter(department=department)
    templates = {}
    if label(model) == "todos.todoseries":
        from todos.exports import shared_rows

        for task in (
            shared_rows(org, department)
            .only("series_id", "sequence_no", "title", "description", "due_time", "timezone")
            .order_by("sequence_no", "pk")
        ):
            templates[task.series_id] = task
    for obj in qs.order_by("pk"):
        row = {"id": obj.pk}
        for f in fields:
            if label(model) == "todos.todoseries" and f.name in {
                "title",
                "description",
                "due_time",
                "timezone",
            }:
                row[f.name] = _plain(getattr(templates[obj.pk], f.name))
            elif f.is_relation:
                row[f.name] = getattr(obj, f.attname)
            elif isinstance(f, models.FileField):
                row[f.name] = packer.add(getattr(obj, f.name), label(model).replace(".", "-"))
            elif isinstance(f, models.BinaryField):
                row[f.name] = base64.b64encode(bytes(getattr(obj, f.attname) or b"")).decode()
            else:
                row[f.name] = _plain(getattr(obj, f.attname))
        if label(model) == "materials.materialitem":
            from materials.exports import redact_member

            redact_member(row, obj)
        if label(model) == "materials.materialloan":
            from materials.exports import redact_loan_member

            redact_loan_member(row, obj)
        if label(model) == "todos.todoattachment" and obj.kind == "document":
            from todos.attachments import document_for
            from todos.exports import export_scope

            if (
                document_for(
                    obj, export_scope(org, obj.department if obj.department_id else department)
                )
                is None
            ):
                row["document"] = None
        rows.append(row)
    return rows


def dump_tables(
    org, packer, *, everything=True, department=None, members=True
) -> dict[str, list[dict]]:
    """Alle Modultabellen (``everything``) oder nur die immer enthaltenen.

    Mit ``department`` nur die Zeilen dieser Abteilung (Export einer Abteilung).
    ``members``: mitgliederbezogene Tabellen (Ehrungen) mitnehmen.
    """
    tables = {}
    for model in module_models():
        name = label(model)
        if name in MEMBER_MODELS:
            if department is not None or not members:
                continue
        elif department is not None:
            if name not in PUBLIC_MODELS and name not in DEPARTMENT_MODELS:
                continue
        elif not everything and name not in PUBLIC_MODELS:
            continue
        rows = dump_rows(model, org, packer, department)
        if rows:
            tables[label(model)] = rows
    return tables


class IdMap:
    """Nummern der Quelle → neue Nummern, je Tabelle."""

    def __init__(self):
        self.maps: dict[str, dict[int, int]] = {}

    def set(self, table: str, old, new: int) -> None:
        if old is not None:
            self.maps.setdefault(table, {})[int(old)] = new

    def get(self, table: str, old):
        if old is None:
            return None
        return self.maps.get(table, {}).get(int(old))


def target_key(field) -> str:
    target = label(field.related_model)
    return CORE_TARGETS.get(target, target)


# Fachfrage 12 (Audit 31.10.): bewusst nicht mitgenommen, im Umzugsbericht genannt
NOT_INCLUDED = [
    "Zurückgehaltene Nachrichten des Kontaktformulars",
    "Online-Mitgliedsanträge und Einstellungen des Online-Antrags (neu einrichten)",
    "Vorlagen für Rundschreiben",
    "Änderungsprotokoll (bleibt auf der alten Instanz)",
    "Zugangsdaten für Instagram/Facebook (neu verbinden)",
    "Anmeldung an der Nextcloud (neu eintragen, neues Geheimnis)",
    "Benutzerkonten und Passwörter",
    "Online-Abstimmungen in Versammlungen (das Ergebnis steht im Beschluss)",
]


def check_tables(
    tables: dict,
    known: dict[str, set],
    errors: list,
    where: str,
    allowed: set | None = None,
    per_class: dict | None = None,
    require_department: bool = False,
) -> int:
    """Prüft Tabellen und Verweise. ``known`` = Nummern je Ziel, die die Datei enthält.

    ``allowed``: nur diese Tabellen dürfen vorkommen (z. B. beim Abteilungsimport).
    ``require_department``: Jede Zeile mit Abteilungsspalte muss zu einer Abteilung der Datei
    gehören (Abteilungsimport, Gesamtaudit 15.11., AZ-05); sonst landete sie beim Verein.
    """
    count = 0
    models_by_label = {label(m): m for m in module_models()}
    if not isinstance(tables, dict):
        errors.append(
            gettext("{where}: Die Tabellen in der Datei sind ungültig.").format(where=where)
        )
        return 0
    for name in list(tables):
        if name in models_by_label and allowed is not None and name not in allowed:
            errors.append(
                gettext(
                    "{where}: Tabelle „{name}“ darf bei diesem Import nicht übernommen werden."
                ).format(where=where, name=name)
            )
    for name, rows in tables.items():
        model = models_by_label.get(name)
        if model is None:
            errors.append(
                gettext("{where}: Tabelle „{name}“ ist hier unbekannt.").format(
                    where=where, name=name
                )
            )
            continue
        if allowed is not None and name not in allowed:
            continue
        ids = known.setdefault(name, set())
        for row in rows:
            if isinstance(row, dict) and "id" in row:
                ids.add(row["id"])
    for name, rows in tables.items():
        model = models_by_label.get(name)
        if model is None or (allowed is not None and name not in allowed):
            continue
        relations = [
            f
            for f in model._meta.concrete_fields
            if f.is_relation and f.name not in SKIP and label(f.related_model) != "accounts.user"
        ]
        if per_class is not None and rows:
            key = str(model._meta.verbose_name_plural)
            per_class[key] = per_class.get(key, 0) + len(rows)
        dept_field = department_field(model) if require_department else None
        for row in rows:
            count += 1
            if dept_field is not None and (
                not isinstance(row, dict)
                or row.get("department") not in known.get("department", set())
            ):
                errors.append(
                    gettext(
                        "{where}: {x1} {x2} gehört zu keiner Abteilung der Datei und kann nicht "
                        "übernommen werden."
                    ).format(where=where, x1=model._meta.verbose_name, x2=(row or {}).get("id"))
                )
                continue
            try:
                validate_url_data(model, row)
            except ValidationError as exc:
                errors.append(
                    gettext("{where}: {name} {x2}: {x3}").format(
                        where=where, name=name, x2=row.get("id"), x3="; ".join(exc.messages)
                    )
                )
            for f in relations:
                value = row.get(f.name)
                if value is None:
                    continue
                if value not in known.get(target_key(f), set()):
                    if f.null or DROP_IF_MISSING.get(name) == f.name:
                        continue  # Verweis fällt weg (z. B. Mitglied nicht in der Datei)
                    errors.append(
                        gettext(
                            "{where}: {x1} {x2} verweist auf „{x3}“ {value}, das in der Datei "
                            "fehlt."
                        ).format(
                            where=where,
                            x1=model._meta.verbose_name,
                            x2=row.get("id"),
                            x3=f.verbose_name,
                            value=value,
                        )
                    )
    return count


def load_tables(
    tables: dict, org, ids: IdMap, files, user=None, allowed=None, departments=None
) -> int:
    """Legt die Zeilen in der Reihenfolge von ``MODULE_MODELS`` an.

    ``allowed``: nur diese Tabellen anlegen; andere in der Datei brechen den Import ab.
    ``departments``: neue Abteilungen (IDs); jede Zeile mit Abteilungsspalte muss zu einer
    davon gehören (Abteilungsimport, Gesamtaudit 15.11., AZ-05).
    """
    from django.core.files.base import ContentFile

    count = 0
    if allowed is not None:
        extra = sorted(set(tables or {}) - set(allowed))
        if extra:
            raise ValidationError(
                gettext("Tabelle „{x}“ darf hier nicht importiert werden.").format(x=extra[0])
            )
    for model in module_models():
        name = label(model)
        rows = (tables or {}).get(name) or []
        fields = row_fields(model)
        keep_dates = KEEP_DATES.get(name, ())
        drop_key = DROP_IF_MISSING.get(name)
        if name == "website.galleryalbum":
            # Oberalben zuerst, damit Unteralben ihr Oberalbum finden
            rows = sorted(rows, key=lambda r: isinstance(r, dict) and r.get("parent") is not None)
        if name == "places.place":
            # Gebäude vor ihren Räumen (Verweis auf die eigene Tabelle)
            rows = sorted(rows, key=lambda r: isinstance(r, dict) and r.get("parent") is not None)
        if name == "meetings.attendance":
            # Vertretene nach ihren Vertretern (Verweis auf die eigene Tabelle)
            rows = sorted(
                rows, key=lambda r: isinstance(r, dict) and r.get("represented_by") is not None
            )
        if name == "materials.materialitem":
            # Infrastruktur vor Material, Gebäude vor ihren Bereichen (Verweise auf sich selbst)
            rows = sorted(
                rows,
                key=lambda r: (
                    isinstance(r, dict) and r.get("kind", "material") != "facility",
                    isinstance(r, dict) and r.get("location_kind") == "facility",
                ),
            )
        for row in rows:
            if drop_key:
                field = model._meta.get_field(drop_key)
                if ids.get(target_key(field), row.get(drop_key)) is None:
                    continue
            obj = model(organization=org)
            pending_files = []
            for f in fields:
                if f.name not in row:
                    continue
                value = row[f.name]
                if f.is_relation:
                    if label(f.related_model) == "accounts.user":
                        continue
                    setattr(obj, f.attname, ids.get(target_key(f), value))
                elif isinstance(f, models.FileField):
                    if value:
                        pending_files.append((f.name, value))
                elif isinstance(f, models.BinaryField):
                    setattr(obj, f.attname, _binary(value))
                else:
                    setattr(obj, f.attname, f.to_python(value))
            if (
                departments is not None
                and department_field(model) is not None
                and obj.department_id not in departments
            ):
                raise ValidationError(gettext("Eine Zeile gehört zu keiner Abteilung der Datei."))
            for field_name, make in FRESH_VALUES.get(name, {}).items():
                setattr(obj, field_name, make())
            fix_website_keys(name, obj, ids)
            fix_json_ids(name, obj, ids)
            if name == "circulars.mailinglist":
                fix_mailing_list(obj)
            if name == "competitions.photosample" and not _is_jpeg(obj.image):
                continue  # kein Bild: Ausschnitt fällt weg
            if name.startswith("materials."):
                if name == "materials.materialitem":
                    if obj.location_kind == "member" and not obj.member_id:
                        obj.location_kind = "unknown"
                    if obj.location_kind != "member":
                        obj.member_id = None
                    if obj.location_kind == "facility" and not obj.facility_id:
                        obj.location_kind = "unknown"
                    if obj.location_kind != "facility":
                        obj.facility_id = None
                elif not getattr(obj, "item_id", None):
                    continue
            if hasattr(obj, "created_by_id") and user is not None:
                obj.created_by_id = user.pk
            if name == "todos.todo":
                # Übernahme erhält Inhalt, aber keine Freigaben der Quelle.
                obj.owner_id = user.pk if user is not None else None
                obj.shared = False
                if obj.local_note:
                    obj.description = (
                        f"{obj.description}\n\n{gettext('Lokale Notiz')}:\n{obj.local_note}".strip()
                    )
                    obj.local_note = ""
            if name == "todos.todoseries":
                obj.owner_id = user.pk if user is not None else None
                obj.active = False
                obj.kind = "sequence"
            for field_name, path in pending_files:
                content = files.read(path)
                if content is not None:
                    check_file(name, obj, content, path, field_name)
                    getattr(obj, field_name).save(
                        path.rsplit("/", 1)[-1].split("-", 1)[-1], ContentFile(content), save=False
                    )
            if (
                name in {"todos.todoattachment", "events.eventattachment"}
                and obj.kind == "document"
            ):
                # Verweis auf die Ablage: ohne mitgekommenes Dokument entfällt er
                obj.file = ""
                if not obj.document_id:
                    continue
            elif any(f.name == "file" for f in fields) and not getattr(obj, "file", True):
                continue  # Beleg ohne Datei (Export ohne Dateien) wird nicht angelegt
            validate_urls(obj)
            obj.save()
            dates = {
                d: model._meta.get_field(d).to_python(row[d]) for d in keep_dates if row.get(d)
            }
            if dates:
                # an ``auto_now_add`` vorbei: der Zeitpunkt der Quelle bleibt
                model.objects.filter(pk=obj.pk).update(**dates)
            ids.set(name, row.get("id"), obj.pk)
            count += 1
    if (tables or {}).get("bookings.booking"):
        from bookings.models import Booking
        from bookings.services import rebuild

        # Belegungen werden nicht übertragen, sondern neu ausgerechnet
        for booking in Booking.objects.filter(
            pk__in=ids.maps.get("bookings.booking", {}).values()
        ).select_related("item"):
            rebuild(booking, strict=False)
    return count
