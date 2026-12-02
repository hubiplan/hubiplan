"""Übrige Bereiche des Feldabgleichs (tests/feldabgleich.py): Name → (Typ, Antworten).

Wie ``feldabgleich_weitere``: Alle Bereiche lesen den Demoverein, gefüllt wie für die Apps.
Was darüber hinaus fehlt, legt ``feldabgleich_rest_fuelle`` an.
"""

from __future__ import annotations

import datetime

from django.utils import timezone

from . import feldabgleich as fa
from . import feldabgleich_rest_fuelle as fuelle


def _lesen(bereich: str = ""):
    club, client, mitglied, access = fa._mit_mitglied()

    def hole(pfad: str = ""):
        if pfad.startswith("/"):
            antwort = client.get(pfad)
            assert antwort.status_code == 200, f"{pfad}: {antwort.status_code}"
            return antwort.json()
        return fa._hole(client, club, f"{bereich}{pfad}")

    return club, client, mitglied, access, hole


def _als(client, pfad: str):
    antwort = client.get(pfad)
    assert antwort.status_code == 200, f"{pfad}: {antwort.status_code}"
    return antwort.json()


def _zeitraum(tage_zurueck: int = 0, tage_vor: int = 365) -> str:
    heute = timezone.localdate()
    von = (heute - datetime.timedelta(days=tage_zurueck)).isoformat()
    bis = (heute + datetime.timedelta(days=tage_vor)).isoformat()
    return f"von={von}&bis={bis}"


def zugaenge() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen()
    fuelle.zugaenge(client, club)
    return {"liste": ("ApiAccessList", [hole("api-accesses/")])}


def darstellung() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {"darstellung": ("AppearanceData", [hole("/api/me/appearance/")])}


def ausweise() -> dict[str, tuple[str, list]]:
    club, client, mitglied, access, hole = _lesen()
    fuelle.ausweise(client, club, access)
    andere = [m["id"] for m in hole("members/?page_size=5")["results"]]
    andere = [pk for pk in andere if pk != access.membership_id][:3]
    return {
        "akte": (
            "CardInfo",
            fa._auswahl([hole(f"members/{pk}/card/") for pk in [access.membership_id, *andere]]),
        ),
        "eigener": ("CardInfo", [_als(mitglied, f"/api/portal/{access.pk}/card/")]),
    }


def urkunden() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("competitions/")
    fuelle.urkunden(client, club)
    return {"vorlagen": ("CertificateTemplate[]", [hole("certificate-templates/")])}


def datenschutz() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen("privacy/")
    fuelle.datenschutz(client, club)
    return {
        "ueberblick": ("PrivacyOverview", [hole()]),
        "vorfaelle": ("BreachList", [hole("breaches/")]),
    }


def felder() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, access, hole = _lesen()
    fuelle.felder(client, club, access)
    liste = hole("fields/")
    return {
        "liste": ("FieldDefinition[]", [liste]),
        "nutzung": ("FieldUsage", fa._auswahl([hole(f"fields/{f['id']}/usage/") for f in liste])),
        "werte": ("MemberField[]", [hole(f"members/{access.membership_id}/fields/")]),
        "jubilaeen": ("JubileeList", [hole(f"jubilees/?{_zeitraum()}")]),
        "einheiten": ("UnitJubileeList", [hole(f"unit-jubilees/?{_zeitraum(0, 3650)}")]),
        "geburtstage": ("BirthdayList", [hole(f"birthdays/?{_zeitraum(0, 60)}")]),
    }


def hilfe() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, _access, hole = _lesen()
    fuelle.hilfe(client, club)
    return {
        "verein": ("OrgHelp", [hole("help/")]),
        "erledigt": ("HelpDone", [hole("/api/me/help/")]),
    }


def dienstplaene() -> dict[str, tuple[str, list]]:
    club, client, mitglied, access, hole = _lesen("helpers/")
    fuelle.dienstplaene(client, club)
    liste = hole()
    jahr = timezone.localdate().year
    return {
        "liste": ("HelperPlan[]", [liste]),
        "plan": ("HelperPlan", fa._auswahl([hole(f"{p['id']}/") for p in liste])),
        "termine": ("PlanEvent[]", [hole("events/")]),
        "mitglieder": ("PickedMember[]", [hole("members/?suche=er")]),
        "einheiten": ("HelperChoice[]", [hole("units/")]),
        "befaehigungen": ("HelperChoice[]", [hole("qualifications/")]),
        "geleistet": ("DoneList", [hole(f"done/?jahr={jahr}")]),
        "eigene": ("PortalHelpers", [_als(mitglied, f"/api/portal/{access.pk}/helpers/")]),
    }


