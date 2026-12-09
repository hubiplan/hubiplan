// Unterpunkte von Musik in der Seitenleiste, mit echten Pfaden (Menüprüfung M-08).
// Instrumente und Uniformen stehen unter Material, Sammelauszahlungen unter Finanzen,
// Erinnerungen unter Aufgaben (Menüprüfung 2, N-05).
import type { OrgSummary } from '../../api/orgs.ts'
import { t } from '../../i18n/index.ts'
import { PERM } from '../../api/orgs.ts'

const musicView = (org: OrgSummary) => org.permissions.includes(PERM.musicView)

/** Modul Musik (Musiker, Proben, Notenausgabe) mit Leserecht. */
export function musicOn(org: OrgSummary | null | undefined): boolean {
  return !!org && org.modules.includes('music') && musicView(org)
}

/** Modul Auftritte (Anfrage, Vertrag, Besetzung, Abrechnung) mit Leserecht. */
export function performancesOn(org: OrgSummary | null | undefined): boolean {
  return !!org && org.modules.includes('performances') && musicView(org)
}

/** Musik oder Auftritte: Mitwirkende, Abwesenheiten und Besetzungsvorlagen gehören beiden. */
export function musicOrPerformancesOn(org: OrgSummary | null | undefined): boolean {
  return musicOn(org) || performancesOn(org)
}

/** Notenarchiv als eigener Menüpunkt „Noten“: nur, wenn es den Menüpunkt Musik nicht gibt. */
export function scoresOwnEntry(org: OrgSummary | null) {
  if (!org || (org.type !== 'club' && org.type !== 'federation')) return false
  return (
    !musicOn(org) && org.modules.includes('scores') && org.permissions.includes(PERM.scoresView)
  )
}

export function musicSections(org: OrgSummary | null) {
  if (!org) return []
  const has = (module: string, ...perms: string[]) =>
    org.modules.includes(module) && perms.every((p) => org.permissions.includes(p))
  // Auftritte und Musik sind eigene Module (Prüfung der Modularisierung 08.12.2026, F4)
  const music = musicOn(org)
  const shows = performancesOn(org)
  const performances = t('Auftritte')
  const musicians = music ? t('Musiker') : t('Mitwirkende')
  const scores = t('Noten')
  const setup = t('Einrichtung')
  return [
    ...(shows
      ? [
          { to: '/musik/uebersicht', label: t('Übersicht'), section: performances },
          { to: '/musik', label: t('Auftritte'), section: performances },
          { to: '/musik/verfuegbarkeit', label: t('Verfügbarkeiten'), section: performances },
        ]
      : []),
    { to: '/musik/musiker', label: musicians, section: musicians },
    ...(music
      ? [{ to: '/musik/proben', label: t('Proben und Notenausgabe'), section: musicians }]
      : []),
    ...(music && has('scores', 'scores.view')
      ? [{ to: '/musik/noten', label: t('Notenbestand'), section: scores }]
      : []),
    // Die Instrumentenliste prüft auch Besetzungen von Auftritten
    { to: '/musik/instrumente', label: t('Instrumente'), section: setup },
    { to: '/musik/vorlagen', label: t('Besetzungsvorlagen'), section: setup },
    ...(shows
      ? [{ to: '/musik/uniformen', label: t('Uniformen und Auftrittsarten'), section: setup }]
      : []),
  ]
}
