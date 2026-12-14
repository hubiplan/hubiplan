// Ersatzknopf für die Vorschau per Formular (previewForm.ts)
import type { ReactNode } from 'react'
import type { PreviewPost } from './previewForm.ts'

/** Ersatz, wenn der Browser das neue Fenster blockt: ein Knopf, der dasselbe Formular schickt
 * (ein Link kann nicht POSTen). */
export function PreviewButton({ post, children }: { post: PreviewPost; children: ReactNode }) {
  return (
    <form method="post" action={post.action} target="_blank" className="preview-post-form">
      {Object.entries(post.fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <button type="submit" className="link-button">
        {children}
      </button>
    </form>
  )
}
