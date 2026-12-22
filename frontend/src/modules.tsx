// Module der linken Navigation. Welche erscheinen, hängt von der aktiven
// Organisation ab: freigeschaltete Module und Berechtigungen der Rolle.
import type { ReactNode } from 'react'
import { deptModuleOn } from './api/portal.ts'
import { PERM } from './api/orgs.ts'
import type { OrgSummary } from './api/orgs.ts'
import type { DeptSummary, PortalEntry } from './api/portal.ts'
import { financeAccess, financeSections } from './pages/finance/access.ts'
import { memberSections, membersVisible } from './pages/members/access.ts'
import { websiteSections } from './pages/website/sections.ts'
import { circularsVisible } from './pages/circulars/access.ts'
import { portalNav } from './pages/portal/sections.ts'
import { eventAccess, eventSections } from './pages/events/sections.ts'
import { departmentSections } from './pages/department/sections.ts'
import {
  musicOn,
  musicOrPerformancesOn,
  musicSections,
  scoresOwnEntry,
} from './pages/music/access.ts'
import { hasUnitsPage } from './pages/settings/units.ts'
import { settingsItems } from './pages/settings/items.ts'
import { partnerAccess } from './pages/partners/access.ts'
import { t } from './i18n/index.ts'
import type { SubNavItem } from './components/subnav.ts'

export interface Workspace {
  dept: DeptSummary | null
  portal: PortalEntry | null
  /** „Meine Leitung“ zeigen: Konto leitet etwas oder ist beschäftigt */
  leading?: boolean
}

export type AreaId =
  | 'start'
  | 'mitglieder'
  | 'untereinheiten'
  | 'planung'
  | 'uebungsbetrieb'
  | 'ausstattung'
  | 'sparten'
  | 'vereinsleben'
  | 'kommunikation'
  | 'webseite'
  | 'finanzen'
  | 'verein'

export interface AppModule {
  id: string
  /** Bereich der Bereichsleiste (Konzept Web-Oberfläche, Bereiche siehe AREAS) */
  area: AreaId
  label: string
  /** Ein kurzer Satzteil, was man dort tut (Bereichsübersicht) */
  text?: string
  /** Bezeichnung je Einheit, z. B. „Züge“ statt „Untereinheiten“ */
  labelFor?: (org: OrgSummary | null, ws?: Workspace) => string
  path: string
  /** Weitere Pfade, unter denen der Menüpunkt als aktiv gilt */
  also?: string[]
  /** Ziel des Menüpunkts, wenn es nicht immer path ist */
  linkFor?: (org: OrgSummary | null, ws: Workspace) => string
  icon: ReactNode
  visible: (org: OrgSummary | null, ws: Workspace) => boolean
  /** Unterpunkte, in der Seitenleiste unter dem aktiven Modul */
  children?: (org: OrgSummary | null, ws?: Workspace) => SubNavItem[]
  /**
   * Unterpunkte stehen direkt im Bereichsmenü, ohne den Menüpunkt selbst (wie bei einem
   * Menüpunkt, der so heißt wie sein Bereich)
   */
  flat?: boolean
  /**
   * Steht dieser Menüpunkt im selben Bereich wie der genannte, erscheint er als dessen
   * Unterpunkt (mit dieser Zwischenüberschrift) statt als eigener Eintrag
   */
  nestUnder?: { id: string; section: string }
}

const NO_WS: Workspace = { dept: null, portal: null }

function partnersVisible(org: OrgSummary | null): boolean {
  return (
    !!org &&
    (org.type === 'club' || org.type === 'federation' || org.type === 'unit') &&
    partnerAccess(org.permissions).view
  )
}

function competitionsVisible(org: OrgSummary | null): boolean {
  return (
    !!org &&
    (org.type === 'club' || org.type === 'federation') &&
    org.modules.includes('competitions') &&
    [PERM.competitionsView, PERM.resultsView, PERM.competitionsEdit, PERM.resultsEdit].some((p) =>
      org.permissions.includes(p),
    )
  )
}

function entriesVisible(org: OrgSummary | null): boolean {
  return (
    !!org &&
    (org.type === 'club' || org.type === 'federation') &&
    org.modules.includes('entries') &&
    [PERM.entriesView, PERM.callsView, PERM.entriesEdit, PERM.callsEdit].some((p) =>
      org.permissions.includes(p),
    )
  )
}

