// Lernhilfen: alle Texte an einer Stelle. Vorlagen rufen nur <Why k="…" />,
// <Term k="…">, <HowTo k="…" /> und die Prüflisten mit dem Schlüssel auf.
//
// Regeln (Tests in src/test/Lernhilfen.test.tsx):
// - höchstens drei Sätze je Text, Kurzbeleg im Text, Quelle vollständig unten
// - „Warum?“ nennt, was dafür und was dagegen spricht und wann man was nimmt
// - jeder Begriff hat ein Beispiel mit Zahl und einer Lesart in Alltagssprache
// - Schlüssel der Entscheidungen = backend/accounts/learning_keys.json
//
// Sprachen: Deutsch ist die Quelle und zugleich der Schlüssel. Die englischen Fassungen
// stehen in ./en.json (deutscher Text → englischer Text, Glossarbegriffe mit dem deutschen
// Fachwort in Klammern) und werden mit dem übrigen Katalog geladen. Quellenangaben bleiben
// deutsch, es sind deutsche Gesetze.

import { learningText } from '../i18n/index.ts'

export const LANGUAGES = ['de'] as const
export type Lang = (typeof LANGUAGES)[number]
/** `neutral`: Fassung ohne Schützenwörter für Vereine ohne Modul Schießsport (UX-Audit VW-13). */
export type Text = Record<Lang, string> & { neutral?: string }

/** Schießsport an der gezeigten Einheit; setzt LearningContext (ohne Kontext: an). */
let schiessen = true
export function setLearningShooting(on: boolean): void {
  schiessen = on
}

export function tr(text: Text): string {
  return learningText(!schiessen && text.neutral ? text.neutral : text.de)
}

// --- Quellen (wiederverwendbar, jede nur einmal) ---

export interface Source {
  /** vollständige Angabe */
  full: string
  url?: string
}

const SOURCES_DATA = {
  bgb: {
    full: 'Bürgerliches Gesetzbuch (BGB) in der Fassung der Bekanntmachung vom 2. Januar 2002 (BGBl. I S. 42, 2909; 2003 I S. 738), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/bgb/',
  },
  ao: {
    full: 'Abgabenordnung (AO) in der Fassung der Bekanntmachung vom 1. Oktober 2002 (BGBl. I S. 3866; 2003 I S. 61), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/ao_1977/',
  },
  ustg: {
    full: 'Umsatzsteuergesetz (UStG) in der Fassung der Bekanntmachung vom 21. Februar 2005 (BGBl. I S. 386), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/ustg_1980/',
  },
  ustae: {
    full: 'Bundesministerium der Finanzen: Umsatzsteuer-Anwendungserlass (UStAE) vom 1. Oktober 2010 (BStBl. I S. 846), Abschnitt 1.4 „Mitgliederbeiträge“, in der jeweils geltenden Fassung.',
    url: 'https://www.bundesfinanzministerium.de/Web/DE/Themen/Steuern/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/umsatzsteuer-anwendungserlass.html',
  },
  kstg: {
    full: 'Körperschaftsteuergesetz (KStG) in der Fassung der Bekanntmachung vom 15. Oktober 2002 (BGBl. I S. 4144), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/kstg_1977/',
  },
  gobd: {
    full: 'Bundesministerium der Finanzen: Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern, Aufzeichnungen und Unterlagen in elektronischer Form sowie zum Datenzugriff (GoBD), BMF-Schreiben vom 28. November 2019 (BStBl. I S. 1269), in der jeweils geltenden Fassung.',
    url: 'https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Weitere_Steuerthemen/Abgabenordnung/2019-11-28-GoBD.html',
  },
  dsgvo: {
    full: 'Verordnung (EU) 2016/679 des Europäischen Parlaments und des Rates vom 27. April 2016 (Datenschutz-Grundverordnung, DSGVO), ABl. L 119 vom 4. Mai 2016, S. 1.',
    url: 'https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679',
  },
  bdsg: {
    full: 'Bundesdatenschutzgesetz (BDSG) vom 30. Juni 2017 (BGBl. I S. 2097), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/bdsg_2018/',
  },
  kug: {
    full: 'Gesetz betreffend das Urheberrecht an Werken der bildenden Künste und der Photographie (Kunsturhebergesetz, KUG) vom 9. Januar 1907 (RGBl. S. 7), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/kunsturhg/',
  },
  ddg: {
    full: 'Digitale-Dienste-Gesetz (DDG) vom 6. Mai 2024 (BGBl. 2024 I Nr. 149), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/ddg/',
  },
  epcSdd: {
    full: 'European Payments Council (2024). SEPA Direct Debit Core Scheme Rulebook (EPC016-06, 2025 Version 1.0, gültig ab 5. Oktober 2025).',
    url: 'https://www.europeanpaymentscouncil.eu/what-we-do/sepa-direct-debit/sepa-direct-debit-core-rulebook',
  },
  epcQr: {
    full: 'European Payments Council (2022). Quick Response Code: Guidelines to Enable Data Capture for the Initiation of a SEPA Credit Transfer (EPC069-12, Version 3.0).',
    url: 'https://www.europeanpaymentscouncil.eu/document-library/guidance-documents/quick-response-code-guidelines-enable-data-capture-initiation',
  },
  bbkCi: {
    full: 'Deutsche Bundesbank: Gläubiger-Identifikationsnummer (Antragstellung und Ausgabe).',
    url: 'https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/serviceangebot/sepa/glaeubiger-identifikationsnummer',
  },
  estg: {
    full: 'Einkommensteuergesetz (EStG) in der Fassung der Bekanntmachung vom 8. Oktober 2009 (BGBl. I S. 3366, 3862), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/estg/',
  },
  estdv: {
    full: 'Einkommensteuer-Durchführungsverordnung 2000 (EStDV 2000) in der Fassung der Bekanntmachung vom 10. Mai 2000 (BGBl. I S. 717), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/estdv_1955/',
  },
  ustdv: {
    full: 'Umsatzsteuer-Durchführungsverordnung (UStDV) in der Fassung der Bekanntmachung vom 21. Februar 2005 (BGBl. I S. 434), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/ustdv_1980/',
  },
  mstv: {
    full: 'Staatsvertrag zur Modernisierung der Medienordnung in Deutschland, Artikel 1: Medienstaatsvertrag (MStV), in Kraft seit 7. November 2020, in der jeweils geltenden Fassung.',
    url: 'https://www.die-medienanstalten.de/service/rechtsgrundlagen/gesetze-und-staatsvertraege',
  },
  tdddg: {
    full: 'Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG) vom 23. Juni 2021 (BGBl. I S. 1982), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/ttdsg/',
  },
  eughFashionId: {
    full: 'Gerichtshof der Europäischen Union, Urteil vom 29. Juli 2019, Rechtssache C-40/17 (Fashion ID), ECLI:EU:C:2019:629.',
    url: 'https://curia.europa.eu/juris/liste.jsf?num=C-40/17',
  },
  wcag: {
    full: 'World Wide Web Consortium (W3C): Web Content Accessibility Guidelines (WCAG) 2.2, W3C Recommendation vom 5. Oktober 2023.',
    url: 'https://www.w3.org/TR/WCAG22/',
  },
  dkCamt: {
    full: 'Die Deutsche Kreditwirtschaft: Spezifikation der Datenformate, Anlage 3 der Schnittstellenspezifikation für die Datenfernübertragung (DFÜ-Abkommen), Kontoauszug camt.053 nach ISO 20022, in der jeweils geltenden Fassung.',
    url: 'https://www.ebics.de/de/datenformate',
  },
  dsbSpo: {
    full: 'Deutscher Schützenbund e. V.: Sportordnung (Regelwerk für das sportliche Schießen), in der jeweils geltenden Fassung.',
    url: 'https://www.dsb.de/fileadmin/dsb/sportordnung/',
  },
  ksvg: {
    full: 'Gesetz über die Sozialversicherung der selbständigen Künstler und Publizisten (Künstlersozialversicherungsgesetz, KSVG) vom 27. Juli 1981 (BGBl. I S. 705), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/ksvg/',
  },
  erechv: {
    full: 'Verordnung über die elektronische Rechnungsstellung im öffentlichen Auftragswesen des Bundes (E-Rechnungsverordnung, ERechV) vom 13. Oktober 2017 (BGBl. I S. 3555), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/erechv/',
  },
  epcB2b: {
    full: 'European Payments Council: SEPA Direct Debit Business to Business Scheme Rulebook (EPC222-07), in der jeweils geltenden Fassung.',
    url: 'https://www.europeanpaymentscouncil.eu/what-we-do/sepa-direct-debit',
  },
  sgb8: {
    full: 'Sozialgesetzbuch (SGB) Achtes Buch (VIII) – Kinder- und Jugendhilfe – in der Fassung der Bekanntmachung vom 11. September 2012 (BGBl. I S. 2022), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/sgb_8/',
  },
  bmfSponsoring: {
    full: 'Bundesministerium der Finanzen: Ertragsteuerliche Behandlung des Sponsoring, Schreiben vom 18. Februar 1998 (BStBl I S. 212); Anwendungserlass zur Abgabenordnung (AEAO) zu § 64 Abs. 1 AO, in der jeweils geltenden Fassung.',
  },
  uwg: {
    full: 'Gesetz gegen den unlauteren Wettbewerb (UWG) in der Fassung der Bekanntmachung vom 3. März 2010 (BGBl. I S. 254), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/uwg_2004/',
  },
  urhg: {
    full: 'Gesetz über Urheberrecht und verwandte Schutzrechte (Urheberrechtsgesetz, UrhG) vom 9. September 1965 (BGBl. I S. 1273), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/urhg/',
  },
  vgg: {
    full: 'Gesetz über die Wahrnehmung von Urheberrechten und verwandten Schutzrechten durch Verwertungsgesellschaften (Verwertungsgesellschaftengesetz, VGG) vom 24. Mai 2016 (BGBl. I S. 1190), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/vgg/',
  },
  markeng: {
    full: 'Gesetz über den Schutz von Marken und sonstigen Kennzeichen (Markengesetz, MarkenG) vom 25. Oktober 1994 (BGBl. I S. 3082; 1995 I S. 156; 1996 I S. 682), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/markeng/',
  },
  brkg: {
    full: 'Bundesreisekostengesetz (BRKG) vom 26. Mai 2005 (BGBl. I S. 1418), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/brkg_2005/',
  },
  waffg: {
    full: 'Waffengesetz (WaffG) vom 11. Oktober 2002 (BGBl. I S. 3970, 4592; 2003 I S. 1957), in der jeweils geltenden Fassung.',
    url: 'https://www.gesetze-im-internet.de/waffg_2002/',
  },
  vwvfg: {
    full: 'Verwaltungsverfahrensgesetz (VwVfG) in der Fassung der Bekanntmachung vom 23. Januar 2003 (BGBl. I S. 102), in der jeweils geltenden Fassung; für Landesbehörden gelten die gleichlautenden Landesgesetze.',
    url: 'https://www.gesetze-im-internet.de/vwvfg/',
  },
  aeao: {
    full: 'Bundesministerium der Finanzen: Anwendungserlass zur Abgabenordnung (AEAO) vom 31. Januar 2014 (BStBl. I S. 290), zu § 52, in der jeweils geltenden Fassung.',
    url: 'https://ao.bundesfinanzministerium.de/',
  },
} satisfies Record<string, Source>

export type SourceKey = keyof typeof SOURCES_DATA
export const SOURCES: Record<SourceKey, Source> = SOURCES_DATA

/** Nennt der Text einen Geldbetrag? Solche Texte mit Quelle brauchen `asOf`. */
export const AMOUNT = /\d[\d.]*(?:,\d+)?\s*(?:€|Euro|Cent)/

// --- Entscheidungen („Warum?“) ---

export const PHASES = {
  setup: { de: 'Einrichten' },
  billing: { de: 'Abrechnen' },
  closing: { de: 'Buchen und Abschließen' },
  privacy: { de: 'Mitglieder und Datenschutz' },
  donations: { de: 'Spenden bestätigen' },
  website: { de: 'Webseite und Verbund' },
  competitions: { de: 'Wettbewerbe' },
  meetings: { de: 'Versammlungen' },
  organizing: { de: 'Helfer, Belegung und Ausleihe' },
  communication: { de: 'Rundschreiben und Dokumente' },
  music: { de: 'Musik und Noten' },
} satisfies Record<string, Text>
export type PhaseKey = keyof typeof PHASES

/** Freischaltung: Modul der Organisation, ohne das eine Hilfe nicht erscheint. */
export type Feature =
  | 'billing'
  | 'finance'
  | 'events'
  | 'platform'
  | 'website'
  | 'competitions'
  /** nur mit Modul Schießsport: Ringe, Scheiben, Vogelschießen (UX-Audit VW-13) */
  | 'shooting'
  | 'tax'
  | 'meetings'
  | 'helpers'
  | 'material'
  | 'bookings'
  | 'surveys'
  | 'obligations'
  | 'qualifications'
  | 'circulars'
  | 'music'
  | 'docs'
  | 'expenses'
  | 'training'
  | 'orders'
  | 'pinboard'
  | 'api'
  | 'grants'
  | 'tabs'
  | 'punchcards'
  | 'workhours'
  | 'teams'

export interface Decision {
  title: Text
  text: Text
  sources: SourceKey[]
  /** Ort in der Anwendung, fürs Glossar */
  place: Text
  /** Jahr, in dem die genannten Beträge am Gesetz geprüft wurden (Pflicht bei Beträgen) */
  asOf?: number
  phase: PhaseKey
  /** Grundlagen: nur bei eingeschalteten Lernhilfen */
  basic?: boolean
  /** nur beim ersten Vorkommen pro Seite */
  once?: boolean
  feature?: Feature
}

const d = (de: string): Text => ({ de })
/** Text mit vereinsneutraler Fassung (ohne Modul Schießsport) */
const n = (de: string, neutral: string): Text => ({ de, neutral })

