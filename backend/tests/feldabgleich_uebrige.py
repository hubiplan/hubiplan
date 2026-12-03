"""Letzte Bereiche des Feldabgleichs (tests/feldabgleich.py): Name → (Typ, Antworten).

Wie ``feldabgleich_rest``: Alle Bereiche lesen den Demoverein, gefüllt wie für die Apps.
Was darüber hinaus fehlt, legt ``feldabgleich_uebrige_fuelle`` an.
"""

from __future__ import annotations

from . import feldabgleich as fa
from . import feldabgleich_uebrige_fuelle as fuelle
from .feldabgleich_rest import _als, _lesen


def webseite() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, access, hole = _lesen("website/")
    fuelle.webseite(client, club)
    texte = hole("texts/")
    bilder = hole("images/")
    alben = hole("albums/")
    return {
        "webseite": ("WebsiteData", [hole()]),
        "designpakete": ("DesignPackage[]", [hole("design-packages/")]),
        "einwilligungen": (
            "ConsentList",
            [hole(f"/api/orgs/{club.pk}/members/{access.membership_id}/publication/")],
        ),
        "chronik": ("ChronicleState", [hole(f"/api/orgs/{club.pk}/chronicle/")]),
        "texte": ("WebsiteTextList", [texte]),
        "text": (
            "WebsiteText",
            fa._auswahl([hole(f"texts/{t['id']}/") for t in texte.get("texts", [])[:10]]),
        ),
        "bilder": ("WebsiteImage[]", [bilder]),
        "bild": (
            "WebsiteImageDetail",
            fa._auswahl([hole(f"images/{b['id']}/") for b in bilder[:5]]),
        ),
        "alben": ("GalleryListing", [alben]),
        "album": (
            "GalleryAlbum",
            fa._auswahl([hole(f"albums/{a['id']}/") for a in alben.get("albums", [])[:5]]),
        ),
        "zurueckgehalten": ("HeldMessage[]", [hole("held/")]),
        "social_entwuerfe": ("SocialDraftList", [hole("social/drafts/")]),
        "social_kanaele": ("SocialFeedList", [hole("social/")]),
        "social_beitraege": ("SocialPost[]", [hole("social/posts/")]),
        "dokumente": ("WebsiteDocument[]", [hole("documents/")]),
        "neuigkeiten": ("NewsList", [hole("news/")]),
    }


def anmeldungen() -> dict[str, tuple[str, list]]:
    club, client, mitglied, access, hole = _lesen("events/")
    termin = fuelle.anmeldungen(client, mitglied, club, access)
    basis = f"/api/orgs/{club.pk}/events/{termin}/registration/"
    return {
        "vorstand": ("BoardRegistrations", [hole(basis)]),
        "einchecken": ("CheckInList", [hole(f"{basis}checkin/")]),
        "scanlinks": ("ScanLinks", [hole(f"{basis}scan-links/")]),
        "material": ("MaterialBoard", [hole(f"{basis}materials/")]),
        "mitglied": (
            "MemberRegistrations",
            [_als(mitglied, f"/api/portal/{access.pk}/events/{termin}/registration/")],
        ),
    }


def spenden() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, access, hole = _lesen("finance/")
    jahr = fuelle.spenden(client, club, access.membership_id)
    return {
        "zwecke": ("Earmark[]", [hole("earmarks/")]),
        "einstellungen": ("DonationSettings", [hole("donation-settings/")]),
        "vereinfacht": ("SimplifiedText", [hole("donation-settings/simplified/")]),
        "liste": ("Page<Donation>", [hole(f"donations/?jahr={jahr}")]),
        "jahre": ("Years", [hole("donations/years/")]),
        "pruefungen": ("DonationCheckData", [hole(f"donations/checks/?jahr={jahr}")]),
        "bescheinigungsjahre": ("Years", [hole("donation-statements/years/")]),
        "jahresende": ("YearEndPreview", [hole(f"donations/year-end/?jahr={jahr}")]),
        "bescheinigungen": ("Page<DonationStatement>", [hole(f"donation-statements/?jahr={jahr}")]),
    }


