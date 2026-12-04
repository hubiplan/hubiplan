// Webseite › Gestaltung › Startseite (Konzept webseite-baukasten G3, Ralf 10.11.2026): die
// Startseite aus Abschnitten zusammenstellen. Die festen Bausteine gibt es je einmal, eigene
// Abschnitte (Text, Banner, Kacheln …) beliebig oft. Jeder Abschnitt hat Hintergrund und
// Breite, im Design „Zeitung“ auch die Spalte. Alles landet im Entwurf der Gestaltung (G2).
import { useEffect, useState } from 'react'
import type { HomeKind, HomeSection, SectionOptions, SectionSite } from '../../api/website.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { Modal } from '../../components/Modal.tsx'
import { SortHint } from '../../components/Sortable.tsx'
import { Checkbox } from '../../components/ui.tsx'
import { useSortable } from '../../components/useSortable.tsx'
import { t } from '../../i18n/index.ts'
import { defaults, KINDS, kindHint, kindLabel } from './abschnittsarten.ts'
import { SectionDialog } from './SectionDialog.tsx'
import { Sketch } from './Sketch.tsx'

function newKey(value: HomeSection[]): string {
  const used = new Set(value.map((s) => s.key))
  for (;;) {
    const key = `c:${Math.random().toString(36).slice(2, 10)}`
    if (!used.has(key)) return key
  }
}

/** Kurzer Inhalt hinter dem Namen in der Liste, damit sich gleiche Arten unterscheiden */
function summary(s: HomeSection): string {
  const d = s.data ?? {}
  return (
    d.title ||
    d.line ||
    d.text?.slice(0, 40) ||
    d.buttons?.[0]?.label ||
    d.items?.[0]?.question ||
    d.items?.[0]?.name ||
    d.items?.[0]?.title ||
    d.items?.[0]?.day ||
    d.label ||
    ''
  )
}

