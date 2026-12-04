// Aussehen eines Abschnitts als Galerie (Konzept webseite-individueller W1/W2, Ralf 04.12.2026):
// Schlicht, Fläche, Farbe, Karte, Hervorgehoben, Bild dahinter. Jede Kachel zeigt eine kleine
// Skizze in den Vereinsfarben. Breite, Ausrichtung, Abstand und Kante stehen unter „Mehr“.
// Gespeichert wird wie bisher ``bg`` (Hintergrund) und dazu ``look`` und Co. (website/home.py).
import type { ReactNode } from 'react'
import { gradientCss } from '../../api/orgs.ts'
import type { HomeSection, SectionOptions } from '../../api/website.ts'
import { t } from '../../i18n/index.ts'
import { Segments } from './Segments.tsx'
import { Checkbox, Field } from '../../components/ui.tsx'
import { NO_PHOTO, type Tile, tileOf, withTile } from './sectionLookHelpers.ts'

/** Hintergrund aus der Palette: p0 … p9, Verlauf g0/g1 */
const paletteKey = (i: number) => 'p' + String(i)
const gradientKey = (i: number) => 'g' + String(i)

function Mini({ tile, color }: { tile: Tile; color?: React.CSSProperties }) {
  return (
    <span className={`look-mini look-mini-${tile}`} style={color} aria-hidden="true">
      <span className="look-mini-title"></span>
      <span className="look-mini-line"></span>
      <span className="look-mini-line look-mini-short"></span>
    </span>
  )
}

