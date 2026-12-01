// Unterpunkte von Musik in der Seitenleiste, mit echten Pfaden (Menüprüfung M-08).
// Instrumente und Uniformen stehen unter Material, Sammelauszahlungen unter Finanzen,
// Erinnerungen unter Aufgaben (Menüprüfung 2, N-05).
import type { OrgSummary } from '../../api/orgs.ts'
import { t } from '../../i18n/index.ts'
import { PERM } from '../../api/orgs.ts'

/** Notenarchiv als eigener Menüpunkt „Noten“: nur, wenn es den Menüpunkt Musik nicht gibt. */
export function scoresOwnEntry(org: OrgSummary | null) {
  if (!org || (org.type !== 'club' && org.type !== 'federation')) return false
  const music = org.modules.includes('music') && org.permissions.includes(PERM.musicView)
  return !music && org.modules.includes('scores') && org.permissions.includes(PERM.scoresView)
}

export function musicSections(org: OrgSummary | null) {
  if (!org) return []
  const has = (module: string, ...perms: string[]) =>
    org.modules.includes(module) && perms.every((p) => org.permissions.includes(p))
  const performances = t('Auftritte')
  const musicians = t('Musiker')
  const scores = t('Noten')
  const setup = t('Einrichtung')
  return [
    { to: '/musik/uebersicht', label: t('Übersicht'), section: performances },
    { to: '/musik', label: t('Auftritte'), section: performances },
    { to: '/musik/verfuegbarkeit', label: t('Verfügbarkeiten'), section: performances },
    { to: '/musik/musiker', label: t('Musiker'), section: musicians },
    { to: '/musik/proben', label: t('Proben und Notenausgabe'), section: musicians },
    ...(has('scores', 'scores.view')
      ? [{ to: '/musik/noten', label: t('Notenbestand'), section: scores }]
      : []),
    { to: '/musik/instrumente', label: t('Instrumente'), section: setup },
    { to: '/musik/vorlagen', label: t('Besetzungsvorlagen'), section: setup },
    { to: '/musik/uniformen', label: t('Uniformen und Auftrittsarten'), section: setup },
  ]
}