/** Welche Teile von Material & Räume die Person sieht (Organisation oder Abteilung). */
function stockAccess(org: OrgSummary | null, ws: Workspace) {
  const perms = org ? org.permissions : (ws.dept?.permissions ?? [])
  const materialOn = org ? org.modules.includes('material') : deptModuleOn(ws.dept, 'material')
  const facilityOn = org
    ? org.modules.includes('infrastructure')
    : deptModuleOn(ws.dept, 'infrastructure')
  const material = materialOn && perms.includes(PERM.materialView)
  const facility = facilityOn && perms.includes(PERM.infrastructureView)
  // Belegung ist ein eigenes Modul (module-neustruktur, M2a)
  const bookingsOn = org ? org.modules.includes('bookings') : deptModuleOn(ws.dept, 'bookings')
  const bookingsAllowed =
    bookingsOn && (org ? org.type === 'club' || org.type === 'federation' : !!ws.dept)
  const bookings =
    bookingsAllowed &&
    ((materialOn && (perms.includes(PERM.materialView) || perms.includes(PERM.bookingsView))) ||
      (facilityOn &&
        (perms.includes(PERM.infrastructureView) || perms.includes(PERM.bookingsView))))
  return { material, facility, bookings }
}

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
)

export interface AppArea {
  id: AreaId
  label: string
  icon: ReactNode
}

/**
 * Die Bereiche der Bereichsleiste, in fester Reihenfolge. Jeder Menüpunkt gehört zu
 * genau einem Bereich; das Bereichsmenü daneben zeigt nur die Punkte des gewählten Bereichs.
 */
export const AREAS: AppArea[] = [
  { id: 'start', label: t('Start'), icon: icon('M4 11 12 4l8 7M6 9.5V20h12V9.5M10 20v-5h4v5') },
  {
    id: 'mitglieder',
    label: t('Mitglieder'),
    icon: icon(
      'M9 4.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M15.5 5.2a3 3 0 1 1 1.2 5.6M17.5 14.2c2.4.5 4 2.6 4 5.8',
    ),
  },
  // Untereinheiten (je Verein z. B. „Züge“) als eigener Bereich direkt nach Mitglieder
  // (Ralf 22.11.); mit nur diesem Menüpunkt trägt der Bereich dessen Namen
  {
    id: 'untereinheiten',
    label: t('Untereinheiten'),
    icon: icon(
      'M12 3.5v5M12 8.5H6v4M12 8.5h6v4M3.5 12.5h5v4h-5zM9.5 12.5h5v4h-5zM15.5 12.5h5v4h-5zM9.5 17.5v3h5v-3',
    ),
  },
  {
    id: 'planung',
    label: t('Planung'),
    // Eigene Zeichen der Bereiche, verschieden von denen ihrer Menüpunkte (Ralf 22.11.)
    icon: icon(
      'M8 4.5H6v16h12v-16h-2M9 3h6v3H9zM8.5 11l1.5 1.5L12.5 10M14 11.5h2M8.5 16l1.5 1.5 2.5-2.5M14 16.5h2',
    ),
  },
  // Übungs- und Spielbetrieb, Ausstattung und Sparten nach dem Zielbild der Modulgruppen
  // (09.12.2026): Planung behält nur das Planen, Vereinsleben nur, was jeden Verein betrifft
  {
    id: 'uebungsbetrieb',
    label: t('Übungs- und Spielbetrieb'),
    icon: icon('M12 8.5V13l3 2M9.5 2.5h5M12 2.5v3M12 5.5a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15'),
  },
  {
    id: 'ausstattung',
    label: t('Ausstattung'),
    icon: icon('M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5zM3.5 7.5 12 12l8.5-4.5M12 12v9'),
  },
  {
    id: 'sparten',
    label: t('Sparten'),
    icon: icon('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'),
  },
  {
    id: 'vereinsleben',
    label: t('Vereinsleben'),
    icon: icon(
      'M4 20.5l4-11.5 7.5 7.5zM6 14.5l3.5 3.5M14 3.5v2.5M19 5l-2 2M20.5 10H18M11.5 8l1.5-1.5M16 12.5l1.5-1.5',
    ),
  },
  {
    id: 'kommunikation',
    label: t('Kommunikation'),
    icon: icon('M3.5 5h11v8h-6l-3.5 3v-3H3.5zM14.5 9h6v7.5h-1.5V19l-3-2.5h-5.5V13'),
  },
  // Die Webseite ist ein eigener Bereich, nicht unter Kommunikation versteckt (Ralf 22.11.)
  {
    id: 'webseite',
    label: t('Webseite'),
    icon: icon('M3 5h18v14H3zM3 9h18M6 7h.01M8.5 7h.01M7 13h6M7 16h10'),
  },
  { id: 'finanzen', label: t('Finanzen'), icon: icon('M3 6h18v12H3zM3 10h18M7 14.5h4') },
  // Bereich „Einstellungen“ statt „Verein“ (Issue #703): In einer Vereinsverwaltung gehört
  // alles zum Verein; der Bereich enthält nur Einstellungen, DSGVO und Plattform. Die Kennung
  // bleibt „verein“, damit gespeicherte Menüanordnungen und Links weiter passen.
  {
    id: 'verein',
    label: t('Einstellungen'),
    icon: icon(
      'M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1',
    ),
  },
]

