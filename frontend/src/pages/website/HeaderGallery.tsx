// Kopf-Galerie (webseite-individueller W6 b): Auswählen statt sieben Regler einstellen
import type { StyleValues } from '../../api/website.ts'
import { t } from '../../i18n/index.ts'
import { HEADER_SETUPS, applicable, isSetup } from './headerGalleryHelpers.ts'
import type { HeaderSetup } from './headerGalleryHelpers.ts'

function HeaderSketch({ setup }: { setup: HeaderSetup }) {
  const v = setup.values
  const tall = v.header_height === 'high' ? 30 : v.header_height === 'low' ? 14 : 22
  const center = v.logo_pos === 'center'
  const crest = v.logo ? (center && v.name ? 9 : center ? 11 : 7) : 0
  return (
    <svg viewBox="0 0 80 40" width="80" height="40" aria-hidden="true" focusable="false">
      <rect x="0" y="0" width="80" height={tall} opacity={v.header_bg === 'white' ? 0.08 : 0.35} />
      {v.header_bg === 'image' && (
        <path
          d={`M0 ${tall} L22 ${tall - 10} L36 ${tall - 4} L56 ${tall - 14} L80 ${tall - 6} L80 ${tall} Z`}
          opacity="0.35"
        />
      )}
      {v.logo && (
        <circle
          cx={center ? 40 : 6 + crest}
          cy={center && v.name ? crest + 2 : tall / 2}
          r={crest}
          opacity="0.7"
        />
      )}
      {v.name && (
        <rect
          x={center ? 22 : v.logo ? 8 + crest * 2 : 6}
          y={center && v.logo ? crest * 2 + 4 : tall / 2 - 2}
          width={center ? 36 : 34}
          height="4"
          rx="1.5"
          opacity="0.75"
        />
      )}
      {v.line !== 'none' && (
        <rect x="0" y={tall} width="80" height={v.line === 'strong' ? 2.5 : 1} opacity="0.6" />
      )}
      <rect x="6" y={tall + 6} width="50" height="3" rx="1.5" opacity="0.2" />
      <rect x="6" y={tall + 11} width="38" height="3" rx="1.5" opacity="0.2" />
    </svg>
  )
}

export function HeaderGallery({
  value,
  effective,
  locked,
  onChange,
}: {
  value: StyleValues
  effective: (key: string) => unknown
  locked: (key: string, option?: string) => boolean
  onChange: (next: StyleValues) => void
}) {
  return (
    <div className="style-presets header-gallery" role="group" aria-label={t('Aufbau des Kopfs')}>
      {HEADER_SETUPS().map((setup) => {
        const values = applicable(setup, locked)
        return (
          <button
            key={setup.id}
            type="button"
            className="style-preset"
            aria-pressed={isSetup(setup, effective)}
            disabled={Object.keys(values).length === 0}
            onClick={() => onChange({ ...value, ...values })}
          >
            <HeaderSketch setup={setup} />
            <small>{setup.label}</small>
          </button>
        )
      })}
    </div>
  )
}