const DECISIONS_DATA = {
  member_type_active: {
    title: d('Wann ist eine Mitgliedsart „aktiv“?'),
    text: d(
      'Aktive Mitglieder zählen getrennt, etwa beim Verbandsbeitrag je aktivem Mitglied und in der Entwicklung; passive zahlen oft weniger und nehmen weniger am Vereinsleben teil. Eine feine Einteilung hilft bei Meldung und Beitrag, kostet aber Pflege, wenn Mitglieder oft wechseln. Richte dich nach Satzung oder Beitragsordnung, die festlegen, welche Gruppen es gibt und was sie zahlen (§ 58 Nr. 2 BGB).',
    ),
    sources: ['bgb'],
    place: d('Mitgliedsart bearbeiten'),
    phase: 'setup',
  },
  member_type_duration: {
    title: d('Welche Zeiten zählen für die Mitgliedsdauer?'),
    text: d(
      'Zählt eine Art für die Dauer, fließen ihre Zeiten in Jubiläen und Ehrungen ein. Dafür spricht, dass Treue auch als passives Mitglied gewürdigt wird; dagegen, wenn die Ehrenordnung nur aktive Jahre zählt. Übernimm die Regel aus Satzung oder Ehrenordnung, damit Ehrungen für alle gleich berechnet werden.',
    ),
    sources: [],
    place: d('Mitgliedsart bearbeiten'),
    phase: 'setup',
  },
  member_type_reported: {
    title: d('Welche Mitglieder an den Dachverband melden?'),
    text: d(
      'Gemeldete Mitglieder gibt der Verein mit ihren Daten an den Dachverband weiter, der danach seine Beiträge berechnet. Jede Weitergabe braucht eine Rechtsgrundlage und soll sich auf das Nötige beschränken (Art. 5 Abs. 1 lit. c, Art. 6 Abs. 1 DSGVO). Melde die Arten, die laut Satzung des Dachverbands zu melden sind, und keine darüber hinaus.',
    ),
    sources: ['dsgvo'],
    place: d('Mitgliedsart bearbeiten (mit Dachverband)'),
    phase: 'setup',
  },
  fiscal_year: {
    title: d('Kalenderjahr oder abweichendes Geschäftsjahr?'),
    text: d(
      'Das Kalenderjahr passt zur Steuer, denn die Körperschaftsteuer wird nach dem Kalenderjahr ermittelt (§ 7 Abs. 3 KStG). Ein abweichendes Geschäftsjahr passt, wenn sich das Vereinsjahr nach einer Saison oder einem Fest richtet, kann aber zusätzliche Aufstellungen für das Finanzamt nötig machen. Maßgeblich ist, was die Satzung bestimmt.',
    ),
    sources: ['kstg', 'bgb'],
    place: d('Organisation bearbeiten → Geschäftsjahr'),
    phase: 'setup',
  },
  age_brackets: {
    title: d('Altersstufen oder eigene Mitgliedsart?'),
    text: d(
      'Altersstufen setzen den Beitrag automatisch nach dem Alter zu Beginn des Geschäftsjahrs, ohne dass du die Mitgliedsart wechseln musst. Eine eigene Mitgliedsart wie „Jugend“ ist besser, wenn sich mit dem Alter auch Rechte oder die Meldung ändern. Unterschiedliche Beiträge brauchen eine Grundlage in Satzung oder Beitragsordnung (§ 58 Nr. 2 BGB).',
    ),
    sources: ['bgb'],
    place: d('Beitragsregeln → Altersstufen'),
    phase: 'setup',
    feature: 'billing',
  },
  billing_cycle: {
    title: d('Jährlich oder öfter abrechnen?'),
    text: d(
      'Jährlich abrechnen spart Arbeit, Porto und Bankgebühren je Lastschrift. Halb- oder vierteljährlich verteilt hohe Beiträge auf kleinere Beträge, vervielfacht aber Läufe und Mahnungen. Was gilt, legen Satzung oder Beitragsordnung fest (§ 58 Nr. 2 BGB).',
    ),
    sources: ['bgb'],
    place: d('Beitragsregeln → Abrechnung und Rechnung'),
    phase: 'setup',
    feature: 'billing',
  },
  pro_rata: {
    title: d('Beitrag bei Eintritt im laufenden Zeitraum anteilig?'),
    text: d(
      'Anteilig heißt: Wer im Lauf des Zeitraums eintritt oder austritt, zahlt nur die angefangenen Abschnitte, je nach Wahl Monate, Quartale oder Halbjahre. Je Monat wirkt am gerechtesten, macht die Beträge aber krumm; Quartal und Halbjahr ergeben runde Beträge. Steht dazu nichts in Satzung oder Beitragsordnung, sollte der Vorstand eine Regel beschließen und für alle gleich anwenden (§ 58 Nr. 2 BGB).',
    ),
    sources: ['bgb'],
    place: d('Beitragsregeln → Abrechnung und Rechnung'),
    phase: 'setup',
    feature: 'billing',
  },
  due_days: {
    title: d('Wie lang soll das Zahlungsziel sein?'),
    text: d(
      'Das Zahlungsziel ist die Frist vom Rechnungsdatum bis zur Fälligkeit. Sicher in Verzug kommt ein Mitglied erst durch eine Mahnung nach der Fälligkeit (§ 286 Abs. 1 BGB). Eine kurze Frist bringt das Geld früher, aber mehr Mahnungen; eine lange Frist wirkt umgekehrt.',
    ),
    sources: ['bgb'],
    place: d('Beitragsregeln → Abrechnung und Rechnung'),
    phase: 'setup',
    basic: true,
    feature: 'billing',
  },
  giro_qr: {
    title: d('QR-Code auf der Rechnung?'),
    text: d(
      'Der QR-Code enthält Empfänger, IBAN, Betrag und Verwendungszweck, sodass Mitglieder ihn mit der Banking-App scannen, statt abzutippen (EPC069-12). Das vermeidet Tippfehler und falsche Verwendungszwecke; nicht jede Banking-App liest ihn. Er lohnt sich, sobald Mitglieder überweisen statt per Lastschrift zu zahlen.',
    ),
    sources: ['epcQr'],
    place: d('Beitragsregeln → Abrechnung und Rechnung'),
    phase: 'setup',
    basic: true,
    feature: 'billing',
  },
  sepa_use: {
    title: d('Lastschrift oder Überweisung?'),
    text: d(
      'Per Lastschrift kommt der Beitrag pünktlich und ohne Mahnung; dafür brauchst du Gläubiger-ID, Mandate und eine Vorabankündigung. Zahler können eine Lastschrift innerhalb von acht Wochen ohne Begründung zurückgeben, was den Verein Bankgebühren kosten kann (§ 675x BGB, EPC016-06). Je mehr Mitglieder zahlen, desto mehr Arbeit spart die Lastschrift; bei wenigen reicht oft die Überweisung.',
    ),
    sources: ['bgb', 'epcSdd'],
    place: d('Beitragsregeln → SEPA-Lastschrift'),
    phase: 'setup',
    feature: 'billing',
  },
  prenotification: {
    title: d('Wie viele Tage Vorabankündigung?'),
    text: d(
      'Vor jedem Einzug kündigst du Betrag und Datum an, nach dem SEPA-Regelwerk 14 Kalendertage vorher, wenn nichts anderes vereinbart ist (EPC016-06). Eine kürzere Frist beschleunigt den Lauf, gilt aber nur, wenn sie im Mandat oder in den Beitragsbedingungen steht. Ohne solche Vereinbarung nimm 14 Tage.',
    ),
    sources: ['epcSdd'],
    place: d('Beitragsregeln → SEPA-Lastschrift'),
    phase: 'setup',
    feature: 'billing',
  },
  vat_show: {
    title: d('Umsatzsteuer auf Rechnungen ausweisen?'),
    text: d(
      'Echte Mitgliedsbeiträge, die alle für den Vereinszweck zahlen, sind kein steuerbarer Umsatz; auf sie gehört keine Umsatzsteuer (UStAE 1.4). Steuer weist du nur für Leistungen gegen Entgelt aus, etwa Verkauf oder Werbung, und nur, wenn der Verein kein Kleinunternehmer ist (§ 19 UStG). Wer Steuer ausweist, ohne sie zu schulden, schuldet sie trotzdem (§ 14c UStG); frag im Zweifel das Finanzamt oder eine Steuerberatung.',
    ),
    sources: ['ustae', 'ustg'],
    place: d('Beitragsregeln → Umsatzsteuer'),
    phase: 'setup',
    feature: 'billing',
  },
  dunning_levels: {
    title: d('Wie viele Mahnstufen und welche Gebühr?'),
    text: d(
      'Mehr Stufen geben säumigen Mitgliedern mehr Gelegenheit, kosten aber Zeit und verzögern Ausschluss oder Mahnbescheid. Gebühren über die tatsächlichen Kosten wie Porto hinaus brauchen eine Grundlage in Satzung oder Beitragsordnung (§§ 280 Abs. 2, 286, 58 Nr. 2 BGB). Beginne mit einer freundlichen Erinnerung ohne Gebühr und füge Stufen hinzu, wenn danach noch viel offen bleibt.',
    ),
    sources: ['bgb'],
    place: d('Beitragsregeln → Mahnstufen'),
    phase: 'setup',
    feature: 'billing',
  },
  tax_areas: {
    title: d('Kategorien steuerlichen Bereichen zuordnen?'),
    text: d(
      'Gemeinnützige Vereine trennen ideellen Bereich, Vermögensverwaltung, Zweckbetrieb und wirtschaftlichen Geschäftsbetrieb, weil nur Letzterer steuerpflichtig sein kann (§§ 14, 64, 65 AO). Bleiben die Einnahmen aus Verkauf, Festen und Werbung einschließlich Umsatzsteuer bis 50.000 € im Jahr, fallen darauf keine Körperschaft- und Gewerbesteuer an. Liegen alle wirtschaftlichen Einnahmen samt Zweckbetrieben unter dieser Grenze, entfällt meist auch die Prüfung, ob ein Zweckbetrieb vorliegt (§ 64 Abs. 3 AO); schalte die Zuordnung ein, bevor der Verein sie erreicht.',
    ),
    sources: ['ao'],
    asOf: 2026,
    place: d('Finanzen → Einrichtung → Kategorien'),
    phase: 'setup',
    feature: 'finance',
  },
  unit_tax_independent: {
    title: d('Untereinheit steuerlich selbständig?'),
    text: d(
      'Abteilungen, Züge oder Gruppen mit eigener Kasse sind steuerlich fast immer Teil des Vereins. Ihre Einnahmen zählen dort zusammen, auch für die Freigrenze des wirtschaftlichen Geschäftsbetriebs; ein Verein darf sich dafür nicht in Abteilungen aufteilen (§ 64 Abs. 4 AO). Schalte den Schalter nur ein, wenn die Einheit ein eigener Verein mit eigener Steuernummer und eigenem Bescheid ist.',
    ),
    sources: ['ao'],
    place: d('Einstellungen → Untereinheiten → Eigener Arbeitsbereich'),
    phase: 'setup',
    feature: 'finance',
  },
  opening_balance: {
    title: d('Anfangsbestand mit Stichtag?'),
    text: d(
      'Der Anfangsbestand ist der Kontostand am Stichtag, ab dem du in HUBIplan buchst, meist der Beginn des Geschäftsjahrs. Nimm ihn aus Kontoauszug oder letztem Kassenbericht; ein geschätzter Wert geht schneller, zieht sich aber als Differenz durch jeden späteren Bericht. Die Rechenschaft des Vorstands verlangt eine lückenlose Zusammenstellung von Einnahmen und Ausgaben (§ 259 Abs. 1 BGB).',
    ),
    sources: ['bgb'],
    place: d('Finanzen → Einrichtung → Konten'),
    phase: 'setup',
    basic: true,
    feature: 'finance',
  },
  role_represents: {
    title: d('Wer vertritt die Einheit nach § 26 BGB?'),
    text: d(
      'Wer die Einheit nach § 26 BGB vertritt, schließt Verträge für sie und steht im Vereinsregister und im Impressum (§ 5 DDG). Kreuze das nur bei Rollen an, die die Satzung als Vorstand im Sinne des § 26 BGB nennt, nicht beim erweiterten Vorstand. Viele Vertretungsberechtigte machen den Verein beweglich, erhöhen aber das Risiko ungewollter Verpflichtungen.',
    ),
    sources: ['bgb', 'ddg'],
    place: d('Rollen bearbeiten'),
    phase: 'setup',
  },
  role_permissions: {
    title: d('Nur die nötigen Berechtigungen vergeben?'),
    text: d(
      'Jede Berechtigung öffnet Personendaten; vergib nur, was eine Rolle für ihre Aufgabe braucht (Art. 5 Abs. 1 lit. f, Art. 25 Abs. 2 DSGVO). Weite Rechte sind bequem, wenn wenige alles machen, erhöhen aber Fehler und Schaden bei verlorenen Zugangsdaten. Leg lieber eine Rolle mehr an, etwa „Kasse“ ohne Mitgliederverwaltung, als eine Sammelrolle für alle.',
    ),
    sources: ['dsgvo'],
    place: d('Rollen bearbeiten'),
    phase: 'setup',
  },
  collection_date: {
    title: d('Welches Einzugsdatum wählen?'),
    text: d(
      'Das Einzugsdatum muss ein Bankarbeitstag sein und nach Ablauf der Vorabankündigung liegen (EPC016-06). Ein frühes Datum bringt das Geld schneller; ein Datum kurz nach dem Monatsanfang trifft oft gedeckte Konten und kann Rücklastschriften sparen. Zieh nicht vor der Fälligkeit der Rechnungen ein.',
    ),
    sources: ['epcSdd'],
    place: d('Neuer Lastschriftlauf'),
    phase: 'billing',
    feature: 'billing',
  },
  paper_mandate: {
    title: d('Was gehört zu einem schriftlichen Mandat?'),
    text: d(
      'Ein Mandat nennt unter anderem Zahler, IBAN, Gläubiger-ID, Mandatsreferenz, Datum und Unterschrift (EPC016-06). Bewahre das Original auf, solange du darauf einziehst und danach Rückfragen möglich sind; Mandate aus dem Mitgliederbereich speichert HUBIplan selbst. Ohne Nachweis muss der Verein eine bestrittene Lastschrift noch bis 13 Monate später erstatten (§§ 675u, 676b Abs. 2 BGB).',
    ),
    sources: ['epcSdd', 'bgb'],
    place: d('Lastschrift → Mandate → Schriftliches Mandat erfassen'),
    phase: 'billing',
    basic: true,
    feature: 'billing',
  },
  invoice_date: {
    title: d('Welches Rechnungsdatum für den Beitragslauf?'),
    text: d(
      'Ab dem Rechnungsdatum läuft das Zahlungsziel; an dessen Ende ist der Betrag fällig (§ 271 BGB). Ein Datum kurz vor dem Versand ist richtig; ein rückdatiertes verkürzt den Mitgliedern die Frist, ein spätes verschiebt den Geldeingang.',
    ),
    sources: ['bgb'],
    place: d('Neuer Beitragslauf'),
    phase: 'billing',
    basic: true,
    feature: 'billing',
  },
  dunning_send: {
    title: d('Mahnung per E-Mail oder Brief?'),
    text: d(
      'Per E-Mail ist die Mahnung schnell und kostenlos, per Brief lässt sich der Zugang besser belegen. Eine Mahnung wirkt erst, wenn sie zugeht (§ 130 Abs. 1, § 286 Abs. 1 BGB). Für die Erinnerung reicht meist E-Mail; vor Ausschluss oder Mahnbescheid ist ein Brief sicherer.',
    ),
    sources: ['bgb'],
    place: d('Rechnungen → Fällige Mahnungen'),
    phase: 'billing',
    feature: 'billing',
  },
  receipts: {
    title: d('Zu jeder Buchung ein Beleg?'),
    text: d(
      'Ohne Beleg lässt sich eine Buchung bei der Kassenprüfung und vor dem Finanzamt nicht nachweisen; der Grundsatz lautet „keine Buchung ohne Beleg“ (GoBD). Buchungsbelege sind acht Jahre aufzubewahren (§ 147 Abs. 1 Nr. 4, Abs. 3 AO). Den Beleg gleich bei der Buchung hochzuladen kostet einen Moment, spart aber die Suche vor dem Abschluss.',
    ),
    sources: ['gobd', 'ao'],
    place: d('Kassenbuch → Buchung erfassen'),
    phase: 'closing',
    basic: true,
    once: true,
    feature: 'finance',
  },
  closing_lock: {
    title: d('Abgeschlossenes Jahr sperren, statt es zu ändern?'),
    text: d(
      'Nach dem Abschluss ist das Jahr gesperrt, damit der geprüfte Kassenbericht gilt und spätere Änderungen sichtbar bleiben (§ 146 Abs. 4 AO). Das schützt vor stillen Korrekturen, kostet aber Beweglichkeit: Fehler korrigierst du dann mit einer Gegenbuchung im laufenden Jahr. Schließe erst ab, wenn die Kassenprüfer fertig sind.',
    ),
    sources: ['ao'],
    place: d('Abschluss → Jahresabschluss'),
    phase: 'closing',
    feature: 'finance',
  },
  booking_fixed: {
    title: d('Warum nur noch Storno statt Ändern oder Löschen?'),
    text: d(
      'Der ursprüngliche Inhalt einer Buchung muss feststellbar bleiben (§ 146 Abs. 4 AO), deshalb ist sie nach Ablauf des Folgemonats festgeschrieben (GoBD) und nur am Tag der Erfassung löschbar. Danach korrigierst du mit einem Storno: Eine Gegenbuchung hebt die falsche Buchung auf, beide bleiben sichtbar, und die richtige legst du neu an. Das ist umständlicher, macht aber jede Korrektur für Kassenprüfer und Finanzamt nachvollziehbar.',
    ),
    sources: ['ao', 'gobd'],
    place: d('Kassenbuch → Buchung'),
    phase: 'closing',
    basic: true,
    feature: 'finance',
  },
  cash_audit: {
    title: d('Was prüfen die Kassenprüfer?'),
    text: d(
      'Kassenprüfer sieht das Gesetz nicht vor; ihre Aufgaben bestimmt die Satzung. Sie prüfen meist, ob jede Buchung belegt ist, die Bestände zu Kontoauszügen und Barkasse passen und Ausgaben durch Beschlüsse gedeckt sind. Ihr Bericht hilft der Mitgliederversammlung, über die Entlastung des Vorstands zu entscheiden, der Rechenschaft schuldet (§ 27 Abs. 3, §§ 666, 259 BGB).',
    ),
    sources: ['bgb'],
    place: d('Abschluss → Jahresabschluss'),
    phase: 'closing',
    basic: true,
    feature: 'finance',
  },
  cash_count: {
    title: d('Warum die Barkasse regelmäßig zählen, und zu zweit?'),
    text: d(
      'Die Barkasse muss jederzeit nachprüfbar sein: Gezähltes Geld und Kassenbuch sollen übereinstimmen (Kassensturzfähigkeit, § 146 Abs. 1 AO). Ein Zählprotokoll mit Stückelung belegt den Stand und macht eine Differenz mit Grund nachvollziehbar; eine zweite Person schützt den Kassierer vor Verdacht, kostet aber einen Termin mehr. Zähle mindestens zum Monats- und Jahresende und immer, wenn die Kasse übergeben wird.',
    ),
    sources: ['ao'],
    place: d('Finanzen → Kassenzählung'),
    phase: 'closing',
    feature: 'finance',
  },
  event_cash: {
    title: d('Warum die Tageseinnahme am Fest rückwärts ermitteln?'),
    text: d(
      'Ohne Registrierkasse wird nicht jeder Verkauf einzeln erfasst; die Einnahme ergibt sich aus Endbestand minus Wechselgeld plus bar bezahlte Ausgaben und Entnahmen (offene Ladenkasse, § 146 Abs. 1 AO). Das ist einfach, verlangt aber ein lückenloses Zählprotokoll am Ende, denn ohne es lässt sich die Einnahme nicht belegen. Eine elektronische Kasse wäre genauer, braucht aber eine zertifizierte Sicherheitseinrichtung (§ 146a AO).',
    ),
    sources: ['ao'],
    place: d('Finanzen → Kassenzählung → Kassenbericht Fest'),
    phase: 'closing',
    feature: 'finance',
  },
  reopen_closing: {
    title: d('Warum braucht das Aufheben eines Abschlusses einen Grund?'),
    text: d(
      'Ein abgeschlossenes Jahr ist die Grundlage für Kassenprüfung und Entlastung; wird es wieder geöffnet, muss erkennbar bleiben, was vorher galt (§ 146 Abs. 4 AO, GoBD). Deshalb bleibt der alte Stand mit Grund, Person und Zeit erhalten, und beim erneuten Abschluss siehst du die Unterschiede. Hebe einen Abschluss nur für echte Fehler auf, etwa einen vergessenen Beleg, und informiere die Kassenprüfer.',
    ),
    sources: ['ao', 'gobd'],
    place: d('Abschluss → Jahresabschluss'),
    phase: 'closing',
    feature: 'finance',
  },
  retention_end: {
    title: d('Wann dürfen alte Kassendaten weg?'),
    text: d(
      'Belege sind 8 Jahre, Bücher und Abschlüsse 10 Jahre aufzubewahren, gerechnet ab Ende des Kalenderjahres (§ 147 Abs. 3 und 4 AO). Danach verlangt der Datenschutz, Personendaten zu löschen; das schützt ehemalige Mitglieder und Spender, ist aber endgültig (Art. 5 Abs. 1 lit. e DSGVO). Bereinige nicht, solange Steuern dieser Jahre noch festgesetzt werden können, etwa während einer Betriebsprüfung (§ 147 Abs. 3 AO).',
    ),
    sources: ['ao', 'dsgvo'],
    place: d('Abschluss → Jahresabschluss'),
    phase: 'closing',
    feature: 'finance',
  },
  reserves: {
    title: d('Wann braucht der Verein eine Rücklage?'),
    text: d(
      'Ein steuerbegünstigter Verein muss seine Mittel grundsätzlich bis Ende des übernächsten Jahres verwenden; Vereine mit Einnahmen bis 100.000 € im Jahr sind davon befreit (§ 55 Abs. 1 Nr. 5 AO). Wer für ein Vorhaben spart, etwa eine größere Anschaffung oder ein Jubiläumsfest, bildet dafür eine Rücklage (§ 62 Abs. 1 AO). Rücklagen machen Sparen nachvollziehbar, binden aber Geld und brauchen einen Beschluss mit Zweck.',
    ),
    sources: ['ao'],
    asOf: 2026,
    place: d('Finanzen → Rücklagen'),
    phase: 'closing',
    feature: 'finance',
  },
  datev_accounts: {
    title: d('Warum braucht jede Kategorie ein DATEV-Konto?'),
    text: d(
      'Die Steuerberatung bucht nach einem Kontenrahmen (SKR 42 oder SKR 49). Jede Einnahme und Ausgabe braucht dort ein Sachkonto, sonst landet sie auf einem Sammelkonto und muss von Hand umgebucht werden (GoBD). Stimme die Konten vorher mit der Steuerberatung ab, dann geht der Export jedes Jahr ohne Nacharbeit.',
    ),
    sources: ['gobd'],
    place: d('Finanzen → Einrichtung → Konten'),
    phase: 'setup',
    feature: 'finance',
  },
  deletion_period: {
    title: d('Wie lange Daten nach dem Austritt behalten?'),
    text: d(
      'Personendaten dürfen nicht länger gespeichert werden als nötig (Art. 5 Abs. 1 lit. e, Art. 17 Abs. 1 lit. a DSGVO). Eine kurze Frist schützt ehemalige Mitglieder, eine längere erlaubt Rückfragen, Wiedereintritte und Ehrungen; Rechnungen und Buchungen bleiben wegen der steuerlichen Aufbewahrung ohnehin länger (§ 147 AO). Orientiere die Frist an möglichen Rückfragen, etwa an der dreijährigen Verjährung (§ 195 BGB).',
    ),
    sources: ['dsgvo', 'ao', 'bgb'],
    place: d('Plattform → Einstellungen'),
    phase: 'privacy',
    feature: 'platform',
  },
  person_data_mode: {
    title: d('Personendaten gemeinsam oder je Einheit?'),
    text: d(
      'Gemeinsam gepflegt ändert eine Anschrift überall auf einmal, so bleiben Daten richtig (Art. 5 Abs. 1 lit. d DSGVO). Dafür sehen und ändern mehrere Einheiten dieselben Daten, was klare Absprachen über die Verantwortung verlangt (Art. 26 DSGVO). Eigene Kopien je Einheit trennen die Verantwortung, führen aber zu abweichenden Ständen.',
    ),
    sources: ['dsgvo'],
    place: d('Plattform → Einstellungen'),
    phase: 'privacy',
    feature: 'platform',
  },
  photo_consent: {
    title: d('Fotos nur mit Einwilligung?'),
    text: d(
      'Ein Foto erleichtert das Erkennen am Ausweis, zeigt aber eine Person erkennbar. Dafür braucht der Verein in der Regel ihre Einwilligung; sie ist freiwillig und jederzeit widerrufbar, danach muss das Foto weg (§ 22 KUG, Art. 6 Abs. 1 lit. a, Art. 7 Abs. 3 DSGVO). Der Ausweis funktioniert auch ohne Foto, also frag nur, wenn es wirklich hilft.',
    ),
    sources: ['kug', 'dsgvo'],
    place: d('Mitgliedsakte → Foto'),
    phase: 'privacy',
  },
  doc_visibility: {
    title: d('Wer soll die Dokumente eines Ordners sehen?'),
    text: d(
      'Je weiter ein Ordner sichtbar ist, desto leichter finden Mitglieder Satzung und Protokolle. Zugleich wächst das Risiko, dass Personendaten zu weit gehen (Art. 5 Abs. 1 lit. c und f DSGVO). Allgemeines wie die Satzung kann breit sichtbar sein; Protokolle mit Namen, Verträge und Listen im Zweifel nur für den Vorstand.',
    ),
    sources: ['dsgvo'],
    place: d('Dokumente → Ordner'),
    phase: 'privacy',
  },
  event_visibility: {
    title: d('Termin öffentlich oder nur für Mitglieder?'),
    text: d(
      'Öffentliche Termine erreichen Gäste und Presse und lassen sich als Kalender abonnieren. Interne Termine schützen Ort, Zeit und Teilnehmende, etwa bei Vorstandssitzungen oder Treffen der Jugend (Art. 5 Abs. 1 lit. c DSGVO). Mach öffentlich, was ohnehin bekannt sein soll, und lass alles andere intern.',
    ),
    sources: ['dsgvo'],
    place: d('Termin bearbeiten'),
    phase: 'privacy',
    feature: 'events',
  },
  dpo: {
    title: d('Brauchen wir eine(n) Datenschutzbeauftragte(n)?'),
    text: d(
      'Pflicht ist das, wenn in der Regel mindestens 20 Personen ständig mit der automatisierten Verarbeitung personenbezogener Daten beschäftigt sind (§ 38 Abs. 1 BDSG) oder die Kerntätigkeit es verlangt (Art. 37 DSGVO). In kleinen Vereinen ist das selten der Fall. Freiwillig benannt hilft eine Ansprechperson trotzdem, kostet aber Zeit und Fachwissen.',
    ),
    sources: ['bdsg', 'dsgvo'],
    place: d('Einstellungen → Impressum und Datenschutz'),
    phase: 'privacy',
    basic: true,
  },
  donation_enabled: {
    title: d('Wer darf Zuwendungsbestätigungen ausstellen?'),
    text: d(
      'Jede steuerbegünstigte Körperschaft mit eigenem Bescheid, auch ein nicht eingetragener Verein (§ 10b Abs. 1 Satz 2 Nr. 2 EStG, § 5 Abs. 1 Nr. 9 und § 1 Abs. 1 Nr. 5 KStG). Entscheidend ist der Bescheid des Finanzamts, nicht der Eintrag im Vereinsregister. Unselbständige Untereinheiten wie Züge oder Abteilungen haben meist keinen eigenen Bescheid; ihre Spenden bestätigt der Verein.',
    ),
    sources: ['estg', 'kstg'],
    place: d('Finanzen → Zuwendungsbestätigungen → Einstellungen'),
    phase: 'donations',
    basic: true,
    feature: 'finance',
  },
  donation_notice: {
    title: d('Wie lange trägt der Bescheid des Finanzamts?'),
    text: d(
      'Zuwendungsbestätigungen darf der Verein nur ausstellen, solange der Freistellungsbescheid höchstens 5 Jahre oder die Feststellung nach § 60a AO höchstens 3 Kalenderjahre zurückliegt (§ 63 Abs. 5 AO). Danach stellt HUBIplan nichts mehr aus, bis der neue Bescheid eingetragen ist. Reich die Steuererklärung deshalb rechtzeitig ein, damit kein Spender auf seine Bestätigung warten muss.',
    ),
    sources: ['ao'],
    place: d('Finanzen → Zuwendungsbestätigungen → Einstellungen'),
    phase: 'donations',
    basic: true,
    feature: 'finance',
  },
  donation_fees: {
    title: d('Auch Mitgliedsbeiträge bestätigen?'),
    text: d(
      'Fördert der Verein vor allem Sport, Heimatpflege, Brauchtum oder Freizeitkultur, sind Mitgliedsbeiträge nicht als Spende abziehbar (§ 10b Abs. 1 Satz 8 EStG); das trifft auf Schützen-, Sport- und Karnevalsvereine meist zu. Eine Bestätigung dafür wäre unrichtig, und der Verein haftet für die entgangene Steuer (§ 10b Abs. 4 EStG). Schalte es nur ein, wenn der Bescheid andere Zwecke nennt, etwa Jugendhilfe oder Denkmalschutz.',
    ),
    sources: ['estg'],
    place: d('Finanzen → Zuwendungsbestätigungen → Einstellungen'),
    phase: 'donations',
    feature: 'finance',
  },
  donation_goods: {
    title: d('Was muss bei einer Sachspende belegt sein?'),
    text: d(
      'Bestätigt wird der Wert der Sache, bei gebrauchten Dingen der Marktwert (gemeiner Wert), bei Sachen aus einem Betrieb der Entnahmewert (§ 10b Abs. 3 Satz 2 und 3 EStG). Bezeichne die Sache genau und bewahre Unterlagen zum Wert auf, etwa Kaufbeleg oder Gutachten; ohne sie lässt sich der Betrag bei einer Prüfung nicht halten. Sachspenden stellt HUBIplan immer einzeln aus, nie in einer Sammelbestätigung.',
    ),
    sources: ['estg'],
    place: d('Finanzen → Zuwendungsbestätigungen → Zuwendung erfassen'),
    phase: 'donations',
    feature: 'finance',
  },
  donation_waiver: {
    title: d('Wann ist ein Verzicht auf Auslagen eine Spende?'),
    text: d(
      'Nur wenn vorher durch Vertrag oder Satzung ein Anspruch auf Erstattung bestand und die Person dann darauf verzichtet. Der Anspruch darf nicht schon unter der Bedingung des Verzichts eingeräumt sein (§ 10b Abs. 3 Satz 5 und 6 EStG). Typisch sind Fahrtkosten nach einer Reisekostenregelung des Vereins; fehlt sie, ist der Verzicht keine abziehbare Spende.',
    ),
    sources: ['estg'],
    place: d('Finanzen → Zuwendungsbestätigungen → Zuwendung erfassen'),
    phase: 'donations',
    feature: 'finance',
  },
  donation_liability: {
    title: d('Wer haftet für eine falsche Bestätigung?'),
    text: d(
      'Wer vorsätzlich oder grob fahrlässig eine unrichtige Bestätigung ausstellt, haftet für die entgangene Steuer, pauschal 30 % des bestätigten Betrags (§ 10b Abs. 4 EStG). Der Verein bewahrt von jeder Bestätigung ein Doppel auf (§ 50 Abs. 7 EStDV); HUBIplan speichert das PDF dafür. Fehler korrigierst du durch Stornieren und neu Ausstellen, nicht durch Ändern.',
    ),
    sources: ['estg', 'estdv'],
    place: d('Finanzen → Zuwendungsbestätigungen'),
    phase: 'donations',
    basic: true,
    feature: 'finance',
  },
  donation_year_end: {
    title: d('Einzeln bestätigen oder einmal zum Jahresende?'),
    text: d(
      'Die Sammelbestätigung fasst alle Geldzuwendungen eines Spenders aus einem Kalenderjahr zusammen und spart Arbeit und Porto, die Einzelbestätigung kommt sofort; beide stehen im amtlichen Muster (§ 50 Abs. 1 EStDV). Bis 300 € reicht dem Spender oft schon der Kontoauszug zusammen mit einem Beleg des Vereins (§ 50 Abs. 4 Satz 1 Nr. 2 EStDV). Üblich ist: Großspenden sofort einzeln, alles andere im Januar gesammelt.',
    ),
    sources: ['estdv'],
    asOf: 2026,
    place: d('Finanzen → Zuwendungsbestätigungen'),
    phase: 'donations',
    feature: 'finance',
  },
  receipt_vat: {
    title: d('Umsatzsteuer auf der Quittung ausweisen?'),
    text: d(
      'Nur wenn die Zahlung zu einem umsatzsteuerpflichtigen Bereich gehört und der Verein kein Kleinunternehmer ist (§ 19 UStG). Wer Steuer ausweist, ohne dazu berechtigt zu sein, schuldet sie trotzdem dem Finanzamt (§ 14c Abs. 2 UStG). Bis 250 € genügt eine Kleinbetragsrechnung mit Steuersatz statt Steuerbetrag (§ 33 UStDV).',
    ),
    sources: ['ustg', 'ustdv'],
    asOf: 2026,
    place: d('Finanzen → Quittungen'),
    phase: 'closing',
    feature: 'finance',
  },
  web_names: {
    title: d('Wie viel vom Namen zeigt die Webseite?'),
    text: d(
      'Der volle Name macht Vorstand und Würdenträger eindeutig erkennbar, „Vorname N.“ schützt mehr, weil Suchmaschinen weniger finden (Art. 5 Abs. 1 lit. c DSGVO). Für Funktionen mit Außenwirkung wie den Vorstand ist der volle Name üblich. Bei Chronik und Würden reicht oft die kurze Form.',
    ),
    sources: ['dsgvo'],
    place: d('Webseite → Menü und Seiten → Personen'),
    phase: 'website',
    feature: 'website',
  },
  web_consent: {
    title: d('Was zeigt die Webseite ohne Einwilligung?'),
    text: d(
      'Namen von Mitgliedern auf einer öffentlichen Seite brauchen eine Rechtsgrundlage, meist ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). „Auslassen“ ist am sichersten, ein Platzhalter hält dafür Listen wie die Königsliste vollständig. Einwilligungen und Widersprüche pflegst du in der Mitgliederakte unter „Veröffentlichung“.',
    ),
    sources: ['dsgvo'],
    place: d('Webseite → Menü und Seiten → Personen'),
    phase: 'website',
    feature: 'website',
  },
  web_photos: {
    title: d('Welche Fotos dürfen auf die Webseite?'),
    text: d(
      'Bilder von erkennbaren Personen brauchen deren Einwilligung (§ 22 KUG, Art. 6 Abs. 1 lit. a DSGVO). Ausnahmen gelten etwa für Bilder von Versammlungen und Umzügen, auf denen die Menge im Vordergrund steht (§ 23 Abs. 1 Nr. 3 KUG). Im Zweifel nimm Gruppenbilder von öffentlichen Auftritten und frag bei Nahaufnahmen nach.',
    ),
    sources: ['kug', 'dsgvo'],
    place: d('Webseite → Bilder'),
    phase: 'website',
    feature: 'website',
  },
  web_indexing: {
    title: d('Sollen Suchmaschinen die Webseite aufnehmen?'),
    text: d(
      'Mit Aufnahme finden Interessierte den Verein über Suchmaschinen, ohne sie bleibt die Seite nur über die Adresse erreichbar. Dafür tauchen dann auch Namen auf der Seite in Suchergebnissen auf (Art. 5 Abs. 1 lit. c DSGVO). Schalte es ein, sobald Impressum, Datenschutz und Namensform stimmen.',
    ),
    sources: ['dsgvo'],
    place: d('Webseite → Internetadresse → Suchmaschinen'),
    phase: 'website',
    feature: 'website',
  },
  web_social: {
    title: d('Warum holt HUBIplan die Beiträge selbst ab?'),
    text: d(
      'Ein eingebetteter Instagram- oder Facebook-Beitrag schickt beim Seitenaufruf Daten an Meta; dafür bräuchte die Seite eine Einwilligung (§ 25 TDDDG), und der Verein wäre mitverantwortlich (EuGH, C-40/17). HUBIplan holt die Beiträge deshalb alle 30 Minuten selbst ab und zeigt sie ohne Verbindung zu Meta. Der Preis: Neue Beiträge erscheinen mit etwas Verzögerung, und jede Einheit braucht eine eigene Meta-App.',
    ),
    sources: ['tdddg', 'eughFashionId'],
    place: d('Webseite → Social Media'),
    phase: 'website',
    basic: true,
    feature: 'website',
  },
  web_alt_text: {
    title: d('Wozu ein Alternativtext?'),
    text: d(
      'Screenreader lesen ihn blinden Besuchern vor, und er erscheint, wenn ein Bild nicht lädt (WCAG 2.2, Kriterium 1.1.1). Beschreib in einem Satz, was zu sehen ist und was davon wichtig ist. Reiner Schmuck wie ein Muster braucht keinen Text.',
    ),
    sources: ['wcag'],
    place: d('Webseite → Bilder'),
    phase: 'website',
    basic: true,
    feature: 'website',
  },
  peering_named: {
    title: d('Namentlich melden oder nur Zahlen?'),
    text: d(
      'Zahlen reichen für Beiträge und Statistik, namentliche Meldungen braucht der Verband etwa für Ehrungen oder Startberechtigungen. Namen dürfen nur fließen, wenn Satzung oder Mitgliedschaft im Verband das vorsehen (Art. 6 Abs. 1 lit. b DSGVO) und nicht mehr als nötig (Art. 5 Abs. 1 lit. c DSGVO). Nenn den Verband außerdem in den Datenschutzhinweisen als Empfänger.',
    ),
    sources: ['dsgvo'],
    place: d('Einstellungen → Verbund'),
    phase: 'website',
  },
  unit_self_managed: {
    title: d('Soll sich die Untereinheit selbst verwalten?'),
    text: d(
      'Selbst verwaltet arbeiten die Rolleninhaber der Untereinheit mit eigenem Zugang und entlasten den Vorstand darüber. Jeder weitere Zugang heißt aber: mehr Personen sehen Mitgliederdaten, und jemand muss die Rechte pflegen (Art. 5 Abs. 1 lit. f, Art. 32 DSGVO). Schalte es ein, wenn die Untereinheit wirklich eigene Aufgaben hat, etwa Mitglieder betreuen oder Termine planen.',
    ),
    sources: ['dsgvo'],
    place: d('Untereinheiten → Bearbeiten → Verwaltung'),
    phase: 'setup',
  },

  // --- Wettbewerbe (Ralf 2026-11-01: „Alles wie in der Liste“) ---
  comp_own: {
    title: d('Eigener oder fremder Wettbewerb?'),
    text: n(
      'Beim eigenen Wettbewerb erfasst du Schützen und Werte selbst, und HUBIplan rechnet Plätze, Zugwertung und Stechen. Beim fremden trägst du nur ein, was der Ausrichter bekannt gegeben hat: Platz und Wert der eigenen Teilnehmer. Wie dort gewertet wird, regelt die Schießordnung des Ausrichters.',
      'Beim eigenen Wettbewerb erfasst du Teilnehmende und Werte selbst, und HUBIplan rechnet Plätze, die Wertung der Untereinheiten und Entscheidungsrunden. Beim fremden trägst du nur ein, was der Ausrichter bekannt gegeben hat: Platz und Wert der eigenen Teilnehmer. Wie dort gewertet wird, regelt die Wettkampfordnung des Ausrichters.',
    ),
    sources: [],
    place: d('Wettbewerbe → Neuer Wettbewerb'),
    phase: 'competitions',
    feature: 'competitions',
  },
  comp_shots: {
    title: d('Wozu Schusszahl und Höchstwert je Schuss?'),
    text: d(
      'Mit gewerteten Schüssen und Höchstwert weist HUBIplan unmögliche Werte beim Erfassen ab, etwa 31 bei 3 gewerteten Schüssen mit höchstens 10 Ringen. So fallen Tippfehler am Stand auf, bevor sie Plätze verschieben. Die Zahlen stehen in der Schießordnung des Vereins oder in der DSB-Sportordnung.',
    ),
    sources: ['dsbSpo'],
    place: d('Wettbewerb → Einrichten → Schießbedingungen und Wertungen'),
    phase: 'competitions',
    feature: 'shooting',
  },
  comp_target: {
    title: d('Wozu Scheibe und Wertungsart?'),
    text: d(
      'Kennt HUBIplan die Scheibe, rechnet es aus jedem Trefferpunkt Ring, Zehntel, Innenzehner und Teiler nach der DSB-Sportordnung: Berührt der Lochrand die Ringlinie, zählt der höhere Ring. Ohne erfasste Treffer bleibt alles wie bisher, du gibst die Summe ein, und bei Gleichstand entscheidet das Stechen. Die Ergebnisse sind vereinsintern, nicht amtlich.',
    ),
    sources: ['dsbSpo'],
    place: d('Wettbewerb → Einrichten → Schießbedingungen und Wertungen'),
    phase: 'competitions',
    feature: 'shooting',
  },
  comp_tie_breaks: {
    title: d('Welche Regeln bei Gleichstand?'),
    text: d(
      'Mit Regeln aus den Treffern entscheidet HUBIplan einen Gleichstand ohne Stechen, etwa nach der DSB-Sportordnung erst über die Serien von hinten, dann über mehr Zehner und mehr Innenzehner. Das spart Zeit am Stand, verlangt aber, dass für alle Gleichen Treffer erfasst sind; sonst bleibt es beim Stechen. Nimm die Reihenfolge aus der Schießordnung des Vereins oder der Ausschreibung; steht dort nichts, bleibt das Stechen die übliche Lösung.',
    ),
    sources: ['dsbSpo'],
    place: d('Wettbewerb → Einrichten → Wertungen → Gleichstand und Stechen'),
    phase: 'competitions',
    feature: 'shooting',
  },
  comp_photo: {
    title: d('Warum ist das Foto nur ein Vorschlag?'),
    text: d(
      'Bei mehreren Löchern ineinander, auf dunkler Unterlage oder knapp an einer Ringlinie kann die Erkennung irren; maßgeblich ist die Auswertung der Scheibe nach der DSB-Sportordnung oder der Schießordnung des Vereins. Deshalb setzt das Foto die Treffer nur ins Antipp-Bild, und erst „Speichern“ übernimmt sie. Das Foto selbst wird nur ausgewertet und nie gespeichert, so entsteht kein Bild mit Bezug zum Schützen (Art. 5 Abs. 1 lit. c DSGVO).',
    ),
    sources: ['dsbSpo', 'dsgvo'],
    place: d('Standmodus → Foto der Scheibe'),
    phase: 'competitions',
    feature: 'shooting',
  },
  comp_photo_sum: {
    title: d('Summe und Foto weichen ab, was gilt?'),
    text: d(
      'Gespeichert wird die eingegebene Summe; das Foto ist nur eine zweite Meinung, die Tippfehler und verzählte Ringe auffallen lässt. Sieh dir bei einer Abweichung die Scheibe noch einmal an; im Zweifel entscheidet die Aufsicht oder der Auswerter nach der DSB-Sportordnung oder der Schießordnung des Vereins. „Treffer ansehen“ zeigt, wo die Erkennung die Löcher sieht.',
    ),
    sources: ['dsbSpo'],
    place: d('Standmodus → Nur die Summe eingeben → Foto der Scheibe'),
    phase: 'competitions',
    feature: 'shooting',
  },
  comp_photo_samples: {
    title: d('Spiegelausschnitte sammeln?'),
    text: d(
      'Echte, bestätigte Scheiben sind der einzige Weg zu prüfen, wie gut die Fotoerkennung wirklich ist; ohne sie wird nur an künstlichen Fotos gemessen. Gespeichert wird nur der Ausschnitt des Spiegels mit der Trefferlage, ohne Namen, Wettbewerb oder Uhrzeit, also ohne Bezug zu einer Person (Art. 4 Nr. 1 DSGVO). Schalte es ein, wenn der Verein die Erkennung oft nutzt; ausschalten und alles löschen geht jederzeit.',
    ),
    sources: ['dsgvo'],
    place: d('Einstellungen → Datenschutz → Fotoerkennung verbessern'),
    phase: 'competitions',
    feature: 'shooting',
  },
  comp_team_mode: {
    title: n(
      'Warum zählen nur die besten Schützen einer Einheit?',
      'Warum zählen nur die Besten einer Einheit?',
    ),
    text: n(
      'Mit „Summe der besten 5“ gewinnt ein großer Zug nicht schon durch mehr Schützen, und schwache Ergebnisse ziehen niemanden herunter. Ein Zug mit weniger als 5 Schützen wird deshalb nicht gewertet, sonst stünde er gegen volle Züge schlechter da. Auch die DSB-Sportordnung wertet Mannschaften mit fester Schützenzahl.',
      'Mit „Summe der besten 5“ gewinnt eine große Einheit nicht schon durch mehr Teilnehmende, und schwache Ergebnisse ziehen niemanden herunter. Eine Einheit mit weniger als 5 Teilnehmenden wird deshalb nicht gewertet, sonst stünde sie gegen volle Einheiten schlechter da. Auch viele Sportordnungen werten Mannschaften mit fester Teilnehmerzahl.',
    ),
    sources: ['dsbSpo'],
    place: d('Wettbewerb → Einrichten → Wertungen → Wertung der Untereinheiten'),
    phase: 'competitions',
    feature: 'competitions',
  },
  comp_prize_places: {
    title: d('Wozu Preisplätze?'),
    text: n(
      'Nur auf Preisplätzen entscheidet ein Gleichstand über einen Preis, deshalb verlangt HUBIplan nur dort ein Stechen; darunter teilen sich Gleichstände den Platz. Wie viele Plätze einen Preis bekommen, steht in der Ausschreibung. Ein öffentlich ausgeschriebener Preis ist eine Auslobung, an die der Verein gebunden ist (§§ 657, 661 BGB).',
      'Nur auf Preisplätzen entscheidet ein Gleichstand über einen Preis, deshalb verlangt HUBIplan nur dort eine Entscheidungsrunde; darunter teilen sich Gleichstände den Platz. Wie viele Plätze einen Preis bekommen, steht in der Ausschreibung. Ein öffentlich ausgeschriebener Preis ist eine Auslobung, an die der Verein gebunden ist (§§ 657, 661 BGB).',
    ),
    sources: ['bgb'],
    place: d('Wettbewerb → Einrichten → Wertungen'),
    phase: 'competitions',
    feature: 'competitions',
  },
  comp_shootoff_rules: {
    title: n(
      'Warum die Stechregeln erst beim Anlegen?',
      'Warum die Regeln der Entscheidungsrunde erst beim Anlegen?',
    ),
    text: n(
      'Ob 1 oder 3 Schuss gestochen werden, entscheidet oft die Schießleitung am Stand. HUBIplan schlägt die Regel aus „Einrichten“ vor; ändern geht, bis der erste Wert eingetragen ist, sonst würden sich die Bedingungen mitten im Stechen ändern. Für Verbandswettkämpfe regelt die DSB-Sportordnung das Stechen, im Verein die eigene Schießordnung.',
      'Wie viele Wertungen eine Entscheidungsrunde hat, entscheidet oft die Wettkampfleitung vor Ort. HUBIplan schlägt die Regel aus „Einrichten“ vor; ändern geht, bis der erste Wert eingetragen ist, sonst würden sich die Bedingungen mitten in der Runde ändern. Für Verbandswettkämpfe regelt das die Ordnung des Verbands, im Verein die eigene Wettkampfordnung.',
    ),
    sources: ['dsbSpo'],
    place: n(
      'Wettbewerb → Auswertung oder Standmodus → Stechen anlegen',
      'Wettbewerb → Auswertung oder Standmodus → Entscheidungsrunde anlegen',
    ),
    phase: 'competitions',
    feature: 'competitions',
  },
  comp_provisional: {
    title: n('Wann ist das Schießen beendet?', 'Wann ist der Wettbewerb beendet?'),
    text: n(
      'HUBIplan erkennt das Ende nicht selbst, denn Nachzügler, Fehlende und Stechen kennt nur die Schießleitung. „Schießen beenden“ kennzeichnet die Ergebnisse als vorläufig, Nachträge und Stechen bleiben möglich. Gib vorläufige Listen nur mit diesem Hinweis heraus, damit niemand sie für fertig hält.',
      'HUBIplan erkennt das Ende nicht selbst, denn Nachzügler, Fehlende und Entscheidungsrunden kennt nur die Wettkampfleitung. „Wettbewerb beenden“ kennzeichnet die Ergebnisse als vorläufig, Nachträge und Entscheidungsrunden bleiben möglich. Gib vorläufige Listen nur mit diesem Hinweis heraus, damit niemand sie für fertig hält.',
    ),
    sources: [],
    place: d('Wettbewerb → Auswertung → Wettbewerb und Abschluss; Standmodus → Abschluss'),
    phase: 'competitions',
    feature: 'competitions',
  },
  comp_final: {
    title: d('Was bedeutet endgültig abschließen?'),
    text: n(
      'Danach sind Eingaben gesperrt, und nur endgültige Ergebnisse sind für Webseite und Ehrungen gedacht. Offene Stechen sperren den Abschluss, weil sonst Plätze ungeklärt blieben. Veröffentlichte Ergebnisse müssen sachlich richtig sein (Art. 5 Abs. 1 lit. d DSGVO), „Wieder öffnen“ bleibt für Korrekturen.',
      'Danach sind Eingaben gesperrt, und nur endgültige Ergebnisse sind für Webseite und Ehrungen gedacht. Offene Entscheidungsrunden sperren den Abschluss, weil sonst Plätze ungeklärt blieben. Veröffentlichte Ergebnisse müssen sachlich richtig sein (Art. 5 Abs. 1 lit. d DSGVO), „Wieder öffnen“ bleibt für Korrekturen.',
    ),
    sources: ['dsgvo'],
    place: d('Wettbewerb → Auswertung → Wettbewerb und Abschluss'),
    phase: 'competitions',
    feature: 'competitions',
  },
  comp_reset: {
    title: d('Was passiert beim Zurücksetzen?'),
    text: n(
      'Zurücksetzen löscht alle erfassten Werte, Stechen, Schüsse und gefallenen Pfänder; Regeln, Pfänder, Standzugang und Termin bleiben. Tablets, die ohne Empfang noch alte Eingaben gespeichert haben, verwerfen sie beim nächsten Abgleich. Ob ein Durchgang wiederholt wird, regelt die Schießordnung; rückgängig machen lässt sich das Zurücksetzen nicht.',
      'Zurücksetzen löscht alle erfassten Werte und Entscheidungsrunden; Regeln, Standzugang und Termin bleiben. Tablets, die ohne Empfang noch alte Eingaben gespeichert haben, verwerfen sie beim nächsten Abgleich. Ob ein Durchgang wiederholt wird, regelt die Wettkampfordnung; rückgängig machen lässt sich das Zurücksetzen nicht.',
    ),
    sources: [],
    place: d('Wettbewerb → Einrichten → Weitere Aktionen'),
    phase: 'competitions',
    basic: true,
    feature: 'competitions',
  },
  comp_stand_access: {
    title: d('Warum ein Standzugang statt Anmeldung?'),
    text: d(
      'Ein geliehenes Tablet bekommt einen eigenen Schlüssel, der nur diesen Wettbewerb erfassen kann und am Ende des Wettbewerbstags abläuft. So gibt niemand sein Passwort auf einem fremden Gerät ein, und das Tablet sieht nur Name und Untereinheit (Art. 5 Abs. 1 lit. c, Art. 32 DSGVO). Geht ein Gerät verloren, beende den Zugang sofort.',
    ),
    sources: ['dsgvo'],
    place: d('Wettbewerb → Erfassen → Anderes Gerät per QR-Code'),
    phase: 'competitions',
    basic: true,
    feature: 'competitions',
  },
  comp_lots: {
    title: d('Wozu „Lose im Hut“?'),
    text: d(
      'Ohne diese Angabe zieht „Nummer ziehen“ nur bis zur Zahl der bisherigen Schützen, und ein Nachzügler bekommt meist die nächste Nummer. Mit der Zahl der Lose im Hut zieht HUBIplan wie aus einem echten Hut; wer lieber alle zugleich auslost, nimmt „Alle ohne Nummer auslosen“. Wie die Reihenfolge bestimmt wird, regelt die Schießordnung.',
    ),
    sources: [],
    place: d('Wettbewerb → Einrichten → Pfänder & Ablauf'),
    phase: 'competitions',
    feature: 'shooting',
  },
  comp_bird_rules: {
    title: d('Ausscheiden und feste Reihenfolge?'),
    text: d(
      'Scheidet aus, wer ein Pfand errungen hat, kommen mehr Schützen zu einem Preis. In fester Reihenfolge wird Pfand für Pfand geschossen, und HUBIplan bietet nach jedem Treffer gleich das nächste an. Welche Regel gilt, steht in der Schießordnung des Vereins.',
    ),
    sources: [],
    place: d('Wettbewerb → Einrichten → Pfänder & Ablauf'),
    phase: 'competitions',
    feature: 'shooting',
  },
  comp_website: {
    title: d('Ergebnisse auf der Webseite?'),
    text: d(
      'Namen mit Ergebnissen zu zeigen stützt sich meist auf das berechtigte Interesse des Vereins (Art. 6 Abs. 1 lit. f DSGVO); Mitglieder können widersprechen (Art. 21 DSGVO), bei Minderjährigen frag die Eltern. Für Fotos der Sieger gelten zusätzlich §§ 22 und 23 KUG. „Nach Abschluss“ zeigt nur geprüfte Ergebnisse, „live“ auch Zwischenstände.',
    ),
    sources: ['dsgvo', 'kug'],
    place: d('Wettbewerb → Einrichten → Ausgabe & Freigabe'),
    phase: 'competitions',
    feature: 'competitions',
  },
  meeting_invite: {
    title: d('Welche Frist und Form für die Einladung?'),
    text: d(
      'Form und Frist der Einladung regelt die Satzung (§ 58 Nr. 4 BGB); trag hier genau diese Werte ein. Jeder Gegenstand, über den beschlossen werden soll, muss schon in der Einladung stehen, sonst ist der Beschluss ungültig (§ 32 Abs. 1 Satz 2 BGB). Eine zu spät verschickte Einladung macht alle Beschlüsse der Versammlung angreifbar.',
    ),
    sources: ['bgb'],
    place: d('Versammlungen → Arten und Fristen'),
    phase: 'meetings',
    basic: true,
    feature: 'meetings',
  },
  meeting_quorum: {
    title: d('Mindestzahl für die Beschlussfähigkeit?'),
    text: d(
      'Das Gesetz verlangt keine Mindestzahl: Eine ordnungsgemäß einberufene Versammlung ist beschlussfähig, egal wie viele kommen (§ 32 BGB). Eine Mindestzahl schützt vor Beschlüssen kleiner Gruppen, kann die Versammlung aber lahmlegen, wenn zu wenige erscheinen. Trag nur dann einen Wert ein, wenn die Satzung ihn vorschreibt (§ 40 BGB).',
    ),
    sources: ['bgb'],
    place: d('Versammlungen → Arten und Fristen'),
    phase: 'meetings',
    feature: 'meetings',
  },
  meeting_proxies: {
    title: d('Vertretung mit Vollmacht zulassen?'),
    text: d(
      'Das Stimmrecht ist nach dem Gesetz persönlich und kann keinem anderen überlassen werden (§ 38 Satz 2 BGB). Die Satzung darf Vollmachten erlauben (§ 40 BGB); das hilft Mitgliedern, die nicht kommen können, birgt aber das Risiko, dass wenige viele Stimmen sammeln. Schalte es nur ein, wenn die Satzung Vollmachten vorsieht.',
    ),
    sources: ['bgb'],
    place: d('Versammlungen → Arten und Fristen'),
    phase: 'meetings',
    feature: 'meetings',
  },
  meeting_motions: {
    title: d('Anträge von Mitgliedern vor der Versammlung?'),
    text: d(
      'Über einen Antrag kann die Versammlung nur sicher beschließen, wenn er mit der Einladung angekündigt war (§ 32 Abs. 1 Satz 2 BGB). Eine Antragsfrist gibt dem Vorstand Zeit, eingegangene Anträge noch bekannt zu machen, schließt aber spontane Anträge aus. Übernimm die Frist aus der Satzung; steht dort nichts, entscheidet der Vorstand.',
    ),
    sources: ['bgb'],
    place: d('Versammlungen → Arten und Fristen'),
    phase: 'meetings',
    feature: 'meetings',
  },
  meeting_minutes: {
    title: d('Wer gibt das Protokoll frei?'),
    text: d(
      'Wie Beschlüsse beurkundet werden und wer das Protokoll unterschreibt, regelt die Satzung (§ 58 Nr. 4 BGB), meist Versammlungsleitung und Protokollführung. Das Registergericht verlangt bei Vorstandswahl und Satzungsänderung eine Abschrift (§§ 67, 71 BGB). Nach der Freigabe lässt sich das Protokoll nicht mehr ändern; prüft es deshalb vorher gemeinsam.',
    ),
    sources: ['bgb'],
    place: d('Versammlung → Freigabe des Protokolls'),
    phase: 'meetings',
    basic: true,
    feature: 'meetings',
  },
  board_pay: {
    title: d('Vorstand mit Pauschale vergüten?'),
    text: d(
      'Ohne Regel in der Satzung arbeitet der Vorstand unentgeltlich und bekommt nur seine Auslagen ersetzt (§ 27 Abs. 3 BGB). Eine Vergütung ohne Grundlage in der Satzung kann die Gemeinnützigkeit gefährden, weil Mittel satzungswidrig fließen (§ 55 Abs. 1 Nr. 1 AO). Kreuze das nur an, wenn die Satzung eine Vergütung des Vorstands ausdrücklich erlaubt.',
    ),
    sources: ['bgb', 'ao'],
    place: d('Finanzen → Pauschalen'),
    phase: 'closing',
    feature: 'tax',
  },
  artist_fee_mark: {
    title: d('Welche Ausgaben als Künstlerhonorar kennzeichnen?'),
    text: d(
      'Abgabepflichtig sind Honorare an selbständige Künstler und Publizisten, etwa Kapelle, DJ, Fotograf oder Grafiker, auch wenn sie selbst nicht in der Künstlersozialkasse sind (§ 25 KSVG). Nicht dazu gehören Zahlungen an eine GmbH, gesondert ausgewiesene Umsatzsteuer und steuerfreie Reisekosten (§ 25 Abs. 2 KSVG). Beauftragt der Verein Künstler nur für eigene Feste oder Werbung, beginnt die Abgabepflicht erst über 1.000 € Honorar im Kalenderjahr; bei höchstens drei Veranstaltungen im Jahr bleiben deren Honorare frei (§ 24 Abs. 2 KSVG).',
    ),
    sources: ['ksvg'],
    asOf: 2026,
    place: d('Finanzen → Steuern → Künstlersozialabgabe'),
    phase: 'closing',
    feature: 'tax',
  },
  asset_method: {
    title: d('Sofort abschreiben, Sammelposten oder über die Nutzungsdauer?'),
    text: d(
      'Bis 800 € netto darf ein Gegenstand im Jahr der Anschaffung voll abgeschrieben werden (§ 6 Abs. 2 EStG), von 250 bis 1.000 € wahlweise als Sammelposten über 5 Jahre (§ 6 Abs. 2a EStG). Teurere Anlagen verteilen sich linear über die Nutzungsdauer laut AfA-Tabelle (§ 7 Abs. 1 EStG). Steuerlich zählt das nur im wirtschaftlichen Geschäftsbetrieb, und die Wahl für den Sammelposten gilt dann für alle Anschaffungen des Jahres.',
    ),
    sources: ['estg'],
    asOf: 2026,
    place: d('Finanzen → Anlagenverzeichnis → Anlage bearbeiten'),
    phase: 'closing',
    feature: 'tax',
  },
  split_booking: {
    title: d('Wann eine Buchung aufteilen?'),
    text: d(
      'Ein Zahlungsvorgang kann mehrere Kategorien betreffen, etwa die Kasse eines Festes mit Eintritt und Getränkeverkauf. Für die Freigrenze von 50.000 € zählen nur die Einnahmen des wirtschaftlichen Geschäftsbetriebs (§ 64 Abs. 3 AO), deshalb gehört jeder Teil in seine Kategorie und damit in seinen steuerlichen Bereich. Teile auf, wenn die Kategorien verschieden sind; sonst genügt eine Buchung.',
    ),
    sources: ['ao'],
    asOf: 2026,
    place: d('Kassenbuch → Buchung aufteilen'),
    phase: 'closing',
    feature: 'finance',
  },
  project_series: {
    title: d('Veranstaltungen und Reihen anlegen?'),
    text: d(
      'Ordnest du Buchungen einer Veranstaltung zu, siehst du ihr Ergebnis und kannst es in einer Reihe über die Jahre vergleichen. Das zeigt, welches Fest sich trägt, und liefert Zahlen für die Freigrenze im wirtschaftlichen Geschäftsbetrieb (§ 64 Abs. 3 AO). Der Aufwand lohnt sich bei Festen mit vielen Buchungen; für kleine Termine reicht die Kategorie.',
    ),
    sources: ['ao'],
    place: d('Finanzen → Veranstaltungen'),
    phase: 'closing',
    feature: 'finance',
  },
  audit_samples: {
    title: d('Warum Stichproben und welche?'),
    text: d(
      'Kassenprüfer müssen nicht jeden Beleg sehen, aber nachvollziehen können, dass jede Buchung belegt und richtig ist (GoBD, Nachprüfbarkeit). Die größten Ausgaben tragen das größte Risiko; zufällig gezogene Buchungen verhindern, dass nur ausgesuchte Belege geprüft werden. Bei Auffälligkeiten zieht weitere Stichproben, bis das Bild klar ist.',
    ),
    sources: ['gobd'],
    place: d('Finanzen → Kassenprüfung → Stichproben'),
    phase: 'closing',
    feature: 'finance',
  },
  audit_reconcile: {
    title: d('Warum der Kontenabgleich?'),
    text: d(
      'Nur wenn der Bestand laut Kassenbuch mit Kontoauszug und gezählter Barkasse übereinstimmt, ist die Buchführung vollständig und richtig (GoBD). Eine Differenz heißt: Es fehlt eine Buchung oder ein Betrag ist falsch erfasst. Klärt jede Differenz und schreibt die Ursache in die Anmerkung.',
    ),
    sources: ['gobd'],
    place: d('Finanzen → Kassenprüfung → Kontenabgleich'),
    phase: 'closing',
    basic: true,
    feature: 'finance',
  },
  audit_recommendation: {
    title: d('Welche Empfehlung zur Entlastung?'),
    text: d(
      '„Entlastung empfohlen“ passt, wenn die Prüfung nichts Wesentliches ergab, „mit Anmerkungen“ bei Mängeln, die das Ergebnis nicht in Frage stellen. „Nicht empfohlen“ ist richtig bei ungeklärten Differenzen oder fehlenden Belegen; die Versammlung entscheidet trotzdem selbst. Die Prüfer berichten nur, Grundlage ist die Rechenschaftspflicht des Vorstands (§ 27 Abs. 3, § 666 BGB).',
    ),
    sources: ['bgb'],
    place: d('Finanzen → Kassenprüfung → Prüfpunkte und Ergebnis'),
    phase: 'closing',
    feature: 'finance',
  },
  b2b_scheme: {
    title: d('Basislastschrift oder Firmenlastschrift?'),
    text: d(
      'Die Firmenlastschrift (B2B) gibt es nur für Zahler, die keine Verbraucher sind, etwa Firmen oder Vereine als Mitglied. Der Zahler kann eine autorisierte Belastung nicht zurückgeben, muss das Mandat aber vorher seiner Bank melden, sonst wird der Einzug abgewiesen (EPC B2B Rulebook). Nimm B2B für Organisationen mit eigener Buchhaltung, sonst die Basislastschrift mit 8 Wochen Widerspruchsfrist.',
    ),
    sources: ['epcB2b', 'epcSdd'],
    place: d('Lastschrift → Mandat erfassen'),
    phase: 'billing',
    feature: 'billing',
  },
  einv_service_period: {
    title: d('Warum Leistungsbeginn und -ende?'),
    text: d(
      'Jede Rechnung muss angeben, wann geliefert oder geleistet wurde (§ 14 Abs. 4 Satz 1 Nr. 6 UStG). Bei längeren Leistungen wie einer Saisonmiete gibt der Zeitraum genau das an, bei einem einzelnen Tag sind Beginn und Ende gleich. Fehlt die Angabe, kann der Empfänger keine Vorsteuer abziehen.',
    ),
    sources: ['ustg'],
    place: d('Rechnungen → Leistungsrechnung'),
    phase: 'billing',
    feature: 'billing',
  },
  incoming_approval: {
    title: d('Warum eine Eingangsrechnung fachlich freigeben?'),
    text: d(
      'Wer bestellt oder die Leistung erhalten hat, bestätigt, dass sie wie berechnet erbracht wurde; erst dann zahlt die Kasse. So prüfen zwei Personen, was sonst eine allein entscheidet, und Fehler oder doppelte Rechnungen fallen früher auf (GoBD, internes Kontrollsystem). In kleinen Vereinen, in denen eine Person alles macht, kann die Freigabe der Vorsitz übernehmen.',
    ),
    sources: ['gobd'],
    place: d('Rechnungen → Eingang'),
    phase: 'closing',
    feature: 'finance',
  },
  helpers_names: {
    title: d('Sollen Eingetragene die anderen Namen sehen?'),
    text: d(
      'Wer sieht, mit wem er Dienst hat, kann sich absprechen oder Fahrgemeinschaften bilden. Zugleich gibt der Verein damit Namen an andere Mitglieder weiter; das soll sich auf das Nötige beschränken (Art. 5 Abs. 1 lit. c DSGVO). Schalte es ein, wenn Absprachen in der Schicht wichtig sind, sonst lass es aus.',
    ),
    sources: ['dsgvo'],
    place: d('Helferdienste → Dienst bearbeiten'),
    phase: 'organizing',
    feature: 'helpers',
  },
  application_fee_rules: {
    title: d('Beitragsordnung bestätigen lassen?'),
    text: d(
      'Beiträge schuldet ein Mitglied nur, wenn die Satzung oder eine Beitragsordnung auf ihrer Grundlage sie regelt (§ 58 Nr. 2 BGB). Mit der Bestätigung im Antrag ist festgehalten, welche Fassung das neue Mitglied kannte. Das hilft, wenn später jemand Höhe oder Einzug des Beitrags bestreitet.',
    ),
    sources: ['bgb'],
    place: d('Mitglieder → Online-Antrag'),
    phase: 'setup',
  },
  application_consents: {
    title: d('Welche Einwilligungen abfragen?'),
    text: d(
      'Was für die Mitgliedschaft nötig ist, etwa Anschrift und Bankverbindung, verarbeitet der Verein ohne Einwilligung, weil er es für die Mitgliedschaft braucht (Art. 6 Abs. 1 lit. b DSGVO). Einwilligungen gehören nur zu Freiwilligem wie Fotos oder dem Geburtstag auf der Webseite, jede einzeln und ohne Nachteil bei einem Nein (Art. 7 DSGVO). Sie lassen sich jederzeit widerrufen, also biete nur an, was der Verein nach einem Widerruf auch wieder abstellen kann.',
    ),
    sources: ['dsgvo'],
    place: d('Mitglieder → Online-Antrag'),
    phase: 'privacy',
  },
  application_minors: {
    title: d('Minderjährige online beantragen lassen?'),
    text: d(
      'Ein Beitritt bringt die Pflicht zum Beitrag und braucht deshalb die Zustimmung der Eltern (§ 107 BGB); im Antrag bestätigt das mindestens eine erziehungsberechtigte Person. Willigt ein Kind unter 16 Jahren online ein, etwa in Fotos auf der Webseite, zählt ebenfalls die Zustimmung der Eltern (Art. 8 DSGVO). Ohne den Schalter nimmt das Formular keine Anträge von Minderjährigen an.',
    ),
    sources: ['bgb', 'dsgvo'],
    place: d('Mitglieder → Online-Antrag'),
    phase: 'privacy',
  },
  cancellation_notice: {
    title: d('Welche Kündigungsfrist eintragen?'),
    text: d(
      'Trag genau die Frist und den Termin aus der Satzung ein; HUBIplan rechnet daraus das früheste Austrittsdatum. Austreten darf jedes Mitglied, und die Satzung darf den Austritt höchstens an eine Frist von zwei Jahren binden (§ 39 BGB). Steht in der Satzung nichts, wähle keine Frist.',
    ),
    sources: ['bgb'],
    place: d('Mitglieder → Einstellungen'),
    phase: 'setup',
  },
  meeting_online: {
    title: d('Teilnahme aus der Ferne erlauben?'),
    text: d(
      'Wer einlädt, darf vorsehen, dass Mitglieder elektronisch teilnehmen und abstimmen, solange es auch einen Saal gibt (hybride Versammlung, § 32 Abs. 2 BGB). Eine rein virtuelle Versammlung braucht dagegen einen Beschluss der Mitglieder oder eine Regel in der Satzung. In der Einladung muss stehen, wie Mitglieder aus der Ferne ihre Rechte ausüben, etwa Anmelden und Abstimmen per App.',
    ),
    sources: ['bgb'],
    place: d('Versammlung → Anmelden per App und Online-Abstimmung'),
    phase: 'meetings',
    feature: 'meetings',
  },
  meeting_secret: {
    title: d('Geheim abstimmen?'),
    text: d(
      'Geheime Abstimmung schützt vor Druck und ist bei Wahlen und heiklen Personalfragen üblich. Dafür lässt sich hinterher nicht mehr nachprüfen, wer wie gestimmt hat, auch nicht bei Streit über das Ergebnis. Pflicht ist sie nur, wenn Satzung, Wahlordnung oder ein Beschluss der Versammlung sie verlangen (§§ 32, 40 BGB).',
    ),
    sources: ['bgb'],
    place: d('Versammlung → Online-Abstimmungen'),
    phase: 'meetings',
    feature: 'meetings',
  },
  survey_not_resolution: {
    title: d('Warum ist eine Umfrage kein Beschluss?'),
    text: d(
      'Beschlüsse fasst die Mitgliederversammlung (§ 32 Abs. 1 BGB). Ohne Versammlung gilt ein Beschluss nur, wenn alle Mitglieder in Textform zustimmen, sofern die Satzung nichts anderes regelt (§ 32 Abs. 3, § 40 BGB), und das erreicht eine Umfrage praktisch nie. Nutze Umfragen für Meinungsbilder und Absprachen und bring echte Entscheidungen in die Versammlung.',
    ),
    sources: ['bgb'],
    place: d('Umfragen'),
    phase: 'meetings',
    basic: true,
    feature: 'surveys',
  },
  survey_anonymous: {
    title: d('Namen zeigen oder anonym fragen?'),
    text: d(
      'Anonyme Antworten sind oft ehrlicher, etwa bei Kritik am Vorstand. Dafür kann niemand nachfragen, und für Absprachen wie Fahrgemeinschaften oder Essenswahl brauchst du die Namen. Frag nur so viel Persönliches ab, wie der Zweck verlangt (Art. 5 Abs. 1 lit. c DSGVO).',
    ),
    sources: ['dsgvo'],
    place: d('Umfragen → Namen und Ergebnis'),
    phase: 'meetings',
    feature: 'surveys',
  },
  vat_flat_rate: {
    title: d('Vorsteuer pauschal nach § 23a UStG?'),
    text: d(
      'Statt jede Vorsteuer aus Belegen zu sammeln, zieht der Verein pauschal 7 % der steuerpflichtigen Umsätze ab (§ 23a Abs. 1 UStG). Das spart Arbeit und lohnt sich, wenn die tatsächliche Vorsteuer kleiner ist; HUBIplan zeigt beide Beträge zum Vergleich. Erlaubt ist es nur gemeinnützigen Vereinen ohne Buchführungspflicht bis 50.000 € steuerpflichtigem Umsatz im Vorjahr, und die Wahl bindet mindestens fünf Kalenderjahre (§ 23a Abs. 2 und 3 UStG).',
    ),
    sources: ['ustg'],
    asOf: 2026,
    place: d('Finanzen → Umsatzsteuer'),
    phase: 'closing',
    feature: 'finance',
  },
  sponsoring_tax: {
    title: d('Nur Nennung oder aktive Werbung?'),
    text: d(
      'Weist der Verein nur auf den Sponsor hin, etwa mit Name oder Logo auf Plakat oder Webseite ohne besondere Hervorhebung, bleibt die Einnahme steuerfreie Vermögensverwaltung (AEAO zu § 64 Abs. 1 AO). Wirbt er aktiv, etwa mit Trikotwerbung oder Werbesprüchen, gehört die Einnahme zum wirtschaftlichen Geschäftsbetrieb und zählt zur Freigrenze (§ 64 Abs. 3 AO). Halte im Vertrag fest, welche Gegenleistung vereinbart ist.',
    ),
    sources: ['ao', 'bmfSponsoring'],
    place: d('Geschäftspartner → Vereinbarung'),
    phase: 'closing',
  },
  contract_renewal: {
    title: d('Erinnerung vor der Kündigungsfrist setzen?'),
    text: d(
      'Verlängert sich ein Vertrag automatisch, zählt der letzte Tag der Kündigungsfrist, nicht das Vertragsende; wer ihn verpasst, ist oft ein weiteres Jahr gebunden. Frist und Verlängerung stehen im Vertrag, Grenzen setzt das Gesetz vor allem bei Allgemeinen Geschäftsbedingungen (§ 309 Nr. 9 BGB). Lege die Erinnerung so, dass vor Ablauf der Frist noch Zeit für eine Entscheidung im Vorstand bleibt.',
    ),
    sources: ['bgb'],
    place: d('Geschäftspartner → Vereinbarung'),
    phase: 'closing',
  },
  obligations_calendar: {
    title: d('Welche Pflichten eintragen?'),
    text: d(
      'Typisch sind die Steuererklärung, die das Finanzamt bei gemeinnützigen Vereinen meist alle drei Jahre anfordert (§ 149 AO), und die Anmeldung eines neuen Vorstands beim Registergericht (§ 67 BGB). Dazu kommen Fristen aus Verträgen, Versicherungen und Zuschüssen, die in keinem Gesetz stehen. Eine Erinnerung mit Zuständigkeit sorgt dafür, dass eine Frist auch nach einem Vorstandswechsel nicht vergessen wird.',
    ),
    sources: ['ao', 'bgb'],
    place: d('Fristenkalender'),
    phase: 'setup',
    feature: 'obligations',
  },
  qualification_inspection: {
    title: d('Nur Einsichtsvermerk festhalten?'),
    text: d(
      'Beim erweiterten Führungszeugnis darf der Verein nur festhalten, dass er es eingesehen hat, von wann es ist und ob eine einschlägige Verurteilung vorliegt (§ 72a Abs. 5 SGB VIII). Das Zeugnis selbst wird nicht kopiert oder hochgeladen, und die Angaben sind spätestens sechs Monate nach Ende der Tätigkeit zu löschen. Ein Ablaufdatum lohnt sich nur bei Nachweisen, die wirklich auslaufen, etwa Erste Hilfe (Art. 5 Abs. 1 lit. c DSGVO).',
    ),
    sources: ['sgb8', 'dsgvo'],
    place: d('Mitglieder → Qualifikationen'),
    phase: 'privacy',
    feature: 'qualifications',
  },
  circular_kind: {
    title: d('Offizielle Mitteilung oder Information?'),
    text: d(
      'Was zur Mitgliedschaft gehört, etwa die Einladung zur Versammlung oder ein Hinweis zum Beitrag, darf der Verein jedem Mitglied schicken (Art. 6 Abs. 1 lit. b DSGVO). Werbung per E-Mail braucht dagegen eine ausdrückliche Einwilligung (§ 7 Abs. 2 Nr. 2 UWG), deshalb können sich Mitglieder von Informationen abmelden. Wähle im Zweifel „Information“: Dann erreicht die Nachricht etwas weniger Mitglieder, aber niemanden, der das nicht mehr möchte.',
    ),
    sources: ['dsgvo', 'uwg'],
    place: d('Rundschreiben → Art'),
    phase: 'communication',
    feature: 'circulars',
  },
  circular_invite_form: {
    title: d('Reicht eine E-Mail als Einladung?'),
    text: d(
      'In welcher Form die Mitgliederversammlung einberufen wird, regelt die Satzung (§ 58 Nr. 4 BGB). Eine E-Mail genügt nur, wenn die Satzung Textform oder E-Mail zulässt (§ 126b BGB); verlangt sie einen Brief, geht die Einladung per Post. Die Tagesordnung gehört in die Einladung, sonst sind Beschlüsse angreifbar (§ 32 Abs. 1 BGB).',
    ),
    sources: ['bgb'],
    place: d('Rundschreiben → Offizielle Mitteilung'),
    phase: 'communication',
    basic: true,
    feature: 'circulars',
  },
  circular_household_merge: {
    title: d('Briefe je Haushalt zusammenfassen?'),
    text: d(
      'Ein Brief je Haushalt spart Porto und Papier, wenn mehrere Mitglieder unter einer Anschrift wohnen. Bei der Einladung zur Versammlung sollte aber jedes Mitglied nachweisbar eingeladen sein, weil Fehler bei der Berufung Beschlüsse angreifbar machen (§ 32 Abs. 1 BGB). Fasse deshalb Grüße und Informationen zusammen und verschicke förmliche Einladungen im Zweifel einzeln, sofern die Satzung nichts anderes erlaubt.',
    ),
    sources: ['bgb'],
    place: d('Rundschreiben → Empfänger'),
    phase: 'communication',
    feature: 'circulars',
  },
  performance_program: {
    title: d('Warum das Programm festhalten?'),
    text: d(
      'Wer geschützte Musik öffentlich aufführt, braucht vorher die Einwilligung, die meist die GEMA erteilt (§ 19 Abs. 2 UrhG, § 42 Abs. 1 VGG). Nach der Veranstaltung verlangt sie in der Regel eine Aufstellung der gespielten Werke (§ 42 Abs. 2 VGG). Mit dem Programm am Auftritt liegt diese Musikfolge schon vor.',
    ),
    sources: ['urhg', 'vgg'],
    place: d('Musik → Auftritt → Programm'),
    phase: 'music',
    basic: true,
    feature: 'music',
  },
  score_copies: {
    title: d('Warum Noten ausdrücklich freigeben?'),
    text: d(
      'Noten dürfen grundsätzlich nur mit Einwilligung des Rechteinhabers kopiert werden, auch für die eigene Probe (§ 53 Abs. 4 lit. a UrhG). Ausnahmen gelten für das Abschreiben von Hand, für ein eigenes Archiv und für Werke, die seit mindestens zwei Jahren vergriffen sind. Gib digitale Noten deshalb nur frei, wenn der Verein die Rechte oder eine Lizenz dafür hat.',
    ),
    sources: ['urhg'],
    place: d('Musik → Gastzugang → Noten freigeben'),
    phase: 'music',
    basic: true,
    feature: 'music',
  },
  image_credit: {
    title: d('Warum den Namen am Bild nennen?'),
    text: d(
      'Wer ein Foto gemacht hat, darf bestimmen, ob und wie sein Name am Bild steht (§ 13 UrhG). Fehlt die Nennung, drohen Abmahnung und Schadensersatz, auch wenn der Verein das Bild nutzen durfte. Trag den Namen gleich beim Bild ein; die Webseite zeigt ihn am Bild und im Impressum.',
    ),
    sources: ['urhg'],
    place: d('Webseite → Bilder → Urheber/in'),
    phase: 'website',
    basic: true,
    feature: 'website',
  },
  video_link: {
    title: d('Warum nur ein Link zum Video?'),
    text: d(
      'Ein Link lädt nichts von fremden Servern, solange niemand klickt. Ein eingebettetes Video überträgt schon beim Aufruf der Seite Daten der Besucher an den Anbieter und setzt oft Cookies; das braucht eine Einwilligung (§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO). Mit dem Link kommt die Webseite ohne Einwilligungsabfrage aus, dafür läuft das Video beim Anbieter und nicht auf der Vereinsseite.',
    ),
    sources: ['tdddg', 'dsgvo'],
    place: d('Webseite → Startseite → Abschnitt „Video“'),
    phase: 'website',
    basic: true,
    feature: 'website',
  },
  chronicle_public: {
    title: d('Würdenträger auf der Webseite zeigen?'),
    text: d(
      'Namen und Fotos früherer Könige sind Personendaten; für Lebende braucht die Veröffentlichung eine Grundlage, am sichersten die Einwilligung (Art. 6 Abs. 1 DSGVO). Bei Verstorbenen entscheiden über Fotos noch zehn Jahre lang die Angehörigen (§ 22 KUG). Frag im Zweifel nach, bevor du den Haken setzt.',
    ),
    sources: ['dsgvo', 'kug'],
    place: d('Chronik → Würdenträger'),
    phase: 'website',
    basic: true,
    feature: 'website',
  },
  partner_logos: {
    title: d('Darf der Verein das Logo zeigen?'),
    text: d(
      'Ein fremdes Logo kann als Marke oder als Werk geschützt sein (§ 14 MarkenG, § 15 UrhG). Zeig es nur mit Zustimmung des Partners und in der Fassung, die er dir gibt. Halte die Zustimmung am besten in der Vereinbarung mit dem Partner fest.',
    ),
    sources: ['markeng', 'urhg'],
    place: d('Webseite → Startseite → Abschnitt „Partner und Sponsoren“'),
    phase: 'website',
    basic: true,
    feature: 'website',
  },
  custom_fields: {
    title: d('Welche Angaben gehören in ein Zusatzfeld?'),
    text: d(
      'Erhebe nur, was der Verein für seinen Zweck braucht, etwa die Kleidergröße für die Vereinskleidung oder das Instrument (Art. 5 Abs. 1 lit. c DSGVO). Angaben zu Gesundheit, Religion oder politischer Meinung sind besonders geschützt und gehören nicht in ein Zusatzfeld (Art. 9 DSGVO). Jedes Feld macht außerdem Arbeit, weil es gepflegt und bei einer Auskunft mit herausgegeben werden muss.',
    ),
    sources: ['dsgvo'],
    place: d('Einstellungen → Zusatzfelder'),
    phase: 'privacy',
  },
  household_payer: {
    title: d('Wer zahlt, und wer erteilt das Mandat?'),
    text: d(
      'Den Beitrag darf auch ein anderer zahlen als das Mitglied, etwa ein Elternteil für die Kinder (§ 267 Abs. 1 BGB). Das Lastschriftmandat muss aber der Kontoinhaber selbst erteilen, sonst kann er den Einzug noch 13 Monate lang als nicht autorisiert zurückgeben (EPC SEPA Direct Debit Core Rulebook). Trag deshalb als Zahler die Person ein, der das Konto gehört.',
    ),
    sources: ['bgb', 'epcSdd'],
    place: d('Mitglieder → Haushalte → Zahler'),
    phase: 'billing',
    basic: true,
    feature: 'billing',
  },
  partner_person: {
    title: d('Privatpersonen als Geschäftspartner speichern?'),
    text: d(
      'Daten einer Privatperson darf der Verein speichern, soweit er sie für einen Vertrag oder eine Anfrage dieser Person braucht (Art. 6 Abs. 1 lit. b DSGVO). Dazu reichen meist Name, Anschrift und ein Kontaktweg. Ist das Geschäft erledigt und läuft keine Aufbewahrungsfrist mehr, lösche den Eintrag (Art. 17 Abs. 1 lit. a DSGVO).',
    ),
    sources: ['dsgvo'],
    place: d('Geschäftspartner → Privatperson'),
    phase: 'privacy',
    basic: true,
  },
  two_factor: {
    title: d('Warum ein zweiter Faktor?'),
    text: d(
      'Wer Mitglieder- oder Bankdaten sieht, muss sie angemessen schützen (Art. 32 DSGVO). Ein zweiter Faktor, etwa ein Code aus einer App, schützt das Konto auch dann, wenn das Passwort bekannt wird. Der Preis ist ein Schritt mehr bei der Anmeldung.',
    ),
    sources: ['dsgvo'],
    place: d('Mein Konto → Zwei-Faktor-Anmeldung'),
    phase: 'privacy',
    basic: true,
  },
  material_with_member: {
    title: d('Material bei einem Mitglied lagern?'),
    text: d(
      'Was dem Verein gehört, bleibt Vereinseigentum, auch wenn es bei einem Mitglied zu Hause liegt. Wer es für den Verein verwahrt, muss es herausgeben, spätestens wenn Amt oder Aufgabe enden (§ 667 BGB, für den Vorstand über § 27 Abs. 3 BGB). Trag den Standort ein, damit nach einem Wechsel klar ist, wo die Sachen sind.',
    ),
    sources: ['bgb'],
    place: d('Material → Standort'),
    phase: 'organizing',
    basic: true,
    feature: 'material',
  },
  letterhead_register: {
    title: d('Registerangaben auf dem Briefbogen?'),
    text: d(
      'Für Vereine sind Registergericht und Registernummer auf Briefen freiwillig; sie zeigen aber, dass der Verein eingetragen ist. Auf Rechnungen sind dagegen vollständiger Name und Anschrift sowie Steuernummer oder Umsatzsteuer-Identifikationsnummer Pflicht (§ 14 Abs. 4 Nr. 1 und 2 UStG). Mit dem Haken stehen die Angaben aus dem Impressum auf jedem Brief, sodass sie nirgends fehlen.',
    ),
    sources: ['ustg'],
    place: d('Einstellungen → Briefbogen'),
    phase: 'communication',
    basic: true,
  },
  docs_trash: {
    title: d('Was darf endgültig gelöscht werden?'),
    text: d(
      'Buchungsbelege müssen acht Jahre, Bücher und Jahresabschlüsse zehn Jahre und Geschäftsbriefe sechs Jahre aufbewahrt werden (§ 147 Abs. 1 und 3 AO). Protokolle und die Satzung braucht der Verein auf Dauer, auch wenn dafür keine Frist im Gesetz steht. Nach 30 Tagen im Papierkorb ist ein Dokument endgültig weg; hol es vorher zurück, wenn die Frist noch läuft.',
    ),
    sources: ['ao'],
    place: d('Dokumente → Papierkorb'),
    phase: 'communication',
    feature: 'docs',
  },
  expense_second_approval: {
    title: d('Ab welchem Betrag zwei Freigaben?'),
    text: d(
      'Ab diesem Betrag geben zwei Personen frei, das Vier-Augen-Prinzip. Es schützt die Kasse vor Fehlern und den Kassierer vor Verdacht, kostet aber Zeit. Das Gesetz nennt keinen Betrag; der Vorstand muss nur jederzeit Rechenschaft geben können (§ 27 Abs. 3, § 666 BGB).',
    ),
    sources: ['bgb'],
    place: d('Auslagen → Einstellungen → Zwei Freigaben'),
    phase: 'closing',
    feature: 'expenses',
  },
  expense_own: {
    title: d('Warum gibst du deine eigene Auslage nicht frei?'),
    text: d(
      'Wer für den Verein handelt, darf kein Geschäft mit sich selbst abschließen, wenn es ihm nicht gestattet ist (§ 181 BGB). Deshalb gibt eine andere Person deine eigene Auslage frei. Eine Ausnahme für kleine Beträge legt der Verein in den Einstellungen fest; dann sichtet eine zweite Person nachträglich.',
    ),
    sources: ['bgb'],
    place: d('Auslagen → Freigeben'),
    phase: 'closing',
    basic: true,
    feature: 'expenses',
  },
  expense_invoice_to: {
    title: d('Warum soll die Rechnung auf den Verein lauten?'),
    text: d(
      'Vorsteuer zieht der Verein nur aus Rechnungen, die auf ihn ausgestellt sind (§ 15 Abs. 1 UStG). Bis 250 € genügt ein Kassenbon ohne Namen des Käufers (§ 33 UStDV). Wichtig ist das nur, wenn der Verein Umsatzsteuer abführt; lass größere Rechnungen trotzdem immer auf den Verein ausstellen.',
    ),
    sources: ['ustg', 'ustdv'],
    asOf: 2026,
    place: d('Auslagen → Auslage melden → Rechnung'),
    phase: 'closing',
    basic: true,
    feature: 'expenses',
  },
  expense_no_receipt: {
    title: d('Was tun, wenn der Beleg fehlt?'),
    text: d(
      'Keine Buchung ohne Beleg (GoBD). Fehlt er, etwa weil ein Kassenbon verloren ging, ersetzt ihn ein Eigenbeleg mit Datum, Betrag, Empfänger, Anlass und dem Grund, warum der Beleg fehlt. Er soll die Ausnahme bleiben, und Vorsteuer lässt sich daraus nicht ziehen (§ 15 Abs. 1 UStG).',
    ),
    sources: ['gobd', 'ustg'],
    place: d('Auslagen → Auslage erfassen → Ohne Beleg'),
    phase: 'closing',
    basic: true,
    feature: 'expenses',
  },
  expense_mileage: {
    title: d('Fahrtkosten pauschal je Kilometer erstatten?'),
    text: d(
      'Wer im Auftrag des Vereins fährt, kann Ersatz seiner Aufwendungen verlangen (§ 670 BGB); eine Pauschale je Kilometer erspart Tankbelege. Üblich sind bis 0,30 € je Kilometer, der höchste Satz des Bundesreisekostengesetzes (§ 5 Abs. 2 BRKG). Lege Satz und Anlässe in einem Vorstandsbeschluss oder einer Reisekostenordnung fest, damit alle gleich behandelt werden.',
    ),
    sources: ['bgb', 'brkg'],
    asOf: 2026,
    place: d('Auslagen → Einstellungen → Fahrtkosten'),
    phase: 'closing',
    feature: 'expenses',
  },
  office_term_end: {
    title: d('Wann endet eine Amtszeit?'),
    text: d(
      'Wie lange ein Vorstandsamt dauert, steht nicht im Gesetz, sondern in der Satzung (§ 27 Abs. 1, § 58 Nr. 3 BGB). Trag das Ende ein, wenn die Satzung eine feste Amtszeit nennt; mit dem Ende entfallen die Rechte der Rolle. Ob der Vorstand bis zur Neuwahl im Amt bleibt, regelt ebenfalls nur die Satzung.',
    ),
    sources: ['bgb'],
    place: d('Rollen → Amtszeiten'),
    phase: 'setup',
    basic: true,
  },
  board_change: {
    title: d('Was gehört zu einem Vorstandswechsel?'),
    text: d(
      'Jede Änderung des Vorstands muss der Vorstand zur Eintragung ins Vereinsregister anmelden (§ 67 Abs. 1 BGB). Beende zugleich die Amtszeit des Vorgängers, damit seine Zugriffsrechte enden (Art. 32 DSGVO). Denk auch an Bankvollmacht, Impressum und Schlüssel.',
    ),
    sources: ['bgb', 'dsgvo'],
    place: d('Rollen → Amtszeiten → neue Amtszeit'),
    phase: 'setup',
    basic: true,
  },
  mfa_reset: {
    title: d('Wann die Zwei-Faktor-Anmeldung zurücksetzen?'),
    text: d(
      'Zurücksetzen hilft, wenn jemand sein Telefon verloren hat, nimmt dem Konto aber den zweiten Schutz, bis die Person ihn neu einrichtet. Setz nur zurück, wenn du sicher bist, wer fragt, etwa nach einem Rückruf unter der bekannten Nummer. Den Zugang angemessen zu schützen ist Pflicht des Vereins (Art. 32 DSGVO).',
    ),
    sources: ['dsgvo'],
    place: d('Rollen → Amtszeiten → 2FA zurücksetzen'),
    phase: 'privacy',
  },
  account_review: {
    title: d('Wer braucht noch ein Konto mit Rolle?'),
    text: d(
      'Zugriff auf Mitgliederdaten soll nur haben, wer ihn für sein Amt braucht (Art. 5 Abs. 1 lit. f, Art. 32 DSGVO). Geh die Liste nach jeder Wahl durch und beende Rollen von Personen, die kein Amt mehr haben. Ohne Rolle bleibt einem Konto nur der eigene Mitgliederbereich.',
    ),
    sources: ['dsgvo'],
    place: d('Einstellungen → Konten'),
    phase: 'privacy',
    basic: true,
  },
  import_columns: {
    title: d('Welche Spalten übernehmen?'),
    text: d(
      'Alte Listen enthalten oft mehr, als der Verein heute braucht, etwa Beruf oder Geburtsort. Übernimm nur Spalten, die einem Zweck des Vereins dienen (Art. 5 Abs. 1 lit. c DSGVO). Fehlendes lässt sich später nachtragen; Überflüssiges müsstest du später wieder löschen.',
    ),
    sources: ['dsgvo'],
    place: d('Mitglieder → Import → Spalten zuordnen'),
    phase: 'privacy',
  },
  full_export: {
    title: d('Wie mit der Exportdatei umgehen?'),
    text: d(
      'Die Datei enthält alle Personendaten, Kasse und Rechnungen der Einheit und verlässt mit dem Herunterladen den Schutz von HUBIplan. Gib sie nur verschlüsselt und nur an Personen weiter, die sie für ihre Aufgabe brauchen (Art. 32 DSGVO). Lösche Kopien, sobald der Zweck erledigt ist (Art. 5 Abs. 1 lit. e DSGVO).',
    ),
    sources: ['dsgvo'],
    place: d('Einstellungen → Datenübernahme → Vollständiger Export'),
    phase: 'privacy',
    basic: true,
  },
  fee_proof_basis: {
    title: d('Wann ist eine Ermäßigung mit Nachweis sinnvoll?'),
    text: d(
      'Eine Ermäßigung, etwa für Schüler, Studierende oder Rentner, braucht eine Grundlage in Satzung oder Beitragsordnung (§ 58 Nr. 2 BGB). Der Nachweis sorgt dafür, dass die Regel für alle gleich gilt. Fehlt er bis zur Frist, rechnet HUBIplan den normalen Beitrag ab.',
    ),
    sources: ['bgb'],
    place: d('Beitragssätze → Ermäßigung mit Nachweis'),
    phase: 'setup',
    basic: true,
    feature: 'billing',
  },
  fee_proof_auto: {
    title: d('Eindeutige Nachweise automatisch anerkennen?'),
    text: d(
      'Automatisch anerkannt werden nur Nachweise, die HUBIplan als eindeutig einstuft; alle anderen und jede Ablehnung prüft weiter ein Mensch. Das spart Arbeit bei vielen Nachweisen, dafür sieht bei den eindeutigen niemand mehr hin. Nach der Entscheidung löscht HUBIplan die Datei und behält nur den Vermerk (Art. 5 Abs. 1 lit. c und e DSGVO).',
    ),
    sources: ['dsgvo'],
    place: d('Beitragssätze → Ermäßigung mit Nachweis → automatisch anerkennen'),
    phase: 'setup',
    feature: 'billing',
  },
  mcp_connect: {
    title: d('Was sieht ein verbundener KI-Assistent?'),
    text: d(
      'Ein verbundener Assistent darf nie mehr als du: Er liest die Webseite der Einheit und bearbeitet sie, Texte nur als Entwurf. Was er liest, verarbeitet sein Anbieter, also auch Namen und Bilder in den Texten. Kläre vorher, ob der Verein das darf, und nenn den Anbieter in den Datenschutzhinweisen (Art. 13 Abs. 1 lit. e, Art. 28 DSGVO).',
    ),
    sources: ['dsgvo'],
    place: d('Einstellungen → KI-Assistenten'),
    phase: 'privacy',
    basic: true,
  },
  nextcloud_auto_disable: {
    title: d('Nextcloud-Konten automatisch deaktivieren?'),
    text: d(
      'Endet eine Rolle oder Mitgliedschaft, soll auch der Zugang zur Nextcloud enden, sonst liest ein früherer Vorstand weiter Protokolle und Listen (Art. 32 DSGVO). Automatisch geht das ohne dein Zutun, braucht aber ein Dienstkonto in der Nextcloud. Ohne den Schalter musst du Konten dort von Hand sperren.',
    ),
    sources: ['dsgvo'],
    place: d('Einstellungen → Nextcloud → Konten automatisch deaktivieren'),
    phase: 'privacy',
  },
  external_calendar: {
    title: d('Fremden Kalender einbinden?'),
    text: d(
      'Termine aus einem fremden Kalender erscheinen ungeprüft im Kalender des Vereins. Das spart doppelte Pflege, etwa für Termine des Dachverbands. Zeigst du sie auch auf der Webseite, gelten sie nach außen als Angaben des Vereins, für die er verantwortlich ist (§ 7 Abs. 1 DDG).',
    ),
    sources: ['ddg'],
    place: d('Termine → Kalender → Fremden Kalender hinzufügen'),
    phase: 'website',
    feature: 'events',
  },
  musician_pay: {
    title: d('Was gilt für Vergütungen an Musiker?'),
    text: d(
      'Nebenberufliche künstlerische Tätigkeit für einen gemeinnützigen Verein ist bis 3.300 € im Jahr steuerfrei (§ 3 Nr. 26 EStG). Die Grenze gilt je Person für alle Auftraggeber zusammen; lass dir deshalb bestätigen, dass sie nicht anderswo ausgeschöpft ist. Honorare an selbständige Musiker können außerdem Künstlersozialabgabe auslösen (§ 24 Abs. 2 KSVG).',
    ),
    sources: ['estg', 'ksvg'],
    asOf: 2026,
    place: d('Musik → Auftritt → Musikervergütungen'),
    phase: 'music',
    basic: true,
    feature: 'music',
  },
  application_decision: {
    title: d('Wer entscheidet über die Aufnahme?'),
    text: d(
      'Wer über die Aufnahme entscheidet, regelt die Satzung; meist ist es der Vorstand (§ 58 Nr. 1 BGB). Halte den Beschluss fest, etwa im Protokoll der Vorstandssitzung, bevor du aufnimmst. Mit der Aufnahme beginnen Mitgliedschaft und Beitragspflicht zum eingetragenen Datum.',
    ),
    sources: ['bgb'],
    place: d('Mitglieder → Anträge → Aufnehmen'),
    phase: 'setup',
    basic: true,
  },
  entry_person_fields: {
    title: d('Welche Angaben je Person weitergeben?'),
    text: d(
      'Jede angekreuzte Angabe geht an den Veranstalter und an alle, die dort die Meldung bearbeiten. Kreuze nur an, was für Start, Wertung oder Klasseneinteilung nötig ist, etwa Jahrgang statt Geburtsdatum (Art. 5 Abs. 1 lit. c DSGVO). Der Name steht immer in der Meldung.',
    ),
    sources: ['dsgvo'],
    place: d('Meldungen → Ausschreibung → Angaben je Person'),
    phase: 'competitions',
  },
  orders_club_pays: {
    title: d('Bezahlt der Verein oder jedes Mitglied?'),
    text: d(
      'Zahlt der Verein, sehen Mitglieder keine Preise und es entstehen keine Rechnungen, etwa bei gestellter Vereinskleidung. Zahlt jedes Mitglied selbst, legst du nach der Frist Rechnungen an. Entscheide das vor dem Freigeben, denn Mitglieder bestellen anders, wenn sie den Preis sehen.',
    ),
    sources: [],
    place: d('Bestellungen → Sammelbestellung'),
    phase: 'organizing',
    feature: 'orders',
  },
  pinboard_or_circular: {
    title: d('Pinnwand oder Rundschreiben?'),
    text: d(
      'Die Pinnwand ist für kurze Hinweise und erreicht nur Mitglieder, die in die App oder den Mitgliederbereich schauen. Ein Rundschreiben geht per E-Mail oder Brief an alle, und der Versand lässt sich belegen. Nimm für Einladungen, Fristen und alles Verbindliche das Rundschreiben.',
    ),
    sources: [],
    place: d('Pinnwand'),
    phase: 'communication',
    basic: true,
    feature: 'pinboard',
  },
  training_shooting_entry: {
    title: d('Wann zählt ein Training fürs Schießbuch?'),
    text: d(
      'Für das waffenrechtliche Bedürfnis weist ein Sportschütze regelmäßiges Schießen mit erlaubnispflichtigen Waffen nach (§ 14 Abs. 3 und 4 WaffG). Markiere deshalb nur Trainings als Schießtermin, bei denen wirklich mit solchen Waffen geschossen wird. Wer sich selbst per QR-Code anmeldet, zählt erst, wenn die Aufsicht den Eintrag bestätigt.',
    ),
    sources: ['waffg'],
    place: d('Training → Schießbuch'),
    phase: 'organizing',
    basic: true,
    feature: 'shooting',
  },
  training_checkin: {
    title: d('Liste abhaken oder per QR-Code einchecken?'),
    text: d(
      'Beim Einchecken scannen Mitglieder einen Code, der alle 30 Sekunden wechselt; ein weitergeschicktes Foto nützt deshalb niemandem. Das spart dir das Abhaken, setzt aber bei jedem Mitglied ein Handy voraus. Wer keines dabeihat, den hakst du weiter von Hand ab.',
    ),
    sources: [],
    place: d('Training → Anwesenheit'),
    phase: 'organizing',
    feature: 'training',
  },
  api_scopes: {
    title: d('Was soll das andere Programm lesen dürfen?'),
    text: d(
      'Jeder angekreuzte Bereich verlässt HUBIplan und liegt dann beim Empfänger. Kreuze nur an, was das Programm für seinen Zweck braucht (Art. 5 Abs. 1 lit. c DSGVO). Je weniger ein Zugang darf, desto kleiner ist der Schaden, wenn der Schlüssel in falsche Hände gerät.',
    ),
    sources: ['dsgvo'],
    place: d('Einstellungen → API-Zugänge'),
    phase: 'privacy',
    feature: 'api',
  },
  api_legal_basis: {
    title: d('Warum braucht der Zugang eine Rechtsgrundlage?'),
    text: d(
      'Gibt der Verein Personendaten an Dritte, braucht er dafür eine Rechtsgrundlage, etwa die Mitgliedschaft, ein berechtigtes Interesse oder eine Einwilligung (Art. 6 Abs. 1 DSGVO). Mit Empfänger und Rechtsgrundlage belegst du später, warum die Daten herausgingen. HUBIplan protokolliert dazu jeden Abruf.',
    ),
    sources: ['dsgvo'],
    place: d('Einstellungen → API-Zugänge → Empfänger und Rechtsgrundlage'),
    phase: 'privacy',
    basic: true,
    feature: 'api',
  },
  decoy_data: {
    title: d('Wozu erfundene Mitglieder als Köder?'),
    text: d(
      'Ein Köder steht nur in der Datenbank und in den Sicherungen; keine Liste und kein Export zeigt ihn. Wird seine Adresse benutzt, hat jemand die Daten an HUBIplan vorbei abgegriffen, etwa aus einer gestohlenen Sicherung. So erfährst du von einem Datenabfluss, den sonst niemand bemerkt.',
    ),
    sources: [],
    place: d('Plattform → Sicherheit → Köderdaten'),
    phase: 'privacy',
    feature: 'platform',
  },
  greetings_approval: {
    title: d('Glückwünsche von selbst versenden oder erst freigeben?'),
    text: d(
      'Von selbst gehen Glückwünsche pünktlich hinaus, auch wenn im Vorstand gerade niemand Zeit hat. Mit Freigabe geht nichts hinaus, bevor jemand hingesehen hat, etwa nach einem Trauerfall in der Familie. Dafür bleibt ein Glückwunsch liegen, wenn an dem Tag niemand freigibt.',
    ),
    sources: [],
    place: d('Rundschreiben → Glückwünsche → Einstellung'),
    phase: 'communication',
    feature: 'circulars',
  },
  menu_layout: {
    title: d('Menü umbauen oder beim Standard bleiben?'),
    text: d(
      'Die Anordnung gilt für alle in deiner Einheit, nicht nur für dich. Ein eigenes Menü passt besser zum Verein, aber die Anleitungen der Hilfe nennen die Wege des Standards. Ändere deshalb wenig und sag den anderen Bescheid; „Standard wiederherstellen“ macht alles rückgängig.',
    ),
    sources: [],
    place: d('Einstellungen → Menü'),
    phase: 'setup',
  },
  grant_assign: {
    title: d('Warum jede Ausgabe dem Zuschuss zuordnen?'),
    text: d(
      'Ein Zuschuss ist an seinen Zweck gebunden; wird er nicht dafür verwendet, kann der Geldgeber den Bescheid widerrufen und das Geld samt Zinsen zurückfordern (§ 49 Abs. 3 Nr. 1, § 49a VwVfG). Ordnest du jede Ausgabe gleich beim Buchen zu, entsteht der Verwendungsnachweis fast von selbst. Später zusammensuchen kostet Zeit, und oft fehlen dann Belege.',
    ),
    sources: ['vwvfg'],
    place: d('Finanzen → Zuschüsse'),
    phase: 'closing',
    feature: 'grants',
  },
  punchcard_income: {
    title: d('In welchem Jahr zählt der Verkauf einer Punktekarte?'),
    text: d(
      'In der Einnahmen-Überschuss-Rechnung zählt eine Einnahme im Jahr, in dem das Geld eingeht (§ 11 Abs. 1 EStG), auch wenn die Einheiten erst später genutzt werden. Verkaufst du viele Karten im Dezember, steigen die Einnahmen dieses Jahres. In einer Bilanz gehört der noch nicht genutzte Teil als passive Rechnungsabgrenzung ins nächste Jahr.',
    ),
    sources: ['estg'],
    place: d('Training → Karte verkaufen'),
    phase: 'billing',
    feature: 'punchcards',
  },
  online_payment_account: {
    title: d('Eigenes Konto für den Zahlungsanbieter?'),
    text: d(
      'Das Geld liegt zuerst beim Anbieter und kommt gesammelt aufs Bankkonto; ein eigenes Konto ohne IBAN zeigt diesen Bestand wie eine zweite Kasse. Jede Einnahme und Ausgabe wird einzeln aufgezeichnet (§ 146 Abs. 1 AO), deshalb ist die Gebühr eine eigene Ausgabe und kürzt nicht die Einnahme. Die Auszahlung aufs Bankkonto buchst du dann als Umbuchung.',
    ),
    sources: ['ao'],
    place: d('Finanzen → Einrichten → Rechnungen → Online-Bezahlung'),
    phase: 'setup',
    feature: 'billing',
  },
  online_donation_receipt: {
    title: d('Brauchen Online-Spender eine Zuwendungsbestätigung?'),
    text: d(
      'Für Spenden über die Webseite gelten dieselben Regeln wie für Überweisungen. Über 300 € braucht der Spender eine Zuwendungsbestätigung, bis 300 € genügt meist der Zahlungsnachweis mit einem Beleg des Vereins (§ 50 Abs. 1 und 4 EStDV). Mit dem Modul Zuwendungsbestätigungen erfasst HUBIplan jede Spende gleich als Zuwendung.',
    ),
    sources: ['estdv'],
    place: d('Finanzen → Einrichten → Rechnungen → Spenden über die Webseite'),
    asOf: 2026,
    phase: 'donations',
    feature: 'billing',
  },
  balance_sheet_when: {
    title: d('Braucht der Verein eine Bilanz?'),
    text: d(
      'Eine Bilanz muss der Verein erst aufstellen, wenn das Finanzamt ihn dazu auffordert, etwa ab 800.000 € Umsatz oder 80.000 € Gewinn im wirtschaftlichen Geschäftsbetrieb (§ 141 AO). Sonst reichen Einnahmen-Überschuss-Rechnung und Vermögensübersicht für die Rechenschaft des Vorstands (§ 27 Abs. 3, § 666 BGB). Eine Bilanz zeigt aber klarer, was dem Verein gehört und was er schuldet, etwa für Bank oder Geldgeber.',
    ),
    sources: ['ao', 'bgb'],
    place: d('Finanzen → Auswertung → Bilanz'),
    asOf: 2026,
    phase: 'closing',
    feature: 'finance',
  },
  tabs_vat: {
    title: d('Welche Umsatzsteuer für Getränke und Speisen?'),
    text: d(
      'Getränke kosten 19 % Umsatzsteuer, Speisen seit 2026 auch beim Verzehr vor Ort 7 % (§ 12 UStG). Ist der Verein Kleinunternehmer, weist er keine Umsatzsteuer aus (§ 19 UStG). Im Zweifel klärt das die Steuerberatung.',
    ),
    sources: ['ustg'],
    place: d('Verzehrkonto → Artikel'),
    asOf: 2026,
    phase: 'setup',
    feature: 'tabs',
  },
  workhours_substitute: {
    title: d('Ersatzbeitrag für fehlende Arbeitsstunden?'),
    text: d(
      'Pflichtstunden und Ersatzbeitrag brauchen wie jeder Beitrag eine Grundlage in Satzung oder Beitragsordnung (§ 58 Nr. 2 BGB). Der Ersatzbeitrag ist eine Pflichtzahlung und keine Spende; dafür gibt es keine Zuwendungsbestätigung (AEAO zu § 52 Nr. 1.3.1.7). Er bringt verlässlich Hilfe oder Geld, kann aber Mitglieder mit wenig Zeit abschrecken.',
    ),
    sources: ['bgb', 'aeao'],
    place: d('Mitglieder → Einrichtung → Arbeitsstunden'),
    phase: 'billing',
    feature: 'workhours',
  },
  receipt_recognition: {
    title: d('Erkannte Angaben einfach übernehmen?'),
    text: d(
      'Die Belegerkennung spart Tipparbeit, liest aber gerade bei Fotos manchmal falsch, etwa eine 7 als 1 im Betrag. Maßgeblich ist der Beleg selbst, deshalb vergleichst du Betrag, Datum und Lieferant vor dem Speichern. Die Datei hängt HUBIplan als Beleg an die Buchung.',
    ),
    sources: [],
    place: d('Finanzen → Kassenbuch → Buchung mit Beleg'),
    phase: 'closing',
    feature: 'finance',
  },
  fints_tan_renewal: {
    title: d('Warum fragt die Bank immer wieder nach einer TAN?'),
    text: d(
      'Banken prüfen beim Online-Zugriff regelmäßig neu, dass wirklich du zugreifst; beim Abruf von Umsätzen verzichten sie darauf meist für 90 Tage. Danach braucht der nächste Abruf wieder eine TAN. Halte dann TAN-Gerät oder Banking-App bereit, sonst bleibt der automatische Abruf stehen.',
    ),
    sources: [],
    place: d('Finanzen → Einrichten → Bankkonten → Bankzugang'),
    phase: 'closing',
    feature: 'finance',
  },
  team_matches_visible: {
    title: d('Spiele für alle Mitglieder sichtbar machen?'),
    text: d(
      'Sichtbare Spiele helfen Fans, Eltern und Fahrgemeinschaften. Bei Kindermannschaften verraten sie aber, wann und wo Kinder unterwegs sind; zeige Daten nur denen, die sie brauchen (Art. 5 Abs. 1 lit. c DSGVO). Für Jugendmannschaften reicht meist der Kader mit den Eltern.',
    ),
    sources: ['dsgvo'],
    place: d('Mannschaften → Bearbeiten → Spiele'),
    phase: 'privacy',
    feature: 'teams',
  },
} satisfies Record<string, Decision>

