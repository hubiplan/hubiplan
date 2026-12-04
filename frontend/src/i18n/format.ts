// Datum, Zeit, Zahl und Betrag in der Sprache der Oberfläche (Englisch: britische Formate).
// Eingaben nehmen in beiden Sprachen die deutsche Schreibweise an; hier geht es nur um Anzeige.
import { locale } from './index.ts'

export function formatDay(value: Date | string, options?: Intl.DateTimeFormatOptions): string {
  return new Date(value).toLocaleDateString(locale(), options)
}

// Datum mit Uhrzeit ohne Sekunden (UX-Evaluation 04.12.: Sekunden wirken technisch)
const DAY_TIME: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
}

export function formatDayTime(value: Date | string, options?: Intl.DateTimeFormatOptions): string {
  return new Date(value).toLocaleString(locale(), options ?? DAY_TIME)
}

export function formatEuro(n: number): string {
  return new Intl.NumberFormat(locale(), { style: 'currency', currency: 'EUR' }).format(n)
}
