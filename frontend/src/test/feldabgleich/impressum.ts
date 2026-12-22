// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/imprint.ts anpassen (oder den Server).
import type { ImprintState, PublicImprint } from '../../api/imprint.ts'

export const oeffentlich: (PublicImprint)[] = [
 {
  "details": {
   "address": {
    "address_extra": "",
    "city": "",
    "country": "Deutschland",
    "postal_code": "",
    "street": ""
   },
   "data_protection_officer": "",
   "email": "",
   "extra_text": "",
   "legal_form": "",
   "name": "HUBIplan",
   "phone": "",
   "register_court": "",
   "register_number": "",
   "registered": false,
   "representatives": [],
   "representatives_text": "",
   "responsible": "",
   "vat_id": "",
   "website": ""
  },
  "external_url": "",
  "inherited": false,
  "is_platform": true,
  "mode": "own",
  "owner": "HUBIplan",
  "owner_label": "",
  "privacy": {
   "mode": "text",
   "text": "",
   "url": ""
  },
  "unit": "HUBIplan",
  "updated_at": "2026-12-22T13:08:04.520647Z"
 }
]

export const verein: (ImprintState)[] = [
 {
  "imprint": {
   "address_extra": "",
   "city": "",
   "data_protection_officer": "",
   "email": "",
   "external_url": "",
   "extra_text": "",
   "legal_form": "eingetragener Verein",
   "mode": "own",
   "name": "",
   "phone": "01234 000003",
   "postal_code": "",
   "privacy_mode": "text",
   "privacy_published_at": "2026-12-22T14:08:04.521577+01:00",
   "privacy_published_text": "Datenschutzhinweise für Mitglieder von Schützenverein Musterstadt 1823 e.V.\n\nDieser Text wurde von HUBIplan aus den Einstellungen erzeugt. Bitte prüfen und ergänzen; er ersetzt keine rechtliche Beratung.\n\n1. Verantwortlich\nSchützenverein Musterstadt 1823 e.V., Am Schützenplatz 3, 12345 Musterstadt\nVertreten durch: Vera Vorstand (Vorstand)\nE-Mail: vorstand@sv-musterstadt.test, Telefon: 01234 000003\n\n2. Welche Daten wir verarbeiten\n- Name, Vorname, Anschrift, Telefon und E-Mail-Adresse, Geburtsdatum, wenn angegeben\n- Beginn, Ende und Art der Mitgliedschaft, Verbandsnummer, Ehrungen und Jubiläen\n- Zugehörigkeit zu Untereinheiten (Korps) und Funktionen darin\n- weitere Angaben, die wir für die Vereinsarbeit festgelegt haben (Zusatzfelder)\n- Beiträge, Rechnungen und Zahlungen, ggf. eine abweichende Rechnungsanschrift mit Rechnungs-E-Mail, Bestellnummer und Leitweg-ID\n- Bankverbindung (IBAN, BIC, Kontoinhaber) und SEPA-Lastschriftmandat\n- Foto für die Mitgliederliste und den Mitgliedsausweis, wenn Sie eingewilligt haben\n\n3. Wofür und auf welcher Rechtsgrundlage\n- Mitgliederverwaltung nach unserer Satzung, Einladungen und Mitteilungen (Art. 6 Abs. 1 lit. b DSGVO)\n- Ehrungen und Jubiläen (Art. 6 Abs. 1 lit. b DSGVO)\n- Beiträge und Rechnungen, Einzug per SEPA-Lastschrift (Art. 6 Abs. 1 lit. b DSGVO); Aufbewahrung der Buchungsbelege nach steuerlichen Vorschriften (Art. 6 Abs. 1 lit. c DSGVO)\n- Kassenführung und Kassenprüfung (Art. 6 Abs. 1 lit. c DSGVO)\n- Termine, Zu- und Absagen zu Veranstaltungen und Teilnehmerlisten (Art. 6 Abs. 1 lit. b DSGVO)\n- Rundschreiben per E-Mail oder Post. Informationen, die keine offizielle Mitteilung sind, können Sie über den Link in jeder Mail abbestellen (Art. 6 Abs. 1 lit. b und f DSGVO)\n- Briefbogen: Name und Funktion der Vertretungsberechtigten und weiterer Funktionsträger stehen in der Fußzeile unserer Schreiben; eigene private Kontaktdaten erscheinen dort nur, wenn die Person sie selbst auswählt (Art. 6 Abs. 1 lit. b und f DSGVO)\n- Fotos und Mitgliedsausweis mit QR-Code nur mit Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Der QR-Code zeigt beim Scannen nur Name, Status der Mitgliedschaft und Zugehörigkeit.\n- Mitgliederbereich: Sie können Ihre Daten online einsehen und Änderungen melden (Art. 6 Abs. 1 lit. b DSGVO)\n\n4. Wer die Daten erhält\n- Verantwortliche der Untereinheiten (Korps): die Daten ihrer eigenen Mitglieder\n- unsere Bank und Ihre Bank für den Lastschrifteinzug\n- der Betreiber der Vereinsverwaltung HUBIplan ([Name und Anschrift des Betreibers]), der die Daten in unserem Auftrag speichert (Auftragsverarbeitung nach Art. 28 DSGVO)\n- Kassenprüfer und Behörden, soweit gesetzlich vorgeschrieben\n\n5. Wie lange wir die Daten speichern\nSolange Sie Mitglied sind. Nach dem Austritt löschen wir Ihre Daten nach 24 Monaten. Ausgenommen sind Angaben, die wir aufbewahren müssen, z. B. Buchungsbelege (bis zu 10 Jahre nach § 147 AO).\n\n6. Ihre Rechte\nSie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21). Eine Einwilligung, z. B. für Fotos, können Sie jederzeit für die Zukunft widerrufen. Wenden Sie sich dazu an vorstand@sv-musterstadt.test.\nSie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der Behörde des Bundeslands, in dem wir unseren Sitz haben.\n\n7. Pflicht zur Angabe\nFür die Mitgliedschaft brauchen wir:\n- bei Personen: Name, Vorname und Anschrift\n- bei Organisationen als Mitglied (z. B. Firmen, Vereine, Behörden): Name der Organisation und Anschrift\nOhne diese Angaben ist eine Aufnahme nicht möglich.\nAlle weiteren Angaben, auch das Geburtsdatum, sind freiwillig.\n\n8. HUBIplan-App\nMit der HUBIplan-App für Android sehen Sie dieselben Daten wie im Mitgliederbereich im Browser. Für jedes verbundene Gerät speichern wir einen Geräteschlüssel, die Bezeichnung des Geräts und den Zeitpunkt der letzten Nutzung (Art. 6 Abs. 1 lit. b DSGVO). Geräte können Sie jederzeit unter „Mein Konto“ abmelden.\nAuf Wunsch trägt die App Termine in einen Kalender auf Ihrem Gerät ein. Diese Einträge können andere Apps auf Ihrem Gerät lesen, denen Sie den Zugriff auf den Kalender erlaubt haben; ob der Kalender mit einem Dienst wie Google abgeglichen wird, bestimmen Sie in den Einstellungen Ihres Geräts.\n\nStand: 22.12.2026\n",
   "privacy_text": "Datenschutzhinweise für Mitglieder von Schützenverein Musterstadt 1823 e.V.\n\nDieser Text wurde von HUBIplan aus den Einstellungen erzeugt. Bitte prüfen und ergänzen; er ersetzt keine rechtliche Beratung.\n\n1. Verantwortlich\nSchützenverein Musterstadt 1823 e.V., Am Schützenplatz 3, 12345 Musterstadt\nVertreten durch: Vera Vorstand (Vorstand)\nE-Mail: vorstand@sv-musterstadt.test, Telefon: 01234 000003\n\n2. Welche Daten wir verarbeiten\n- Name, Vorname, Anschrift, Telefon und E-Mail-Adresse, Geburtsdatum, wenn angegeben\n- Beginn, Ende und Art der Mitgliedschaft, Verbandsnummer, Ehrungen und Jubiläen\n- Zugehörigkeit zu Untereinheiten (Korps) und Funktionen darin\n- weitere Angaben, die wir für die Vereinsarbeit festgelegt haben (Zusatzfelder)\n- Beiträge, Rechnungen und Zahlungen, ggf. eine abweichende Rechnungsanschrift mit Rechnungs-E-Mail, Bestellnummer und Leitweg-ID\n- Bankverbindung (IBAN, BIC, Kontoinhaber) und SEPA-Lastschriftmandat\n- Foto für die Mitgliederliste und den Mitgliedsausweis, wenn Sie eingewilligt haben\n\n3. Wofür und auf welcher Rechtsgrundlage\n- Mitgliederverwaltung nach unserer Satzung, Einladungen und Mitteilungen (Art. 6 Abs. 1 lit. b DSGVO)\n- Ehrungen und Jubiläen (Art. 6 Abs. 1 lit. b DSGVO)\n- Beiträge und Rechnungen, Einzug per SEPA-Lastschrift (Art. 6 Abs. 1 lit. b DSGVO); Aufbewahrung der Buchungsbelege nach steuerlichen Vorschriften (Art. 6 Abs. 1 lit. c DSGVO)\n- Kassenführung und Kassenprüfung (Art. 6 Abs. 1 lit. c DSGVO)\n- Termine, Zu- und Absagen zu Veranstaltungen und Teilnehmerlisten (Art. 6 Abs. 1 lit. b DSGVO)\n- Rundschreiben per E-Mail oder Post. Informationen, die keine offizielle Mitteilung sind, können Sie über den Link in jeder Mail abbestellen (Art. 6 Abs. 1 lit. b und f DSGVO)\n- Briefbogen: Name und Funktion der Vertretungsberechtigten und weiterer Funktionsträger stehen in der Fußzeile unserer Schreiben; eigene private Kontaktdaten erscheinen dort nur, wenn die Person sie selbst auswählt (Art. 6 Abs. 1 lit. b und f DSGVO)\n- Fotos und Mitgliedsausweis mit QR-Code nur mit Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Der QR-Code zeigt beim Scannen nur Name, Status der Mitgliedschaft und Zugehörigkeit.\n- Mitgliederbereich: Sie können Ihre Daten online einsehen und Änderungen melden (Art. 6 Abs. 1 lit. b DSGVO)\n\n4. Wer die Daten erhält\n- Verantwortliche der Untereinheiten (Korps): die Daten ihrer eigenen Mitglieder\n- unsere Bank und Ihre Bank für den Lastschrifteinzug\n- der Betreiber der Vereinsverwaltung HUBIplan ([Name und Anschrift des Betreibers]), der die Daten in unserem Auftrag speichert (Auftragsverarbeitung nach Art. 28 DSGVO)\n- Kassenprüfer und Behörden, soweit gesetzlich vorgeschrieben\n\n5. Wie lange wir die Daten speichern\nSolange Sie Mitglied sind. Nach dem Austritt löschen wir Ihre Daten nach 24 Monaten. Ausgenommen sind Angaben, die wir aufbewahren müssen, z. B. Buchungsbelege (bis zu 10 Jahre nach § 147 AO).\n\n6. Ihre Rechte\nSie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21). Eine Einwilligung, z. B. für Fotos, können Sie jederzeit für die Zukunft widerrufen. Wenden Sie sich dazu an vorstand@sv-musterstadt.test.\nSie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der Behörde des Bundeslands, in dem wir unseren Sitz haben.\n\n7. Pflicht zur Angabe\nFür die Mitgliedschaft brauchen wir:\n- bei Personen: Name, Vorname und Anschrift\n- bei Organisationen als Mitglied (z. B. Firmen, Vereine, Behörden): Name der Organisation und Anschrift\nOhne diese Angaben ist eine Aufnahme nicht möglich.\nAlle weiteren Angaben, auch das Geburtsdatum, sind freiwillig.\n\n8. HUBIplan-App\nMit der HUBIplan-App für Android sehen Sie dieselben Daten wie im Mitgliederbereich im Browser. Für jedes verbundene Gerät speichern wir einen Geräteschlüssel, die Bezeichnung des Geräts und den Zeitpunkt der letzten Nutzung (Art. 6 Abs. 1 lit. b DSGVO). Geräte können Sie jederzeit unter „Mein Konto“ abmelden.\nAuf Wunsch trägt die App Termine in einen Kalender auf Ihrem Gerät ein. Diese Einträge können andere Apps auf Ihrem Gerät lesen, denen Sie den Zugriff auf den Kalender erlaubt haben; ob der Kalender mit einem Dienst wie Google abgeglichen wird, bestimmen Sie in den Einstellungen Ihres Geräts.\n\nStand: 22.12.2026\n",
   "privacy_url": "",
   "public_key": "brS17BmU",
   "register_court": "Amtsgericht Musterstadt (erfunden)",
   "register_number": "VR 0003",
   "registered": true,
   "representatives": "",
   "responsible": "",
   "street": "",
   "updated_at": "2026-12-22T14:08:04.521709+01:00",
   "vat_id": ""
  },
  "missing": [],
  "organization": {
   "id": 5893,
   "name": "Schützenverein Musterstadt 1823 e.V.",
   "type": "club"
  },
  "owner": {
   "id": 5893,
   "is_self": true,
   "name": "Schützenverein Musterstadt 1823 e.V."
  },
  "preview": {
   "address": {
    "address_extra": "",
    "city": "Musterstadt",
    "country": "Deutschland",
    "postal_code": "12345",
    "street": "Am Schützenplatz 3"
   },
   "data_protection_officer": "",
   "email": "vorstand@sv-musterstadt.test",
   "extra_text": "",
   "legal_form": "eingetragener Verein",
   "name": "Schützenverein Musterstadt 1823 e.V.",
   "phone": "01234 000003",
   "register_court": "Amtsgericht Musterstadt (erfunden)",
   "register_number": "VR 0003",
   "registered": true,
   "representatives": [
    {
     "name": "Vera Vorstand",
     "role": "Vorstand"
    }
   ],
   "representatives_text": "",
   "responsible": "",
   "vat_id": "",
   "website": ""
  },
  "representatives": [
   {
    "name": "Vera Vorstand",
    "role": "Vorstand"
   }
  ],
  "template": "Datenschutzhinweise für Mitglieder von Schützenverein Musterstadt 1823 e.V.\n\nDieser Text wurde von HUBIplan aus den Einstellungen erzeugt. Bitte prüfen und ergänzen; er ersetzt keine rechtliche Beratung.\n\n1. Verantwortlich\nSchützenverein Musterstadt 1823 e.V., Am Schützenplatz 3, 12345 Musterstadt\nVertreten durch: Vera Vorstand (Vorstand)\nE-Mail: vorstand@sv-musterstadt.test, Telefon: 01234 000003\n\n2. Welche Daten wir verarbeiten\n- Name, Vorname, Anschrift, Telefon und E-Mail-Adresse, Geburtsdatum, wenn angegeben\n- Beginn, Ende und Art der Mitgliedschaft, Verbandsnummer, Ehrungen und Jubiläen\n- Zugehörigkeit zu Untereinheiten (Korps) und Funktionen darin\n- weitere Angaben, die wir für die Vereinsarbeit festgelegt haben (Zusatzfelder)\n- Beiträge, Rechnungen und Zahlungen, ggf. eine abweichende Rechnungsanschrift mit Rechnungs-E-Mail, Bestellnummer und Leitweg-ID\n- Bankverbindung (IBAN, BIC, Kontoinhaber) und SEPA-Lastschriftmandat\n- Foto für die Mitgliederliste und den Mitgliedsausweis, wenn Sie eingewilligt haben\n\n3. Wofür und auf welcher Rechtsgrundlage\n- Mitgliederverwaltung nach unserer Satzung, Einladungen und Mitteilungen (Art. 6 Abs. 1 lit. b DSGVO)\n- Ehrungen und Jubiläen (Art. 6 Abs. 1 lit. b DSGVO)\n- Beiträge und Rechnungen, Einzug per SEPA-Lastschrift (Art. 6 Abs. 1 lit. b DSGVO); Aufbewahrung der Buchungsbelege nach steuerlichen Vorschriften (Art. 6 Abs. 1 lit. c DSGVO)\n- Kassenführung und Kassenprüfung (Art. 6 Abs. 1 lit. c DSGVO)\n- Termine, Zu- und Absagen zu Veranstaltungen und Teilnehmerlisten (Art. 6 Abs. 1 lit. b DSGVO)\n- Rundschreiben per E-Mail oder Post. Informationen, die keine offizielle Mitteilung sind, können Sie über den Link in jeder Mail abbestellen (Art. 6 Abs. 1 lit. b und f DSGVO)\n- Briefbogen: Name und Funktion der Vertretungsberechtigten und weiterer Funktionsträger stehen in der Fußzeile unserer Schreiben; eigene private Kontaktdaten erscheinen dort nur, wenn die Person sie selbst auswählt (Art. 6 Abs. 1 lit. b und f DSGVO)\n- Veröffentlichung auf unserer Webseite: Name und Funktion von Vorstand und Ansprechpartnern sowie Würden und Chronik (Art. 6 Abs. 1 lit. f DSGVO, Widerspruch jederzeit möglich); Foto, persönliche E-Mail-Adresse und Telefonnummer nur mit Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)\n- Fotos und Mitgliedsausweis mit QR-Code nur mit Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Der QR-Code zeigt beim Scannen nur Name, Status der Mitgliedschaft und Zugehörigkeit.\n- Mitgliederbereich: Sie können Ihre Daten online einsehen und Änderungen melden (Art. 6 Abs. 1 lit. b DSGVO)\n\n4. Wer die Daten erhält\n- Verantwortliche der Untereinheiten (Korps): die Daten ihrer eigenen Mitglieder\n- unsere Bank und Ihre Bank für den Lastschrifteinzug\n- der Betreiber der Vereinsverwaltung HUBIplan ([Name und Anschrift des Betreibers]), der die Daten in unserem Auftrag speichert (Auftragsverarbeitung nach Art. 28 DSGVO)\n- Kassenprüfer und Behörden, soweit gesetzlich vorgeschrieben\n\n5. Wie lange wir die Daten speichern\nSolange Sie Mitglied sind. Nach dem Austritt löschen wir Ihre Daten nach 24 Monaten. Ausgenommen sind Angaben, die wir aufbewahren müssen, z. B. Buchungsbelege (bis zu 10 Jahre nach § 147 AO).\n\n6. Ihre Rechte\nSie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21). Eine Einwilligung, z. B. für Fotos, können Sie jederzeit für die Zukunft widerrufen. Wenden Sie sich dazu an vorstand@sv-musterstadt.test.\nSie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der Behörde des Bundeslands, in dem wir unseren Sitz haben.\n\n7. Pflicht zur Angabe\nFür die Mitgliedschaft brauchen wir:\n- bei Personen: Name, Vorname und Anschrift\n- bei Organisationen als Mitglied (z. B. Firmen, Vereine, Behörden): Name der Organisation und Anschrift\nOhne diese Angaben ist eine Aufnahme nicht möglich.\nBeim Online-Mitgliedsantrag fragen wir zusätzlich ab:\n- von allen: E-Mail-Adresse\n- bei Minderjährigen: Name und E-Mail-Adresse mindestens eines Erziehungsberechtigten\nAlle weiteren Angaben, auch das Geburtsdatum, sind freiwillig.\n\n8. HUBIplan-App\nMit der HUBIplan-App für Android sehen Sie dieselben Daten wie im Mitgliederbereich im Browser. Für jedes verbundene Gerät speichern wir einen Geräteschlüssel, die Bezeichnung des Geräts und den Zeitpunkt der letzten Nutzung (Art. 6 Abs. 1 lit. b DSGVO). Geräte können Sie jederzeit unter „Mein Konto“ abmelden.\nAuf Wunsch trägt die App Termine in einen Kalender auf Ihrem Gerät ein. Diese Einträge können andere Apps auf Ihrem Gerät lesen, denen Sie den Zugriff auf den Kalender erlaubt haben; ob der Kalender mit einem Dienst wie Google abgeglichen wird, bestimmen Sie in den Einstellungen Ihres Geräts.\n\nStand: 22.12.2026\n",
  "urls": {
   "imprint": "http://localhost:5173/impressum/brS17BmU",
   "privacy": "http://localhost:5173/datenschutz/brS17BmU"
  }
 }
]