export type DecisionKey = keyof typeof DECISIONS_DATA
export const DECISIONS: Record<DecisionKey, Decision> = DECISIONS_DATA

// --- Begriffe („?“) ---

export const SECTIONS = {
  members: { de: 'Mitglieder' },
  invoices: { de: 'Beiträge und Rechnungen' },
  sepa: { de: 'SEPA-Lastschrift' },
  cash: { de: 'Kasse und Abschluss' },
  tax: { de: 'Steuer' },
  law: { de: 'Recht und Datenschutz' },
  donations: { de: 'Spenden' },
  web: { de: 'Webseite' },
  competitions: { de: 'Wettbewerbe' },
  meetings: { de: 'Versammlungen' },
  organizing: { de: 'Helfer, Belegung und Ausleihe' },
  music: { de: 'Musik und Noten' },
} satisfies Record<string, Text>
export type SectionKey = keyof typeof SECTIONS

export interface TermEntry {
  /** Kurzzeichen, falls üblich (z. B. „IBAN“) */
  symbol?: string
  name: Text
  meaning: Text
  example: Text
  sources: SourceKey[]
  section: SectionKey
  /** einfache Begriffe: „?“ nur beim ersten Vorkommen pro Seite */
  simple?: boolean
  feature?: Feature
  /** Jahr, in dem die genannten Beträge am Gesetz geprüft wurden (Pflicht bei Beträgen) */
  asOf?: number
}

