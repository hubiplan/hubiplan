import { describe, expect, it } from 'vitest'
import { escapeMarkdown, renderHelp } from '../help/markdown.ts'
import { fillTerms } from '../org/terms.ts'

// Sicherheitsprüfung 06.12.2026, L-05: Bezeichnungen der Einheit wirken im Hilfetext nur als Text
describe('Begriffe in der Hilfe', () => {
  it('schleust keine Links oder Überschriften ein', () => {
    const terms = { verein: '[Hier klicken](https://angreifer.example)', vereins: '# Groß' }
    const html = renderHelp(fillTerms('Der {verein} und des {vereins}.', terms, escapeMarkdown))
    expect(html).not.toContain('<a')
    expect(html).not.toContain('<h1')
    expect(html).toContain('[Hier klicken](https://angreifer.example)')
  })

  it('lässt gewöhnliche Begriffe unverändert', () => {
    const html = renderHelp(
      fillTerms('Der {verein} lädt ein.', { verein: 'Schützenverein' }, escapeMarkdown),
    )
    expect(html).toBe('<p>Der Schützenverein lädt ein.</p>\n')
  })
})