export function SectionLook({
  data,
  section: s,
  design,
  sideColumn = false,
  setS,
  imageField,
  markFields,
}: {
  data: SectionOptions
  section: HomeSection
  design: string
  sideColumn?: boolean
  setS: (next: HomeSection) => void
  imageField: (
    label: string,
    id: number | null | undefined,
    set: (v: number | null) => void,
  ) => ReactNode
  /** Wasserzeichen (nur bei Fläche und Farbe) */
  markFields: ReactNode
}) {
  const palette = data.palette ?? []
  const gradients = data.gradients ?? []
  const colors = [
    ...palette.map(
      (c, i) =>
        [paletteKey(i), c.name || c.color, { background: c.color, color: c.on_color }] as const,
    ),
    ...gradients.map(
      (g, i) =>
        [
          gradientKey(i),
          g.name || t('Verlauf {x}', { x: i + 1 }),
          {
            background: gradientCss(g.colors[0], g.colors[1], g.direction),
            color: g.on_color,
          },
        ] as const,
    ),
  ]
  const tile = tileOf(s)
  const kind = s.kind ?? s.key
  const tiles: [Tile, string, string][] = [
    ['plain', t('Schlicht'), t('ohne Hintergrund')],
    ['surface', t('Fläche'), t('helle Fläche')],
    ['color', t('Farbe'), t('Vereinsfarbe oder Verlauf')],
    ['card', t('Karte'), t('als Kasten abgesetzt')],
    ['highlight', t('Hervorgehoben'), t('Karte mit Farbkante')],
    ...(NO_PHOTO.has(kind)
      ? []
      : [['photo', t('Bild dahinter'), t('Foto, abgedunkelt')] as [Tile, string, string]]),
  ]
  const current = colors.find(([key]) => key === s.bg)
  const firstColor = colors[0]?.[0] ?? null
  const withEdge = tile === 'color' || tile === 'photo'

  return (
    <>
      <h3>{t('Aussehen')}</h3>
      <div className="field">
        <span className="field-label" id="abschnitt-aussehen">
          {t('Aussehen des Abschnitts')}
        </span>
        <div className="look-gallery" role="radiogroup" aria-labelledby="abschnitt-aussehen">
          {tiles.map(([key, name, hint]) => (
            <label key={key} className="look-choice">
              <input
                type="radio"
                name="abschnitt-aussehen"
                checked={tile === key}
                onChange={() => setS(withTile(s, key, firstColor))}
              />
              <Mini
                tile={key}
                color={key === 'color' ? (current?.[2] ?? colors[0]?.[2]) : undefined}
              />
              <span className="look-choice-name">{name}</span>
              <small className="muted">{hint}</small>
            </label>
          ))}
        </div>
      </div>
      {tile === 'color' && colors.length > 0 && (
        <div className="field">
          <span className="field-label" id="abschnitt-hg">
            {t('Farbe')}
          </span>
          <div className="home-bg-choices" role="radiogroup" aria-labelledby="abschnitt-hg">
            {colors.map(([key, text, style]) => (
              <label key={key} className="home-bg-choice">
                <input
                  type="radio"
                  name="abschnitt-hg"
                  checked={s.bg === key}
                  onChange={() => setS({ ...s, bg: key })}
                />
                <span
                  className="home-bg-swatch home-bg-color"
                  style={style}
                  aria-hidden="true"
                ></span>
                <span>{text}</span>
              </label>
            ))}
          </div>
        </div>
      )}
      {tile === 'photo' && (
        <>
          {imageField(t('Bild dahinter'), s.photo ?? null, (v) => setS({ ...s, photo: v }))}
          <Segments
            label={t('Bildausschnitt')}
            value={s.focus ?? 'center'}
            options={[
              ['top', t('oben')],
              ['center', t('Mitte')],
              ['bottom', t('unten')],
            ]}
            onChange={(focus) => setS({ ...s, focus })}
          />
          <small className="muted">
            {t(
              'Das Bild wird immer abgedunkelt, damit der Text darauf gut lesbar bleibt; bei „Kontrast erhöht“ noch etwas stärker.',
            )}
          </small>
        </>
      )}
      {(tile === 'surface' || tile === 'color') && markFields}
      <details className="look-more">
        <summary>{t('Mehr: Breite, Ausrichtung, Abstand')}</summary>
        <Segments
          label={t('Breite des Abschnitts')}
          value={s.width ?? 'content'}
          options={[
            ['text', t('Textbreite')],
            ['content', t('Inhaltsbreite')],
            ['full', t('Volle Breite')],
          ]}
          onChange={(width) => setS({ ...s, width })}
        />
        <Segments
          label={t('Ausrichtung des Inhalts')}
          value={s.align ?? 'left'}
          options={[
            ['left', t('links')],
            ['center', t('mittig')],
          ]}
          onChange={(align) => setS({ ...s, align })}
        />
        <Segments
          label={t('Abstand um den Abschnitt')}
          value={s.space ?? 'normal'}
          options={[
            ['compact', t('kompakt')],
            ['normal', t('normal')],
            ['generous', t('großzügig')],
          ]}
          onChange={(space) => setS({ ...s, space })}
        />
        {withEdge && (
          <Segments
            label={t('Kante zum nächsten Abschnitt')}
            value={s.edge ?? 'straight'}
            options={[
              ['straight', t('gerade')],
              ['slant', t('schräg')],
              ['wave', t('Welle')],
            ]}
            onChange={(edge) => setS({ ...s, edge })}
          />
        )}
        <Field
          label={t('Sprungmarke')}
          value={s.anchor ?? ''}
          maxLength={30}
          hint={t('z. B. anfahrt; Knöpfe, Kacheln und Links springen dann mit #anfahrt hierher')}
          onChange={(e) => {
            const anchor = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '')
            setS({ ...s, anchor: anchor || undefined })
          }}
        />
        <Checkbox
          label={t('Fotos in Originalfarben')}
          hint={t('auch wenn die Feinabstimmung Fotos einfärbt')}
          checked={s.tone === 'original'}
          onChange={(on) => setS({ ...s, tone: on ? 'original' : undefined })}
        />
        {(design === 'newspaper' || sideColumn) && (
          <Segments
            label={t('Spalte')}
            value={s.column ?? 'main'}
            options={[
              ['main', t('Hauptspalte')],
              ['side', sideColumn ? t('Randspalte') : t('Seitenspalte')],
            ]}
            onChange={(column) => setS({ ...s, column })}
          />
        )}
      </details>
    </>
  )
}