def geschaeftspartner() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, access, hole = _lesen("billing/")
    partner = fuelle.geschaeftspartner(client, club, access)
    felder = hole("partner-fields/")
    return {
        "felder": ("FieldDefinition[]", [felder]),
        "feldnutzung": (
            "FieldUsage",
            fa._auswahl([hole(f"partner-fields/{f['id']}/usage/") for f in felder]),
        ),
        "werte": ("MemberField[]", [hole(f"partners/{partner}/fields/")]),
        "liste": ("BusinessPartner[]", [hole("partners/")]),
        "partner": ("BusinessPartner", [hole(f"partners/{partner}/")]),
        "vereinbarungen": ("PartnerAgreement[]", [hole(f"partners/{partner}/agreements/")]),
        "logos": ("PartnerLogo[]", [hole("partner-logos/")]),
        "dokumente": ("PartnerDocument[]", [hole(f"partners/{partner}/documents/")]),
        "serienbrief": ("MailingRow[]", [hole("partners/mailing/")]),
        "umsatz": ("Turnover", [hole(f"partners/{partner}/turnover/")]),
        "vorschlaege": ("Suggestion[]", [hole("partners/suggestions/")]),
    }


def bank() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("finance/")
    fuelle.bank(client, club)
    return {
        "auszuege": ("Page<BankStatement>", [hole("bank-statements/?page_size=50")]),
        "zeilen": ("Page<BankLine>", [hole("bank-lines/")]),
        "zugaenge": ("BankAccessList", [hole("bank-access/")]),
    }


def erechnungen() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, access, hole = _lesen()
    rechnung = fuelle.erechnungen(client, club, access)
    return {
        "partner": ("Partner[]", [hole("billing/partners/")]),
        "liste": ("Page<InvoiceRow>", [hole("billing/electronic/?page=1")]),
        "rechnung": ("CommercialInvoice", [hole(f"billing/electronic/{rechnung}/")]),
        "zustellung": ("DeliveryOverview", [hole(f"billing/electronic/{rechnung}/delivery/")]),
        "eingang": ("Page<IncomingInvoice>", [hole("finance/incoming/?page=1")]),
        "postfach": ("IncomingMailbox", [hole("finance/incoming/mailbox/")]),
        "mails": ("IncomingMail[]", [hole("finance/incoming/mails/")]),
    }


def austausch() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen()
    fuelle.austausch(client, club)
    return {
        "spalten": ("ExportColumns", [hole("export-columns/")]),
        "exportvorlagen": ("ExportTemplate[]", [hole("export-templates/")]),
        "importziele": ("ImportTarget[]", [hole("import-targets/")]),
        "importe": ("ImportJob[]", [hole("imports/")]),
        "importvorlagen": ("ImportTemplate[]", [hole("import-templates/")]),
    }


def beitragsnachweise() -> dict[str, tuple[str, list]]:
    club, client, mitglied, access, hole = _lesen("fee-proofs/")
    fuelle.beitragsnachweise(client, club)
    pk = access.membership_id
    return {
        "ermaessigungen": ("ProofDiscount[]", [hole("discounts/")]),
        "einstellungen": ("ProofSettings", [hole("settings/")]),
        "liste": ("FeeProof[]", [hole("?status=open"), hole("?status=all")]),
        "ueberblick": ("Overview", [hole("overview/")]),
        "veraltet": ("StaleList", [hole("overview/?stand=zwei-jahre")]),
        "zuordnungen": ("Assignment[]", [hole(f"/api/orgs/{club.pk}/members/{pk}/fee-discounts/")]),
        "akte": ("MemberProofs", [hole(f"/api/orgs/{club.pk}/members/{pk}/fee-proofs/")]),
        "eigene": ("MemberProofs", [_als(mitglied, f"/api/portal/{access.pk}/fee-proofs/")]),
    }


def impressum() -> dict[str, tuple[str, list]]:
    club, _client, _mitglied, _access, hole = _lesen("imprint/")
    return {
        "verein": ("ImprintState", [hole()]),
        "oeffentlich": ("PublicImprint", [hole("/api/public/imprint/")]),
    }


def briefbogen() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {
        "verein": ("LetterheadState", [hole("letterhead/")]),
        "eigene": ("MyLetterheads", [hole("/api/me/letterheads/")]),
    }


