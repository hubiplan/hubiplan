// Vorschau der Vereinswebseite per Formular (POST): Der Schlüssel steht so in keiner Adresse,
// keinem Verlauf und keinem Referer. Die Webseite prüft den Origin-Kopf; darum ein echtes
// Formular aus dieser Seite ohne „noreferrer“ (sonst schickt der Browser „Origin: null“).
import type { OpenPreview } from '../../api/website.ts'

export interface PreviewPost {
  action: string
  fields: Record<string, string>
}

/** Formular für den Tausch des Schlüssels; null ohne Domain. ``design`` zeigt ein anderes
 * Design, ohne es zu übernehmen. */
export function previewPost(result: OpenPreview, design?: string): PreviewPost | null {
  if (!result.action) return null
  const fields: Record<string, string> = { schluessel: result.token }
  if (result.seite) fields.seite = result.seite
  if (design) fields.design = design
  return { action: result.action, fields }
}

/** Formular abschicken: ``target`` ist „_blank“ oder der Name eines Rahmens. */
export function submitPreview(post: PreviewPost, target: string) {
  const form = document.createElement('form')
  form.method = 'post'
  form.action = post.action
  form.target = target
  form.style.display = 'none'
  for (const [name, value] of Object.entries(post.fields)) {
    const input = document.createElement('input')
    input.type = 'hidden'
    input.name = name
    input.value = value
    form.appendChild(input)
  }
  document.body.appendChild(form)
  try {
    form.submit()
  } finally {
    form.remove()
  }
}