def startaktionen() -> dict[str, tuple[str, list]]:
    _club, _client, _mitglied, _access, hole = _lesen()
    return {"aktionen": ("HomeActionsData", [hole("/api/me/home-actions/")])}


def kacheln() -> dict[str, tuple[str, list]]:
    _club, _client, mitglied, access, hole = _lesen()
    return {
        "verein": ("HomeTilesData", [hole("home-tiles/")]),
        "mitglied": ("HomeTilesData", [_als(mitglied, f"/api/portal/{access.pk}/home-tiles/")]),
    }


def haushalte() -> dict[str, tuple[str, list]]:
    club, client, _mitglied, access, hole = _lesen()
    fuelle.haushalte(client, club, access)
    liste = hole("households/")
    return {
        "liste": ("Household[]", [liste]),
        "haushalt": ("Household", fa._auswahl([hole(f"households/{h['id']}/") for h in liste])),
        "vorschlaege": ("HouseholdSuggestions", [hole("households/suggestions/")]),
        "zahler": (
            "HouseholdPayerData",
            fa._auswahl([hole(f"billing/households/{h['id']}/payer/") for h in liste]),
        ),
        "regeln": ("HouseholdFeeRule[]", [hole("billing/household-fee-rules/")]),
    }


def wettbewerbe() -> dict[str, tuple[str, list]]:
    from . import feldabgleich_weitere_fuelle

    club, client, mitglied, access, hole = _lesen("competitions/")
    # fremder Wettbewerb aus einer abgegebenen Meldung: nur er hat Mannschaften
    feldabgleich_weitere_fuelle.meldungen(client, club)
    liste = hole()
    ids = [w["id"] for w in liste]
    vogel = [w["id"] for w in liste if w.get("form") == "vogel"]
    fremd = [w["id"] for w in liste if not w.get("own")]
    je = lambda pfad, nummern=ids: fa._auswahl(  # noqa: E731
        [hole(f"{pk}/{pfad}") for pk in nummern]
    )
    return {
        "liste": ("Competition[]", [liste]),
        "wettbewerb": ("CompetitionDetail", je("")),
        "termine": ("CompetitionCandidates", [hole("event-candidates/")]),
        "scheiben": ("TargetCatalog", [hole("targets/")]),
        "fotoproben": ("PhotoSamples", [hole("photo-samples/")]),
        "starter": ("Starter[]", je("starters/")),
        "gaeste": ("GuestAdult[]", je("guests-adult/")),
        "mitglieder": ("MemberChoice[]", je("members/")),
        "stand": ("Standings", je("standings/")),
        "stechen": ("ShootOff[]", je("shootoffs/")),
        "vogel": ("BirdState", je("bird/", vogel)),
        "mannschaften": ("Team[]", je("teams/", fremd)),
        "standzugang": ("StandAccessInfo[]", je("stand-access/")),
    }


def wettbewerbsgeschichte() -> dict[str, tuple[str, list]]:
    club, client, mitglied, access, hole = _lesen("competitions/")
    ids = [w["id"] for w in hole()]
    reihen = hole("series/")
    return {
        "auszeichnungen": ("Award[]", fa._auswahl([hole(f"{pk}/awards/") for pk in ids])),
        "reihen": ("Series[]", [reihen]),
        "archiv": ("SeriesArchive", fa._auswahl([hole(f"series/{r['id']}/") for r in reihen])),
        "pokale": ("Trophy[]", [hole("trophies/")]),
        "titel": ("Grant[]", [hole("grants/")]),
        "mitglied": ("MemberHistory", [hole(f"member/{access.membership_id}/")]),
        "eigene": ("PortalHistory", [_als(mitglied, f"/api/portal/{access.pk}/results/")]),
    }