def module() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {
        "gruppen": ("ModuleGroup[]", [hole("/api/modules/")]),
        "vorlagen": ("ModuleTemplate[]", [hole("/api/modules/templates/")]),
        "verein": ("OrgModules", [hole("modules/")]),
    }


def konto() -> dict[str, tuple[str, list]]:
    _club, _client, mitglied, _access, hole = _lesen()
    return {
        "konto": ("AccountData", [hole("/api/me/account/"), _als(mitglied, "/api/me/account/")]),
    }


def sitzung() -> dict[str, tuple[str, list]]:
    _club, _client, mitglied, _access, hole = _lesen()
    return {
        "sitzung": ("SessionInfo", [hole("/api/me/session/"), _als(mitglied, "/api/me/session/")])
    }


def sprache() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {
        "eigene": ("LanguageState", [hole("/api/me/language/")]),
        "oeffentlich": ("LanguageState", [hole("/api/public/languages/")]),
    }


def lernen() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {"lernen": ("LearningData", [hole("/api/me/learning/")])}


def ki_verbindungen() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {"verbindungen": ("McpConnections", [hole("/api/me/mcp/")])}


def aemter() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {"liste": ("Office[]", [hole("offices/")])}


def konten() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {"liste": ("Account[]", [hole("accounts/")])}


def qualifikationen() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, access, hole = _lesen()
    fuelle.qualifikationen(client, club, access)
    fuelle.qualifikationen_dauer(client, club)
    return {
        "arten": ("QualificationType[]", [hole("qualification-types/")]),
        "mitglied": ("Qualification[]", [hole(f"members/{access.membership_id}/qualifications/")]),
        "liste": ("QualificationRow[]", [hole("qualifications/")]),
    }


def statistik() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {
        "mitglieder": ("MemberStats", [hole("members/statistics/")]),
        "finanzen": ("FinanceStats", [hole("finance/statistics/")]),
    }


def fotos() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, access, hole = _lesen()
    fuelle.fotos(client, club, access)
    return {"links": ("UploadLink[]", [hole(f"members/{access.membership_id}/photo-links/")])}


def datenuebernahme() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("datatransfer/")
    fuelle.datenuebernahme(client, club)
    return {
        "exporte": ("TransferJob[]", [hole("exports/")]),
        "importe": ("TransferJob[]", [hole("imports/")]),
    }


def geraete() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {"geraete": ("AppDevice[]", [hole("/api/app/v1/devices/")])}


def verbund() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen("peering/")
    return {
        "ueberblick": ("PeeringOverview", [hole()]),
        "ausgruendungen": ("SpinOffs", [hole("spin-offs/")]),
        "sso_konto": ("SsoAccount", [hole("/api/peering/sso/account/")]),
    }


def nextcloud() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen()
    fuelle.nextcloud(client, club)
    return {
        "clients": ("NextcloudClient[]", [hole("nextcloud/")]),
        "dateien": ("NextcloudFilesStatus", [hole("nextcloud-dateien/")]),
    }


def meldeergebnisse() -> dict[str, tuple[str, list]]:
    from . import feldabgleich_weitere_fuelle

    club, client, _mitglied, _access, hole = _lesen("entries/")
    feldabgleich_weitere_fuelle.meldungen(client, club)
    basis = f"/api/orgs/{club.pk}/entries/calls/"
    antworten = [client.get(f"{basis}{c['id']}/entry/results/") for c in hole("calls/")]
    return {
        "ergebnisse": (
            "EntryResults",
            fa._auswahl([a.json() for a in antworten if a.status_code == 200]),
        ),
    }


def anmeldung() -> dict[str, tuple[str, list]]:
    _club, _client, mitglied, _access, hole = _lesen()
    return {
        "sitzung": (
            "AuthBody",
            [
                hole("/_allauth/browser/v1/auth/session"),
                _als(mitglied, "/_allauth/browser/v1/auth/session"),
            ],
        ),
        "passkeys": ("PasskeyList", [hole("/api/me/passkeys/")]),
    }