const TERMS_DATA = {
  member_type: {
    name: d('Mitgliedsart'),
    meaning: d(
      'Gruppe von Mitgliedern mit gleichen Regeln, etwa „aktiv“, „passiv“ oder „Jugend“. Sie bestimmt Beitrag, Meldung an den Dachverband und ob die Zeit für die Mitgliedsdauer zählt (§ 58 Nr. 2 BGB).',
    ),
    example: d(
      'Beispiel: „Passiv“ mit 36,00 € Jahresbeitrag statt 72,00 € für „Aktiv“: Wer nicht mehr aktiv mitmacht, zahlt die Hälfte.',
    ),
    sources: ['bgb'],
    section: 'members',
  },
  active_passive: {
    name: d('aktiv / passiv'),
    meaning: d(
      'Kennzeichen einer Mitgliedsart: aktive Mitglieder nehmen voll am Vereinsleben teil, passive unterstützen vor allem mit ihrem Beitrag. Was das für Rechte und Beitrag bedeutet, regelt die Satzung.',
    ),
    example: d(
      'Beispiel: 112 aktive und 38 passive Mitglieder: Der Dachverband berechnet seinen Beitrag für beide Gruppen getrennt.',
    ),
    sources: [],
    section: 'members',
  },
  membership_duration: {
    name: d('Mitgliedsdauer'),
    meaning: d(
      'Summe der Zeiten, in denen jemand Mitglied war, ohne Lücken zwischen Austritt und Wiedereintritt. Es zählen nur Mitgliedsarten mit dem Kennzeichen „zählt für Dauer“.',
    ),
    example: d(
      'Beispiel: 1998 bis 2010 und wieder ab 2014 ergibt im Jahr 2026 zusammen 24 Jahre, das 25-jährige Jubiläum folgt 2027.',
    ),
    sources: [],
    section: 'members',
  },
  federation_number: {
    symbol: 'Verbandsnr.',
    name: d('Verbandsnummer'),
    meaning: d(
      'Nummer, unter der der Dachverband ein Mitglied führt, damit Meldungen und Ehrungen eindeutig zugeordnet werden. Sie gehört zu den Daten, die an den Dachverband gehen (Art. 5 Abs. 1 lit. c DSGVO).',
    ),
    example: d(
      'Beispiel: Verbandsnr. 1920-0457: dasselbe Mitglied, auch wenn es den Zug wechselt.',
    ),
    sources: ['dsgvo'],
    section: 'members',
  },
  cutoff_date: {
    name: d('Stichtag'),
    meaning: d(
      'Der Tag, für den ein Stand gezählt oder berechnet wird, etwa Mitglieder, Alter oder Kontostand. Wer an diesem Tag Mitglied ist, zählt mit.',
    ),
    example: d(
      'Beispiel: Stichtag 1. Januar 2026, 150 Mitglieder: Wer am 2. Januar eintritt, zählt erst beim nächsten Stichtag.',
    ),
    sources: [],
    section: 'members',
    simple: true,
  },
  fee_run: {
    name: d('Beitragslauf'),
    meaning: d(
      'Erzeugt die Beitragsrechnungen für einen Zeitraum auf einmal, nach den Beitragsregeln jedes Mitglieds. Grundlage ist die Beitragspflicht aus Satzung oder Beitragsordnung (§ 58 Nr. 2 BGB).',
    ),
    example: d(
      'Beispiel: Beitragslauf 2026 mit 142 Rechnungen über zusammen 9.360,00 €: ein Klick statt 142 einzelner Rechnungen.',
    ),
    sources: ['bgb'],
    section: 'invoices',
    feature: 'billing',
  },
  collective_invoice: {
    name: d('Sammelrechnung'),
    meaning: d(
      'Eine Rechnung an eine Untereinheit, die die Beiträge ihrer Mitglieder gesammelt zahlt, statt jedem Mitglied einzeln. Die Untereinheit zieht die Beiträge dann selbst ein (§ 58 Nr. 2 BGB).',
    ),
    example: d(
      'Beispiel: Sammelrechnung Jägerzug: 18 Mitglieder, 1.296,00 €: Der Zug überweist einen Betrag für alle.',
    ),
    sources: ['bgb'],
    section: 'invoices',
    feature: 'billing',
  },
  due_date: {
    name: d('fällig'),
    meaning: d(
      'Ab der Fälligkeit darf der Verein die Zahlung verlangen; sie ergibt sich aus Rechnungsdatum und Zahlungsziel. Zahlt das Mitglied danach trotz Mahnung nicht, ist es in Verzug (§§ 271, 286 Abs. 1 BGB).',
    ),
    example: d('Beispiel: Rechnung vom 1. März, Zahlungsziel 14 Tage, also fällig am 15. März.'),
    sources: ['bgb'],
    section: 'invoices',
    simple: true,
    feature: 'billing',
  },
  outstanding: {
    name: d('offen'),
    meaning: d(
      'Der Teil einer Rechnung, der noch nicht bezahlt ist: Rechnungsbetrag abzüglich aller erfassten Zahlungen. Das Mitglied schuldet diesen Rest weiter (§ 362 Abs. 1 BGB).',
    ),
    example: d(
      'Beispiel: Rechnung 72,00 €, gezahlt 36,00 €, offen 36,00 €: die Hälfte fehlt noch.',
    ),
    sources: ['bgb'],
    section: 'invoices',
    simple: true,
    feature: 'billing',
  },
  overdue: {
    name: d('überfällig'),
    meaning: d(
      'Eine Rechnung, deren Fälligkeit vorbei ist und auf der noch etwas offen ist. Ob das Mitglied schon in Verzug ist, hängt zusätzlich von Mahnung oder Hinweis auf der Rechnung ab (§ 286 BGB).',
    ),
    example: d(
      'Beispiel: 9 von 142 Rechnungen überfällig, zusammen 648,00 €: Zeit für die Erinnerung.',
    ),
    sources: ['bgb'],
    section: 'invoices',
    feature: 'billing',
  },
  dunning_level: {
    name: d('Mahnstufe'),
    meaning: d(
      'Stufe im Mahnablauf, die eine bestimmte Zahl von Tagen nach der Fälligkeit erreicht wird, mit eigenem Text und gegebenenfalls Gebühr. Mit der ersten Mahnung nach Fälligkeit gerät das Mitglied in Verzug (§ 286 Abs. 1 BGB).',
    ),
    example: d(
      'Beispiel: Erinnerung nach 14 Tagen ohne Gebühr, 1. Mahnung nach 28 Tagen mit 2,50 € Porto.',
    ),
    sources: ['bgb'],
    section: 'invoices',
    feature: 'billing',
  },
  mandate: {
    name: d('SEPA-Mandat'),
    meaning: d(
      'Die Erlaubnis des Zahlers, dass der Verein Beträge von seinem Konto einzieht, und zugleich die Weisung an seine Bank, die Lastschrift einzulösen (EPC016-06). Ohne gültiges Mandat darf der Verein nicht einziehen (§ 675j Abs. 1 BGB).',
    ),
    example: d(
      'Beispiel: 104 von 142 Mitgliedern haben ein Mandat erteilt: Bei ihnen kommt der Beitrag ohne Überweisung.',
    ),
    sources: ['epcSdd', 'bgb'],
    section: 'sepa',
    feature: 'billing',
  },
  mandate_reference: {
    name: d('Mandatsreferenz'),
    meaning: d(
      'Eindeutige Kennung eines Mandats beim Verein, bis zu 35 Zeichen. Sie steht auf jeder Lastschrift und Vorabankündigung, damit der Zahler sie zuordnen kann (EPC016-06).',
    ),
    example: d(
      'Beispiel: Mandatsreferenz M-0042: Auf dem Kontoauszug erkennt das Mitglied, zu welchem Mandat der Einzug gehört.',
    ),
    sources: ['epcSdd'],
    section: 'sepa',
    feature: 'billing',
  },
  creditor_id: {
    name: d('Gläubiger-ID'),
    meaning: d(
      'Die Gläubiger-Identifikationsnummer kennzeichnet den Verein als Lastschrift-Einreicher; in Deutschland vergibt sie die Bundesbank auf Antrag. Zusammen mit der Mandatsreferenz macht sie jedes Mandat eindeutig (Bundesbank, EPC016-06).',
    ),
    example: d(
      'Beispiel: DE98ZZZ09999999999: Das „DE“ steht für Deutschland, „ZZZ“ ist ein fester Platzhalter.',
    ),
    sources: ['bbkCi', 'epcSdd'],
    section: 'sepa',
    feature: 'billing',
  },
  prenotification_term: {
    name: d('Vorabankündigung'),
    meaning: d(
      'Mitteilung an den Zahler über Betrag und Datum eines Einzugs, ohne andere Vereinbarung 14 Kalendertage vorher (EPC016-06). Sie kann auch auf der Rechnung stehen oder einmal für mehrere gleiche Einzüge gelten.',
    ),
    example: d(
      'Beispiel: Einzug am 15. März, Ankündigung spätestens am 1. März: Das Mitglied kann für Deckung sorgen.',
    ),
    sources: ['epcSdd'],
    section: 'sepa',
    feature: 'billing',
  },
  mandate_expiry: {
    name: d('Mandat verfallen'),
    meaning: d(
      'Ein Mandat verfällt, wenn 36 Monate lang keine Lastschrift darauf eingezogen wurde. Danach braucht es ein neues Mandat (EPC016-06).',
    ),
    example: d(
      'Beispiel: letzter Einzug im Mai 2023, dann verfallen im Mai 2026: Für den nächsten Beitrag muss das Mitglied neu unterschreiben.',
    ),
    sources: ['epcSdd'],
    section: 'sepa',
    feature: 'billing',
  },
  iban_bic: {
    symbol: 'IBAN / BIC',
    name: d('Kontonummer und Bankkennung'),
    meaning: d(
      'Die IBAN ist die internationale Kontonummer, in Deutschland 22 Zeichen; der BIC kennzeichnet die Bank und ist bei Zahlungen im SEPA-Raum nicht mehr nötig. Eine Prüfziffer in der IBAN fängt die meisten Tippfehler ab (EPC016-06).',
    ),
    example: d(
      'Beispiel: DE02 1203 0000 0000 2020 51: „DE“ für Deutschland, „02“ ist die Prüfziffer.',
    ),
    sources: ['epcSdd'],
    section: 'sepa',
    simple: true,
    feature: 'billing',
  },
  bank_file: {
    symbol: 'pain.008',
    name: d('Datei für die Bank'),
    meaning: d(
      'Die XML-Datei mit allen Lastschriften eines Laufs, die du im Online-Banking hochlädst. Ihr Format legt das SEPA-Regelwerk fest; die Bank zieht danach die Beträge ein (EPC016-06).',
    ),
    example: d(
      'Beispiel: eine Datei mit 104 Lastschriften über 7.488,00 €: einmal hochladen statt 104 Einzelaufträge.',
    ),
    sources: ['epcSdd'],
    section: 'sepa',
    feature: 'billing',
  },
  opening_balance_term: {
    name: d('Anfangsbestand'),
    meaning: d(
      'Geld auf einem Konto oder in der Barkasse zu Beginn des Zeitraums, meist der Endbestand des Vorjahrs. Er ist der Ausgangspunkt jeder Kassenrechnung.',
    ),
    example: d(
      'Beispiel: Anfangsbestand 4.250,00 € am 1. Januar: So viel lag auf dem Girokonto, bevor das Jahr begann.',
    ),
    sources: [],
    section: 'cash',
    feature: 'finance',
  },
  closing_balance: {
    name: d('Endbestand'),
    meaning: d(
      'Geld auf einem Konto am Ende des Zeitraums: Anfangsbestand plus Einnahmen minus Ausgaben, plus oder minus Umbuchungen. Er muss zum Kontoauszug passen.',
    ),
    example: d(
      'Beispiel: 4.250,00 € + 9.800,00 € − 8.900,00 € = 5.150,00 €: Der Kontoauszug zum 31. Dezember zeigt denselben Betrag.',
    ),
    sources: [],
    section: 'cash',
    feature: 'finance',
  },
  transfer: {
    name: d('Umbuchung'),
    meaning: d(
      'Geld wandert zwischen zwei eigenen Konten, etwa von der Barkasse auf das Girokonto. Das ist weder Einnahme noch Ausgabe und ändert das Ergebnis nicht.',
    ),
    example: d(
      'Beispiel: 600,00 € Kasseneinnahmen vom Fest auf das Girokonto eingezahlt: Kasse −600,00 €, Girokonto +600,00 €, Ergebnis unverändert.',
    ),
    sources: [],
    section: 'cash',
    feature: 'finance',
  },
  balance: {
    name: d('Saldo'),
    meaning: d(
      'Differenz von Einnahmen und Ausgaben, etwa je Kategorie. Positiv heißt: mehr eingenommen als ausgegeben.',
    ),
    example: d(
      'Beispiel: Kategorie Sommerfest: Einnahmen 3.100,00 €, Ausgaben 2.700,00 €, Saldo 400,00 €.',
    ),
    sources: [],
    section: 'cash',
    simple: true,
    feature: 'finance',
  },
  result: {
    name: d('Ergebnis'),
    meaning: d(
      'Alle Einnahmen minus alle Ausgaben eines Zeitraums oder einer Veranstaltung, ohne Umbuchungen. Ein negatives Ergebnis heißt, der Verein hat aus Rücklagen oder Beständen zugezahlt.',
    ),
    example: d(
      'Beispiel: Ergebnis 2026: +900,00 €: Der Verein hat im Jahr 900,00 € mehr eingenommen als ausgegeben.',
    ),
    sources: [],
    section: 'cash',
    simple: true,
    feature: 'finance',
  },
  receipt: {
    name: d('Beleg'),
    meaning: d(
      'Nachweis zu einer Buchung, z. B. Rechnung, Quittung oder Kontoauszug. Buchungsbelege sind acht Jahre aufzubewahren (§ 147 Abs. 1 Nr. 4, Abs. 3 AO).',
    ),
    example: d(
      'Beispiel: Buchung 2026-0117 „Getränke Fest“ 412,30 € mit der eingescannten Rechnung des Getränkehändlers.',
    ),
    sources: ['ao'],
    section: 'cash',
    feature: 'finance',
  },
  fiscal_year_term: {
    name: d('Geschäftsjahr'),
    meaning: d(
      'Der Zeitraum, für den der Verein abrechnet und einen Kassenbericht vorlegt, meist das Kalenderjahr. Die Satzung kann ein anderes Jahr festlegen.',
    ),
    example: d(
      'Beispiel: Geschäftsjahr 1. Juli 2025 bis 30. Juni 2026: Das Sommerfest im Juni fällt ans Ende desselben Jahres.',
    ),
    sources: [],
    section: 'cash',
    simple: true,
    feature: 'finance',
  },
  cash_report: {
    name: d('Kassenbericht'),
    meaning: d(
      'Zusammenstellung von Anfangs- und Endbestand je Konto sowie Einnahmen und Ausgaben nach Kategorie für ein Geschäftsjahr. Mit ihm legt der Vorstand Rechenschaft gegenüber der Mitgliederversammlung ab (§ 27 Abs. 3, §§ 666, 259 BGB).',
    ),
    example: d(
      'Beispiel: Kassenbericht 2026 auf vier Seiten, unterschrieben von beiden Kassenprüfern, liegt der Jahreshauptversammlung vor.',
    ),
    sources: ['bgb'],
    section: 'cash',
    feature: 'finance',
  },
  auditors: {
    name: d('Kassenprüfer'),
    meaning: d(
      'Von der Mitgliederversammlung gewählte Mitglieder, die die Kasse prüfen und darüber berichten; ihre Aufgaben bestimmt die Satzung. Sie gehören nicht zum Vorstand, den sie prüfen.',
    ),
    example: d(
      'Beispiel: zwei Kassenprüfer prüfen 312 Buchungen stichprobenartig und empfehlen die Entlastung.',
    ),
    sources: [],
    section: 'cash',
    feature: 'finance',
  },
  ideal_area: {
    name: d('ideeller Bereich'),
    meaning: d(
      'Die eigentliche Vereinsarbeit für den Satzungszweck, finanziert vor allem durch Beiträge und Spenden. Bei gemeinnützigen Vereinen ist dieser Bereich steuerfrei (§ 52 AO, § 5 Abs. 1 Nr. 9 KStG).',
    ),
    example: d(
      'Beispiel: Mitgliedsbeiträge 9.360,00 € und Spenden 800,00 € gehören in den ideellen Bereich.',
    ),
    sources: ['ao', 'kstg'],
    section: 'tax',
    feature: 'finance',
  },
  asset_management: {
    name: d('Vermögensverwaltung'),
    meaning: d(
      'Einnahmen aus dem Vermögen des Vereins, etwa Zinsen oder langfristige Vermietung, ohne eigenen Geschäftsbetrieb. Bei gemeinnützigen Vereinen bleibt sie steuerfrei (§ 14 Satz 3 AO, § 5 Abs. 1 Nr. 9 KStG).',
    ),
    example: d('Beispiel: 1.200,00 € Pacht im Jahr für die verpachtete Vereinsgaststätte.'),
    sources: ['ao', 'kstg'],
    section: 'tax',
    feature: 'finance',
  },
  purpose_operation: {
    name: d('Zweckbetrieb'),
    meaning: d(
      'Ein Geschäftsbetrieb, der den Satzungszweck unmittelbar verwirklicht und anders nicht zu erreichen ist. Er bleibt steuerbegünstigt wie der ideelle Bereich (§§ 64 Abs. 1, 65 AO).',
    ),
    example: d(
      'Beispiel: Eintritt zum Vereinswettbewerb, 650,00 €: Die Veranstaltung selbst dient dem Vereinszweck.',
    ),
    sources: ['ao'],
    section: 'tax',
    feature: 'finance',
  },
  commercial_operation: {
    symbol: 'wGB',
    name: d('wirtschaftlicher Geschäftsbetrieb'),
    meaning: d(
      'Eine selbstständige, nachhaltige Tätigkeit, mit der der Verein Einnahmen erzielt und die über Vermögensverwaltung hinausgeht (§ 14 AO). Körperschaft- und Gewerbesteuer fallen erst an, wenn diese Einnahmen einschließlich Umsatzsteuer 50.000 € im Jahr übersteigen (§ 64 Abs. 3 AO).',
    ),
    example: d(
      'Beispiel: Getränkeverkauf am Sommerfest, 14.000,00 €: steuerpflichtiger Bereich, aber unter der Freigrenze.',
    ),
    sources: ['ao'],
    asOf: 2026,
    section: 'tax',
    feature: 'finance',
  },
  vat: {
    symbol: 'USt',
    name: d('Umsatzsteuer'),
    meaning: d(
      'Steuer auf Lieferungen und Leistungen gegen Entgelt, regulär 19 %, ermäßigt 7 % (§ 12 UStG). Echte Mitgliedsbeiträge fallen nicht darunter (UStAE 1.4).',
    ),
    example: d('Beispiel: Werbebande für 500,00 € netto, mit 19 % Umsatzsteuer 595,00 € brutto.'),
    sources: ['ustg', 'ustae'],
    section: 'tax',
    feature: 'billing',
  },
  small_business: {
    name: d('Kleinunternehmer'),
    meaning: d(
      'Wer im Vorjahr höchstens 25.000 € und im laufenden Jahr höchstens 100.000 € Umsatz hat, muss keine Umsatzsteuer berechnen und abführen, darf dann aber auch keine Vorsteuer abziehen (§ 19 UStG, Grenzen seit 2025). Mitgliedsbeiträge und Spenden zählen nicht mit, Einnahmen aus Zweckbetrieb und wirtschaftlichem Geschäftsbetrieb schon.',
    ),
    example: d(
      'Beispiel: 18.000 € aus Festbetrieb und Werbung im Vorjahr: Der Verein bleibt Kleinunternehmer.',
    ),
    sources: ['ustg'],
    asOf: 2026,
    section: 'tax',
    feature: 'finance',
  },
  vat_id: {
    symbol: 'USt-IdNr.',
    name: d('Steuernummer und Umsatzsteuer-Identifikationsnummer'),
    meaning: d(
      'Die Steuernummer vergibt das Finanzamt, die USt-IdNr. das Bundeszentralamt für Steuern. Eine davon gehört auf jede Rechnung mit Umsatzsteuer (§ 14 Abs. 4 Satz 1 Nr. 2 UStG).',
    ),
    example: d('Beispiel: USt-IdNr. DE123456789: „DE“ und neun Ziffern.'),
    sources: ['ustg'],
    section: 'tax',
    feature: 'billing',
  },
  board_26: {
    symbol: '§ 26 BGB',
    name: d('Vorstand nach § 26 BGB'),
    meaning: d(
      'Die Personen, die den Verein gerichtlich und außergerichtlich vertreten; wer dazugehört, bestimmt die Satzung. Sie stehen im Vereinsregister (§§ 26, 64 BGB).',
    ),
    example: d(
      'Beispiel: Laut Satzung vertreten 2 von 3 Vorstandsmitgliedern gemeinsam; die 7 Beisitzer des erweiterten Vorstands nicht.',
    ),
    sources: ['bgb'],
    section: 'law',
  },
  register: {
    name: d('Registergericht und Registernummer'),
    meaning: d(
      'Ein eingetragener Verein steht im Vereinsregister beim Amtsgericht, unter einer Nummer mit „VR“. Beides gehört ins Impressum (§ 21 BGB, § 5 Abs. 1 Nr. 4 DDG).',
    ),
    example: d('Beispiel: Amtsgericht Neuss, VR 1234.'),
    sources: ['bgb', 'ddg'],
    section: 'law',
  },
  deletion_period_term: {
    name: d('Löschfrist'),
    meaning: d(
      'Zeit nach dem Austritt, nach der HUBIplan die Daten eines Mitglieds auf ein Minimum reduziert. Personendaten dürfen nur so lange gespeichert werden, wie es für den Zweck nötig ist (Art. 5 Abs. 1 lit. e DSGVO).',
    ),
    example: d(
      'Beispiel: Austritt am 31. Dezember 2025, Frist 24 Monate: Ab Januar 2028 bleiben nur Name, Geburtsdatum und Zeiten.',
    ),
    sources: ['dsgvo'],
    section: 'law',
  },
  consent: {
    name: d('Einwilligung'),
    meaning: d(
      'Freiwillige, informierte Zustimmung einer Person zu einer bestimmten Verarbeitung ihrer Daten, z. B. für ein Foto. Sie lässt sich jederzeit widerrufen (Art. 6 Abs. 1 lit. a, Art. 7 DSGVO).',
    ),
    example: d(
      'Beispiel: Einwilligung am 12. März erteilt, am 2. Mai widerrufen: Ab dem 2. Mai erscheint das Foto nicht mehr.',
    ),
    sources: ['dsgvo'],
    section: 'law',
  },
  opt_out: {
    name: d('Widerspruch'),
    meaning: d(
      'Ein Mitglied kann Informationsmails wie Rundschreiben abbestellen; HUBIplan schickt sie dann nicht mehr per E-Mail. Gegen Werbung per E-Mail ist ein Widerspruch jederzeit möglich (Art. 21 Abs. 2 und 3 DSGVO).',
    ),
    example: d(
      'Beispiel: 6 von 120 Mitgliedern haben abbestellt: Das Rundschreiben geht an 114 Adressen.',
    ),
    sources: ['dsgvo'],
    section: 'law',
  },
  donation_receipt: {
    name: d('Zuwendungsbestätigung'),
    meaning: d(
      'Bescheinigung des Vereins über eine Spende oder einen abziehbaren Beitrag, nach amtlichem Muster; erst mit ihr kann der Spender den Betrag von der Steuer absetzen (§ 10b Abs. 1 EStG, § 50 Abs. 1 EStDV). Umgangssprachlich heißt sie Spendenquittung.',
    ),
    example: d(
      'Beispiel: Frau Muster spendet im Jahr 3 × 50 €: Im Januar bekommt sie eine Sammelbestätigung über 150 €.',
    ),
    sources: ['estg', 'estdv'],
    section: 'donations',
    feature: 'finance',
  },
  exemption_notice: {
    name: d('Freistellungsbescheid'),
    meaning: d(
      'Bescheid des Finanzamts, dass der Verein wegen Gemeinnützigkeit von der Körperschaftsteuer befreit ist, meist als Anlage zum Körperschaftsteuerbescheid (§ 5 Abs. 1 Nr. 9 KStG). Er kommt nach der Steuererklärung, in der Regel alle drei Jahre.',
    ),
    example: d(
      'Beispiel: Bescheid vom 14. März 2024 über die Jahre 2021 bis 2023: Bestätigungen sind bis 14. März 2029 möglich.',
    ),
    sources: ['kstg', 'ao'],
    section: 'donations',
    feature: 'finance',
  },
  statute_notice: {
    name: d('Feststellung nach § 60a AO'),
    meaning: d(
      'Bescheid, dass die Satzung die Voraussetzungen der Gemeinnützigkeit erfüllt (§ 60a AO). Neu gegründete Vereine bekommen ihn, bevor es den ersten Freistellungsbescheid gibt.',
    ),
    example: d(
      'Beispiel: Feststellung vom 2. Mai 2025: HUBIplan stellt Bestätigungen bis 2. Mai 2028 aus.',
    ),
    sources: ['ao'],
    section: 'donations',
    feature: 'finance',
  },
  simplified_proof: {
    name: d('Vereinfachter Zuwendungsnachweis'),
    meaning: d(
      'Bis 300 € genügt dem Spender statt einer Zuwendungsbestätigung der Kontoauszug, wenn er zusätzlich einen Beleg des Vereins mit Zweck und Angaben zur Steuerbefreiung aufbewahrt (§ 50 Abs. 4 Satz 1 Nr. 2 Buchst. b EStDV). Der Verein darf trotzdem eine Bestätigung ausstellen.',
    ),
    example: d(
      'Beispiel: 50 € Spende per Überweisung: Kontoauszug und der Spendenbeleg aus dem Vereinsheft reichen.',
    ),
    sources: ['estdv'],
    asOf: 2026,
    section: 'donations',
    feature: 'finance',
  },
  expense_donation: {
    name: d('Aufwandsspende'),
    meaning: d(
      'Jemand verzichtet auf die Erstattung von Auslagen, die ihm der Verein schuldet; der Verzicht gilt dann als Geldspende (§ 10b Abs. 3 Satz 5 und 6 EStG).',
    ),
    example: d(
      'Beispiel: 120 km Fahrt zum Verbandstag zu 0,30 € nach Reisekostenregelung, also 36 €, und der Kassierer bestätigt 36 € als Spende.',
    ),
    sources: ['estg'],
    section: 'donations',
    feature: 'finance',
  },
  cash_receipt: {
    name: d('Quittung'),
    meaning: d(
      'Schriftliche Bestätigung, dass Geld empfangen wurde; wer Geld bekommt, muss sie auf Verlangen ausstellen (§ 368 BGB). Für die Kasse ist sie zugleich der Beleg zur Buchung.',
    ),
    example: d(
      'Beispiel: Ein Mitglied zahlt 40 € Beitrag bar beim Sommerfest und bekommt Quittung Q-2026-0012.',
    ),
    sources: ['bgb'],
    section: 'cash',
    feature: 'finance',
  },
  camt: {
    symbol: 'CAMT.053',
    name: d('Elektronischer Kontoauszug'),
    meaning: d(
      'Kontoauszug als Datei im Format camt.053 nach ISO 20022, den fast jedes Online-Banking anbietet; anders als eine CSV-Datei enthält er eindeutige Angaben wie IBAN, Verwendungszweck und Endsaldo.',
    ),
    example: d('Beispiel: Auszug Oktober mit 37 Umsätzen und Endsaldo 4.812,55 € als XML-Datei.'),
    sources: ['dkCamt'],
    section: 'cash',
    feature: 'finance',
  },
  return_debit: {
    name: d('Rücklastschrift'),
    meaning: d(
      'Lastschrift, die zurückkommt, etwa weil das Konto nicht gedeckt ist oder das Mitglied widerspricht; einer autorisierten Lastschrift kann es bis acht Wochen nach Belastung widersprechen (§ 675x Abs. 2 und 4 BGB, EPC-Regelwerk). Oft kommen Bankgebühren dazu.',
    ),
    example: d(
      'Beispiel: Beitrag 60 € eingezogen am 1. März, zurück am 6. März mit Grund „AM04“ (Konto nicht gedeckt) und 3 € Gebühr.',
    ),
    sources: ['bgb', 'epcSdd'],
    section: 'sepa',
    feature: 'billing',
  },
  imprint: {
    name: d('Impressum'),
    meaning: d(
      'Pflichtangaben zum Anbieter einer Webseite: Name, Anschrift, Vertretungsberechtigte, Kontakt und, falls eingetragen, Register und Nummer (§ 5 DDG). Es muss von jeder Seite aus leicht erreichbar sein.',
    ),
    example: d(
      'Beispiel: Ein Link „Impressum“ im Fuß jeder Seite, nicht mehr als 2 Klicks entfernt.',
    ),
    sources: ['ddg'],
    section: 'web',
    feature: 'website',
  },
  responsible: {
    name: d('Verantwortlich für den Inhalt'),
    meaning: d(
      'Person, die für journalistisch-redaktionelle Inhalte wie Berichte und Neuigkeiten einsteht, mit Name und Anschrift (§ 18 Abs. 2 MStV). Meist ist das der oder die Vorsitzende oder die Pressewartin.',
    ),
    example: d(
      'Beispiel: „Verantwortlich nach § 18 Abs. 2 MStV: Erika Muster, Hauptstraße 1, 41468 Neuss“.',
    ),
    sources: ['mstv'],
    section: 'web',
    feature: 'website',
  },
  e_invoice: {
    name: d('E-Rechnung'),
    meaning: d(
      'Rechnung in einem strukturierten Datenformat (XRechnung oder ZUGFeRD), die ein Programm lesen kann; ein PDF allein ist keine E-Rechnung (§ 14 Abs. 1 UStG). Seit 2025 muss jeder Unternehmer sie empfangen können, auch ein Verein mit wirtschaftlichem Geschäftsbetrieb.',
    ),
    example: d(
      'Beispiel: Die Brauerei schickt Rechnung RE-2026-0815 über 1.190,00 € als XML-Datei; HUBIplan liest Betrag und Datum aus und bewahrt die Datei als Beleg auf.',
    ),
    sources: ['ustg'],
    section: 'cash',
    feature: 'finance',
  },
  cash_count_term: {
    name: d('Kassensturz'),
    meaning: d(
      'Zählen des Bargelds und Vergleich mit dem Bestand laut Kassenbuch. Die Kasse muss jederzeit so prüfbar sein (§ 146 Abs. 1 AO).',
    ),
    example: d(
      'Beispiel: Gezählt 412,30 €, laut Kassenbuch 415,00 €: Die Differenz von 2,70 € wird mit Grund gebucht.',
    ),
    sources: ['ao'],
    section: 'cash',
    feature: 'finance',
  },
  open_till: {
    name: d('offene Ladenkasse'),
    meaning: d(
      'Bargeldkasse ohne Registrierkasse, etwa am Getränkestand; die Tageseinnahme wird am Ende aus dem gezählten Bestand zurückgerechnet (§ 146 Abs. 1 AO). Dafür braucht es ein Zählprotokoll.',
    ),
    example: d(
      'Beispiel: Endbestand 1.850,00 €, Wechselgeld 200,00 €, bar bezahltes Eis 50,00 €: Tageseinnahme 1.700,00 €.',
    ),
    sources: ['ao'],
    section: 'cash',
    feature: 'finance',
  },
  reserve: {
    name: d('Rücklage'),
    meaning: d(
      'Teil der Mittel, den der Verein für einen Zweck zurücklegt, ohne Geld zu bewegen (§ 62 AO). Er steht dann nicht mehr frei zur Verfügung.',
    ),
    example: d(
      'Beispiel: 3.000,00 € von 8.000,00 € auf den Konten sind als „Rücklage Kühlanhänger“ gebunden, frei verfügbar sind 5.000,00 €.',
    ),
    sources: ['ao'],
    section: 'tax',
    feature: 'finance',
  },
  data_access: {
    name: d('Datenträgerüberlassung'),
    meaning: d(
      'Das Finanzamt darf bei einer Prüfung die Buchhaltung als maschinell auswertbare Dateien verlangen (§ 147 Abs. 6 AO). Der Datenexport liefert dafür alle Tabellen, Belege und eine Beschreibung (index.xml).',
    ),
    example: d(
      'Beispiel: Für die Prüfung 2025 lädt der Kassierer „Kasse-2025-Export.zip“ herunter und gibt die Datei dem Prüfer auf einem USB-Stick.',
    ),
    sources: ['ao', 'gobd'],
    section: 'cash',
    feature: 'finance',
  },
  retention_period: {
    name: d('Aufbewahrungsfrist'),
    meaning: d(
      'Zeit, in der Kassenunterlagen aufbewahrt werden müssen: Belege 8 Jahre, Bücher und Abschlüsse 10 Jahre, jeweils ab Ende des Kalenderjahres (§ 147 Abs. 3 und 4 AO).',
    ),
    example: d(
      'Beispiel: Belege aus 2025 dürfen ab dem 1.1.2034 gelöscht werden, die Buchungen von 2025 ab dem 1.1.2036 anonymisiert.',
    ),
    sources: ['ao'],
    section: 'cash',
    feature: 'finance',
  },
  chained_log: {
    name: d('verkettetes Protokoll'),
    meaning: d(
      'Jeder Eintrag im Änderungsprotokoll enthält eine Prüfsumme seines Vorgängers; wird einer geändert oder gelöscht, passt die Kette nicht mehr. So bleibt nachweisbar, dass Änderungen nicht unterdrückt wurden (§ 146 Abs. 4 AO, GoBD).',
    ),
    example: d(
      'Beispiel: Eintrag Nr. 1205 verweist auf die Prüfsumme von Nr. 1204; fehlt Nr. 1204, meldet die tägliche Prüfung „Nr. 1204 bis 1204 fehlen“.',
    ),
    sources: ['ao', 'gobd'],
    section: 'law',
  },
  // --- Wettbewerbe ---
  comp_shootoff: {
    name: n('Stechen', 'Entscheidungsrunde'),
    meaning: n(
      'Zusätzliches Schießen bei Gleichstand auf einem Preisplatz, mit eigenen Regeln für Schusszahl und Wertung. Steht es danach wieder gleich, folgt ein weiteres Stechen; die Regeln stehen in der Schießordnung oder der DSB-Sportordnung.',
      'Zusätzliche Runde bei Gleichstand auf einem Preisplatz, mit eigenen Regeln für Zahl und Wertung der Versuche. Steht es danach wieder gleich, folgt eine weitere Runde; die Regeln stehen in der Wettkampfordnung des Vereins oder des Verbands.',
    ),
    example: n(
      'Beispiel: Anna und Paul haben beide 28 Ringe für Platz 1; im Stechen mit 1 Schuss schießt Anna 9, Paul 8, Anna wird Erste.',
      'Beispiel: Anna und Paul haben beide 28 Punkte für Platz 1; in der Entscheidungsrunde mit 1 Versuch erreicht Anna 9, Paul 8, Anna wird Erste.',
    ),
    sources: ['dsbSpo'],
    section: 'competitions',
    feature: 'competitions',
  },
  comp_decimal: {
    name: d('Zehntelwertung'),
    meaning: d(
      'Jeder Schuss zählt mit einer Nachkommastelle, je näher an der Mitte, desto höher, auf dem Luftgewehr höchstens 10,9 (DSB-Sportordnung). Damit gibt es viel seltener einen Gleichstand als mit ganzen Ringen.',
    ),
    example: d(
      'Beispiel: Ein Treffer 0,8 mm neben der Mitte der DSB-Luftgewehrscheibe zählt 10,6, einer 3 mm daneben 9,8.',
    ),
    sources: ['dsbSpo'],
    section: 'competitions',
    feature: 'shooting',
  },
  comp_inner: {
    name: d('Innenzehner'),
    meaning: d(
      'Besonders guter Zehner: Auf der DSB-Luftgewehrscheibe ist es einer, der den weißen Zehnerpunkt ganz wegschießt (DSB-Sportordnung). Mehr Innenzehner entscheiden oft einen Gleichstand.',
    ),
    example: d(
      'Beispiel: Ein Treffer 0,8 mm neben der Mitte ist ein Innenzehner, einer 2,3 mm daneben nur ein Zehner.',
    ),
    sources: ['dsbSpo'],
    section: 'competitions',
    feature: 'shooting',
  },
  comp_teiler: {
    name: d('Teiler'),
    meaning: d(
      'Abstand der Trefferlochmitte zur Scheibenmitte in Hundertstel Millimetern; kleiner ist besser (DSB-Sportordnung, bei manchen Scheiben mit Faktor). Beim Teilerschießen gewinnt der beste einzelne Schuss.',
    ),
    example: d(
      'Beispiel: Ein Loch, dessen Mitte 0,8 mm neben der Scheibenmitte liegt, hat den Teiler 80; Teiler 80 schlägt Teiler 120.',
    ),
    sources: ['dsbSpo'],
    section: 'competitions',
    feature: 'shooting',
  },
  comp_spot: {
    name: d('Spiegel'),
    meaning: d(
      'Der schwarze Kreis in der Mitte der Scheibe, auf den gezielt wird; eine Karte hat einen oder mehrere Spiegel (DSB-Sportordnung). Die Fotoerkennung sucht zuerst den Spiegel und richtet danach das Bild aus.',
    ),
    example: d(
      'Beispiel: Der Spiegel der DSB-Luftgewehrscheibe misst 30,5 mm und reicht vom 4er-Ring bis zur Zehn.',
    ),
    sources: ['dsbSpo'],
    section: 'competitions',
    feature: 'shooting',
  },
  comp_hole_in_hole: {
    name: d('Loch in Loch'),
    meaning: d(
      'Mehrere Schüsse liegen so dicht, dass ihre Löcher ineinander übergehen; dann lässt sich aus dem Umriss nicht sicher ablesen, wo jedes Loch sitzt. Gewertet wird trotzdem jeder Schuss nach seinem Lochrand (DSB-Sportordnung), deshalb heißt es bei der Fotoerkennung „bitte prüfen“.',
    ),
    example: d(
      'Beispiel: 5 Schuss in einen Spiegel ergeben ein einziges, gezacktes Loch etwa so groß wie 2 einzelne Löcher.',
    ),
    sources: ['dsbSpo'],
    section: 'competitions',
    feature: 'shooting',
  },
  comp_tie: {
    name: d('Gleichstand'),
    meaning: n(
      'Zwei oder mehr Schützen haben denselben Wert. Sie teilen sich den Platz, auf Preisplätzen entscheidet ein Stechen (Schießordnung des Vereins, DSB-Sportordnung).',
      'Zwei oder mehr Teilnehmende haben denselben Wert. Sie teilen sich den Platz, auf Preisplätzen entscheidet eine Entscheidungsrunde (Wettkampfordnung des Vereins oder Verbands).',
    ),
    example: n(
      'Beispiel: Zweimal 27 Ringe ergibt zweimal Platz 2, der nächste Schütze ist Vierter.',
      'Beispiel: Zweimal 27 Punkte ergibt zweimal Platz 2, die nächste Person ist Vierte.',
    ),
    sources: ['dsbSpo'],
    section: 'competitions',
    feature: 'competitions',
  },
  comp_prize_place: {
    name: d('Preisplatz'),
    meaning: n(
      'Platz, für den es laut Ausschreibung einen Preis gibt, etwa die ersten drei. Nur hier braucht ein Gleichstand ein Stechen (§ 661 BGB).',
      'Platz, für den es laut Ausschreibung einen Preis gibt, etwa die ersten drei. Nur hier braucht ein Gleichstand eine Entscheidungsrunde (§ 661 BGB).',
    ),
    example: n(
      'Beispiel: Bei 3 Preisplätzen muss ein Gleichstand auf Platz 3 gestochen werden, einer auf Platz 4 nicht.',
      'Beispiel: Bei 3 Preisplätzen braucht ein Gleichstand auf Platz 3 eine Entscheidungsrunde, einer auf Platz 4 nicht.',
    ),
    sources: ['bgb'],
    section: 'competitions',
    feature: 'competitions',
  },
  comp_counted: {
    name: d('gewertete Schüsse'),
    meaning: d(
      'Die Schüsse, deren Ringe in den Wert eingehen; die übrigen sind Probe- oder Streichschüsse. Wie viele zählen, legt die Schießordnung des Vereins oder die DSB-Sportordnung fest.',
    ),
    example: d(
      'Beispiel: 5 Schuss, davon 3 gewertet: Wer 9, 10, 8, 10, 7 schießt, hat mit den besten drei 29 Ringe, wenn die Ordnung die besten zählt.',
    ),
    sources: ['dsbSpo'],
    section: 'competitions',
    feature: 'shooting',
  },
  comp_unit_scoring: {
    name: d('Wertung der Untereinheiten'),
    meaning: n(
      'Wertung der Züge oder Abteilungen aus den Einzelergebnissen ihrer Schützen, etwa als Summe der besten 5 (Zugwertung). Einheiten mit zu wenigen Schützen bleiben ungewertet, wie bei Mannschaften nach der DSB-Sportordnung.',
      'Wertung der Untereinheiten aus den Einzelergebnissen ihrer Teilnehmenden, etwa als Summe der besten 5. Einheiten mit zu wenigen Teilnehmenden bleiben ungewertet, wie bei Mannschaften in vielen Sportordnungen.',
    ),
    example: n(
      'Beispiel: Zug 1 mit 28, 27, 25, 24, 22 und 20 Ringen hat bei „beste 5“ 126 Ringe.',
      'Beispiel: Gruppe 1 mit 28, 27, 25, 24, 22 und 20 Punkten hat bei „beste 5“ 126 Punkte.',
    ),
    sources: ['dsbSpo'],
    section: 'competitions',
    feature: 'competitions',
  },
  comp_ooc: {
    name: d('außer Konkurrenz'),
    meaning: n(
      'Der Schütze schießt mit und erscheint in der Liste, bekommt aber keinen Platz und keinen Preis. Üblich etwa für Schießleiter oder Gäste aus Nachbarvereinen (§ 25 BGB, Schießordnung).',
      'Die Person nimmt teil und erscheint in der Liste, bekommt aber keinen Platz und keinen Preis. Üblich etwa für die Wettkampfleitung oder Gäste aus Nachbarvereinen (§ 25 BGB, Wettkampfordnung).',
    ),
    example: n(
      'Beispiel: Der Schießleiter schießt 30 Ringe außer Konkurrenz; Platz 1 geht an die Beste mit 28.',
      'Beispiel: Die Wettkampfleiterin erreicht 30 Punkte außer Konkurrenz; Platz 1 geht an den Besten mit 28.',
    ),
    sources: ['bgb'],
    section: 'competitions',
    simple: true,
    feature: 'competitions',
  },
  comp_guest: {
    name: d('Gast'),
    meaning: n(
      'Teilnehmer, der nicht Mitglied ist; von ihm speichert HUBIplan nur Name und Verein (Art. 5 Abs. 1 lit. c DSGVO). Ob Gäste um Preise schießen dürfen, regelt die Ausschreibung.',
      'Teilnehmer, der nicht Mitglied ist; von ihm speichert HUBIplan nur Name und Verein (Art. 5 Abs. 1 lit. c DSGVO). Ob Gäste um Preise mitspielen dürfen, regelt die Ausschreibung.',
    ),
    example: n(
      'Beispiel: „Gerd Gast, SV Nachbarort“ schießt 26 Ringe mit; für die Zugwertung kann er einer Untereinheit zugeordnet werden.',
      'Beispiel: „Gerd Gast, SV Nachbarort“ erreicht 26 Punkte; für die Wertung der Untereinheiten kann er einer Einheit zugeordnet werden.',
    ),
    sources: ['dsgvo'],
    section: 'competitions',
    simple: true,
    feature: 'competitions',
  },
  comp_lot: {
    name: d('Losnummer'),
    meaning: d(
      'Nummer aus dem Hut, die beim Vogelschießen die Reihenfolge der Schützen bestimmt. Nachzügler ziehen eine noch freie Nummer; das Verfahren regelt die Schießordnung.',
    ),
    example: d('Beispiel: Wer Los 7 zieht, schießt nach Nummer 6 und vor Nummer 8.'),
    sources: [],
    section: 'competitions',
    feature: 'shooting',
  },
  comp_prize: {
    name: d('Pfand'),
    meaning: d(
      'Teil des Vogels, für dessen Abschuss es einen Preis gibt, etwa Kopf, Flügel oder Schweif. Wer es herunterholt, hat das Pfand errungen; Pfänder und Preise legt die Schießordnung fest.',
    ),
    example: d(
      'Beispiel: Paul holt mit Schuss 54 den linken Flügel herunter und erhält den Flügelorden.',
    ),
    sources: [],
    section: 'competitions',
    feature: 'shooting',
  },
  comp_round: {
    name: d('Runde'),
    meaning: d(
      'Ein Durchgang durch alle Losnummern; danach beginnt die nächste Runde wieder bei der kleinsten Nummer. Fehlende und Ausgeschiedene werden übersprungen (Schießordnung, § 25 BGB).',
    ),
    example: d('Beispiel: Bei 40 Schützen beginnt mit dem 41. Schuss die zweite Runde.'),
    sources: ['bgb'],
    section: 'competitions',
    feature: 'shooting',
  },
  comp_shots_for: {
    name: d('Schüsse für das Pfand'),
    meaning: d(
      'Schüsse seit dem vorher gefallenen Pfand bis zu dem, der dieses Pfand heruntergeholt hat. Beim ersten Pfand zählen alle Schüsse seit Beginn; wofür es Preise gibt, regelt die Schießordnung.',
    ),
    example: d(
      'Beispiel: Der Kopf fällt mit Schuss 30, der Schweif mit Schuss 75: für den Schweif waren es 45 Schüsse.',
    ),
    sources: [],
    section: 'competitions',
    feature: 'shooting',
  },
  comp_provisional_term: {
    name: d('vorläufig'),
    meaning: n(
      'Zustand nach „Schießen beenden“: Ergebnisse stehen, Nachträge und Stechen sind noch möglich. Listen tragen den Hinweis „vorläufig“, damit niemand sie für fertig hält.',
      'Zustand nach „Wettbewerb beenden“: Ergebnisse stehen, Nachträge und Entscheidungsrunden sind noch möglich. Listen tragen den Hinweis „vorläufig“, damit niemand sie für fertig hält.',
    ),
    example: n(
      'Beispiel: Am Abend hängt die vorläufige Liste aus; ein Stechen am nächsten Morgen ändert noch Platz 3.',
      'Beispiel: Am Abend hängt die vorläufige Liste aus; eine Entscheidungsrunde am nächsten Morgen ändert noch Platz 3.',
    ),
    sources: [],
    section: 'competitions',
    feature: 'competitions',
  },
  comp_final_term: {
    name: d('endgültig'),
    meaning: d(
      'Zustand nach dem Abschluss: Eingaben sind gesperrt, die Ergebnisse gelten. Nur endgültige Ergebnisse sind für Webseite und Ehrungen gedacht.',
    ),
    example: n(
      'Beispiel: Nach dem 2. Stechen schließt der Schießmeister ab, danach lässt sich kein Wert mehr ändern.',
      'Beispiel: Nach der 2. Entscheidungsrunde schließt die Wettkampfleitung ab, danach lässt sich kein Wert mehr ändern.',
    ),
    sources: [],
    section: 'competitions',
    feature: 'competitions',
  },
  comp_stand_mode: {
    name: d('Standmodus'),
    meaning: n(
      'Vollbildansicht für Tablet oder Handy am Schießstand, mit großer Suche und Eingabe; sie arbeitet auch ohne Empfang weiter. Sie zeigt nur, was zum Erfassen nötig ist (Art. 5 Abs. 1 lit. c DSGVO), und sendet, sobald wieder Verbindung besteht.',
      'Vollbildansicht für Tablet oder Handy am Ort des Wettbewerbs, mit großer Suche und Eingabe; sie arbeitet auch ohne Empfang weiter. Sie zeigt nur, was zum Erfassen nötig ist (Art. 5 Abs. 1 lit. c DSGVO), und sendet, sobald wieder Verbindung besteht.',
    ),
    example: n(
      'Beispiel: Am Stand tippt die Aufsicht „Mül“, wählt Jürgen Müller und trägt 27 ein.',
      'Beispiel: Vor Ort tippt die Aufsicht „Mül“, wählt Jürgen Müller und trägt 27 ein.',
    ),
    sources: ['dsgvo'],
    section: 'competitions',
    feature: 'competitions',
  },
  comp_stand_access_term: {
    name: d('Standzugang'),
    meaning: d(
      'Zugang per QR-Code für ein Gerät ohne Anmeldung, nur für diesen Wettbewerb und bis zum Ende des Wettbewerbstags (Art. 32 DSGVO).',
    ),
    example: d(
      'Beispiel: Das Leihtablet „Stand 2“ scannt den Code und kann bis 23:59 Uhr erfassen.',
    ),
    sources: ['dsgvo'],
    section: 'competitions',
    feature: 'competitions',
  },
  comp_organizer: {
    name: d('Ausrichter'),
    meaning: d(
      'Verein oder Verband, der einen fremden Wettbewerb veranstaltet und wertet. Er legt Regeln und Preise fest.',
    ),
    example: n(
      'Beispiel: Beim Bezirksschießen 2027 ist der Bezirksverband der Ausrichter; du trägst nur die Plätze der eigenen Teilnehmer ein, etwa Platz 3 mit 287 Ringen.',
      'Beispiel: Beim Bezirksturnier 2027 ist der Bezirksverband der Ausrichter; du trägst nur die Plätze der eigenen Teilnehmer ein, etwa Platz 3 mit 287 Punkten.',
    ),
    sources: [],
    section: 'competitions',
    feature: 'competitions',
  },
  simple_majority: {
    name: d('Einfache Mehrheit'),
    meaning: d(
      'Ein Antrag ist angenommen, wenn er mehr Ja- als Nein-Stimmen hat; Enthaltungen zählen nicht mit (§ 32 Abs. 1 Satz 3 BGB). Die Satzung kann anderes bestimmen.',
    ),
    example: d(
      'Beispiel: 23 Ja, 20 Nein, 9 Enthaltungen: Der Antrag ist angenommen, obwohl nur 23 der 52 Anwesenden zugestimmt haben.',
    ),
    sources: ['bgb'],
    section: 'meetings',
    feature: 'meetings',
  },
  statute_amendment: {
    name: d('Satzungsänderung'),
    meaning: d(
      'Braucht drei Viertel der abgegebenen Stimmen, eine Änderung des Vereinszwecks die Zustimmung aller Mitglieder, wenn die Satzung nichts anderes sagt (§§ 33, 40 BGB). Beim eingetragenen Verein wird sie erst mit dem Eintrag ins Vereinsregister wirksam (§ 71 BGB).',
    ),
    example: d(
      'Beispiel: 40 Ja, 12 Nein, 5 Enthaltungen: 40 von 52 abgegebenen Stimmen sind 77 %, mehr als drei Viertel, also angenommen.',
    ),
    sources: ['bgb'],
    section: 'meetings',
    feature: 'meetings',
  },
  discharge: {
    name: d('Entlastung'),
    meaning: d(
      'Mit der Entlastung billigt die Mitgliederversammlung die Amtsführung des Vorstands für einen Zeitraum und verzichtet auf Ersatzansprüche, die sie kannte oder bei sorgfältiger Prüfung kennen konnte. Grundlage ist die Rechenschaft des Vorstands (§ 27 Abs. 3, § 666 BGB).',
    ),
    example: d(
      'Beispiel: Die Versammlung am 14. März 2027 entlastet den Vorstand für 2026 mit 48 Ja und 0 Nein; die 4 Vorstandsmitglieder stimmen nicht mit.',
    ),
    sources: ['bgb'],
    section: 'cash',
    feature: 'finance',
  },
  trainer_allowance: {
    name: d('Übungsleiterfreibetrag'),
    meaning: d(
      'Steuerfrei bis 3.300 € im Jahr (ab 2026) für nebenberufliches Ausbilden, Betreuen oder künstlerisches Wirken, etwa als Trainer oder Dirigent, im gemeinnützigen Bereich (§ 3 Nr. 26 EStG). Der Betrag gilt je Person über alle Auftraggeber zusammen.',
    ),
    example: d(
      'Beispiel: Die Jugendtrainerin bekommt 12 × 250 € = 3.000 € im Jahr; das liegt unter 3.300 € und bleibt steuerfrei.',
    ),
    sources: ['estg'],
    asOf: 2026,
    section: 'tax',
    feature: 'tax',
  },
  volunteer_allowance: {
    name: d('Ehrenamtspauschale'),
    meaning: d(
      'Steuerfrei bis 960 € im Jahr (ab 2026) für nebenberufliche Tätigkeit im gemeinnützigen Bereich, etwa als Kassierer oder Platzwart (§ 3 Nr. 26a EStG). Für dieselbe Tätigkeit gibt es sie nicht zusätzlich zum Übungsleiterfreibetrag.',
    ),
    example: d(
      'Beispiel: Der Platzwart erhält 80 € im Monat, also 960 € im Jahr; mehr wäre steuerpflichtig.',
    ),
    sources: ['estg'],
    asOf: 2026,
    section: 'tax',
    feature: 'tax',
  },
  artist_levy: {
    name: d('Künstlersozialabgabe'),
    meaning: d(
      'Abgabe an die Künstlersozialkasse auf Honorare an selbständige Künstler und Publizisten (§§ 24, 25 KSVG). Die Summe eines Jahres meldet der Verein bis 31. März des Folgejahres (§ 27 KSVG).',
    ),
    example: d(
      'Beispiel: 2.400 € für die Band beim Sommerfest; bei einem Abgabesatz von 5 % wären das 120,00 €.',
    ),
    sources: ['ksvg'],
    section: 'tax',
    feature: 'tax',
  },
  depreciation: {
    symbol: 'AfA',
    name: d('Abschreibung'),
    meaning: d(
      'Verteilung der Anschaffungskosten eines Gegenstands auf die Jahre seiner Nutzung (§ 7 Abs. 1 EStG). Steuerlich zählt sie nur im wirtschaftlichen Geschäftsbetrieb.',
    ),
    example: d(
      'Beispiel: Ein Kühlanhänger für 6.000 € mit 10 Jahren Nutzungsdauer: 600 € Abschreibung je Jahr.',
    ),
    sources: ['estg'],
    section: 'cash',
    feature: 'tax',
  },
  book_value: {
    name: d('Buchwert'),
    meaning: d(
      'Anschaffungskosten abzüglich aller bisherigen Abschreibungen (§ 7 Abs. 1 EStG). Er sagt, mit welchem Wert ein Gegenstand noch im Verzeichnis steht, nicht, was er beim Verkauf brächte.',
    ),
    example: d(
      'Beispiel: Kühlanhänger für 6.000 €, nach 3 Jahren mit je 600 € Abschreibung: Buchwert 4.200 €.',
    ),
    sources: ['estg'],
    section: 'cash',
    feature: 'tax',
  },
  net_assets: {
    name: d('Vermögensübersicht'),
    meaning: d(
      'Aufstellung von Konten, Anlagen, Forderungen und Schulden zum Jahresende. Sie gehört zur Rechenschaft des Vorstands gegenüber der Mitgliederversammlung (§ 27 Abs. 3, § 666 BGB).',
    ),
    example: d(
      'Beispiel: 8.000 € Konten + 4.200 € Anlagen + 300 € offene Beiträge − 1.190 € offene Rechnungen = 11.310 €.',
    ),
    sources: ['bgb'],
    section: 'cash',
    feature: 'finance',
  },
  leitweg_id: {
    name: d('Leitweg-ID'),
    meaning: d(
      'Kennung, mit der eine E-Rechnung an eine Behörde die richtige Stelle erreicht; Rechnungen an Bundesbehörden müssen sie enthalten (§ 5 Abs. 1 ERechV). Die Behörde nennt sie mit der Bestellung oder dem Zuschussbescheid.',
    ),
    example: d(
      'Beispiel: Die Stadt nennt für die Hallenmiete die Leitweg-ID 05162000-0001-12; sie gehört ins Feld „Käuferreferenz“.',
    ),
    sources: ['erechv'],
    section: 'invoices',
    feature: 'billing',
  },
  advance_invoice: {
    name: d('Anzahlungsrechnung'),
    meaning: d(
      'Rechnung über einen Teil des Entgelts vor der Leistung; die Umsatzsteuer entsteht schon mit der Zahlung (§ 13 Abs. 1 Nr. 1 Buchstabe a Satz 4 UStG). Die Schlussrechnung zieht die Anzahlungen mit ihrer Steuer ab (§ 14 Abs. 5 UStG).',
    ),
    example: d(
      'Beispiel: Für das Sommerfest zahlt die Brauerei 1.190 € an; die Schlussrechnung über 4.760 € zieht sie ab, offen bleiben 3.570 €.',
    ),
    sources: ['ustg'],
    section: 'invoices',
    feature: 'billing',
  },
  b2b_debit: {
    symbol: 'B2B',
    name: d('Firmenlastschrift'),
    meaning: d(
      'SEPA-Lastschrift nur für Zahler, die keine Verbraucher sind, ohne Rückgaberecht nach der Belastung (EPC B2B Rulebook). Der Zahler muss das Mandat vorher seiner Bank bestätigen.',
    ),
    example: d(
      'Beispiel: Die Sparkasse als Fördermitglied zahlt 250 € Jahresbeitrag per B2B; ohne Bestätigung bei ihrer Bank wird der Einzug abgewiesen.',
    ),
    sources: ['epcB2b'],
    section: 'sepa',
    feature: 'billing',
  },
  loan: {
    name: d('Ausleihe'),
    meaning: d(
      'Unentgeltliche Überlassung zum Gebrauch, rechtlich eine Leihe (§ 598 BGB). Wer leiht, gibt die Sache rechtzeitig zurück und haftet für Schäden, aber nicht für normale Abnutzung (§§ 602, 604 BGB).',
    ),
    example: d(
      'Beispiel: Der Jägerzug leiht 20 Biertischgarnituren vom 3. bis 5. Juli; 2 kommen mit gebrochenem Bein zurück, das wird bei der Rückgabe vermerkt.',
    ),
    sources: ['bgb'],
    section: 'organizing',
    feature: 'material',
  },
  budget: {
    name: d('Haushaltsplan'),
    meaning: d(
      'Plan der erwarteten Einnahmen und Ausgaben für ein Geschäftsjahr, meist je Bereich oder Kategorie. Pflicht ist er nur, wenn die Satzung ihn vorsieht; beschließt ihn die Versammlung, richtet sich der Vorstand danach wie nach einer Weisung (§ 27 Abs. 3, § 665 BGB).',
    ),
    example: d(
      'Beispiel: Plan 4.000 € für das Sommerfest, Ist im Oktober 4.600 €; die 600 € Abweichung erklärt der Kassierer in der Versammlung.',
    ),
    sources: ['bgb'],
    section: 'cash',
    feature: 'finance',
  },
  vat_return: {
    symbol: 'UStVA',
    name: d('Umsatzsteuer-Voranmeldung'),
    meaning: d(
      'Elektronische Meldung der Umsatzsteuer für einen Monat oder ein Vierteljahr, fällig am 10. Tag danach (§ 18 Abs. 1 UStG). Monatlich, wenn die Steuer im Vorjahr über 9.000 € lag; bei höchstens 2.000 € kann das Finanzamt davon befreien (§ 18 Abs. 2 UStG).',
    ),
    example: d(
      'Beispiel: Vorjahressteuer 3.200 €, also vierteljährlich; die Meldung für Juli bis September ist am 10. Oktober fällig.',
    ),
    sources: ['ustg'],
    asOf: 2026,
    section: 'tax',
    feature: 'finance',
  },
  text_form: {
    name: d('Textform'),
    meaning: d(
      'Lesbare Erklärung auf einem dauerhaften Datenträger, in der die Person des Erklärenden genannt ist (§ 126b BGB). Eine E-Mail genügt; eine Unterschrift ist anders als bei der Schriftform nicht nötig.',
    ),
    example: d(
      'Beispiel: Die Satzung verlangt die Einladung „in Textform“ mit einer Frist von 14 Tagen; eine E-Mail an alle Mitglieder genügt.',
    ),
    sources: ['bgb'],
    section: 'law',
    feature: 'circulars',
  },
  gema: {
    symbol: 'GEMA',
    name: d('Gesellschaft für musikalische Aufführungs- und mechanische Vervielfältigungsrechte'),
    meaning: d(
      'Verwertungsgesellschaft, die für Komponisten, Textdichter und Verlage die Rechte an öffentlichen Aufführungen wahrnimmt und dafür eine Vergütung einzieht (§ 2 VGG, § 15 Abs. 2 UrhG).',
    ),
    example: d(
      'Beispiel: Für das Frühjahrskonzert mit 12 Stücken meldet der Verein die Veranstaltung vorher an und reicht danach die Musikfolge ein.',
    ),
    sources: ['vgg', 'urhg'],
    section: 'music',
    feature: 'music',
  },
  arrangement: {
    name: d('Arrangement'),
    meaning: d(
      'Eigene Fassung eines Stücks, etwa für eine andere Besetzung; rechtlich eine Bearbeitung. Solange das Original geschützt ist, darf sie nur mit Zustimmung des Urhebers veröffentlicht oder aufgeführt werden (§ 23 Abs. 1 UrhG), und sie ist selbst wie ein eigenes Werk geschützt (§ 3 UrhG).',
    ),
    example: d(
      'Beispiel: Der Dirigent setzt einen Schlager von 1985 für 25 Bläser; vor dem Konzert holt der Verein die Zustimmung des Verlags ein.',
    ),
    sources: ['urhg'],
    section: 'music',
    feature: 'music',
  },
  copyright_term: {
    name: d('Schutzfrist'),
    meaning: d(
      'Das Urheberrecht erlischt 70 Jahre nach dem Tod des Urhebers (§ 64 UrhG). Danach ist das Werk frei, eine neuere Bearbeitung kann aber weiter geschützt sein (§ 3 UrhG).',
    ),
    example: d(
      'Beispiel: Ein Komponist starb 1950; sein Marsch ist seit dem 1. Januar 2021 frei, ein Arrangement von 2010 nicht.',
    ),
    sources: ['urhg'],
    section: 'music',
    feature: 'music',
  },
  family_fee: {
    name: d('Familienbeitrag'),
    meaning: d(
      'Gemeinsamer, meist ermäßigter Beitrag für mehrere Mitglieder eines Haushalts. Er gilt nur, wenn Satzung oder Beitragsordnung ihn vorsehen (§ 58 Nr. 2 BGB).',
    ),
    example: d(
      'Beispiel: 2 Erwachsene und 2 Kinder zahlen zusammen 120 € statt einzeln 4 × 40 € = 160 €.',
    ),
    sources: ['bgb'],
    section: 'invoices',
    feature: 'billing',
  },
  passkey: {
    name: d('Passkey'),
    meaning: d(
      'Anmeldung mit einem Schlüsselpaar statt mit Passwort; der geheime Teil bleibt auf dem eigenen Gerät. Er lässt sich nicht erraten und nicht auf gefälschten Seiten abgreifen und ist damit eine Schutzmaßnahme nach dem Stand der Technik (Art. 32 Abs. 1 DSGVO).',
    ),
    example: d(
      'Beispiel: Die Kassiererin meldet sich mit dem Fingerabdruck am Handy an; ein Passwort mit 12 Zeichen muss sie sich nicht mehr merken.',
    ),
    sources: ['dsgvo'],
    section: 'law',
  },
  expense_claim: {
    name: d('Auslage'),
    meaning: d(
      'Geld, das jemand für den Verein vorgestreckt hat und gegen Beleg zurückbekommt. Wer im Auftrag des Vereins handelt, kann Ersatz der erforderlichen Aufwendungen verlangen (§ 670 BGB).',
    ),
    example: d(
      'Beispiel: Anna kauft für 42,80 € Getränke für das Sommerfest, lädt den Kassenbon hoch und bekommt den Betrag überwiesen.',
    ),
    sources: ['bgb'],
    section: 'cash',
    feature: 'expenses',
  },
  advance: {
    name: d('Vorschuss'),
    meaning: d(
      'Geld, das der Verein vor einem Kauf auszahlt. Nach dem Kauf wird mit den Belegen abgerechnet, und der Rest geht zurück an die Kasse.',
    ),
    example: d(
      'Beispiel: 300,00 € Vorschuss für den Einkauf zum Fest, Belege über 268,40 €: 31,60 € gehen zurück an die Kasse.',
    ),
    sources: [],
    section: 'cash',
    feature: 'expenses',
  },
  four_eyes: {
    name: d('Vier-Augen-Prinzip'),
    meaning: d(
      'Eine zweite Person prüft und gibt frei, bevor Geld fließt. So fallen Fehler auf, und niemand entscheidet allein über eine Zahlung.',
    ),
    example: d(
      'Beispiel: Auslage über 620,00 €: Kassiererin und 1. Vorsitzender geben nacheinander frei.',
    ),
    sources: [],
    section: 'cash',
    feature: 'expenses',
  },
  mileage_rate: {
    name: d('Kilometerpauschale'),
    meaning: d(
      'Fester Betrag je gefahrenem Kilometer statt einzelner Tank- und Parkbelege. Den Satz legt der Verein fest; üblich sind bis 0,30 € (§ 5 Abs. 2 BRKG).',
    ),
    example: d('Beispiel: 84 km zum Bezirkstag und zurück × 0,30 € = 25,20 €.'),
    sources: ['brkg'],
    asOf: 2026,
    section: 'cash',
    feature: 'expenses',
  },
  input_tax: {
    name: d('Vorsteuer'),
    meaning: d(
      'Umsatzsteuer, die der Verein selbst auf Einkäufe zahlt. Führt er Umsatzsteuer ab, darf er sie aus Rechnungen für sein Unternehmen davon abziehen (§ 15 Abs. 1 UStG).',
    ),
    example: d(
      'Beispiel: Getränke für das Fest 1.190,00 € brutto: 190,00 € Vorsteuer mindern die Umsatzsteuer, die der Verein ans Finanzamt zahlt.',
    ),
    sources: ['ustg'],
    section: 'tax',
    feature: 'finance',
  },
  exemption_limit: {
    name: d('Freigrenze'),
    meaning: d(
      'Bleiben die Einnahmen aus wirtschaftlichen Geschäftsbetrieben einschließlich Umsatzsteuer bis 50.000 € im Jahr, fallen darauf keine Körperschaft- und Gewerbesteuer an (§ 64 Abs. 3 AO). Liegen sie darüber, ist der ganze Gewinn steuerpflichtig, nicht nur der Teil über der Grenze.',
    ),
    example: d(
      'Beispiel: 48.300 € Einnahmen aus Festen und Werbung liegen unter der Grenze; bei 50.400 € wäre der gesamte Gewinn zu versteuern.',
    ),
    sources: ['ao'],
    asOf: 2026,
    section: 'tax',
    feature: 'tax',
  },
  term_of_office: {
    name: d('Amtszeit'),
    meaning: d(
      'Zeitraum, für den jemand in ein Amt gewählt oder bestellt ist. Die Dauer legt die Satzung fest; das Gesetz nennt keine (§ 27 Abs. 1, § 58 Nr. 3 BGB).',
    ),
    example: d(
      'Beispiel: Wahl am 14. März 2025 für 3 Jahre: Die Amtszeit endet mit der Versammlung im Frühjahr 2028.',
    ),
    sources: ['bgb'],
    section: 'law',
  },
  grace_period: {
    name: d('Kulanzzeit'),
    meaning: d(
      'Zusätzliche Tage nach der Frist, in denen ein Nachweis noch als rechtzeitig gilt. Erst danach berechnet HUBIplan den normalen Beitrag.',
    ),
    example: d(
      'Beispiel: Frist 31. Januar, 14 Tage Kulanz: Ein Nachweis vom 10. Februar zählt noch.',
    ),
    sources: [],
    section: 'invoices',
    feature: 'billing',
  },
  agenda: {
    name: d('Tagesordnung'),
    meaning: d(
      'Liste der Punkte, über die die Versammlung berät und beschließt. Ein Beschluss ist nur gültig, wenn sein Gegenstand schon in der Einladung bezeichnet war (§ 32 Abs. 1 Satz 2 BGB).',
    ),
    example: d(
      'Beispiel: TOP 7 „Beitragserhöhung“ steht in der Einladung; über eine Satzungsänderung, die dort fehlt, kann die Versammlung nicht gültig beschließen.',
    ),
    sources: ['bgb'],
    section: 'meetings',
    feature: 'meetings',
  },
  reversal: {
    name: d('Storno'),
    meaning: d(
      'Eine Rechnung wird nicht gelöscht, sondern durch eine Stornorechnung mit eigener Nummer aufgehoben. So bleibt nachvollziehbar, was berechnet und was zurückgenommen wurde (GoBD).',
    ),
    example: d(
      'Beispiel: Rechnung 2026-0041 über 60,00 € wird mit Stornorechnung 2026-0057 über −60,00 € aufgehoben.',
    ),
    sources: ['gobd'],
    section: 'invoices',
    feature: 'billing',
  },
  payer: {
    name: d('Zahler'),
    meaning: d(
      'Person oder Stelle, die den Beitrag eines Mitglieds zahlt und die Rechnung bekommt. Das kann das Mitglied selbst sein, ein Elternteil, der Haushalt oder ein Arbeitgeber.',
    ),
    example: d(
      'Beispiel: Die Mutter zahlt für 2 Kinder: Beide Beiträge stehen auf ihrer Rechnung und werden von ihrem Konto eingezogen.',
    ),
    sources: [],
    section: 'invoices',
    feature: 'billing',
  },
  payment_reference: {
    name: d('Verwendungszweck'),
    meaning: d(
      'Text, den der Zahler einer Überweisung mitgibt. Steht dort die Rechnungsnummer, lässt sich der Eingang leicht der richtigen Rechnung zuordnen.',
    ),
    example: d(
      'Beispiel: „RE 2026-0041 Beitrag Muster“: Die 60,00 € gehören zur Rechnung 2026-0041.',
    ),
    sources: [],
    section: 'cash',
    feature: 'finance',
  },
  debit_run: {
    name: d('Lastschriftlauf'),
    meaning: d(
      'Ein Durchgang, in dem HUBIplan fällige Rechnungen mit Mandat zu einer Datei für die Bank bündelt. Die Bank zieht alle Beträge am selben Tag ein.',
    ),
    example: d(
      'Beispiel: Lauf vom 2. März mit 142 Lastschriften über zusammen 8.520,00 €, Einzug am 9. März.',
    ),
    sources: [],
    section: 'sepa',
    feature: 'billing',
  },
  useful_life: {
    name: d('Nutzungsdauer'),
    meaning: d(
      'Jahre, über die sich der Kaufpreis einer Anlage als Abschreibung verteilt (§ 7 Abs. 1 EStG). Anhaltspunkte geben die AfA-Tabellen der Finanzverwaltung.',
    ),
    example: d(
      'Beispiel: Zapfanlage für 2.400 €, Nutzungsdauer 8 Jahre: 300 € Abschreibung je Jahr.',
    ),
    sources: ['estg'],
    section: 'tax',
    feature: 'tax',
  },
  challenge_cup: {
    name: d('Wanderpokal'),
    meaning: d(
      'Pokal, der nach jedem Wettbewerb an den neuen Sieger weitergeht. Ob ihn jemand nach mehreren Siegen behalten darf, regelt die Ausschreibung.',
    ),
    example: d(
      'Beispiel: Wer den Pokal 3-mal in Folge gewinnt, darf ihn behalten; 2025 und 2026 gewann ihn Paul.',
    ),
    sources: [],
    section: 'competitions',
    feature: 'competitions',
  },
  rejoin: {
    name: d('Wiedereintritt'),
    meaning: d(
      'Jemand war schon einmal Mitglied und tritt erneut ein. Die frühere Zeit bleibt in der Akte und zählt für die Mitgliedsdauer mit, die Lücke dazwischen nicht.',
    ),
    example: d(
      'Beispiel: Mitglied von 1998 bis 2010, Wiedereintritt 2014: Im Jahr 2026 sind es zusammen 24 Jahre.',
    ),
    sources: [],
    section: 'members',
  },
  shooting_log: {
    name: d('Schießbuch'),
    meaning: d(
      'Liste der Schießtermine eines Mitglieds mit Datum, Disziplin und Waffenart. Aus den bestätigten Einträgen entsteht der Nachweis des regelmäßigen Schießens für das waffenrechtliche Bedürfnis (§ 14 WaffG).',
    ),
    example: d(
      'Beispiel: 18 bestätigte Termine in den letzten 12 Monaten genügen für den Erwerb, auch wenn in einem Monat keiner dabei war.',
    ),
    sources: ['waffg'],
    section: 'competitions',
    feature: 'shooting',
  },
  provision: {
    name: d('Rückstellung'),
    meaning: d(
      'Betrag für Kosten, die zum abgelaufenen Jahr gehören, aber erst später bezahlt werden. In der Bilanz mindert sie das Ergebnis des alten Jahres.',
    ),
    example: d(
      'Beispiel: Die Rechnung für die Hallenmiete im Dezember über 450 € kommt erst im Februar: 450 € Rückstellung zum 31. Dezember.',
    ),
    sources: [],
    section: 'cash',
    feature: 'finance',
  },
  accrual: {
    name: d('Rechnungsabgrenzung'),
    meaning: d(
      'Zahlung im alten Jahr, die zum neuen gehört. Aktiv heißt im Voraus bezahlt, passiv im Voraus eingenommen; so zählt beides im richtigen Jahr.',
    ),
    example: d(
      'Beispiel: Im Dezember zahlt der Verein 1.200 € Versicherung für das nächste Jahr: 1.200 € aktive Rechnungsabgrenzung.',
    ),
    sources: [],
    section: 'cash',
    feature: 'finance',
  },
} satisfies Record<string, TermEntry>

