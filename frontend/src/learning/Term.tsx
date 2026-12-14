// Fachbegriff mit „?“ für Felder und Tabellen (ui.tsx). Die Box mit den Lerntexten liegt in
// Aids.tsx und wird erst geladen, wenn Lernhilfen an sind; bis dahin steht nur der Begriff da
// (Leistung 14.12.2026: Lerntexte nicht im Startpaket). Nach der Anmeldung vorgeladen.
import { Suspense } from 'react'
import type { ReactNode } from 'react'
import { lazyPage } from '../lazyPages.ts'
import type { TermKey } from './content.ts'
import { useLearning } from './LearningContext.tsx'

interface TermProps {
  k: TermKey
  children: ReactNode
  note?: string
}

const TermBox = lazyPage<TermProps>(() => import('./Aids.tsx'), 'Term')

export function Term(props: TermProps) {
  const learning = useLearning()
  if (!learning || !learning.ready || !learning.enabled) return <>{props.children}</>
  return (
    <Suspense fallback={<>{props.children}</>}>
      <TermBox {...props} />
    </Suspense>
  )
}
