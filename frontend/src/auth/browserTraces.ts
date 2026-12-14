// Was beim Abmelden im Browser nicht liegen bleibt (Prüfung 13.12.2026, Nr. 10): gewählte
// Einheit, Verbindungszeitpunkte der Webseiten-Vorschau und Suchtext gemerkter Ansichten.
// Gemerkte Ansichten selbst bleiben je Konto (FE-M1), nur ohne Freitext.
import { scrubViews } from '../components/liste/savedViews.ts'

export const ACTIVE_ORG_KEY = 'hubiplan.aktiveOrganisation'
export const PREVIEW_PREFIX = 'hubiplan.webseite.vorschau.'

export function clearBrowserTraces(): void {
  try {
    localStorage.removeItem(ACTIVE_ORG_KEY)
  } catch {
    // ohne Speicher nichts zu tun
  }
  try {
    for (const k of Object.keys(sessionStorage))
      if (k.startsWith(PREVIEW_PREFIX)) sessionStorage.removeItem(k)
  } catch {
    // ebenso
  }
  scrubViews()
}
