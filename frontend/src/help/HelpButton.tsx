// Knopf „Hilfe zu dieser Seite“ und die Hilfeleiste. Die Leiste mit Hilfetexten und
// Markdown-Leser liegt in HelpPanel.tsx und wird erst gebraucht, wenn sie aufgeht; so bleibt
// sie aus dem Startpaket (Leistung 14.12.2026). Nach der Anmeldung wird sie vorgeladen.
import { Suspense } from 'react'
import { t } from '../i18n/index.ts'
import { lazyPage } from '../lazyPages.ts'
import { useHelp } from './HelpContext.tsx'
import type { HelpState } from './HelpContext.tsx'
import { helpShortcutEnabled } from './shortcut.ts'

const OpenHelpPanel = lazyPage<{ help: HelpState }>(
  () => import('./HelpPanel.tsx'),
  'OpenHelpPanel',
)

export function HelpButton({ compact = false }: { compact?: boolean }) {
  const help = useHelp()
  if (!help) return null
  return (
    <button
      type="button"
      className={`button button-ghost help-button${compact ? ' help-button-compact' : ''}`}
      aria-label={t('Hilfe zu dieser Seite')}
      title={t('Hilfe zu dieser Seite')}
      aria-expanded={help.panelOpen}
      aria-controls="seitenhilfe"
      aria-keyshortcuts={helpShortcutEnabled() ? '?' : undefined}
      onClick={() => help.setPanelOpen(!help.panelOpen)}
    >
      <span aria-hidden="true" className="help-button-mark">
        ?
      </span>
      {/* W-07: sichtbar wie der Name, damit „Hilfe“ nur die Hilfe-Seite in der Seitenleiste meint */}
      <span className="help-button-label">{t('Hilfe zu dieser Seite')}</span>
    </button>
  )
}

export function HelpPanel() {
  const help = useHelp()
  // Eigene Komponente für die offene Leiste: jedes Öffnen beginnt mit der Seitenübersicht
  return help?.panelOpen ? (
    <Suspense fallback={null}>
      <OpenHelpPanel help={help} />
    </Suspense>
  ) : null
}
