// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/exchange.ts anpassen (oder den Server).
import type { ExportColumns, ExportTemplate, ImportJob, ImportTarget, ImportTemplate } from '../../api/exchange.ts'

export const exportvorlagen: (ExportTemplate[])[] = [
 [
  {
   "columns": [
    "last_name",
    "birth_date"
   ],
   "file_format": "xlsx",
   "filters": {},
   "id": 1,
   "kind": "members",
   "name": "Geburtstagsliste",
   "orientation": "portrait"
  }
 ]
]

export const importe: (ImportJob[])[] = [
 []
]

export const importvorlagen: (ImportTemplate[])[] = [
 []
]

export const importziele: (ImportTarget[])[] = [
 [
  {
   "key": "kind",
   "label": "Typ (Person/Organisation)",
   "value_mapped": false
  },
  {
   "key": "last_name",
   "label": "Name",
   "value_mapped": false
  },
  {
   "key": "first_name",
   "label": "Vorname",
   "value_mapped": false
  },
  {
   "key": "birth_date",
   "label": "Geburtsdatum",
   "value_mapped": false
  },
  {
   "key": "gender",
   "label": "Geschlecht",
   "value_mapped": false
  },
  {
   "key": "title",
   "label": "Titel",
   "value_mapped": false
  },
  {
   "key": "email",
   "label": "E-Mail",
   "value_mapped": false
  },
  {
   "key": "phone",
   "label": "Telefon",
   "value_mapped": false
  },
  {
   "key": "street",
   "label": "Straße und Hausnummer",
   "value_mapped": false
  },
  {
   "key": "postal_code",
   "label": "PLZ",
   "value_mapped": false
  },
  {
   "key": "city",
   "label": "Ort",
   "value_mapped": false
  },
  {
   "key": "country",
   "label": "Land",
   "value_mapped": false
  },
  {
   "key": "club_number",
   "label": "Mitgliedsnummer im Verein",
   "value_mapped": false
  },
  {
   "key": "member_type",
   "label": "Mitgliedsart",
   "value_mapped": true
  },
  {
   "key": "entry_date",
   "label": "Eintritt",
   "value_mapped": false
  },
  {
   "key": "exit_date",
   "label": "Austritt",
   "value_mapped": false
  },
  {
   "key": "exit_reason",
   "label": "Austrittsgrund",
   "value_mapped": true
  },
  {
   "key": "departments",
   "label": "Korps",
   "value_mapped": true
  },
  {
   "key": "federation_entry_date",
   "label": "Eintritt Dachverband (manuell)",
   "value_mapped": false
  },
  {
   "key": "board_role",
   "label": "Vorstandsrolle",
   "value_mapped": true
  },
  {
   "key": "board_role_from",
   "label": "Vorstandsrolle von",
   "value_mapped": false
  },
  {
   "key": "board_role_until",
   "label": "Vorstandsrolle bis",
   "value_mapped": false
  },
  {
   "key": "name_suffix",
   "label": "Namenszusatz",
   "value_mapped": false
  },
  {
   "key": "legal_form",
   "label": "Rechtsform",
   "value_mapped": false
  },
  {
   "key": "contact_last_name",
   "label": "Ansprechpartner Name",
   "value_mapped": false
  },
  {
   "key": "contact_first_name",
   "label": "Ansprechpartner Vorname",
   "value_mapped": false
  },
  {
   "key": "contact_function",
   "label": "Ansprechpartner Funktion",
   "value_mapped": false
  },
  {
   "key": "contact_email",
   "label": "Ansprechpartner E-Mail",
   "value_mapped": false
  },
  {
   "key": "contact_phone",
   "label": "Ansprechpartner Telefon",
   "value_mapped": false
  },
  {
   "key": "billing_name",
   "label": "Rechnungsempfänger",
   "value_mapped": false
  },
  {
   "key": "billing_attention",
   "label": "Rechnung z. Hd.",
   "value_mapped": false
  },
  {
   "key": "billing_street",
   "label": "Rechnung Straße oder Postfach",
   "value_mapped": false
  },
  {
   "key": "billing_postal_code",
   "label": "Rechnung PLZ",
   "value_mapped": false
  },
  {
   "key": "billing_city",
   "label": "Rechnung Ort",
   "value_mapped": false
  },
  {
   "key": "billing_country",
   "label": "Rechnung Land",
   "value_mapped": false
  },
  {
   "key": "billing_email",
   "label": "Rechnungs-E-Mail",
   "value_mapped": false
  },
  {
   "key": "billing_order_reference",
   "label": "Bestellnummer",
   "value_mapped": false
  },
  {
   "key": "billing_leitweg_id",
   "label": "Leitweg-ID",
   "value_mapped": false
  },
  {
   "key": "household",
   "label": "Haushalt",
   "value_mapped": false
  },
  {
   "key": "household_role",
   "label": "Rolle im Haushalt",
   "value_mapped": false
  },
  {
   "key": "company",
   "label": "Firma",
   "value_mapped": false
  },
  {
   "key": "fee_via",
   "label": "Beitrag über",
   "value_mapped": false
  },
  {
   "key": "entry_date_2",
   "label": "Eintritt 2",
   "value_mapped": false
  },
  {
   "key": "exit_date_2",
   "label": "Austritt 2",
   "value_mapped": false
  },
  {
   "key": "member_type_2",
   "label": "Mitgliedsart 2",
   "value_mapped": false
  },
  {
   "key": "exit_reason_2",
   "label": "Austrittsgrund 2",
   "value_mapped": false
  },
  {
   "key": "entry_date_3",
   "label": "Eintritt 3",
   "value_mapped": false
  },
  {
   "key": "exit_date_3",
   "label": "Austritt 3",
   "value_mapped": false
  },
  {
   "key": "member_type_3",
   "label": "Mitgliedsart 3",
   "value_mapped": false
  },
  {
   "key": "exit_reason_3",
   "label": "Austrittsgrund 3",
   "value_mapped": false
  },
  {
   "key": "entry_date_4",
   "label": "Eintritt 4",
   "value_mapped": false
  },
  {
   "key": "exit_date_4",
   "label": "Austritt 4",
   "value_mapped": false
  },
  {
   "key": "member_type_4",
   "label": "Mitgliedsart 4",
   "value_mapped": false
  },
  {
   "key": "exit_reason_4",
   "label": "Austrittsgrund 4",
   "value_mapped": false
  },
  {
   "key": "entry_date_5",
   "label": "Eintritt 5",
   "value_mapped": false
  },
  {
   "key": "exit_date_5",
   "label": "Austritt 5",
   "value_mapped": false
  },
  {
   "key": "member_type_5",
   "label": "Mitgliedsart 5",
   "value_mapped": false
  },
  {
   "key": "exit_reason_5",
   "label": "Austrittsgrund 5",
   "value_mapped": false
  },
  {
   "key": "field:392:bezeichnung",
   "label": "Auszeichnung: Bezeichnung",
   "value_mapped": false
  },
  {
   "key": "field:392:datum",
   "label": "Auszeichnung: Datum",
   "value_mapped": false
  },
  {
   "key": "field:393",
   "label": "Uniformgröße",
   "value_mapped": false
  }
 ]
]