def wettbewerbsstatistik() -> dict[str, tuple[str, list]]:
    club, client, mitglied, access, hole = _lesen("competitions/")
    return {
        "verein": ("CompetitionStatisticsData", [hole("statistics/")]),
        "mitglied": (
            "CompetitionStatisticsData",
            [hole(f"member/{access.membership_id}/statistics/")],
        ),
        "eigene": (
            "CompetitionStatisticsData",
            [_als(mitglied, f"/api/portal/{access.pk}/competition-statistics/")],
        ),
    }


def einheit() -> dict[str, tuple[str, list]]:
    club, client, mitglied, access, hole = _lesen()
    return {
        "ansicht": ("RolePreviewState", [hole("ansicht/")]),
        "meine": ("OrgSummary[]", [hole("/api/me/organizations/")]),
        "rechte": ("CatalogModule[]", [hole(f"/api/permissions/?org_type=club&org={club.pk}")]),
        "einheit": ("OrgDetail", [_als(client, f"/api/orgs/{club.pk}/")]),
        "mitgliedschaft": ("MemberSettings", [hole("member-settings/")]),
        "farben": ("ThemeSettings", [hole("theme/")]),
        "untereinheiten": ("Department[]", [hole("departments/")]),
        "auswahl": ("DepartmentChoice[]", [hole("department-choices/")]),
        "netzwerke": ("SocialLink[]", [hole("social-links/")]),
        "rollen": ("Role[]", [hole("roles/")]),
        "zuweisungen": ("Assignment[]", [hole("assignments/")]),
        "offen": ("OpenTaskList", [hole("open-tasks/")]),
        "menue": ("MenuLayoutState", [hole("menu-layout/")]),
        "einrichtung": ("SetupStatusList", [hole("setup-status/")]),
        "protokoll": ("AuditPage", [hole("audit/")]),
        "kette": ("AuditChain", [hole("audit/kette/")]),
    }


def mitgliederbereich() -> dict[str, tuple[str, list]]:
    from members.models import DepartmentRoleHolder

    club, client, mitglied, access, hole = _lesen()
    # Der Major (Prüfmitglied) verwaltet seine Untereinheit (app_pruefmitglied)
    amt = DepartmentRoleHolder.objects.select_related("role").get(
        membership_id=access.membership_id, role__name="Major"
    )
    d = f"/api/depts/{amt.role.department_id}/"
    zeilen = _als(mitglied, f"{d}members/?page=1")
    return {
        "kontexte": ("Contexts", [_als(mitglied, "/api/me/contexts/")]),
        "untereinheit": ("Page<MemberRow>", [zeilen]),
        "akte": (
            "DeptMember",
            fa._auswahl([_als(mitglied, f"{d}members/{z['id']}/") for z in zeilen["results"][:5]]),
        ),
        "zugang": ("PortalDetail", [_als(mitglied, f"/api/portal/{access.pk}/")]),
        "zugang_verein": ("MemberAccess", [hole(f"members/{access.membership_id}/access/")]),
        "aenderungen": ("ChangeRequest[]", [hole("change-requests/?status=pending")]),
        "kuendigungen": ("Cancellation[]", [hole("cancellations/?status=all")]),
        "postausgang": ("OutboxPage", [hole("outbox/")]),
        "postausgang_einstellungen": ("OutboxSettings", [hole("outbox/settings/")]),
    }


def aufnahme() -> dict[str, tuple[str, list]]:
    club, client, mitglied, access, hole = _lesen("admission/")
    fuelle.aufnahme(client, club)
    liste = hole("?status=offen")
    return {
        "formular": ("FormSettings", [hole("form/")]),
        "liste": ("ApplicationList", [liste]),
        "antrag": (
            "ApplicationDetail",
            fa._auswahl([hole(f"{a['id']}/") for a in liste.get("results", [])]),
        ),
        "kiosk": ("KioskLinkRow[]", [hole("kiosk/")]),
    }