export function HomeBuilder({
  data,
  website,
  value,
  blocks,
  design,
  page = false,
  contentOnly = false,
  open = null,
  onChange,
}: {
  data: SectionOptions
  website: SectionSite
  value: HomeSection[]
  blocks: Record<string, boolean>
  design: string
  /** Abschnitte einer Textseite (G4) statt der Startseite */
  page?: boolean
  /** F7: nur Inhalte vorhandener Abschnitte bearbeiten (Recht „Inhalte bearbeiten“) */
  contentOnly?: boolean
  /** Klick in die Vorschau (webseite-individueller W3): diesen Abschnitt öffnen; ``n`` zählt
   * hoch, damit auch ein zweiter Klick auf denselben Abschnitt ihn wieder öffnet */
  open?: { key: string; n: number } | null
  onChange: (next: HomeSection[]) => void
}) {
  const labels = data.home_labels ?? {}
  // Ein Titelbild gibt es je Seite höchstens einmal (G6)
  const kinds = data.home_kinds
    ? KINDS.filter(
        (k) => k in data.home_kinds! && !(k === 'cover' && value.some((s) => s.kind === 'cover')),
      )
    : []
  const [editing, setEditing] = useState<string | null>(null)
  useEffect(() => {
    // Nur Abschnitte, die es hier gibt (die Vorschau kann einen älteren Stand zeigen)
    if (open && value.some((s) => s.key === open.key)) setEditing(open.key)
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [open?.n])
  // Neu gewählter Abschnitt: erst mit „Übernehmen“ Teil der Seite; Abbrechen verwirft ihn
  // (UX-Audit WS-17: kein leerer Abschnitt, kein Speichern vor der ersten Eingabe)
  const [pending, setPending] = useState<HomeSection | null>(null)
  const [adding, setAdding] = useState(false)
  const label = (s: HomeSection) => (s.kind ? kindLabel(s.kind) : (labels[s.key] ?? s.key))
  // Bausteine ohne Bezeichnung gibt es hier nicht (z. B. Ergebnisse ohne Modul)
  const shown = value.filter((s) => s.kind || labels[s.key])
  // Feste Nummer je Schlüssel für das Ziehen (unabhängig von der Reihenfolge)
  const ids = new Map(
    [...value.map((s) => s.key)].sort().map((key, i) => [key, i + 1] as [string, number]),
  )
  const keyOf = new Map([...ids].map(([key, id]) => [id, key]))
  const sortable = useSortable({
    items: shown,
    id: (s) => ids.get(s.key)!,
    label,
    onReorder: async (order) => {
      const byKey = new Map(value.map((s) => [s.key, s]))
      const moved = order.map((id) => byKey.get(keyOf.get(id)!)!)
      onChange([...moved, ...value.filter((s) => !s.kind && !labels[s.key])])
    },
  })

  const update = (key: string, next: HomeSection) =>
    onChange(value.map((x) => (x.key === key ? next : x)))

  async function remove(s: HomeSection) {
    const ok = await confirmDialog({
      final: false,
      title: t('Abschnitt löschen?'),
      message: page
        ? t('„{x}“ verschwindet von der Seite, sobald du sie veröffentlichst.', {
            x: summary(s) || label(s),
          })
        : t('„{x}“ verschwindet von der Startseite, sobald der Entwurf veröffentlicht ist.', {
            x: summary(s) || label(s),
          }),
      confirmLabel: t('Löschen'),
    })
    if (ok) onChange(value.filter((x) => x.key !== s.key))
  }

  function add(kind: HomeKind) {
    const key = newKey(value)
    const section: HomeSection = {
      key,
      kind,
      on: true,
      bg: 'none',
      width: 'content',
      column: [
        'event',
        'contacts',
        'quote',
        'directions',
        'event_list',
        'document',
        'countdown',
        'hours',
        'downloads',
        'join',
        'app',
        'unit_honors',
      ].includes(kind)
        ? 'side'
        : 'main',
      data: defaults(kind),
    }
    setAdding(false)
    setPending(section)
  }

  const current = pending ?? value.find((s) => s.key === editing) ?? null

  if (contentOnly) {
    const custom = value.filter((s) => s.kind)
    return (
      <>
        <p className="muted small">
          {t(
            'Du kannst die Inhalte der eigenen Abschnitte ändern. Welche Abschnitte es gibt, in welcher Reihenfolge und wie sie aussehen, legt die Webseitenverwaltung fest.',
          )}
        </p>
        {custom.length === 0 ? (
          <p className="muted">{t('Noch keine eigenen Abschnitte.')}</p>
        ) : (
          <ul className="plain-list home-sections" aria-label={t('Abschnitte der Startseite')}>
            {custom.map((s) => (
              <li key={s.key} className="home-content-row">
                <span>
                  <strong>{label(s)}</strong>
                  {!s.on && <span className="muted small"> · {t('ausgeblendet')}</span>}
                  <br />
                  <span className="muted small">{summary(s) || kindHint(s.kind!)}</span>
                </span>
                <button
                  type="button"
                  className="button button-ghost"
                  aria-label={t('{x} bearbeiten', { x: label(s) })}
                  onClick={() => setEditing(s.key)}
                >
                  <span aria-hidden="true">✎</span> {t('Bearbeiten')}
                </button>
              </li>
            ))}
          </ul>
        )}
        {current && (
          <SectionDialog
            data={data}
            website={website}
            section={current}
            title={current.kind ? kindLabel(current.kind) : (labels[current.key] ?? current.key)}
            design={design}
            contentOnly
            onSave={(next) => {
              update(current.key, next)
              setEditing(null)
            }}
            onClose={() => setEditing(null)}
          />
        )}
      </>
    )
  }

  return (
    <>
      <SortHint website />
      <ul
        className="sortable-list home-sections"
        aria-label={page ? t('Abschnitte der Seite') : t('Abschnitte der Startseite')}
      >
        {sortable.ordered.map((s) => {
          const needs = s.kind
            ? data.home_kind_needs_block?.[s.kind]
            : data.home_needs_block?.[s.key]
          const blockOff = needs ? blocks[needs] === false : false
          const hint = blockOff
            ? t('Erscheint nicht: Der Bereich „{x}“ ist oben ausgeschaltet.', {
                x: data.block_labels[needs!] ?? needs,
              })
            : s.kind
              ? summary(s) || kindHint(s.kind)
              : data.home_hints?.[s.key]
          const { ref, className } = sortable.rowProps(s)
          return (
            <li key={s.key} ref={ref} className={className}>
              {sortable.handle(s)}
              <div className="sortable-label">
                <Checkbox
                  label={label(s)}
                  hint={hint}
                  checked={s.on}
                  onChange={(on) => update(s.key, { ...s, on })}
                />
              </div>
              <span className="button-row home-section-actions">
                <button
                  type="button"
                  className="button button-ghost"
                  aria-label={t('{x} bearbeiten', { x: label(s) })}
                  onClick={() => setEditing(s.key)}
                >
                  <span aria-hidden="true">✎</span> {t('Bearbeiten')}
                </button>
                {s.kind && (
                  <button
                    type="button"
                    className="button button-ghost"
                    aria-label={t('{x} löschen', { x: label(s) })}
                    onClick={() => void remove(s)}
                  >
                    {t('Löschen')}
                  </button>
                )}
              </span>
            </li>
          )
        })}
      </ul>
      {sortable.status}
      {kinds.length > 0 && (
        <div className="button-row">
          <button type="button" className="button" onClick={() => setAdding(true)}>
            {t('Abschnitt hinzufügen')}
          </button>
        </div>
      )}
      {adding && (
        <Modal title={t('Abschnitt hinzufügen')} onClose={() => setAdding(false)}>
          <ul className="home-kinds">
            {kinds.map((kind) => (
              <li key={kind}>
                <button type="button" className="home-kind" onClick={() => add(kind)}>
                  <Sketch kind={kind} />
                  <strong>{kindLabel(kind)}</strong>
                  <span className="muted small">{kindHint(kind)}</span>
                </button>
              </li>
            ))}
          </ul>
        </Modal>
      )}
      {current && (
        <SectionDialog
          data={data}
          website={website}
          section={current}
          title={current.kind ? kindLabel(current.kind) : (labels[current.key] ?? current.key)}
          design={design}
          fresh={pending !== null}
          onSave={(next) => {
            if (pending) onChange([...value, next])
            else update(current.key, next)
            setPending(null)
            setEditing(null)
          }}
          onClose={() => {
            setPending(null)
            setEditing(null)
          }}
        />
      )}
    </>
  )
}