export type TermKey = keyof typeof TERMS_DATA
export const TERMS: Record<TermKey, TermEntry> = TERMS_DATA

// --- „Wie gerechnet?“ und „So funktioniert es:“ ---

export interface HowEntry {
  kind: 'calc' | 'how'
  title: Text
  text: Text
  /** kleine Beispieltabelle */
  example?: { head: string[]; rows: string[][] }
  /** leer, wenn der Text nur beschreibt, wie HUBIplan rechnet */
  sources: SourceKey[]
  feature?: Feature
}

const HOWTOS_DATA = {
  calc_fee: {
    kind: 'how',
    title: d('Welcher Beitrag gilt?'),
    text: d(
      'Ausgangspunkt ist der Jahresbeitrag der Mitgliedsart; greift eine Altersstufe nach dem Alter zu Beginn des Geschäftsjahrs, ersetzt sie ihn. Eine Ehrung mit Beitragsanpassung senkt ihn weiter, bei mehreren gilt der günstigste. Beiträge und Ermäßigungen richten sich nach Satzung oder Beitragsordnung (§ 58 Nr. 2 BGB); wer am 29. Februar geboren ist, wird in Jahren ohne Schalttag erst am 1. März älter.',
    ),
    example: {
      head: ['Mitglied', 'Art', 'Alter am 1.1.', 'Beitrag'],
      rows: [
        ['A', 'Aktiv', '34', '72,00 €'],
        ['B', 'Aktiv', '16 (Stufe Jugend)', '24,00 €'],
        ['C', 'Aktiv, Ehrenmitglied', '71', '0,00 €'],
      ],
    },
    sources: ['bgb'],
    feature: 'billing',
  },
  calc_pro_rata: {
    kind: 'calc',
    title: d('Anteiliger Beitrag'),
    text: d(
      'Der Beitrag des Zeitraums wird durch dessen Monate geteilt, mit den Monaten der Mitgliedschaft malgenommen und kaufmännisch auf Cent gerundet. Ein angefangener Abschnitt zählt voll: je nach Einstellung ein Monat, Quartal oder Halbjahr ab Beginn des Geschäftsjahres; ist er länger als der Abrechnungszeitraum, gilt der Zeitraum als ein Abschnitt. Bei mehreren Raten im Jahr gehen übrige Cents auf die ersten Raten, damit alle zusammen genau den Jahresbeitrag ergeben (100,00 € monatlich: 4 × 8,34 € und 8 × 8,33 €).',
    ),
    example: {
      head: ['Eintritt', 'Monate', 'Rechnung', 'Beitrag'],
      rows: [
        ['1. Januar', '12 von 12', '72,00 € × 12/12', '72,00 €'],
        ['15. September, je Monat', '4 von 12', '72,00 € × 4/12', '24,00 €'],
        ['15. September, je Quartal', '6 von 12', '72,00 € × 6/12', '36,00 €'],
        ['30. Juni, je Halbjahr', '12 von 12', '72,00 € × 12/12', '72,00 €'],
        ['1. Juli, je Halbjahr', '6 von 12', '72,00 € × 6/12', '36,00 €'],
      ],
    },
    sources: [],
    feature: 'billing',
  },
  calc_federation_fee: {
    kind: 'calc',
    title: d('Verbandsbeitrag'),
    text: d(
      'Gezählt werden die gemeldeten Mitglieder jedes Vereins am Beginn des Zeitraums, getrennt nach aktiv und passiv. Jede Gruppe wird mit ihrem Satz je Mitglied malgenommen und für den Zeitraum anteilig berechnet (§ 58 Nr. 2 BGB).',
    ),
    example: {
      head: ['Gruppe', 'Mitglieder', 'Satz', 'Betrag'],
      rows: [
        ['aktiv', '112', '8,00 €', '896,00 €'],
        ['passiv', '38', '4,00 €', '152,00 €'],
      ],
    },
    sources: ['bgb'],
    feature: 'billing',
  },
  calc_earliest_collection: {
    kind: 'calc',
    title: d('Frühestes Einzugsdatum'),
    text: d(
      'Heute plus die eingestellte Vorabankündigung, mindestens aber zwei Tage, verschoben auf den nächsten Werktag. Das SEPA-Regelwerk verlangt die Ankündigung vor dem Einzug (EPC016-06).',
    ),
    example: {
      head: ['Heute', 'Vorabankündigung', 'Rechnung', 'Frühester Einzug'],
      rows: [
        [
          'Montag, 2. März 2026',
          '5 Tage',
          '2. März + 5 Tage = Samstag, 7. März',
          'Montag, 9. März 2026',
        ],
        [
          'Montag, 2. März 2026',
          '1 Tag',
          'mindestens 2 Tage: 2. März + 2 Tage',
          'Mittwoch, 4. März 2026',
        ],
        [
          'Dienstag, 31. März 2026',
          '3 Tage',
          '3. April ist Karfreitag, 6. April Ostermontag',
          'Dienstag, 7. April 2026',
        ],
      ],
    },
    sources: ['epcSdd'],
    feature: 'billing',
  },
  calc_mandate_expiry: {
    kind: 'calc',
    title: d('Wann ein Mandat verfällt'),
    text: d(
      'Ab dem letzten Einzug, oder ohne Einzug ab der Unterschrift, zählen 36 Monate. Ist bis dahin nichts eingezogen, gilt das Mandat als verfallen (EPC016-06).',
    ),
    example: {
      head: ['Unterschrift', 'Letzter Einzug', 'Verfällt am'],
      rows: [
        ['10. Mai 2021', '31. Januar 2023', '31. Januar 2026'],
        ['10. Mai 2021', '1. März 2026', '1. März 2029'],
        ['15. Juni 2024', 'noch keiner', '15. Juni 2027'],
      ],
    },
    sources: ['epcSdd'],
    feature: 'billing',
  },
  calc_dunning: {
    kind: 'how',
    title: d('Mahnstufen'),
    text: d(
      'Jede Stufe nennt die Tage nach Fälligkeit, ab denen sie fällig wird. Unter „Fällige Mahnungen“ schlägt HUBIplan für jede offene Rechnung die nächste erreichte Stufe vor; eine Gebühr kommt als eigener Posten dazu (§ 286 BGB).',
    ),
    example: {
      head: ['Stufe', 'ab Tag', 'Gebühr'],
      rows: [
        ['Erinnerung', '14', '—'],
        ['1. Mahnung', '28', '2,50 €'],
      ],
    },
    sources: ['bgb'],
    feature: 'billing',
  },
  calc_closing_balance: {
    kind: 'calc',
    title: d('Endbestand'),
    text: d(
      'Endbestand = Anfangsbestand + Einnahmen − Ausgaben ± Umbuchungen, je Konto. Die Summe aller Endbestände muss zu Kontoauszügen und Barkasse passen (§ 259 Abs. 1 BGB). „Bestand heute“ enthält nur Buchungen bis heute, spätere stehen als vorgemerkt daneben.',
    ),
    example: {
      head: ['Konto', 'Anfang', '+ Ein', '− Aus', '± Umb.', 'Ende'],
      rows: [
        ['Giro', '4.250,00', '9.800,00', '8.900,00', '+600,00', '5.750,00'],
        ['Kasse', '300,00', '700,00', '50,00', '−600,00', '350,00'],
      ],
    },
    sources: ['bgb'],
    feature: 'finance',
  },
  calc_members_on_date: {
    kind: 'calc',
    title: d('Mitglieder, Eintritte und Austritte'),
    text: d(
      'Mitglied am Stichtag ist, wessen Mitgliedschaft an diesem Tag läuft; der Bestand eines Tages ist der Stand nach den Austritten dieses Tages. Eintritte und Austritte zählen alle Wechsel im gewählten Zeitraum, ein Wiedereintritt also erneut als Eintritt.',
    ),
    example: {
      head: ['Vorgang im Jahr 2026', 'Bestand', 'Eintritte', 'Austritte'],
      rows: [
        ['Stand am 1. Januar', '150', '', ''],
        ['6 Eintritte, davon 1 Wiedereintritt', '156', '6', ''],
        ['4 Austritte zum 31. Dezember', '152', '', '4'],
        ['Stand am 31. Dezember', '152', '6', '4'],
      ],
    },
    sources: [],
  },
  calc_jubilee: {
    kind: 'calc',
    title: d('Jubiläum'),
    text: d(
      'Zusammengezählt werden alle Zeiten der Mitgliedschaft in Arten, die für die Dauer zählen; Lücken zwischen Austritt und Wiedereintritt zählen nicht, sich überschneidende Zeiten nur einmal. Erreicht die Summe in diesem Jahr eine runde Zahl, erscheint das Jubiläum.',
    ),
    example: {
      head: ['Zeitraum', 'Jahre'],
      rows: [
        ['1998–2010', '12'],
        ['2014–2027', '13'],
        ['Summe 2027', '25'],
      ],
    },
    sources: [],
  },
  how_units: {
    kind: 'how',
    title: d('Einheiten und Untereinheiten'),
    text: d(
      'Jede Einheit kann Untereinheiten haben, die selbst wieder welche haben dürfen, etwa Verein, Zug und Gruppe. Hängst du eine Einheit um, wandern ihre Untereinheiten und Mitglieder mit. Ohne „verwaltet sich selbst“ verwaltet die Einheit darüber alles; eingeschaltet arbeiten ihre Rolleninhaber mit eigenem Zugang, und mit eigenem Arbeitsbereich führt sie auch eine eigene Kasse.',
    ),
    sources: [],
  },
  how_bank_match: {
    kind: 'how',
    title: d('Wie ordnet HUBIplan Umsätze zu?'),
    text: d(
      'Zuerst sucht HUBIplan eine passende Buchung im Kassenbuch (gleicher Betrag, ±3 Tage), dann einen Lastschriftlauf in gleicher Höhe (±10 Tage), dann eine Rechnung über die Nummer im Verwendungszweck oder die IBAN eines Mandats. Du übernimmst den Vorschlag, buchst mit Kategorie oder übergehst den Umsatz. Ein zweites Einlesen derselben Umsätze erkennt HUBIplan und legt nichts doppelt an.',
    ),
    example: {
      head: ['Umsatz', 'Vorschlag'],
      rows: [
        ['+60,00 € „RE 2026-0042“', 'Rechnung 2026-0042'],
        ['+1.240,00 € Sammelgutschrift', 'Lastschriftlauf vom 1.3.'],
        ['−89,90 € Getränke Fest', 'Buchung vom 12.6.'],
      ],
    },
    sources: [],
    feature: 'finance',
  },
  how_peering: {
    kind: 'how',
    title: d('Verbund mit einer anderen Instanz'),
    text: d(
      'Eine Seite bietet die Kopplung an, die andere nimmt sie mit dem Code an; vergleicht dabei den Fingerabdruck am Telefon, damit sich niemand dazwischenschiebt. Danach fließen nur die Daten, die jede Seite freigibt, verschlüsselt und unterschrieben. Eine Kopplung lässt sich pausieren und beenden, die Daten auf der eigenen Instanz bleiben.',
    ),
    sources: [],
  },
  how_app_devices: {
    kind: 'how',
    title: d('App verbinden'),
    text: d(
      'Der QR-Code gilt nur kurz und nur einmal; das Telefon bekommt beim Scannen einen eigenen Schlüssel, ein Passwort wird nicht gespeichert. Unter „Angemeldete Geräte“ siehst du jedes Telefon und meldest es ab, etwa wenn es verloren ist. Danach funktioniert die App dort sofort nicht mehr.',
    ),
    sources: [],
  },
  how_regnal_number: {
    kind: 'how',
    title: d('Ordnungszahlen wie „Michael II.“'),
    text: d(
      'Mit Ordnungszahl zählt HUBIplan je Würde und Vorname: Der erste Michael ist Michael I., der nächste Michael II. Trägt jemand die Würde zweimal, behält er seine Zahl, außer „bei mehrfacher Würde neu zählen“ ist an. Eine Zahl aus alten Listen trägst du direkt an der Regentschaft ein, sie geht vor.',
    ),
    example: {
      head: ['Jahr', 'König', 'neu zählen aus', 'neu zählen an'],
      rows: [
        ['2019', 'Otto Muster', 'Otto I.', 'Otto I.'],
        ['2022', 'Otto Beispiel', 'Otto II.', 'Otto II.'],
        ['2025', 'Otto Muster', 'Otto I.', 'Otto III.'],
      ],
    },
    sources: [],
  },
  calc_takings: {
    kind: 'calc',
    title: d('Tageseinnahme im Kassenbericht'),
    text: d(
      'Tageseinnahme = gezählter Endbestand − Anfangsbestand (Wechselgeld) + bar bezahlte Ausgaben + Entnahmen. Ausgaben und Entnahmen buchst du wie gewohnt einzeln; HUBIplan bucht nur die Einnahme, aufgeteilt auf die Kategorien.',
    ),
    example: {
      head: ['Posten', 'Betrag'],
      rows: [
        ['gezählter Endbestand', '1.850,00 €'],
        ['− Wechselgeld', '200,00 €'],
        ['+ bar bezahlte Ausgaben', '50,00 €'],
        ['+ Entnahmen (zur Bank)', '500,00 €'],
        ['= Tageseinnahme', '2.200,00 €'],
      ],
    },
    sources: ['ao'],
    feature: 'finance',
  },
  calc_reserve_free: {
    kind: 'calc',
    title: d('Frei verfügbare Mittel'),
    text: d(
      'Frei verfügbar = Bestand aller Konten heute − Summe aller Rücklagen. Wird der Wert negativ, sind mehr Mittel gebunden als vorhanden, dann löst du Rücklagen auf.',
    ),
    example: {
      head: ['Posten', 'Betrag'],
      rows: [
        ['Bestand aller Konten', '8.000,00 €'],
        ['− Rücklage Kühlanhänger', '3.000,00 €'],
        ['− Rücklage Jubiläum', '1.500,00 €'],
        ['= frei verfügbar', '3.500,00 €'],
      ],
    },
    sources: [],
    feature: 'finance',
  },
  // --- Wettbewerbe ---
  how_comp_ranking: {
    kind: 'calc',
    title: d('Plätze bei Gleichstand'),
    text: n(
      'Gleiche Werte teilen sich den Platz, der nächste Platz wird übersprungen. Auf Preisplätzen entscheidet ein Stechen, danach gilt die Reihenfolge des Stechens.',
      'Gleiche Werte teilen sich den Platz, der nächste Platz wird übersprungen. Auf Preisplätzen entscheidet eine Entscheidungsrunde, danach gilt deren Reihenfolge.',
    ),
    example: {
      head: ['Name', 'Wert', 'Platz'],
      rows: [
        ['A', '29', '1.'],
        ['B', '27', '2.'],
        ['C', '27', '2.'],
        ['D', '25', '4.'],
      ],
    },
    sources: [],
    feature: 'competitions',
  },
  how_comp_score: {
    kind: 'calc',
    title: d('Vom Trefferpunkt zu Ring, Zehntel und Teiler'),
    text: d(
      'Zehntel = höchster Ring + (halbe Zehn + halbes Kaliber − Abstand zur Mitte) ÷ Ringbreite, abgerundet auf ein Zehntel und höchstens 10,9; der Ring ist der ganze Teil davon. So zählt, wie in der Sportordnung, der höhere Ring, sobald der Lochrand die Ringlinie berührt. Der Teiler ist der Abstand in Hundertstel Millimetern.',
    ),
    example: {
      head: ['Scheibe', 'Abstand', 'Zehntel', 'Ring', 'Teiler'],
      rows: [
        ['DSB (Zehn 0,5 mm, Ringe 2,5 mm)', '0,8 mm', '10 + (2,5 − 0,8) ÷ 2,5 = 10,6', '10', '80'],
        ['DSB', '3,0 mm', '10 + (2,5 − 3,0) ÷ 2,5 = 9,8', '9', '300'],
        [
          'Kyffhäuser (Zehn 2 mm, Ringe 4,5 mm)',
          '3,0 mm',
          '10 + (3,25 − 3,0) ÷ 4,5 = 10,0',
          '10',
          '300',
        ],
        ['Kyffhäuser', '6,0 mm', '10 + (3,25 − 6,0) ÷ 4,5 = 9,3', '9', '600'],
      ],
    },
    sources: [],
    feature: 'shooting',
  },
  how_comp_unit: {
    kind: 'calc',
    title: d('Wertung der Untereinheiten'),
    text: n(
      'Bei „Summe der besten k“ zählen die k besten Einzelwerte der Einheit; Schützen außer Konkurrenz zählen nicht. Hat eine Einheit weniger als k Werte, bleibt sie ohne Platz.',
      'Bei „Summe der besten k“ zählen die k besten Einzelwerte der Einheit; Teilnehmende außer Konkurrenz zählen nicht. Hat eine Einheit weniger als k Werte, bleibt sie ohne Platz.',
    ),
    example: {
      head: ['Einheit', 'Einzelwerte', 'beste 3'],
      rows: [
        ['Gruppe 1', '28, 27, 25, 20', '80'],
        ['Gruppe 2', '29, 26, 24', '79'],
        ['Gruppe 3', '30, 28', 'nicht gewertet'],
      ],
    },
    sources: [],
    feature: 'competitions',
  },
  how_comp_bird_order: {
    kind: 'how',
    title: d('Reihenfolge beim Vogelschießen'),
    text: d(
      'Geschossen wird nach Losnummer, Fehlende und Ausgeschiedene werden übersprungen. Nach der höchsten Nummer beginnt die nächste Runde wieder bei der kleinsten.',
    ),
    example: {
      head: ['Runde', 'Reihenfolge', 'Hinweis'],
      rows: [
        ['1', 'Los 1, 2, 4, 5', 'Los 3 fehlt und wird übersprungen'],
        ['2', 'Los 1, 2, 3, 5', 'Los 3 ist da; Los 4 hat ein Pfand errungen und ist ausgeschieden'],
      ],
    },
    sources: [],
    feature: 'shooting',
  },
  how_comp_shots_for: {
    kind: 'calc',
    title: d('Schüsse für das Pfand'),
    text: d('Gezählt werden die Schüsse seit dem vorher gefallenen Pfand bis zum Treffer.'),
    example: {
      head: ['Pfand', 'Schuss Nr.', 'Schüsse für das Pfand'],
      rows: [
        ['Kopf', '30', '30'],
        ['Linker Flügel', '54', '24'],
        ['Schweif', '75', '21'],
      ],
    },
    sources: [],
    feature: 'shooting',
  },
  how_comp_tablets: {
    kind: 'how',
    title: d('Mehrere Tablets gleichzeitig'),
    text: n(
      'Alle Geräte gleichen sich etwa alle 3 Sekunden ab; für einen Schützen gilt der zuletzt eingetragene Wert, und doppelt angelegte Schützen werden zusammengeführt. Ohne Empfang wird weiter erfasst und später gesendet. Stechen anlegen und abschließen braucht Empfang.',
      'Alle Geräte gleichen sich etwa alle 3 Sekunden ab; für eine Person gilt der zuletzt eingetragene Wert, und doppelt angelegte Teilnehmende werden zusammengeführt. Ohne Empfang wird weiter erfasst und später gesendet. Entscheidungsrunden anlegen und abschließen braucht Empfang.',
    ),
    sources: [],
    feature: 'competitions',
  },
  calc_vote_result: {
    kind: 'calc',
    title: d('Angenommen oder abgelehnt?'),
    text: d(
      'Gezählt werden nur Ja und Nein; angenommen ist ein Antrag mit mehr Ja als Nein, bei Gleichstand ist er abgelehnt (§ 32 Abs. 1 Satz 3 BGB). Verlangt die Satzung oder das Gesetz eine größere Mehrheit, etwa drei Viertel bei einer Satzungsänderung (§ 33 BGB), teilst du Ja durch Ja plus Nein. HUBIplan übernimmt das Ergebnis, das du einträgst, und rechnet nicht selbst.',
    ),
    example: {
      head: ['Stimmen', 'einfache Mehrheit', 'drei Viertel'],
      rows: [
        ['Ja 30, Nein 10, Enthaltung 12', 'angenommen', '30 / 40 = 75 %: angenommen'],
        ['Ja 20, Nein 20, Enthaltung 3', 'abgelehnt (Gleichstand)', '20 / 40 = 50 %: abgelehnt'],
      ],
    },
    sources: ['bgb'],
    feature: 'meetings',
  },
  calc_size_fee: {
    kind: 'how',
    title: d('Welche Größenstufe gilt?'),
    text: d(
      'HUBIplan nimmt die Größe aus der Mitgliederakte der Organisation und sucht die Stufen, deren Bereich sie einschließt; die Grenzen zählen mit. Eine Stufe für genau diese Mitgliedsart geht einer Stufe für alle vor, bei mehreren die mit der höchsten Mindestgröße. Ohne Größe oder ohne passende Stufe gilt der Beitrag der Mitgliedsart.',
    ),
    example: {
      head: ['Größe', 'Stufen', 'Beitrag'],
      rows: [
        ['45 Mitarbeiter', '1–49: 120 €, ab 50: 250 €', '120 €'],
        ['50 Mitarbeiter', '1–49: 120 €, ab 50: 250 €', '250 €'],
        ['ohne Angabe', '–', 'Beitrag der Mitgliedsart'],
      ],
    },
    sources: [],
    feature: 'billing',
  },
  how_booking_requests: {
    kind: 'how',
    title: d('Wann gilt eine Buchung sofort?'),
    text: d(
      'Braucht ein Objekt keine Freigabe, gilt jede Buchung sofort; wer Freigaberecht hat, bucht ohnehin direkt. Sonst bleibt die Buchung eine Anfrage, bis jemand mit Freigaberecht sie annimmt oder ablehnt, und die buchende Person bekommt dann eine E-Mail. Ändert jemand ohne Freigaberecht eine angenommene Buchung, wird sie wieder zur Anfrage.',
    ),
    example: {
      head: ['Objekt', 'Wer bucht', 'Ergebnis'],
      rows: [
        ['Grillhütte, ohne Freigabe', 'Mitglied', 'gilt sofort'],
        ['Vereinsheim, mit Freigabe', 'Mitglied', 'Anfrage, bis der Hauswart annimmt'],
        ['Vereinsheim, mit Freigabe', 'Hauswart (Freigaberecht)', 'gilt sofort'],
        ['Vereinsheim, angenommene Buchung', 'Mitglied ändert die Uhrzeit', 'wieder Anfrage'],
      ],
    },
    sources: [],
    feature: 'bookings',
  },
  how_cancellation: {
    kind: 'how',
    title: d('Was passiert beim Bestätigen einer Kündigung?'),
    text: d(
      'Beim Bestätigen trägt HUBIplan den Austritt zum angegebenen Datum ein, das du vorher noch anpassen kannst; Mitgliedsart, Untereinheiten und Ämter enden am selben Tag. Das Mitglied bekommt die Bestätigung per E-Mail und in der App, beim Ablehnen mit deiner Begründung. Rechnungen und Lastschriftmandat ändert das Bestätigen nicht, prüfe also vor dem Austritt, ob noch etwas offen ist.',
    ),
    sources: [],
  },
  calc_mileage: {
    kind: 'calc',
    title: d('Fahrtkosten'),
    text: d(
      'Gefahrene Kilometer für Hin- und Rückweg mal dem Satz je Kilometer, kaufmännisch auf Cent gerundet. Den Satz legt der Verein in den Einstellungen fest.',
    ),
    example: {
      head: ['Strecke', 'Kilometer', 'Satz', 'Erstattung'],
      rows: [
        ['Bezirkstag, hin und zurück', '84', '0,30 €', '25,20 €'],
        ['Einkauf Großmarkt, hin und zurück', '23,5', '0,30 €', '7,05 €'],
      ],
    },
    sources: [],
    feature: 'expenses',
  },
} satisfies Record<string, HowEntry>

export type HowKey = keyof typeof HOWTOS_DATA
export const HOWTOS: Record<HowKey, HowEntry> = HOWTOS_DATA

/** Glossar-Anker */
export const termAnchor = (k: string) => `begriff-${k}`
export const decisionAnchor = (k: string) => `warum-${k}`