BEREICHE = {
    "zugaenge": ("../../api/apiAccess.ts", zugaenge),
    "darstellung": ("../../api/appearance.ts", darstellung),
    "ausweise": ("../../api/cards.ts", ausweise),
    "urkunden": ("../../api/certificates.ts", urkunden),
    "datenschutz": ("../../api/dsgvo.ts", datenschutz),
    "felder": ("../../api/fields.ts", felder),
    "hilfe": ("../../api/help.ts", hilfe),
    "dienstplaene": ("../../api/helpers.ts", dienstplaene),
    "startaktionen": ("../../api/homeActions.ts", startaktionen),
    "kacheln": ("../../api/homeTiles.ts", kacheln),
    "haushalte": ("../../api/households.ts", haushalte),
    "wettbewerbe": ("../../api/competitions.ts", wettbewerbe),
    "wettbewerbsgeschichte": ("../../api/competitionHistory.ts", wettbewerbsgeschichte),
    "wettbewerbsstatistik": ("../../api/competitionStatistics.ts", wettbewerbsstatistik),
    "einheit": ("../../api/orgs.ts", einheit),
    "mitgliederbereich": ("../../api/portal.ts", mitgliederbereich),
    "aufnahme": ("../../api/admission.ts", aufnahme),
}

# Felder ohne Beispiel, mit Grund (siehe OHNE_BEISPIEL in tests/feldabgleich.py)
OHNE_BEISPIEL: dict[str, dict[str, str]] = {
    "zugaenge": {
        "liste[].accesses[].allowed_networks": "kein Beispiel im Demoverein",
        "liste[].accesses[].last_used_at": "erst nach späterem Schritt",
        "liste[].accesses[].last_write_at": "erst nach späterem Schritt",
        "liste[].accesses[].member_fields": "kein Beispiel im Demoverein",
        "liste[].accesses[].previous_until": "keine früheren Fassungen",
        "liste[].accesses[].reads": "kein Beispiel im Demoverein",
        "liste[].accesses[].unit": "Untereinheit",
        "liste[].accesses[].webhook_events": "kein Beispiel im Demoverein",
        "liste[].accesses[].webhook_last_ok_at": "erst nach späterem Schritt",
    },
    "darstellung": {},
    "ausweise": {
        "eigener[].display.federation": "Dachverband",
        "eigener[].display.federation_label": "Dachverband",
        "eigener[].display.logo_url": "kein Bild hochgeladen",
        "eigener[].revoked_at": "kein Beispiel im Demoverein",
    },
    "urkunden": {},
    "datenschutz": {
        "ueberblick[].open_breaches[].closed_at": "erst nach späterem Schritt",
        "ueberblick[].open_breaches[].notified_at": "erst nach späterem Schritt",
        "ueberblick[].open_breaches[].reported_at": "erst nach späterem Schritt",
        "ueberblick[].processors": "kein Beispiel im Demoverein",
        "vorfaelle[].items[].closed_at": "erst nach späterem Schritt",
        "vorfaelle[].items[].notified_at": "erst nach späterem Schritt",
        "vorfaelle[].items[].reported_at": "erst nach späterem Schritt",
    },
    "felder": {
        "jubilaeen[].results[].member_number": "Dachverband",
    },
    "hilfe": {},
    "dienstplaene": {
        "plan[].duties[].shifts[].assignments[].quota": "kein Beispiel im Demoverein",
    },
    "startaktionen": {
        "aktionen[].hidden": "kein Beispiel im Demoverein",
    },
    "kacheln": {
        "mitglied[].tiles[].content.rows[].tone": "kein Beispiel im Demoverein",
        "verein[].tiles[].content.figures[].tone": "kein Beispiel im Demoverein",
    },
    "haushalte": {
        "haushalt[].members[].valid_until": "unbefristet",
        "liste[][].members[].valid_until": "unbefristet",
        "vorschlaege[].missing_address": "kein Beispiel im Demoverein",
        "zahler[].mandates": "kein Beispiel im Demoverein",
        "zahler[].payer.partner": "kein Beispiel im Demoverein",
    },
    "wettbewerbe": {
        "fotoproben[].changed_at": "kein Beispiel im Demoverein",
        "gaeste[]": "keine Einträge im Demoverein",
        "liste[][].certificate_template": "kein Beispiel im Demoverein",
        "liste[][].details": "kein Beispiel im Demoverein",
        "liste[][].event": "kein Beispiel im Demoverein",
        "liste[][].lots": "kein Beispiel im Demoverein",
        "liste[][].total_shots": "kein Beispiel im Demoverein",
        "stand[].bird.draw.duplicates": "Vogelschießen noch ohne Schüsse",
        "stand[].bird.draw.gaps": "Vogelschießen noch ohne Schüsse",
        "stand[].bird.last": "Vogelschießen noch ohne Schüsse",
        "stand[].bird.order": "Vogelschießen noch ohne Schüsse",
        "stand[].bird.prizes[].shots_for": "Vogelschießen noch ohne Schüsse",
        "stand[].bird.recent": "Vogelschießen noch ohne Schüsse",
        "stand[].bird.stats.duration_minutes": "Vogelschießen noch ohne Schüsse",
        "stand[].bird.stats.rounds": "Vogelschießen noch ohne Schüsse",
        "stand[].bird.stats.started": "Vogelschießen noch ohne Schüsse",
        "stand[].bird.upcoming": "Vogelschießen noch ohne Schüsse",
        "stand[].scorings[].field_size": "kein Beispiel im Demoverein",
        "stand[].scorings[].open[].shootoff": "kein Beispiel im Demoverein",
        "stand[].scorings[].without_value": "kein Beispiel im Demoverein",
        "standzugang[]": "keine Einträge im Demoverein",
        "starter[][].key": "kein Beispiel im Demoverein",
        "stechen[]": "keine Einträge im Demoverein",
        "termine[].events[].competition": "kein Beispiel im Demoverein",
        "termine[].events[].registered_count": "kein Beispiel im Demoverein",
        "vogel[].draw.duplicates": "Vogelschießen noch ohne Schüsse",
        "vogel[].draw.gaps": "Vogelschießen noch ohne Schüsse",
        "vogel[].last": "Vogelschießen noch ohne Schüsse",
        "vogel[].order": "Vogelschießen noch ohne Schüsse",
        "vogel[].prizes[].shots_for": "Vogelschießen noch ohne Schüsse",
        "vogel[].recent": "Vogelschießen noch ohne Schüsse",
        "vogel[].stats.duration_minutes": "Vogelschießen noch ohne Schüsse",
        "vogel[].stats.rounds": "Vogelschießen noch ohne Schüsse",
        "vogel[].stats.started": "Vogelschießen noch ohne Schüsse",
        "vogel[].upcoming": "Vogelschießen noch ohne Schüsse",
        "wettbewerb[].awards": "kein Beispiel im Demoverein",
        "wettbewerb[].certificate_template": "kein Beispiel im Demoverein",
        "wettbewerb[].details": "kein Beispiel im Demoverein",
        "wettbewerb[].event": "kein Beispiel im Demoverein",
        "wettbewerb[].event_info": "kein Beispiel im Demoverein",
        "wettbewerb[].grants[].dignity": "keine Würde oder Regentschaft",
        "wettbewerb[].grants[].place": "kein Beispiel im Demoverein",
        "wettbewerb[].grants[].reign": "keine Würde oder Regentschaft",
        "wettbewerb[].grants[].unit": "Untereinheit",
        "wettbewerb[].lots": "kein Beispiel im Demoverein",
        "wettbewerb[].programs[].distance": "kein Beispiel im Demoverein",
        "wettbewerb[].programs[].target_info": "kein Beispiel im Demoverein",
        "wettbewerb[].scorings[].counted_shots": "kein Beispiel im Demoverein",
        "wettbewerb[].scorings[].field_size": "kein Beispiel im Demoverein",
        "wettbewerb[].scorings[].max_per_shot": "kein Beispiel im Demoverein",
        "wettbewerb[].scorings[].shootoff_counted": "kein Beispiel im Demoverein",
        "wettbewerb[].scorings[].shootoff_shots": "kein Beispiel im Demoverein",
        "wettbewerb[].scorings[].target_info": "kein Beispiel im Demoverein",
        "wettbewerb[].scorings[].tie_breaks": "kein Beispiel im Demoverein",
        "wettbewerb[].total_shots": "kein Beispiel im Demoverein",
    },
    "wettbewerbsgeschichte": {
        "archiv[].titles[].dignity": "keine Würde oder Regentschaft",
        "archiv[].titles[].place": "kein Beispiel im Demoverein",
        "archiv[].titles[].reign": "keine Würde oder Regentschaft",
        "archiv[].titles[].unit": "Untereinheit",
        "archiv[].years[].winners[].podium[].membership": "kein Beispiel im Demoverein",
        "auszeichnungen[]": "keine Einträge im Demoverein",
        "eigene[].grants[].dignity": "keine Würde oder Regentschaft",
        "eigene[].grants[].place": "kein Beispiel im Demoverein",
        "eigene[].grants[].unit": "Untereinheit",
        "mitglied[].grants[].dignity": "keine Würde oder Regentschaft",
        "mitglied[].grants[].place": "kein Beispiel im Demoverein",
        "mitglied[].grants[].reign": "keine Würde oder Regentschaft",
        "mitglied[].grants[].unit": "Untereinheit",
        "pokale[][].holders[].unit": "Untereinheit",
        "pokale[][].keep_after": "keine Würde oder Regentschaft",
        "titel[][].dignity": "keine Würde oder Regentschaft",
        "titel[][].place": "kein Beispiel im Demoverein",
        "titel[][].reign": "keine Würde oder Regentschaft",
        "titel[][].unit": "Untereinheit",
    },
    "wettbewerbsstatistik": {
        "eigene[].group_summary[].maximum": "Ergebnisse nur aus einem Jahr",
        "eigene[].groups[].maximum": "Ergebnisse nur aus einem Jahr",
        "eigene[].members": "Ergebnisse nur aus einem Jahr",
        "eigene[].performance.change": "Ergebnisse nur aus einem Jahr",
        "eigene[].performance.previous_average": "Ergebnisse nur aus einem Jahr",
        "eigene[].selected_group.maximum": "Ergebnisse nur aus einem Jahr",
        "mitglied[].group_summary[].maximum": "Ergebnisse nur aus einem Jahr",
        "mitglied[].groups[].maximum": "Ergebnisse nur aus einem Jahr",
        "mitglied[].performance.change": "Ergebnisse nur aus einem Jahr",
        "mitglied[].performance.previous_average": "Ergebnisse nur aus einem Jahr",
        "mitglied[].selected_group.maximum": "Ergebnisse nur aus einem Jahr",
        "verein[].group_summary[].maximum": "Ergebnisse nur aus einem Jahr",
        "verein[].groups[].maximum": "Ergebnisse nur aus einem Jahr",
        "verein[].selected_group.maximum": "Ergebnisse nur aus einem Jahr",
    },
    "einheit": {
        "ansicht[].active": "kein Beispiel im Demoverein",
        "einheit[].logo_dark_url": "kein Bild hochgeladen",
        "einheit[].logo_url": "kein Bild hochgeladen",
        "einheit[].shooting_facilities": "kein Beispiel im Demoverein",
        "farben[].addresses": "kein Beispiel im Demoverein",
        "farben[].effective.gradients": "keine Farbverläufe eingerichtet",
        "farben[].effective.inherited_from.logo": "kein Bild hochgeladen",
        "farben[].effective.logo_dark_url": "kein Bild hochgeladen",
        "farben[].effective.logo_url": "kein Bild hochgeladen",
        "farben[].extra_colors": "kein Beispiel im Demoverein",
        "farben[].gradients": "keine Farbverläufe eingerichtet",
        "farben[].logo_dark_url": "kein Bild hochgeladen",
        "farben[].logo_url": "kein Bild hochgeladen",
        "kette[].check": "kein Beispiel im Demoverein",
        "meine[][].federation_member_access": "Dachverband",
        "meine[][].home_focus": "kein Beispiel im Demoverein",
        "meine[][].menu_layout": "kein Beispiel im Demoverein",
        "meine[][].parent_display_name": "Untereinheit",
        "meine[][].parent_name": "Untereinheit",
        "meine[][].role_preview.active": "kein Beispiel im Demoverein",
        "meine[][].theme.gradients": "keine Farbverläufe eingerichtet",
        "meine[][].theme.inherited_from.logo": "kein Bild hochgeladen",
        "meine[][].theme.logo_dark_url": "kein Bild hochgeladen",
        "meine[][].theme.logo_url": "kein Bild hochgeladen",
        "menue[].layout": "kein Beispiel im Demoverein",
        "protokoll[].results[].changes.Abschnitte[]": "Protokoll: vorher und nachher leer",
        "protokoll[].results[].changes.Angaben je Person[]": "Protokoll: vorher und nachher leer",
        "protokoll[].results[].changes.Bilderkarussell[]": "Protokoll: vorher und nachher leer",
        "protokoll[].results[].changes.Untereinheiten[]": "Protokoll: vorher und nachher leer",
        "protokoll[].results[].changes.Verläufe[]": "Protokoll: vorher und nachher leer",
        "protokoll[].results[].changes.Zeitleiste[]": "Protokoll: vorher und nachher leer",
        "protokoll[].results[].changes.persons[]": "Protokoll: vorher und nachher leer",
        "protokoll[].results[].changes.published gallery[]": "Protokoll: vorher und nachher leer",
        "protokoll[].results[].changes.published sections[]": "Protokoll: vorher und nachher leer",
        "protokoll[].results[].changes.published timeline[]": "Protokoll: vorher und nachher leer",
        "protokoll[].results[].changes.weitere Farben[]": "Protokoll: vorher und nachher leer",
        "untereinheiten[][].effective_theme.gradients": "keine Farbverläufe eingerichtet",
        "untereinheiten[][].effective_theme.inherited_from.logo": "kein Bild hochgeladen",
        "untereinheiten[][].effective_theme.logo_dark_url": "kein Bild hochgeladen",
        "untereinheiten[][].effective_theme.logo_url": "kein Bild hochgeladen",
        "untereinheiten[][].extra_colors": "kein Beispiel im Demoverein",
        "untereinheiten[][].gradients": "keine Farbverläufe eingerichtet",
        "untereinheiten[][].logo_dark_url": "kein Bild hochgeladen",
        "untereinheiten[][].logo_url": "kein Bild hochgeladen",
        "untereinheiten[][].unit_hidden_modules": "Untereinheit",
        "untereinheiten[][].website_image_url": "kein Bild hochgeladen",
        "zuweisungen[][].ended": "unbefristet",
        "zuweisungen[][].valid_until": "unbefristet",
    },
    "mitgliederbereich": {
        "aenderungen[][].decided_at": "erst nach späterem Schritt",
        "kontexte[].departments[].menu_layout": "kein Beispiel im Demoverein",
        "kontexte[].departments[].theme.gradients": "keine Farbverläufe eingerichtet",
        "kontexte[].departments[].theme.inherited_from.logo": "kein Bild hochgeladen",
        "kontexte[].departments[].theme.logo_dark_url": "kein Bild hochgeladen",
        "kontexte[].departments[].theme.logo_url": "kein Bild hochgeladen",
        "kontexte[].portal[].theme.gradients": "keine Farbverläufe eingerichtet",
        "kontexte[].portal[].theme.inherited_from.logo": "kein Bild hochgeladen",
        "kontexte[].portal[].theme.logo_dark_url": "kein Bild hochgeladen",
        "kontexte[].portal[].theme.logo_url": "kein Bild hochgeladen",
        "kuendigungen[]": "keine Einträge im Demoverein",
        "postausgang[].results": "keine Einträge im Demoverein",
        "untereinheit[].previous": "nur eine Seite",
        "untereinheit[].results[].exit_date": "unbefristet",
        "untereinheit[].results[].honorary_titles": "kein Beispiel im Demoverein",
        "untereinheit[].results[].households": "kein Haushalt",
        "untereinheit[].results[].member_number": "Dachverband",
        "zugang[].cancellation.planned_exit": "unbefristet",
        "zugang[].change_requests[].decided_at": "erst nach späterem Schritt",
    },
    "aufnahme": {
        "antrag[].approvals": "kein Beispiel im Demoverein",
        "antrag[].decided_at": "erst nach späterem Schritt",
        "antrag[].entry_wish": "kein Beispiel im Demoverein",
        "antrag[].fee_proof": "kein Beispiel im Demoverein",
        "antrag[].guardians": "kein Minderjähriger",
        "antrag[].mandate": "kein Beispiel im Demoverein",
        "antrag[].matches.persons": "kein Beispiel im Demoverein",
        "antrag[].membership_id": "kein Beispiel im Demoverein",
        "antrag[].own_decision": "kein Beispiel im Demoverein",
        "antrag[].signed_at": "erst nach späterem Schritt",
        "antrag[].unit_id": "Untereinheit",
        "liste[].results[].membership_id": "kein Beispiel im Demoverein",
        "liste[].results[].unit_id": "Untereinheit",
    },
}
