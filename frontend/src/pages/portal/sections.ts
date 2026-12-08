// Mein Bereich: eine Liste für Seitenleiste, Kacheln und Kontomenü (Menüprüfung M-07).
// Die Seitenleiste nennt die Punkte ohne „Mein/Meine“, Kacheln und Kontomenü mit dem
// gleichen Wort (Ausweis, Termine, Rechnungen).
import type { PortalEntry } from '../../api/portal.ts'
import { portalKann } from '../../api/portal.ts'
import { formatEuro } from '../../i18n/format.ts'
import { t, tn } from '../../i18n/index.ts'

export interface PortalSection {
  to: string
  /** Bezeichnung in der Seitenleiste; ohne Wert erscheint der Punkt dort nicht */
  label?: string
  /** Kachel auf Startseite und Übersicht; ohne Wert keine Kachel */
  tile?: { title: string; text: string }
  /** Eintrag im Kontomenü „Mein Konto“ */
  account?: string
}

export function portalSections(entry: PortalEntry | null): PortalSection[] {
  if (!entry) return []
  return [
    { to: '/mein-bereich', label: t('Übersicht'), account: t('Übersicht') },
    ...(portalKann(entry, 'todos')
      ? [
          {
            to: '/mein-bereich/aufgaben',
            label: t('Aufgaben'),
            tile: {
              title: t('Aufgaben'),
              text: t('Freigegebene Aufgaben ansehen und übernehmen'),
            },
          },
        ]
      : []),
    ...(portalKann(entry, 'cards')
      ? [
          {
            to: '/mein-bereich/ausweis',
            label: t('Ausweis'),
            tile: {
              title: t('Ausweis zeigen'),
              text: t('QR-Code vorzeigen oder als PDF speichern'),
            },
            account: t('Mein Ausweis'),
          },
        ]
      : []),
    // Termine haben einen eigenen Menüpunkt, hier nur Kachel und Kontomenü
    ...(portalKann(entry, 'events')
      ? [
          {
            to: '/termine',
            tile: { title: t('Meine Termine'), text: t('Termine ansehen, zu- oder absagen') },
            account: t('Meine Termine'),
          },
        ]
      : []),
    ...(portalKann(entry, 'bookings')
      ? [
          {
            to: '/mein-bereich/belegung',
            label: t('Belegung'),
            tile: { title: t('Belegung'), text: t('Vereinsheim, Räume oder Material anfragen') },
          },
        ]
      : []),
    ...(portalKann(entry, 'helpers')
      ? [
          {
            to: '/mein-bereich/helferdienste',
            label: t('Helferdienste'),
            tile: {
              title: t('Helferdienste'),
              text: t('Für Dienste eintragen und eigene Dienste sehen'),
            },
          },
        ]
      : []),
    // Pinnwand: kurze Neuigkeiten statt Messenger-Gruppe (Lückenliste 20.11., A3)
    ...(portalKann(entry, 'pinboard')
      ? [
          {
            to: '/mein-bereich/pinnwand',
            label: t('Pinnwand'),
            tile: {
              title: t('Pinnwand'),
              text: entry.pinboard_new
                ? tn('{n} neuer Beitrag', '{n} neue Beiträge', entry.pinboard_new)
                : t('Kurze Neuigkeiten aus dem Verein'),
            },
          },
        ]
      : []),
    // Training: Anwesenheit, Einchecken, Schießbuch (Lückenliste 20.11., B1)
    ...(portalKann(entry, 'training')
      ? [
          {
            to: '/mein-bereich/training',
            label: t('Training'),
            tile: {
              title: portalKann(entry, 'shooting_log')
                ? t('Training und Schießbuch')
                : t('Training'),
              text: entry.training_checkin
                ? t('Einchecken ist offen')
                : portalKann(entry, 'shooting_log')
                  ? t('Anwesenheit und Schießnachweis')
                  : t('Deine Anwesenheit bei Übungsabenden'),
            },
          },
        ]
      : []),
    ...(portalKann(entry, 'surveys')
      ? [
          {
            to: '/mein-bereich/umfragen',
            label: t('Umfragen'),
            tile: {
              title: t('Umfragen'),
              text: entry.surveys_open
                ? t('{n} offen, jetzt antworten', { n: entry.surveys_open })
                : t('Termine finden, Essen wählen, Meinungen sagen'),
            },
          },
        ]
      : []),
    // Sammelbestellungen: Vereinskleidung, Festschrift, Größenabfragen (Lückenliste 20.11., B4)
    ...(portalKann(entry, 'orders')
      ? [
          {
            to: '/mein-bereich/bestellungen',
            label: t('Bestellungen'),
            tile: {
              title: t('Bestellungen'),
              text: entry.orders_open
                ? tn('{n} offen, jetzt bestellen', '{n} offen, jetzt bestellen', entry.orders_open)
                : t('Vereinskleidung und mehr gemeinsam bestellen'),
            },
          },
        ]
      : []),
    // Mannschaften: Kader und Trainingszeiten, Trainer pflegen den Kader
    ...(portalKann(entry, 'teams')
      ? [
          {
            to: '/mein-bereich/mannschaften',
            label: t('Mannschaften'),
            tile: {
              title: t('Mannschaften'),
              text: entry.teams_open
                ? tn(
                    '{n} Spiel wartet auf deine Zusage',
                    '{n} Spiele warten auf deine Zusage',
                    entry.teams_open,
                  )
                : t('Spiele, Kader und Trainingszeiten deiner Mannschaften'),
            },
          },
        ]
      : []),
    // Verzehrkonto: offener Betrag aus der Strichliste
    ...(portalKann(entry, 'tabs')
      ? [
          {
            to: '/mein-bereich/verzehrkonto',
            label: t('Verzehrkonto'),
            tile: {
              title: t('Verzehrkonto'),
              text:
                entry.tabs_balance && Number(entry.tabs_balance) > 0
                  ? t('Offen: {sum}', { sum: formatEuro(Number(entry.tabs_balance)) })
                  : t('Striche aus dem Vereinsheim und von Festen'),
            },
          },
        ]
      : []),
    ...(portalKann(entry, 'expenses')
      ? [
          {
            to: '/mein-bereich/auslagen',
            label: t('Auslagen'),
            tile: {
              title: t('Auslagen'),
              text: entry.expenses_questions
                ? t('Rückfrage der Kasse ({n}), jetzt antworten', { n: entry.expenses_questions })
                : t('Selbst Bezahltes mit Foto des Belegs erstattet bekommen'),
            },
          },
        ]
      : []),
    ...(portalKann(entry, 'fee_proofs')
      ? [
          {
            to: '/mein-bereich/beitragsnachweise',
            label: t('Beitragsnachweise'),
            tile: {
              title: t('Beitragsnachweise'),
              text: entry.fee_proofs_due
                ? t('Nachweis für den ermäßigten Beitrag fehlt, jetzt einreichen')
                : t('Nachweis für den ermäßigten Beitrag einreichen'),
            },
          },
        ]
      : []),
    ...(portalKann(entry, 'meetings')
      ? [
          {
            to: '/mein-bereich/versammlungen',
            label: t('Versammlungen'),
            tile: {
              title: t('Versammlungen'),
              text: t('Einladungen mit Tagesordnung und Protokolle'),
            },
          },
        ]
      : []),
    // Meldungen und Ergebnisse auf einer Seite (Menüprüfung 2, N-09)
    ...(portalKann(entry, 'entries') || portalKann(entry, 'results')
      ? [
          {
            to: '/mein-bereich/wettbewerbe',
            label: t('Wettbewerbe'),
            tile: {
              title: t('Meine Wettbewerbe'),
              text: t('Meldungen, Plätze, Werte und Titel'),
            },
          },
        ]
      : []),
    ...(entry.musician
      ? [
          {
            to: '/mein-bereich/musik',
            label: t('Musik'),
            tile: { title: t('Meine Musik'), text: t('Auftritte, Proben und Verfügbarkeit') },
          },
        ]
      : []),
    ...(entry.company
      ? [
          {
            to: '/mein-bereich/firma',
            label: t('Mitarbeiter'),
            tile: {
              title: t('Mitarbeiter'),
              text: t('Mitarbeiter melden, für die die Firma zahlt'),
            },
          },
        ]
      : []),
    {
      to: '/mein-bereich/rechnungen',
      label: t('Rechnungen'),
      tile: { title: t('Rechnungen'), text: t('Beiträge, offene Beträge und Lastschrift') },
      account: t('Meine Rechnungen'),
    },
    ...(portalKann(entry, 'circulars')
      ? [
          {
            to: '/mein-bereich/rundschreiben',
            label: t('Mitteilungen'),
            tile: { title: t('Mitteilungen'), text: t('Mitteilungen des Vereins lesen') },
          },
        ]
      : []),
    {
      to: '/mein-bereich/daten',
      label: t('Meine Daten'),
      tile: {
        title: t('Meine Daten'),
        text: t('Anschrift und Kontakt ansehen, Änderungen melden'),
      },
    },
  ]
}

/** Unterpunkte von „Mein Bereich“ in der Seitenleiste */
export function portalNav(entry: PortalEntry | null): { to: string; label: string }[] {
  return portalSections(entry).flatMap((s) => (s.label ? [{ to: s.to, label: s.label }] : []))
}