export const modules: AppModule[] = [
  {
    id: 'start',
    area: 'start',
    label: t('Startseite'),
    text: t('Was ansteht: Aufgaben, Termine und Hinweise auf einen Blick'),
    path: '/',
    icon: icon('M4 11 12 4l8 7M6 9.5V20h12V9.5M10 20v-5h4v5M16 7.5V4.5h2.5v5.2'),
    visible: () => true,
  },
  // Persönlicher Bereich steht bei Start, nicht beim Verein (Menüprüfung M-20)
  {
    id: 'mein-bereich',
    area: 'start',
    label: t('Mein Bereich'),
    text: t('Ausweis, Rechnungen und deine eigenen Daten'),
    path: '/mein-bereich',
    icon: icon('M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8M4.5 21c.4-4 3.6-6.5 7.5-6.5s7.1 2.5 7.5 6.5'),
    visible: (_org, ws) => !!ws.portal,
    children: (_org, ws) => portalNav(ws?.portal ?? null),
  },
  {
    id: 'leitung',
    area: 'start',
    label: t('Meine Leitung'),
    text: t('Trainings, Kurse, Mannschaften und Dienste, die du leitest'),
    path: '/leitung',
    icon: icon(
      'M9 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6M3 20c.3-3.6 2.7-6 6-6s5.7 2.4 6 6M15.5 10l2 2 4-4.5',
    ),
    visible: (_org, ws) => !!ws.leading,
  },
  // Planung: Termine und was daran hängt (Menüprüfung 2, N-01)
  {
    id: 'termine',
    area: 'planung',
    label: t('Termine'),
    text: t('Kalender mit Rückmeldungen, Anmeldungen und Kalender-Abo'),
    path: '/termine',
    icon: icon('M4 6.5h16v13.5H4zM4 10.5h16M8.5 4v4M15.5 4v4M8 14h2M14 14h2M8 17h2'),
    visible: (org, ws) =>
      org
        ? (org.type === 'club' || org.type === 'federation') &&
          org.modules.includes('events') &&
          org.permissions.includes(PERM.eventsView)
        : !!(
            (deptModuleOn(ws.dept, 'events') && ws.dept.permissions.includes(PERM.eventsView)) ||
            ws.portal?.events_enabled
          ),
    // Kalender und Einrichtung im Menü wie bei den anderen Modulen (Ralf 22.11.)
    children: (org, ws) => {
      const items = eventSections(eventAccess(org, ws?.dept ?? null, ws?.portal ?? null))
      return items.length > 1 ? items : []
    },
  },
  {
    id: 'versammlungen',
    area: 'planung',
    label: t('Versammlungen'),
    text: t('Einladen, Tagesordnung, Beschlüsse und Protokoll'),
    path: '/versammlungen',
    icon: icon('M4 20h16M6 20v-6h12v6M9 14V9.5M15 14V9.5M12 4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5'),
    visible: (org, ws) =>
      org
        ? (org.type === 'club' || org.type === 'federation') &&
          org.modules.includes('meetings') &&
          org.permissions.includes(PERM.meetingsView)
        : !!(deptModuleOn(ws.dept, 'meetings') && ws.dept.permissions.includes(PERM.meetingsView)),
  },
  // Training und Anwesenheit, mit Schießsport auch Schießbuch (Lückenliste 20.11., B1)
  {
    id: 'training',
    area: 'uebungsbetrieb',
    label: t('Training'),
    text: t('Übungsabende, Anwesenheit und Auswertung'),
    path: '/training',
    icon: icon('M4 20h16M6 20V9l6-5 6 5v11M10 20v-5h4v5M9.5 11.5l1.5 1.5 3-3'),
    visible: (org, ws) =>
      org
        ? org.type === 'club' &&
          org.modules.includes('training') &&
          (org.permissions.includes(PERM.trainingView) ||
            org.permissions.includes(PERM.trainingEdit))
        : !!(
            deptModuleOn(ws.dept, 'training') &&
            (ws.dept.permissions.includes(PERM.trainingView) ||
              ws.dept.permissions.includes(PERM.trainingEdit))
          ),
  },
  // Mannschaften mit Kader je Saison (Konzept Mannschaften und Spielbetrieb)
  {
    id: 'mannschaften',
    area: 'uebungsbetrieb',
    label: t('Mannschaften'),
    text: t('Mannschaften je Saison mit Kader, Trainern und Trainingszeiten'),
    path: '/mannschaften',
    icon: icon(
      'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 15.5c.6-.3 1.3-.5 2-.5 3 0 6 2 6 5',
    ),
    visible: (org) =>
      !!org &&
      org.type === 'club' &&
      org.modules.includes('teams') &&
      (org.permissions.includes(PERM.teamsView) || org.permissions.includes(PERM.teamsEdit)),
  },
  {
    id: 'helferdienste',
    area: 'planung',
    label: t('Helferdienste'),
    text: t('Dienstpläne aufstellen und Helfer einteilen'),
    path: '/helferdienste',
    icon: icon(
      'M8 7a3 3 0 1 0 0-.01M16 7a3 3 0 1 0 0-.01M3 20v-2a5 5 0 0 1 10 0v2M11 20v-2a5 5 0 0 1 10 0v2',
    ),
    visible: (org, ws) =>
      org
        ? (org.type === 'club' || org.type === 'federation') &&
          org.modules.includes('helpers') &&
          org.permissions.includes(PERM.helpersView)
        : !!(deptModuleOn(ws.dept, 'helpers') && ws.dept.permissions.includes(PERM.helpersView)),
  },
  {
    id: 'aufgaben',
    area: 'planung',
    label: t('Aufgaben'),
    text: t('Aufgaben verteilen, verfolgen und erinnern'),
    path: '/aufgaben',
    icon: icon('M4 5h16v15H4zM8 12l3 3 5-7'),
    visible: (org, ws) =>
      !!(
        org?.permissions.includes(PERM.todosView) || ws.dept?.permissions.includes(PERM.todosView)
      ),
  },
  {
    id: 'fristenkalender',
    area: 'planung',
    label: t('Fristenkalender'),
    text: t('Pflichten und Fristen des Vereins im Blick behalten'),
    path: '/fristenkalender',
    icon: icon('M4 6.5h16v13.5H4zM4 10.5h16M8.5 4v4M15.5 4v4M12 13v3.5M12 18.4v.1'),
    visible: (org) =>
      !!org &&
      (org.type === 'club' || org.type === 'federation') &&
      org.modules.includes('obligations') &&
      org.permissions.includes(PERM.obligationsView),
  },
  {
    // Belegung ist Planung: wer wann welchen Raum oder welches Material hat (Web-Oberfläche W9)
    id: 'belegung',
    area: 'ausstattung',
    label: t('Belegung'),
    text: t('Räume und Material buchen und Belegung planen'),
    path: '/belegung',
    icon: icon('M4 5h16v15H4zM4 9h16M9 9v11M14 9v11M4 14.5h16'),
    visible: (org, ws) => stockAccess(org, ws).bookings,
  },
  {
    id: 'mitglieder',
    area: 'mitglieder',
    label: t('Mitglieder'),
    text: t('Mitgliederliste, Anträge, Ämter, Ehrungen und Auswertungen'),
    path: '/mitglieder',
    icon: icon(
      'M9 4.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M15.5 5.2a3 3 0 1 1 1.2 5.6M17.5 14.2c2.4.5 4 2.6 4 5.8',
    ),
    visible: membersVisible,
    children: memberSections,
  },
  {
    // Untereinheiten (z. B. Züge), benannt nach der Bezeichnung der Einheit
    id: 'untereinheiten',
    // Eigener Bereich direkt nach Mitglieder (Ralf 22.11.)
    area: 'untereinheiten',
    label: t('Untereinheiten'),
    text: t('Gliederung des Vereins mit Leitung und Mitgliedern'),
    labelFor: (org) =>
      org?.department_terms?.pl || org?.department_label_plural || t('Untereinheiten'),
    path: '/untereinheiten',
    icon: icon(
      'M12 3.5v5M12 8.5H6v4M12 8.5h6v4M3.5 12.5h5v4h-5zM9.5 12.5h5v4h-5zM15.5 12.5h5v4h-5zM9.5 17.5v3h5v-3',
    ),
    visible: (org) => !!org && hasUnitsPage(org, (perm) => org.permissions.includes(perm)),
  },
  {
    id: 'abteilung',
    area: 'mitglieder',
    label: t('Abteilung'),
    text: t('Mitglieder und Angaben deiner Untereinheit'),
    path: '/abteilung',
    icon: icon(
      'M12 6.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M5 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4M19 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4M7 20c0-2.8 2.2-5 5-5s5 2.2 5 5M2 19c0-2 1.3-3.5 3-3.8M22 19c0-2-1.3-3.5-3-3.8',
    ),
    visible: (_org, ws) => !!ws.dept,
    children: (_org, ws) => {
      const items = departmentSections(ws?.dept ?? null)
      return items.length > 1 ? items : []
    },
  },
  // Vereinsleben: was der Verein tut (Wettbewerbe mit Meldungen, Musik, Chronik), getrennt
  // von Mitgliedern und Gliederung (Menüprüfung 3)
  {
    id: 'wettbewerbe',
    area: 'vereinsleben',
    label: t('Wettbewerbe'),
    text: t('Wettbewerbe, Ergebnisse, Pokale, Titel und Urkunden'),
    path: '/wettbewerbe',
    icon: icon(
      'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4v3h-4z',
    ),
    // Meldungen stehen als Unterpunkt hier, solange es den Menüpunkt Wettbewerbe gibt (VW-33)
    also: ['/meldungen'],
    visible: competitionsVisible,
    children: (org) => [
      { to: '/wettbewerbe', label: t('Wettbewerbe') },
      { to: '/wettbewerbe/statistik', label: t('Statistik') },
      { to: '/wettbewerbe/reihen', label: t('Reihen') },
      { to: '/wettbewerbe/pokale', label: t('Wanderpokale') },
      { to: '/wettbewerbe/titel', label: t('Titel und Sieger') },
      { to: '/wettbewerbe/urkunden', label: t('Urkundenvorlagen') },
      ...(entriesVisible(org) ? [{ to: '/meldungen', label: t('Meldungen') }] : []),
      // Modul-Einstellungen heißen überall „Einrichtung“ und stehen zuletzt (docs/begriffe.md)
      { to: '/wettbewerbe/einrichtung', label: t('Einrichtung') },
    ],
  },
  {
    id: 'meldungen',
    area: 'vereinsleben',
    label: t('Meldungen'),
    text: t('Teilnehmer zu Ausschreibungen melden'),
    path: '/meldungen',
    icon: icon('M5 4h10l4 4v12H5zM15 4v4h4M8.5 12.5l2 2 4-4.5M8.5 17.5h7'),
    // Eigener Menüpunkt nur ohne Wettbewerbe; sonst Unterpunkt dort (VW-33)
    visible: (org) => entriesVisible(org) && !competitionsVisible(org),
  },
  {
    id: 'musik',
    area: 'sparten',
    label: t('Musik'),
    // Ohne Musik heißt der Menüpunkt „Auftritte“ (Tanzgarde, Theatergruppe; F4)
    labelFor: (org) => (musicOn(org) ? t('Musik') : t('Auftritte')),
    text: t('Auftritte, Besetzung, Proben und Verfügbarkeiten'),
    path: '/musik',
    icon: icon('M9 18V5l11-2v13M9 8l11-2M9 18a3 3 0 1 1-3-3M20 16a3 3 0 1 1-3-3'),
    visible: (org) => musicOrPerformancesOn(org),
    children: musicSections,
  },
  {
    id: 'noten',
    area: 'sparten',
    label: t('Noten'),
    text: t('Notenarchiv mit Stücken, Stimmen und Unterlagen'),
    path: '/noten',
    // Notenblatt, damit sich Noten von Musik unterscheiden (Menüprüfung 2, N-13)
    icon: icon('M6 3h9l3 3v15H6zM15 3v3h3M11 17v-7l4-1M11 17a2 2 0 1 1-2-2'),
    visible: (org) => scoresOwnEntry(org),
  },
  {
    id: 'chronik',
    area: 'vereinsleben',
    label: t('Chronik'),
    text: t('Geschichte des Vereins festhalten und zeigen'),
    path: '/chronik',
    icon: icon('M4 5h11a3 3 0 0 1 3 3v12H7a3 3 0 0 1-3-3zM18 8h2v12M8 9h6M8 13h6'),
    visible: (org) =>
      !!org &&
      (org.type === 'club' || org.type === 'federation') &&
      org.modules.includes('chronicle') &&
      org.permissions.includes(PERM.chronicleView),
  },
  {
    id: 'rundschreiben',
    area: 'kommunikation',
    label: t('Rundschreiben'),
    text: t('E-Mails und Briefe an Mitglieder und Gruppen'),
    path: '/rundschreiben',
    icon: icon('M3 6h18v12H3zM3 6l9 7 9-7'),
    visible: (org, ws) => circularsVisible(org, ws.dept),
  },
  // Umfragen und Meinungsbilder fragen die Mitglieder: Austausch, keine Planung (Menüprüfung 3)
  {
    id: 'umfragen',
    area: 'kommunikation',
    label: t('Umfragen'),
    text: t('Termine finden, Meinungen einholen, abstimmen lassen'),
    path: '/umfragen',
    icon: icon('M5 4h14v16H5zM8.5 8.5h7M8.5 12h7M8.5 15.5h4'),
    visible: (org, ws) =>
      org
        ? org.type === 'club' &&
          org.modules.includes('surveys') &&
          org.permissions.includes(PERM.surveysView)
        : !!(deptModuleOn(ws.dept, 'surveys') && ws.dept.permissions.includes(PERM.surveysView)),
  },
  // Pinnwand: kurze Neuigkeiten an die Mitglieder (Lückenliste 20.11., A3)
  {
    id: 'pinnwand',
    area: 'kommunikation',
    label: t('Pinnwand'),
    text: t('Kurze Neuigkeiten für die Mitglieder'),
    path: '/pinnwand',
    icon: icon('M4 4h16v13H4zM8 21l4-4 4 4M8 8.5h8M8 12h5'),
    visible: (org, ws) =>
      org
        ? org.type === 'club' &&
          org.modules.includes('pinboard') &&
          (org.permissions.includes(PERM.pinboardView) ||
            org.permissions.includes(PERM.pinboardEdit))
        : !!(
            deptModuleOn(ws.dept, 'pinboard') &&
            (ws.dept.permissions.includes(PERM.pinboardView) ||
              ws.dept.permissions.includes(PERM.pinboardEdit))
          ),
  },
  {
    id: 'dokumente',
    area: 'kommunikation',
    label: t('Dokumente'),
    text: t('Ablage mit Ordnern und Freigaben'),
    path: '/dokumente',
    icon: icon('M6 3h8.5L19 7.5V21H6zM14.5 3v4.5H19M9 12h7M9 15.5h7M9 19h4'),
    visible: (org, ws) =>
      org
        ? (org.type === 'club' || org.type === 'federation') &&
          org.permissions.includes(PERM.docsView)
        : !!(
            ws.dept?.permissions.includes(PERM.docsView) ||
            (ws.portal && ws.portal.docs_enabled !== false)
          ),
  },
  {
    id: 'webseite',
    area: 'webseite',
    label: t('Webseite'),
    text: t('Inhalte, Gestaltung und Betrieb der Vereinswebseite'),
    path: '/webseite',
    icon: icon('M3 5h18v14H3zM3 9h18M6 7h.01M8.5 7h.01M7 13h6M7 16h10'),
    visible: (org) =>
      !!org &&
      (org.type === 'club' || org.type === 'federation' || org.type === 'unit') &&
      org.modules.includes('website') &&
      [PERM.webcontentView, PERM.websiteView, PERM.websiteEdit, PERM.webcontentEdit].some((p) =>
        org.permissions.includes(p),
      ),
    children: websiteSections,
  },
  // Untereinheit: Auslagen sachlich bestätigen; im Verein unter Finanzen › Auslagen
  {
    id: 'auslagen',
    area: 'finanzen',
    label: t('Auslagen'),
    text: t('Auslagen der Untereinheit sachlich bestätigen'),
    path: '/auslagen',
    icon: icon('M4 4h12l4 4v12H4zM8 12h8M8 16h5M12 6v4'),
    visible: (org, ws) =>
      !org &&
      !!(deptModuleOn(ws.dept, 'expenses') && ws.dept.permissions.includes(PERM.expensesView)),
  },
  {
    id: 'finanzen',
    area: 'finanzen',
    label: t('Finanzen'),
    text: t('Beiträge, Rechnungen, Zahlungen, Kasse und Abschluss'),
    path: '/finanzen',
    icon: icon('M3 6h18v12H3zM3 10h18M7 14.5h4'),
    visible: (org) => financeSections(financeAccess(org)).length > 0,
    children: (org) => financeSections(financeAccess(org)),
  },
  // Geschäftspartner (konzepte/geschaeftspartner.md): eigener Menüpunkt, ohne Modul (GP-2).
  // Außenkontakte von Kasse und Rechnungen: im Bereich Finanzen, direkt nach Finanzen
  {
    id: 'geschaeftspartner',
    area: 'finanzen',
    label: t('Geschäftspartner'),
    text: t('Lieferanten, Kunden, Sponsoren und Behörden'),
    path: '/geschaeftspartner',
    icon: icon('M3 8h18v12H3zM8 8V5h8v3M3 13h18M11 12h2v3h-2z'),
    visible: (org) => partnersVisible(org),
  },
  // Datenschutz-Werkzeuge (Lückenliste 20.11.2026, B5): Pflicht jedes Vereins, kein Modul
  {
    id: 'dsgvo',
    area: 'verein',
    label: t('DSGVO'),
    // Unterpunkt der Einstellungen unter „Recht“ (Ralf 23.11.)
    nestUnder: { id: 'einstellungen', section: t('Recht') },
    text: t('Verzeichnis, Auftragsverarbeiter und Datenpannen'),
    path: '/dsgvo',
    icon: icon('M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6zM9.5 12l2 2 3.5-4'),
    visible: (org) =>
      !!org &&
      (org.type === 'club' || org.type === 'federation') &&
      org.permissions.includes(PERM.privacyView),
  },
  {
    // Material sowie Räume und Anlagen: ein Menüpunkt (Menüprüfung M-02), in Planung neben der
    // Belegung (Issue #703)
    id: 'material',
    area: 'ausstattung',
    label: t('Material & Räume'),
    text: t('Bestand, Ausgabe, Räume und Anlagen'),
    labelFor: (org, ws) => {
      const s = stockAccess(org, ws ?? NO_WS)
      if (s.material && s.facility) return t('Material & Räume')
      return s.material ? t('Material') : t('Räume und Anlagen')
    },
    path: '/material',
    also: ['/infrastruktur'],
    linkFor: (org, ws) => {
      const s = stockAccess(org, ws)
      return s.material ? '/material' : '/infrastruktur'
    },
    icon: icon('M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10'),
    visible: (org, ws) => {
      const s = stockAccess(org, ws)
      return s.material || s.facility
    },
    children: (org, ws) => {
      const s = stockAccess(org, ws ?? NO_WS)
      const items = [
        ...(s.material ? [{ to: '/material', label: t('Material') }] : []),
        // Musikausstattung als Ansicht des Materials (Menüprüfung 2, N-05)
        ...(s.material && org?.modules.includes('music') && org.permissions.includes(PERM.musicView)
          ? [{ to: '/material/musik', label: t('Instrumente und Uniformen') }]
          : []),
        ...(s.facility ? [{ to: '/infrastruktur', label: t('Räume und Anlagen') }] : []),
      ]
      return items.length > 1 ? items : []
    },
  },
  // Sammelbestellungen: Vereinskleidung, Festschrift, Größenabfragen (Lückenliste 20.11., B4)
  {
    id: 'bestellungen',
    area: 'vereinsleben',
    label: t('Bestellungen'),
    text: t('Sammelbestellungen für Kleidung und mehr'),
    path: '/bestellungen',
    icon: icon('M6 7h12l-1 13H7zM9 7a3 3 0 0 1 6 0'),
    visible: (org) =>
      !!org &&
      org.type === 'club' &&
      org.modules.includes('orders') &&
      (org.permissions.includes(PERM.ordersView) || org.permissions.includes(PERM.ordersEdit)),
  },
  // Verzehrkonto: Strichliste im Vereinsheim und auf Festen (Lückenliste 06.12., Nr. 10)
  {
    id: 'verzehrkonto',
    area: 'vereinsleben',
    label: t('Verzehrkonto'),
    text: t('Strichliste für Getränke und Speisen, abgerechnet per Rechnung'),
    path: '/verzehrkonto',
    icon: icon('M7 3h10l-1 18H8zM7 8h10M10 12v5M14 12v5'),
    visible: (org) =>
      !!org &&
      org.type === 'club' &&
      org.modules.includes('tabs') &&
      (org.permissions.includes(PERM.tabsView) || org.permissions.includes(PERM.tabsEdit)),
  },
  {
    id: 'einstellungen',
    area: 'verein',
    label: t('Einstellungen'),
    text: t('Stammdaten, Erscheinungsbild, Rollen und Module'),
    path: '/einstellungen',
    // Die Unterpunkte stehen direkt im Bereichsmenü, nicht unter „Einstellungen ›
    // Einstellungen“ (Ralf 23.11., Issue #703)
    flat: true,
    linkFor: (org) => (org ? (settingsItems(org)[0]?.to ?? '/einstellungen') : '/einstellungen'),
    children: (org) =>
      org ? settingsItems(org).map((i) => ({ to: i.to, label: i.label, section: i.section })) : [],
    icon: icon(
      'M4 7h8M16 7h4M4 17h4M12 17h8M14 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4M10 15a2 2 0 1 1 0 4 2 2 0 0 1 0-4',
    ),
    // Ohne einen lesbaren Unterpunkt kein Menüpunkt (UX-Audit 08.11., W-01)
    visible: (org) =>
      !!org &&
      (org.type !== 'unit' || org.permissions.includes(PERM.rolesEdit)) &&
      settingsItems(org).length > 0,
  },
  {
    id: 'plattform',
    area: 'verein',
    label: t('Plattform'),
    text: t('Organisationen, Betrieb und Version der Instanz'),
    path: '/plattform',
    icon: icon('M3 21h18M5 21V8l7-5 7 5v13M10 21v-5h4v5M9 11h.01M15 11h.01'),
    visible: (org) => !!org && org.permissions.includes(PERM.platformEdit),
  },
]