def rueckmeldelink() -> dict[str, tuple[str, list]]:
    """Rückmeldeseite hinter dem Link aus der Mail (ohne Anmeldung)."""
    from django.test import Client

    club, client, _mitglied, access, _hole = _lesen()
    voll, abgesagt = fuelle.rueckmeldelink(client, club, access)
    gast = Client()
    return {
        "rueckmeldung": (
            "PublicRsvp",
            [_als(gast, f"/api/public/rsvp/{voll}/"), _als(gast, f"/api/public/rsvp/{abgesagt}/")],
        ),
    }


def sicherheit() -> dict[str, tuple[str, list]]:
    """Plattform › Sicherheit: Meldungen über Verstöße gegen die Inhaltsregeln und Köder."""
    from django.test import override_settings

    club, client, _mitglied, _access, _hole = _lesen()
    with override_settings(INBOUND_DOMAINS=["verteiler.example"]):
        plattform = fuelle.sicherheit()
        koeder = _als(plattform, "/api/platform/decoys/")["decoys"][0]
        # Abruf der Nummer des Köders in einem Verein löst aus
        assert client.get(f"/api/orgs/{club.pk}/members/{koeder['id']}/").status_code == 404
        return {
            "meldungen": ("CspState", [_als(plattform, "/api/platform/csp-reports/")]),
            "koeder": ("DecoyState", [_als(plattform, "/api/platform/decoys/")]),
        }

BEREICHE = {
    "webseite": ("../../api/website.ts", webseite),
    "anmeldungen": ("../../api/registrations.ts", anmeldungen),
    "spenden": ("../../api/donations.ts", spenden),
    "geschaeftspartner": ("../../api/partners.ts", geschaeftspartner),
    "bank": ("../../api/bank.ts", bank),
    "erechnungen": ("../../api/einvoices.ts", erechnungen),
    "austausch": ("../../api/exchange.ts", austausch),
    "beitragsnachweise": ("../../api/feeProofs.ts", beitragsnachweise),
    "impressum": ("../../api/imprint.ts", impressum),
    "briefbogen": ("../../api/letterhead.ts", briefbogen),
    "module": ("../../api/modules.ts", module),
    "konto": ("../../api/account.ts", konto),
    "sitzung": ("../../api/session.ts", sitzung),
    "sprache": ("../../api/language.ts", sprache),
    "lernen": ("../../api/learning.ts", lernen),
    "ki_verbindungen": ("../../api/mcp.ts", ki_verbindungen),
    "aemter": ("../../api/offices.ts", aemter),
    "konten": ("../../api/accounts.ts", konten),
    "qualifikationen": ("../../api/qualifications.ts", qualifikationen),
    "statistik": ("../../api/statistics.ts", statistik),
    "fotos": ("../../api/photos.ts", fotos),
    "datenuebernahme": ("../../api/datatransfer.ts", datenuebernahme),
    "geraete": ("../../api/devices.ts", geraete),
    "verbund": ("../../api/peering.ts", verbund),
    "nextcloud": ("../../api/nextcloud.ts", nextcloud),
    "meldeergebnisse": ("../../api/entryResults.ts", meldeergebnisse),
    "anmeldung": ("../../api/auth.ts", anmeldung),
    "rueckmeldelink": ("../../api/publicRsvp.ts", rueckmeldelink),
    "sicherheit": ("../../api/security.ts", sicherheit),
}

