// Belegerkennung (docs/belegerkennung.md): erkannte Angaben eines Fotos oder einer PDF in einem
// Satz, für den Hinweis an der Buchung und an der Auslage.
import { euro } from '../../api/finance.ts'
import { formatDate } from '../../components/forms.ts'
import { t } from '../../i18n/index.ts'

export function recognizedSummary(r: {
  amount?: string
  payable?: string
  date?: string
  seller?: string
}): string {
  const amount = r.amount || r.payable
  const parts = []
  if (amount) parts.push(euro(amount))
  if (r.date) parts.push(t('vom {date}', { date: formatDate(r.date) }))
  if (r.seller) parts.push(t('von {seller}', { seller: r.seller }))
  return parts.join(' ')
}
