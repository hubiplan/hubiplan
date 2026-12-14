// Hilfedateien je Sprache; content.ts lädt diese Liste erst, wenn jemand die Hilfe braucht.
import type { Lang } from '../i18n/index.ts'

type Loader = () => Promise<string>
// Nur die gewählte Sprache wird geladen, und erst, wenn jemand die Hilfe öffnet
export const FILES: Record<Lang, Record<string, Loader>> = {
  de: import.meta.glob('./de/**/*.md', { query: '?raw', import: 'default' }) as Record<
    string,
    Loader
  >,
  en: import.meta.glob('./en/**/*.md', { query: '?raw', import: 'default' }) as Record<
    string,
    Loader
  >,
}