# Felder ohne Beispiel, mit Grund (siehe OHNE_BEISPIEL in tests/feldabgleich.py)
OHNE_BEISPIEL: dict[str, dict[str, str]] = {
    "rueckmeldelink": {},
    "sicherheit": {},
    "webseite": {
        "album[].images[].department": "Bild des Vereins, keiner Untereinheit",
        "album[].images[].department_name": "Bild des Vereins, keiner Untereinheit",
        "album[].images[].taken_at": "Beispielbild ohne Aufnahmedatum",
        "bild[].department": "Bild des Vereins, keiner Untereinheit",
        "bild[].department_name": "Bild des Vereins, keiner Untereinheit",
        "bild[].taken_at": "Beispielbild ohne Aufnahmedatum",
        "bild[].usage[].text": "Bild nur in Album und Beitrag verwendet",
        "bilder[][].department": "Bild des Vereins, keiner Untereinheit",
        "bilder[][].department_name": "Bild des Vereins, keiner Untereinheit",
        "bilder[][].taken_at": "Beispielbild ohne Aufnahmedatum",
        "neuigkeiten[].posts[].department": "Beitrag des Vereins, keiner Untereinheit",
        "neuigkeiten[].posts[].department_name": "Beitrag des Vereins, keiner Untereinheit",
        "neuigkeiten[].posts[].videos": "Beitrag ohne Video",
        "chronik[].text.area_label": "kein Beispiel im Demoverein",
        "chronik[].text.department": "Untereinheit",
        "chronik[].text.department_name": "Untereinheit",
        "chronik[].text.event": "kein Beispiel im Demoverein",
        "chronik[].text.gallery": "kein Beispiel im Demoverein",
        "chronik[].text.image": "kein Bild hochgeladen",
        "chronik[].text.image_data": "kein Bild hochgeladen",
        "chronik[].text.published_at": "kein Beispiel im Demoverein",
        "chronik[].text.revisions": "keine früheren Fassungen",
        "chronik[].text.timeline": "kein Beispiel im Demoverein",
        "designpakete[]": "keine Einträge im Demoverein",
        "dokumente[]": "keine Einträge im Demoverein",
        "einwilligungen[].categories[].history": "kein Beispiel im Demoverein",
        "einwilligungen[].categories[].since": "kein Beispiel im Demoverein",
        "social_beitraege[][].comment_count": "kein Kanal für soziale Medien verbunden",
        "social_beitraege[][].comments": "kein Kanal für soziale Medien verbunden",
        "social_beitraege[][].like_count": "kein Kanal für soziale Medien verbunden",
        "social_entwuerfe[].drafts": "kein Kanal für soziale Medien verbunden",
        "social_kanaele[].feeds[].connected_at": "erst nach späterem Schritt",
        "social_kanaele[].feeds[].department": "Untereinheit",
        "social_kanaele[].feeds[].department_name": "Untereinheit",
        "social_kanaele[].feeds[].last_sync_at": "erst nach späterem Schritt",
        "social_kanaele[].feeds[].pages": "kein Kanal für soziale Medien verbunden",
        "social_kanaele[].feeds[].token_expires_at": "erst nach späterem Schritt",
        "social_kanaele[].feeds[].unit_redirect_uri": "Untereinheit",
        "text[].area_label": "kein Beispiel im Demoverein",
        "text[].department": "Untereinheit",
        "text[].department_name": "Untereinheit",
        "text[].gallery": "kein Beispiel im Demoverein",
        "text[].image": "kein Bild hochgeladen",
        "text[].image_data": "kein Bild hochgeladen",
        "text[].revisions": "keine früheren Fassungen",
        "text[].timeline[].images": "kein Beispiel im Demoverein",
        "texte[].section_options.gradients": "keine Farbverläufe eingerichtet",
        "texte[].section_options.home_choices.documents": "kein Beispiel im Demoverein",
        "texte[].section_options.home_choices.places": "kein Beispiel im Demoverein",
        "texte[].section_options.menu_items[].url": "kein Beispiel im Demoverein",
        "texte[].texts[].area_label": "kein Beispiel im Demoverein",
        "texte[].texts[].department": "Untereinheit",
        "texte[].texts[].department_name": "Untereinheit",
        "texte[].unit_section_options.gradients": "keine Farbverläufe eingerichtet",
        "texte[].unit_section_options.home_choices.documents": "kein Beispiel im Demoverein",
        "texte[].unit_section_options.home_choices.places": "kein Beispiel im Demoverein",
        "texte[].unit_section_options.menu_items[].url": "kein Beispiel im Demoverein",
        "webseite[].gradients": "keine Farbverläufe eingerichtet",
        "webseite[].home_choices.documents": "kein Beispiel im Demoverein",
        "webseite[].home_choices.places": "kein Beispiel im Demoverein",
        "webseite[].style_catalog.locks.newspaper.hero_side": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.newspaper.hero_stage_width": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.newspaper.hero_width": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.newspaper.nav": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.sidebar.header_height": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.sidebar.line": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.sidebar.logo_pos": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.sidebar.nav": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.sidebar.nav_mobile": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.sidebar.sticky": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.stage.hero_name": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.stage.hero_side": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.stage.hero_stage_width": "Stil ohne Sperren",
        "webseite[].style_catalog.locks.stage.hero_width": "Stil ohne Sperren",
        "webseite[].website.design_versions": "keine früheren Fassungen",
        "webseite[].website.home_sections[].days": "kein Beispiel im Demoverein",
        "webseite[].website.menu[].children[].children": "kein Beispiel im Demoverein",
        "webseite[].website.menu_items[].url": "kein Beispiel im Demoverein",
        "webseite[].website.preview_links": "kein Beispiel im Demoverein",
        "webseite[].website.text_versions": "keine früheren Fassungen",
        "webseite[].website.unit_ids": "Untereinheit",
        "zurueckgehalten[]": "keine Einträge im Demoverein",
    },
    "anmeldungen": {
        "einchecken[].participants[].bookings": "keine Buchungen der Veranstaltung",
        "einchecken[].participants[].checked_in_at": "erst nach späterem Schritt",
        "material[].materials": "kein Beispiel im Demoverein",
        "mitglied[].mine[].bookings": "keine Buchungen der Veranstaltung",
        "mitglied[].mine[].cancelled_at": "nichts storniert oder abgesagt",
        "mitglied[].mine[].fee_invoice": "kein Beispiel im Demoverein",
        "mitglied[].mine[].free_cancel_until": "kein Beispiel im Demoverein",
        "mitglied[].mine[].moved_up_at": "erst nach späterem Schritt",
        "mitglied[].mine[].participants[].bookings": "keine Buchungen der Veranstaltung",
        "mitglied[].mine[].participants[].guardians": "kein Minderjähriger",
        "mitglied[].mine[].waitlist_position": "kein Beispiel im Demoverein",
        "mitglied[].offer.prices[].current.remaining": "kein Beispiel im Demoverein",
        "mitglied[].offer.prices[].next.until_date": "kein Beispiel im Demoverein",
        "mitglied[].offer.public_url": "kein Beispiel im Demoverein",
        "scanlinks[].links[].addon_id": "kein Beispiel im Demoverein",
        "scanlinks[].links[].last_used_at": "erst nach späterem Schritt",
        "scanlinks[].links[].material_id": "kein Beispiel im Demoverein",
        "scanlinks[].materials": "kein Beispiel im Demoverein",
        "vorstand[].offer.prices[].current.remaining": "kein Beispiel im Demoverein",
        "vorstand[].offer.prices[].next.until_date": "kein Beispiel im Demoverein",
        "vorstand[].offer.public_url": "kein Beispiel im Demoverein",
        "vorstand[].qualification_kinds": "kein Beispiel im Demoverein",
        "vorstand[].registrations[].bookings": "keine Buchungen der Veranstaltung",
        "vorstand[].registrations[].cancelled_at": "nichts storniert oder abgesagt",
        "vorstand[].registrations[].club_id": "Dachverband",
        "vorstand[].registrations[].confirmation_sent_at": "erst nach späterem Schritt",
        "vorstand[].registrations[].fee_invoice": "kein Beispiel im Demoverein",
        "vorstand[].registrations[].free_cancel_until": "kein Beispiel im Demoverein",
        "vorstand[].registrations[].health_consent_at": "erst nach späterem Schritt",
        "vorstand[].registrations[].moved_up_at": "erst nach späterem Schritt",
        "vorstand[].registrations[].participants[].bookings": "keine Buchungen der Veranstaltung",
        "vorstand[].registrations[].participants[].checked_in_at": "erst nach späterem Schritt",
        "vorstand[].registrations[].participants[].guardians": "kein Minderjähriger",
        "vorstand[].registrations[].payment_confirmed_at": "kein Beispiel im Demoverein",
        "vorstand[].registrations[].waitlist_position": "kein Beispiel im Demoverein",
    },
    "spenden": {
        "bescheinigungen[].next": "nur eine Seite",
        "bescheinigungen[].previous": "nur eine Seite",
        "bescheinigungen[].results[].cancelled_at": "nichts storniert oder abgesagt",
        "bescheinigungen[].results[].membership": "kein Beispiel im Demoverein",
        "einstellungen[].problems": "vollständig eingerichtet",
        "jahresende[].problems": "vollständig eingerichtet",
        "liste[].next": "nur eine Seite",
        "liste[].previous": "nur eine Seite",
        "liste[].results[].booking": "kein Beispiel im Demoverein",
        "liste[].results[].booking_number": "kein Beispiel im Demoverein",
    },
    "geschaeftspartner": {
        "dokumente[]": "keine Einträge im Demoverein",
        "felder[][].subfields": "Feld ohne Unterfelder",
        "liste[][].default_category": "ohne Standardkategorie",
        "liste[][].unit": "Untereinheit",
        "logos[]": "keine Einträge im Demoverein",
        "partner[].default_category": "ohne Standardkategorie",
        "partner[].unit": "Untereinheit",
        "umsatz[].recent": "keine Rechnungen an den Partner",
        "umsatz[].years": "keine Rechnungen an den Partner",
        "vereinbarungen[][].amount": "Vertrag ohne Betrag und Gegenleistung",
        "vereinbarungen[][].benefits": "Vertrag ohne Betrag und Gegenleistung",
        "vereinbarungen[][].category": "Vertrag ohne Betrag und Gegenleistung",
        "vereinbarungen[][].thanked_at": "erst nach späterem Schritt",
        "werte[][].definition.subfields": "Feld ohne Unterfelder",
    },
    "bank": {
        "auszuege[].next": "nur eine Seite",
        "auszuege[].previous": "nur eine Seite",
        "auszuege[].results": "keine Einträge im Demoverein",
        "zeilen[].next": "nur eine Seite",
        "zeilen[].previous": "nur eine Seite",
        "zeilen[].results": "keine Einträge im Demoverein",
        "zugaenge[].accesses": "keine Bankanbindung",
    },
    "erechnungen": {
        "eingang[].next": "nur eine Seite",
        "eingang[].previous": "nur eine Seite",
        "eingang[].results": "keine Einträge im Demoverein",
        "liste[].next": "nur eine Seite",
        "liste[].previous": "nur eine Seite",
        "liste[].results[].club": "Dachverband",
        "liste[].results[].club_name": "Dachverband",
        "liste[].results[].department": "Untereinheit",
        "liste[].results[].department_name": "Untereinheit",
        "liste[].results[].dunned_at": "keine Mahnung",
        "liste[].results[].household": "kein Haushalt",
        "liste[].results[].household_name": "kein Haushalt",
        "liste[].results[].membership": "kein Beispiel im Demoverein",
        "liste[].results[].project": "keine Veranstaltung der Kasse",
        "liste[].results[].project_name": "keine Veranstaltung der Kasse",
        "liste[].results[].run": "kein Rechnungslauf",
        "liste[].results[].run_label": "kein Rechnungslauf",
        "liste[].results[].sent_at": "erst nach späterem Schritt",
        "mails[]": "keine Einträge im Demoverein",
        "partner[][].default_category": "ohne Standardkategorie",
        "partner[][].unit": "Untereinheit",
        "rechnung[].advance_invoices": "kein Beispiel im Demoverein",
        "rechnung[].cancellation_date": "nichts storniert oder abgesagt",
        "rechnung[].cancellation_sent_at": "nichts storniert oder abgesagt",
        "rechnung[].cancelled_at": "nichts storniert oder abgesagt",
        "rechnung[].club": "Dachverband",
        "rechnung[].club_name": "Dachverband",
        "rechnung[].department": "Untereinheit",
        "rechnung[].department_name": "Untereinheit",
        "rechnung[].dunned_at": "keine Mahnung",
        "rechnung[].dunnings": "keine Mahnung",
        "rechnung[].household": "kein Haushalt",
        "rechnung[].household_name": "kein Haushalt",
        "rechnung[].lines[].member_name": "kein Beispiel im Demoverein",
        "rechnung[].lines[].membership": "kein Beispiel im Demoverein",
        "rechnung[].membership": "kein Beispiel im Demoverein",
        "rechnung[].payments": "nicht bezahlt",
        "rechnung[].project": "keine Veranstaltung der Kasse",
        "rechnung[].project_name": "keine Veranstaltung der Kasse",
        "rechnung[].run": "kein Rechnungslauf",
        "rechnung[].run_label": "kein Rechnungslauf",
        "rechnung[].sent_at": "erst nach späterem Schritt",
        "zustellung[].deliveries": "kein Beispiel im Demoverein",
    },
    "austausch": {
        "importe[]": "keine Einträge im Demoverein",
        "importvorlagen[]": "keine Einträge im Demoverein",
    },
    "beitragsnachweise": {
        "akte[].proofs[].reviewed_at": "erst nach späterem Schritt",
        "akte[].proofs[].valid_until": "unbefristet",
        "akte[].states[].proof.reviewed_at": "erst nach späterem Schritt",
        "akte[].states[].proof.valid_until": "unbefristet",
        "eigene[].proofs[].reviewed_at": "erst nach späterem Schritt",
        "eigene[].proofs[].valid_until": "unbefristet",
        "eigene[].states[].proof.reviewed_at": "erst nach späterem Schritt",
        "eigene[].states[].proof.valid_until": "unbefristet",
        "liste[][].reviewed_at": "erst nach späterem Schritt",
        "liste[][].valid_until": "unbefristet",
        "ueberblick[].rows[].proof.reviewed_at": "erst nach späterem Schritt",
        "ueberblick[].rows[].proof.valid_until": "unbefristet",
        "zuordnungen[][].valid_until": "unbefristet",
    },
    "impressum": {
        "oeffentlich[].details.representatives": "kein Beispiel im Demoverein",
        "verein[].missing": "vollständig eingerichtet",
    },
    "briefbogen": {
        "eigene[].choices": "kein Beispiel im Demoverein",
        "eigene[].notices": "kein Beispiel im Demoverein",
        "verein[].letterhead.account": "kein Beispiel im Demoverein",
        "verein[].logo_url": "kein Bild hochgeladen",
        "verein[].proposals": "kein Beispiel im Demoverein",
    },
    "module": {},
    "konto": {
        "konto[].pending_email": "kein Beispiel im Demoverein",
    },
    "sitzung": {},
    "sprache": {},
    "lernen": {
        "lernen[].learning_hidden": "kein Beispiel im Demoverein",
    },
    "ki_verbindungen": {
        "verbindungen[].connections": "keine KI-Verbindung",
    },
    "aemter": {},
    "konten": {},
    "qualifikationen": {
        "liste[][].valid_until": "unbefristet",
        "mitglied[][].valid_until": "unbefristet",
    },
    "statistik": {
        "finanzen[].accounts[].start": "kein Beispiel im Demoverein",
        "mitglieder[].exit_reasons": "kein Beispiel im Demoverein",
    },
    "fotos": {
        "links[][].used_at": "erst nach späterem Schritt",
    },
    "datenuebernahme": {
        "exporte[][].department": "Untereinheit",
        "exporte[][].finished_at": "erst nach späterem Schritt",
        "exporte[][].result_organization": "kein Beispiel im Demoverein",
        "exporte[][].subject": "kein Beispiel im Demoverein",
        "importe[]": "keine Einträge im Demoverein",
    },
    "geraete": {
        "geraete[]": "keine App gekoppelt",
    },
    "verbund": {
        "ausgruendungen[].spin_offs": "braucht eine zweite Instanz im Verbund",
        "sso_konto[].accounts": "braucht eine zweite Instanz im Verbund",
        "sso_konto[].linkable": "braucht eine zweite Instanz im Verbund",
        "sso_konto[].links": "braucht eine zweite Instanz im Verbund",
        "ueberblick[].couplings": "braucht eine zweite Instanz im Verbund",
        "ueberblick[].instance": "braucht eine zweite Instanz im Verbund",
    },
    "meldeergebnisse": {},
    "anmeldung": {
        "passkeys[].passkeys": "kein Passkey eingerichtet",
        "sitzung[].data.methods": "im Test ohne Anmeldeschritt angemeldet",
    },
    "nextcloud": {
        "clients[][].blocked_usernames": "keine Zeile auf einem Dienstkonto",
        "clients[][].calendar_synced_at": "erfundene Nextcloud, nie abgeglichen",
        "clients[][].groups_synced_at": "erfundene Nextcloud, nie abgeglichen",
        "clients[][].last_used_at": "keine Anmeldung über die Nextcloud",
        "clients[][].synced_at": "erfundene Nextcloud, nie abgeglichen",
    },
}
