// Webseite › Startseite und Textseiten: jede Abschnittsart einmal beschrieben (Name, Hinweis,
// Inhalt eines neuen Abschnitts, Formular). HomeBuilder und SectionContent lesen nur hier; eine
// neue Art braucht einen Eintrag hier, im Server (website/home.py, ARTEN) und eine Skizze
// (Sketch.tsx). Die Reihenfolge ist die der Auswahl „Abschnitt hinzufügen“.
import type { HomeKind, HomeSectionData } from '../../api/website.ts'
import { t } from '../../i18n/index.ts'
import {
  emptyFact,
  emptyHours,
  emptyPartner,
  emptyPicture,
  emptyProgram,
  emptyStation,
  emptyTile,
} from './homeBuilderHelpers.ts'

/** Formular für den Inhalt: Texte und Bilder, Listen und Angaben, Inhalte aus HUBIplan */
export type Formular = 'text' | 'listen' | 'verein'

export interface Abschnittsart {
  name: () => string
  hinweis: () => string
  /** Inhalt eines neu angelegten Abschnitts */
  neu: () => HomeSectionData
  formular: Formular
}

export const ARTEN: Record<HomeKind, Abschnittsart> = {
  text: {
    name: () => t('Text'),
    hinweis: () => t('Überschrift und Text'),
    neu: () => ({ title: '', text: '' }),
    formular: 'text',
  },
  text_image: {
    name: () => t('Text mit Bild'),
    hinweis: () => t('Überschrift, Text und ein Bild daneben, darüber oder darunter'),
    neu: () => ({ title: '', text: '', image: null, side: 'right', size: 'half' }),
    formular: 'text',
  },
  banner: {
    name: () => t('Banner'),
    hinweis: () => t('ein breites Bild, auf Wunsch mit einer Zeile darauf'),
    neu: () => ({ image: null, line: '', height: 'low' }),
    formular: 'text',
  },
  buttons: {
    name: () => t('Knopfleiste'),
    hinweis: () => t('ein bis drei Knöpfe zu Seiten, zum Kontakt oder nach außen'),
    neu: () => ({ title: '', buttons: [{ label: '', target: null }], align: 'left' }),
    formular: 'text',
  },
  tiles: {
    name: () => t('Kacheln'),
    hinweis: () => t('zwei bis sechs Kacheln mit Bild, Titel, Ziel und auf Wunsch einem Knopf'),
    neu: () => ({ title: '', tiles: [emptyTile(), emptyTile()], columns: 3 }),
    formular: 'text',
  },
  event: {
    name: () => t('Hervorgehobener Termin'),
    hinweis: () =>
      t(
        'ein Termin groß mit „noch N Tage“, bei öffentlicher Anmeldung mit Preisen und Anmeldeknopf; verschwindet danach',
      ),
    neu: () => ({ title: '', event: null }),
    formular: 'verein',
  },
  album: {
    name: () => t('Album-Auszug'),
    hinweis: () => t('vier bis acht Bilder aus einem Album der Galerie'),
    neu: () => ({ title: '', album: null, count: 4 }),
    formular: 'verein',
  },
  quote: {
    name: () => t('Zitat'),
    hinweis: () => t('ein kurzer Text mit Namen'),
    neu: () => ({ text: '', name: '' }),
    formular: 'text',
  },
  contacts: {
    name: () => t('Ansprechpartner'),
    hinweis: () => t('ein bis vier Rollen mit Foto, Name und „Nachricht schreiben“'),
    neu: () => ({ title: '', roles: [] }),
    formular: 'listen',
  },
  faq: {
    name: () => t('Häufige Fragen'),
    hinweis: () => t('Fragen mit Antworten zum Aufklappen'),
    neu: () => ({ title: '', items: [{ question: '', answer: '' }] }),
    formular: 'listen',
  },
  partners: {
    name: () => t('Partner und Sponsoren'),
    hinweis: () => t('Logos mit Link, z. B. Unterstützer und Sponsoren'),
    neu: () => ({ title: '', items: [emptyPartner(), emptyPartner()] }),
    formular: 'listen',
  },
  directions: {
    name: () => t('Anfahrt'),
    hinweis: () => t('Anschrift eines Orts mit „Route planen“'),
    neu: () => ({ title: '', place: null, text: '' }),
    formular: 'listen',
  },
  event_list: {
    name: () => t('Termine einer Art'),
    hinweis: () => t('die nächsten Termine einer Kategorie'),
    neu: () => ({ title: '', category: null, count: 4 }),
    formular: 'verein',
  },
  document: {
    name: () => t('Dokument zum Herunterladen'),
    hinweis: () => t('eine Datei aus Webseite › Dokumente als Knopf'),
    neu: () => ({ title: '', document: null, label: '' }),
    formular: 'verein',
  },
  video: {
    name: () => t('Video als Link'),
    hinweis: () => t('Vorschaubild mit Link zum Video, ohne Einbettung'),
    neu: () => ({ title: '', url: 'https://', image: null, text: '' }),
    formular: 'text',
  },
  chronicle: {
    name: () => t('Auszug aus der Chronik'),
    hinweis: () => t('die neuesten Einträge der Zeitleiste'),
    neu: () => ({ title: '', count: 3 }),
    formular: 'verein',
  },
  facts: {
    name: () => t('Zahlen auf einen Blick'),
    hinweis: () => t('zwei bis sechs Zahlen mit kurzem Text'),
    neu: () => ({ title: '', items: [emptyFact(), emptyFact()] }),
    formular: 'listen',
  },
  divider: {
    name: () => t('Trenner'),
    hinweis: () => t('Linie oder Abstand zwischen Abschnitten'),
    neu: () => ({ style: 'line', size: 'small' }),
    formular: 'text',
  },
  countdown: {
    name: () => t('Countdown'),
    hinweis: () => t('Tage, Stunden, Minuten und Sekunden bis zu einem Termin oder Zeitpunkt'),
    neu: () => ({
      title: '',
      mode: 'event',
      event: null,
      at: '',
      text: '',
      after: 'hide',
      after_text: '',
    }),
    formular: 'listen',
  },
  join: {
    name: () => t('Mitglied werden'),
    hinweis: () => t('kurzer Werbetext mit Knopf zum Online-Mitgliedsantrag'),
    neu: () => ({ title: '', text: '', label: '' }),
    formular: 'listen',
  },
  donation: {
    name: () => t('Spendenaufruf'),
    hinweis: () => t('Spendenzweck, Bankverbindung und auf Wunsch ein Fortschrittsbalken'),
    neu: () => ({
      title: '',
      text: '',
      holder: '',
      iban: '',
      bic: '',
      purpose: '',
      goal: null,
      raised: null,
      label: '',
      url: '',
    }),
    formular: 'listen',
  },
  hours: {
    name: () => t('Öffnungs- und Trainingszeiten'),
    hinweis: () => t('Wochentage mit Uhrzeiten, z. B. für Training oder Probe'),
    neu: () => ({ title: '', items: [emptyHours()], text: '' }),
    formular: 'listen',
  },
  columns: {
    name: () => t('Zwei Spalten'),
    hinweis: () => t('zwei Textblöcke nebeneinander'),
    neu: () => ({
      title: '',
      items: [
        { title: '', text: '' },
        { title: '', text: '' },
      ],
    }),
    formular: 'text',
  },
  table: {
    name: () => t('Tabelle'),
    hinweis: () => t('eine einfache Tabelle mit Kopfzeile'),
    neu: () => ({ title: '', head: ['', ''], rows: [['', '']], text: '' }),
    formular: 'text',
  },
  timeline: {
    name: () => t('Zeitstrahl'),
    hinweis: () => t('eigene Stationen mit Zeitangabe und Text'),
    neu: () => ({ title: '', items: [emptyStation(), emptyStation()] }),
    formular: 'listen',
  },
  program: {
    name: () => t('Programm'),
    hinweis: () => t('Ablauf einer Veranstaltung mit Tagen und Uhrzeiten'),
    neu: () => ({ title: '', items: [emptyProgram()], text: '' }),
    formular: 'listen',
  },
  callout: {
    name: () => t('Hinweis-Kasten'),
    hinweis: () => t('farbiger Kasten für Info, Achtung oder Erfolg'),
    neu: () => ({ title: '', text: '', style: 'info' }),
    formular: 'text',
  },
  accordion: {
    name: () => t('Aufklappbare Abschnitte'),
    hinweis: () => t('Überschriften mit Text zum Aufklappen'),
    neu: () => ({ title: '', items: [{ title: '', text: '' }] }),
    formular: 'text',
  },
  images: {
    name: () => t('Bilder'),
    hinweis: () => t('ein bis acht eigene Bilder mit Bildunterschrift'),
    neu: () => ({ title: '', items: [emptyPicture(), emptyPicture()], columns: 3 }),
    formular: 'text',
  },
  downloads: {
    name: () => t('Download-Liste'),
    hinweis: () => t('mehrere Dateien aus Webseite › Dokumente als Liste'),
    neu: () => ({ title: '', documents: [] }),
    formular: 'listen',
  },
  unit_honors: {
    name: () => t('Würdenträger einer Untereinheit'),
    hinweis: () => t('die aktuellen Würdenträger einer Untereinheit'),
    neu: () => ({ title: '', unit: null }),
    formular: 'verein',
  },
  competition: {
    name: () => t('Ergebnisse eines Wettbewerbs'),
    hinweis: () => t('Sieger und Stand eines bestimmten Wettbewerbs'),
    neu: () => ({ title: '', competition: null }),
    formular: 'verein',
  },
  team: {
    name: () => t('Mannschaft'),
    hinweis: () =>
      t('Liga, Trainingszeiten, nächste Spiele und letzte Ergebnisse einer Mannschaft'),
    neu: () => ({ title: '', team: null }),
    formular: 'verein',
  },
  matches: {
    name: () => t('Spiele am Wochenende'),
    hinweis: () => t('alle Spiele der Mannschaften von Freitag bis Sonntag, mit Ergebnis'),
    neu: () => ({ title: '' }),
    formular: 'verein',
  },
  albums: {
    name: () => t('Galerie-Übersicht'),
    hinweis: () => t('die ersten Alben der Galerie als Kacheln'),
    neu: () => ({ title: '', count: 4 }),
    formular: 'verein',
  },
  posts: {
    name: () => t('Neueste Beiträge'),
    hinweis: () => t('die neuesten eigenen Beiträge und die aus Instagram und Facebook'),
    neu: () => ({ title: '', count: 3, channel: 'all' }),
    formular: 'verein',
  },
  app: {
    name: () => t('Mitgliederbereich und App'),
    hinweis: () => t('Knopf zum Mitgliederbereich, QR-Code und Hinweis auf die App'),
    neu: () => ({ title: '', text: '', qr: true, store: true }),
    formular: 'listen',
  },
  live_facts: {
    name: () => t('Zahlen aus HUBIplan'),
    hinweis: () => t('Mitgliederzahl, Jahre seit der Gründung und Untereinheiten, immer aktuell'),
    neu: () => ({
      title: '',
      items: [
        { fact: 'members', label: '' },
        { fact: 'years', label: '' },
      ],
    }),
    formular: 'verein',
  },
  cover: {
    name: () => t('Titelbild'),
    hinweis: () => t('ein schmales Bild über der Überschrift der Seite'),
    neu: () => ({ image: null }),
    formular: 'text',
  },
}

/** Arten in der Reihenfolge der Auswahl */
export const KINDS = Object.keys(ARTEN) as HomeKind[]

export const kindLabel = (kind: HomeKind) => ARTEN[kind].name()
export const kindHint = (kind: HomeKind) => ARTEN[kind].hinweis()
export const defaults = (kind: HomeKind) => ARTEN[kind].neu()