export const spalten: (ExportColumns)[] = [
 {
  "jubilees": [
   {
    "key": "date",
    "label": "Datum"
   },
   {
    "key": "last_name",
    "label": "Name"
   },
   {
    "key": "first_name",
    "label": "Vorname"
   },
   {
    "key": "birth_date",
    "label": "Geburtsdatum"
   },
   {
    "key": "years",
    "label": "Jahre"
   },
   {
    "key": "kind",
    "label": "Jubiläum"
   },
   {
    "key": "member_number",
    "label": "Verbandsnummer"
   }
  ],
  "members": [
   {
    "key": "photo",
    "label": "Foto"
   },
   {
    "key": "kind",
    "label": "Typ"
   },
   {
    "key": "last_name",
    "label": "Name"
   },
   {
    "key": "first_name",
    "label": "Vorname"
   },
   {
    "key": "name_suffix",
    "label": "Namenszusatz"
   },
   {
    "key": "legal_form",
    "label": "Rechtsform"
   },
   {
    "key": "birth_date",
    "label": "Geburtsdatum"
   },
   {
    "key": "gender",
    "label": "Geschlecht"
   },
   {
    "key": "title",
    "label": "Titel"
   },
   {
    "key": "member_type",
    "label": "Mitgliedsart"
   },
   {
    "key": "status",
    "label": "Status"
   },
   {
    "key": "entry_date",
    "label": "Eintritt"
   },
   {
    "key": "exit_date",
    "label": "Austritt"
   },
   {
    "key": "club_number",
    "label": "Mitgliedsnummer"
   },
   {
    "key": "member_number",
    "label": "Verbandsnummer"
   },
   {
    "key": "departments",
    "label": "Korps"
   },
   {
    "key": "honorary_titles",
    "label": "Ehrungen"
   },
   {
    "key": "email",
    "label": "E-Mail"
   },
   {
    "key": "phone",
    "label": "Telefon"
   },
   {
    "key": "street",
    "label": "Straße"
   },
   {
    "key": "postal_code",
    "label": "PLZ"
   },
   {
    "key": "city",
    "label": "Ort"
   },
   {
    "key": "contact_name",
    "label": "Ansprechpartner"
   },
   {
    "key": "contact_function",
    "label": "Ansprechpartner Funktion"
   },
   {
    "key": "contact_email",
    "label": "Ansprechpartner E-Mail"
   },
   {
    "key": "contact_phone",
    "label": "Ansprechpartner Telefon"
   },
   {
    "key": "billing_name",
    "label": "Rechnungsempfänger"
   },
   {
    "key": "billing_attention",
    "label": "Rechnung z. Hd."
   },
   {
    "key": "billing_street",
    "label": "Rechnung Straße oder Postfach"
   },
   {
    "key": "billing_postal_code",
    "label": "Rechnung PLZ"
   },
   {
    "key": "billing_city",
    "label": "Rechnung Ort"
   },
   {
    "key": "billing_country",
    "label": "Rechnung Land"
   },
   {
    "key": "billing_email",
    "label": "Rechnungs-E-Mail"
   },
   {
    "key": "billing_order_reference",
    "label": "Bestellnummer"
   },
   {
    "key": "billing_leitweg_id",
    "label": "Leitweg-ID"
   },
   {
    "key": "household",
    "label": "Haushalt"
   },
   {
    "key": "household_role",
    "label": "Rolle im Haushalt"
   },
   {
    "key": "company",
    "label": "Firma"
   },
   {
    "key": "fee_via",
    "label": "Beitrag über"
   },
   {
    "key": "field:392",
    "label": "Auszeichnung"
   },
   {
    "key": "field:393",
    "label": "Uniformgröße"
   },
   {
    "key": "dignity:1824",
    "label": "Korpskönig (Grenadierkorps)"
   },
   {
    "key": "dignity:1825",
    "label": "Korpskönig (Jägerkorps)"
   },
   {
    "key": "dignity:1826",
    "label": "Korpskönig (Schützenlust)"
   },
   {
    "key": "dignity:1827",
    "label": "Korpskönig (Artilleriekorps)"
   },
   {
    "key": "dignity:1828",
    "label": "Korpskönig (Reiterkorps)"
   },
   {
    "key": "dignity:1829",
    "label": "Korpskönig (Scheibenschützen)"
   },
   {
    "key": "dignity:1830",
    "label": "Korpskönig (Tambourkorps Musterstadt)"
   },
   {
    "key": "dignity:1821",
    "label": "Schützenkönig"
   },
   {
    "key": "dignity:1822",
    "label": "Jungschützenkönig"
   },
   {
    "key": "dignity:1823",
    "label": "Schülerprinz"
   },
   {
    "key": "competition_titles",
    "label": "Wettbewerbstitel"
   }
  ]
 }
]
