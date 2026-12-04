// Kopf-Galerie (Konzept webseite-individueller W6 b): sechs Aufbauten des Kopfs als Skizzen.
// Jeder setzt nur vorhandene Regler; die Einzelregler bleiben unter „Weitere Einstellungen“.
import type { StyleValues } from '../../api/website.ts'
import { t } from '../../i18n/index.ts'

export type HeaderSetup = { id: string; label: string; values: StyleValues }

export function HEADER_SETUPS(): HeaderSetup[] {
  return [
    {
      id: 'links',
      label: t('Wappen links, Name daneben'),
      values: {
        header_bg: 'white',
        logo: true,
        name: true,
        logo_pos: 'left',
        header_height: 'normal',
        line: 'thin',
      },
    },
    {
      id: 'mitte',
      label: t('Wappen groß in der Mitte'),
      values: {
        header_bg: 'white',
        logo: true,
        name: true,
        logo_pos: 'center',
        header_height: 'high',
        line: 'strong',
      },
    },
    {
      id: 'wappen',
      label: t('Nur das Wappen'),
      values: {
        header_bg: 'white',
        logo: true,
        name: false,
        logo_pos: 'center',
        header_height: 'medium',
        line: 'thin',
      },
    },
    {
      id: 'schriftzug',
      label: t('Name als Schriftzug'),
      values: {
        header_bg: 'color',
        logo: false,
        name: true,
        logo_pos: 'left',
        header_height: 'medium',
        line: 'none',
      },
    },
    {
      id: 'bild',
      label: t('Kopfbild mit Name'),
      values: {
        header_bg: 'image',
        logo: true,
        name: true,
        logo_pos: 'left',
        header_height: 'high',
        line: 'none',
      },
    },
    {
      id: 'schmal',
      label: t('Schmal in Vereinsfarbe'),
      values: {
        header_bg: 'color',
        logo: true,
        name: true,
        logo_pos: 'left',
        header_height: 'low',
        line: 'none',
        sticky: true,
      },
    },
  ]
}

/** Zeigt der Kopf gerade genau diesen Aufbau? */
export function isSetup(setup: HeaderSetup, effective: (key: string) => unknown): boolean {
  return Object.entries(setup.values).every(([k, v]) => effective(k) === v)
}

/** Was der Aufbau ändern darf: ohne gesperrte Regler und Stufen */
export function applicable(
  setup: HeaderSetup,
  locked: (key: string, option?: string) => boolean,
): StyleValues {
  return Object.fromEntries(
    Object.entries(setup.values).filter(
      ([k, v]) => !locked(k) && !(typeof v === 'string' && locked(k, v)),
    ),
  )
}
