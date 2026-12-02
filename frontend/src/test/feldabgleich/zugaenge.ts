// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/apiAccess.ts anpassen (oder den Server).
import type { ApiAccessList } from '../../api/apiAccess.ts'

export const liste: (ApiAccessList)[] = [
 {
  "accesses": [
   {
    "adults_only": false,
    "allowed_networks": [],
    "created_at": "2026-12-02T08:30:34.276122+01:00",
    "created_by": "Vera Vorstand",
    "embeddable": false,
    "expires_at": "2027-06-20T23:59:59+02:00",
    "id": 2,
    "idle_at": "2027-03-02T08:30:34.263660+01:00",
    "key_created_at": "2026-12-02T08:30:34.263739+01:00",
    "key_hint": "PHrk",
    "last_used_at": null,
    "last_used_ip": "",
    "last_write_at": null,
    "legal_basis": "processing",
    "legal_confirmed_at": "2026-12-02T08:30:34.263811+01:00",
    "legal_confirmed_by": "Vera Vorstand",
    "member_fields": [],
    "name": "Verbandssoftware",
    "only_active": true,
    "partner": {
     "id": 17,
     "name": "Musterverband Software GmbH"
    },
    "personal": true,
    "previous_until": null,
    "purpose": "",
    "reads": [],
    "recipient": "",
    "records_read": 0,
    "report_level": "a",
    "request_count": 0,
    "scopes": [
     "mitglieder.lesen"
    ],
    "state": "active",
    "third_country": false,
    "unit": null,
    "webhook_events": [],
    "webhook_last_error": "",
    "webhook_last_ok_at": null,
    "webhook_state": "off",
    "webhook_url": "",
    "write_count": 0,
    "writes": false
   }
  ],
  "address": "http://testserver/api/partner/v1/",
  "docs": "http://testserver/api/partner/v1/openapi.json",
  "docs_page": "http://testserver/api/partner/v1/docs/",
  "guide": "https://github.com/hubiplan/hubiplan/blob/main/docs/api.md",
  "idle_days": 90,
  "log_days": 90,
  "max_days": 365,
  "member_fields": [
   "contact",
   "membership",
   "units"
  ],
  "overlap_days": 7,
  "partners": [
   {
    "id": 17,
    "name": "Musterverband Software GmbH",
    "processor": true
   }
  ],
  "requests_per_hour": 600,
  "scopes": [
   {
    "description": "Name, Anschrift, Kontakt, Logo und die Untereinheiten als Baum",
    "label": "Einheit lesen",
    "needs": "",
    "personal": false,
    "scope": "einheit.lesen",
    "unit_ok": true,
    "write": false
   },
   {
    "description": "Termine mit der Sichtbarkeit „nach außen öffentlich“, nie Zu- und Absagen oder Teilnehmende",
    "label": "Öffentliche Termine lesen",
    "needs": "",
    "personal": false,
    "scope": "termine.lesen",
    "unit_ok": true,
    "write": false
   },
   {
    "description": "Zusätzlich Termine mit der Sichtbarkeit „Mitglieder“; Termine „nur Vorstand“ nie",
    "label": "Auch Termine für Mitglieder lesen",
    "needs": "termine.lesen",
    "personal": false,
    "scope": "termine.mitglieder",
    "unit_ok": true,
    "write": false
   },
   {
    "description": "Stichtagsstatistik: Anzahlen nach Alter, Geschlecht und Untereinheit, keine Personen",
    "label": "Mitgliederzahlen lesen",
    "needs": "",
    "personal": false,
    "scope": "statistik.lesen",
    "unit_ok": true,
    "write": false
   },
   {
    "description": "Rollen mit „auf der Webseite zeigen“ und ihre Funktionsadresse; Namen nur, wenn sie auf der öffentlichen Webseite stehen",
    "label": "Vorstand und Ämter lesen",
    "needs": "",
    "personal": false,
    "scope": "vorstand.lesen",
    "unit_ok": false,
    "write": false
   },
   {
    "description": "Auf der Webseite veröffentlichte Wettbewerbe mit ihren Ranglisten",
    "label": "Wettbewerbsergebnisse lesen",
    "needs": "",
    "personal": false,
    "scope": "ergebnisse.lesen",
    "unit_ok": false,
    "write": false
   },
   {
    "description": "Auf der Webseite gezeigte Beiträge aus den eigenen Kanälen",
    "label": "Beiträge lesen",
    "needs": "",
    "personal": false,
    "scope": "neuigkeiten.lesen",
    "unit_ok": false,
    "write": false
   },
   {
    "description": "Auf der Webseite veröffentlichte Dokumente und Presseberichte",
    "label": "Öffentliche Dokumente lesen",
    "needs": "",
    "personal": false,
    "scope": "dokumente.lesen",
    "unit_ok": false,
    "write": false
   },
   {
    "description": "Gemeldete Mitglieder zum Stichtag: Zahlen nach aktiv, passiv und Geburtsmonat; namentlich nur, wenn am Zugang so gewählt",
    "label": "Verbandsmeldung lesen",
    "needs": "",
    "personal": false,
    "scope": "verbandsmeldung.lesen",
    "unit_ok": false,
    "write": false
   },
   {
    "description": "Name, Geburtsdatum und Mitgliedsnummer, dazu nur die am Zugang gewählten Feldgruppen; nie Bankdaten, Bemerkungen, Fotos oder Zusatzfelder",
    "label": "Mitglieder lesen",
    "needs": "",
    "personal": true,
    "scope": "mitglieder.lesen",
    "unit_ok": true,
    "write": false
   },
   {
    "description": "Verliehene Ehrungen mit Name der Person und Zeitraum",
    "label": "Ehrungen lesen",
    "needs": "",
    "personal": true,
    "scope": "ehrungen.lesen",
    "unit_ok": true,
    "write": false
   },
   {
    "description": "Nachweise mit Name der Person, Erwerb und Gültigkeit; nie Bemerkungen und nie Nachweise, die nur eingesehen werden",
    "label": "Qualifikationen lesen",
    "needs": "",
    "personal": true,
    "scope": "qualifikationen.lesen",
    "unit_ok": true,
    "write": false
   },
   {
    "description": "Einzelne Termine anlegen, ändern und absagen; ändern nur, was dieser Zugang selbst angelegt hat, nie löschen, nie Termine „nur Vorstand“",
    "label": "Termine anlegen und ändern",
    "needs": "",
    "personal": false,
    "scope": "termine.schreiben",
    "unit_ok": true,
    "write": true
   },
   {
    "description": "Werte einer Auswertesoftware in laufende Wettbewerbe eintragen, Gäste mit Namen anlegen; nie in abgeschlossene Wettbewerbe",
    "label": "Wettbewerbsergebnisse einliefern",
    "needs": "",
    "personal": false,
    "scope": "ergebnisse.schreiben",
    "unit_ok": false,
    "write": true
   },
   {
    "description": "Trainingstermine anlegen und eintragen, wer da war; nur bei Terminen, die dieser Zugang selbst angelegt hat",
    "label": "Training und Anwesenheit eintragen",
    "needs": "mitglieder.lesen",
    "personal": true,
    "scope": "anwesenheit.schreiben",
    "unit_ok": true,
    "write": true
   },
   {
    "description": "Geänderte Namen und Kontaktdaten als Vorschlag einreichen; es gilt erst, wenn jemand im Verein den Vorschlag übernimmt",
    "label": "Änderungen an Mitgliedern vorschlagen",
    "needs": "mitglieder.lesen",
    "personal": true,
    "scope": "mitglieder.schreiben",
    "unit_ok": true,
    "write": true
   },
   {
    "description": "Zu einem Ausweis-Code: gültig oder nicht und die Art der Mitgliedschaft, kein Name",
    "label": "Mitgliedsausweise prüfen",
    "needs": "",
    "personal": true,
    "scope": "ausweis.pruefen",
    "unit_ok": false,
    "write": false
   },
   {
    "description": "Betreff und Text als Entwurf ablegen; Empfänger wählen und versenden kann nur ein Mensch in HUBIplan",
    "label": "Rundschreiben als Entwurf einliefern",
    "needs": "",
    "personal": false,
    "scope": "rundschreiben.schreiben",
    "unit_ok": false,
    "write": true
   }
  ],
  "units": [
   {
    "id": 4466,
    "name": "Grenadierkorps"
   },
   {
    "id": 4467,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4468,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4469,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4470,
    "name": "Jägerkorps"
   },
   {
    "id": 4471,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4472,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4473,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4474,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4475,
    "name": "Schützenlust"
   },
   {
    "id": 4476,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4477,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4478,
    "name": "Artilleriekorps"
   },
   {
    "id": 4479,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4480,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4481,
    "name": "Reiterkorps"
   },
   {
    "id": 4482,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4483,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4484,
    "name": "Scheibenschützen"
   },
   {
    "id": 4485,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4486,
    "name": "Zug Zehner"
   },
   {
    "id": 4487,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 4488,
    "name": "Jugendgruppe"
   }
  ],
  "webhook_events": [
   {
    "event": "member.created",
    "label": "Mitglied aufgenommen",
    "scope": "mitglieder.lesen"
   },
   {
    "event": "member.changed",
    "label": "Mitglied geändert",
    "scope": "mitglieder.lesen"
   },
   {
    "event": "member.left",
    "label": "Austritt eingetragen",
    "scope": "mitglieder.lesen"
   },
   {
    "event": "member.deleted",
    "label": "Mitglied gelöscht",
    "scope": "mitglieder.lesen"
   },
   {
    "event": "event.created",
    "label": "Termin angelegt",
    "scope": "termine.lesen"
   },
   {
    "event": "event.changed",
    "label": "Termin geändert",
    "scope": "termine.lesen"
   },
   {
    "event": "event.cancelled",
    "label": "Termin abgesagt",
    "scope": "termine.lesen"
   },
   {
    "event": "event.deleted",
    "label": "Termin gelöscht",
    "scope": "termine.lesen"
   }
  ],
  "writes_per_hour": 60
 }
]