/** Nie in der unteren Leiste: selten gebraucht und im Menü unter „Mehr“ gut zu finden. */
const BOTTOM_NAV_NEVER = new Set(['einstellungen', 'plattform'])

/**
 * Untere Leiste auf dem Handy (UX-Audit 16.11., VW-32): Start und zwei Bereiche, zuerst nach
 * dem Schwerpunkt der Rolle (Kasse: Finanzen, Schriftführung: Versammlungen), dann Termine,
 * Mitglieder und Mein Bereich, danach der Reihe nach, was die Rolle sonst sehen darf. So hat
 * jede Rolle drei Bereiche plus „Mehr“.
 */
export function bottomNavIds(visibleIds: string[], focus: string[] | undefined): string[] {
  const preferred = [
    ...(focus?.includes('finance') ? ['finanzen'] : []),
    ...(focus?.includes('minutes') ? ['versammlungen'] : []),
    'termine',
    'mitglieder',
    'mein-bereich',
  ]
  const rest = visibleIds.filter((id) => id !== 'start' && !BOTTOM_NAV_NEVER.has(id))
  const ordered = ['start', ...preferred.filter((id) => rest.includes(id)), ...rest]
  return [...new Set(ordered)].filter((id) => id === 'start' || visibleIds.includes(id)).slice(0, 3)
}
