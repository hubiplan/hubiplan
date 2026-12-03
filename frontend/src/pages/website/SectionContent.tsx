// Abschnitt bearbeiten (Startseite und Textseiten): das Formular zur Art des Abschnitts. Die
// Formulare stehen nach Thema in drei Dateien; welches eine Art bekommt, steht in ihrer
// Beschreibung (abschnittsarten.ts).
import type { ComponentType } from 'react'
import type { HomeKind } from '../../api/website.ts'
import { ARTEN, type Formular } from './abschnittsarten.ts'
import type { SectionContentProps } from './sectionContentShared.tsx'
import { SectionContentText } from './SectionContentText.tsx'
import { SectionContentLists } from './SectionContentLists.tsx'
import { SectionContentClub } from './SectionContentClub.tsx'

const FORM: Record<Formular, ComponentType<SectionContentProps>> = {
  text: SectionContentText,
  listen: SectionContentLists,
  verein: SectionContentClub,
}

export function SectionContent(props: SectionContentProps) {
  const art = ARTEN[props.section.kind as HomeKind] as (typeof ARTEN)[HomeKind] | undefined
  const Form = art && FORM[art.formular]
  return Form ? <Form {...props} /> : null
}
