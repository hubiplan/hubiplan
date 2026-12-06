// Lastschriftlauf direkt bei der Bank einreichen (FinTS, mit TAN); Teil von Finanzen › Lastschriften.
import { useState } from 'react'
import type { DebitRun } from '../../api/billing.ts'
import { sepaApi } from '../../api/billing.ts'
import { euro } from '../../api/finance.ts'
import { formatDate, formatDateTime } from '../../components/forms.ts'
import { Checkbox } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { BankStepDialog } from '../finance/BankAccess.tsx'

export function DebitSubmitDialog({
  orgId,
  run,
  onDone,
  onClose,
}: {
  orgId: number
  run: DebitRun
  onDone: (text: string) => void
  onClose: () => void
}) {
  const [notUploaded, setNotUploaded] = useState(false)
  const downloaded = run.downloaded_at
  return (
    <BankStepDialog
      title={t('Lastschriftlauf bei der Bank einreichen')}
      summary={
        <p>
          {t('{count} Lastschriften über {total}, Einzug am {date}, Konto {account}', {
            count: run.items.length,
            total: euro(run.total),
            date: formatDate(run.collection_date),
            account: run.account_name,
          })}
        </p>
      }
      intro={t(
        'Erst- und Folgelastschriften gehen als getrennte Aufträge an die Bank; jeder braucht eine eigene Freigabe. Gebucht wird erst, wenn das Geld eingegangen ist.',
      )}
      extra={
        downloaded ? (
          <Checkbox
            label={t(
              'Die Datei wurde am {time} heruntergeladen. Ich bestätige, dass sie nicht im Online-Banking eingereicht ist.',
              { time: formatDateTime(downloaded) },
            )}
            checked={notUploaded}
            onChange={setNotUploaded}
          />
        ) : undefined
      }
      canStart={!downloaded || notUploaded}
      submitLabel={t('Einreichen')}
      decoupledText={t(
        'Bitte gib den Auftrag jetzt in der App deiner Bank frei. HUBIplan fragt alle paar Sekunden nach und macht dann von selbst weiter.',
      )}
      start={(data) => sepaApi.submitRun(orgId, run.id, { ...data, confirm_download: notUploaded })}
      onDone={async (answer) => {
        if (answer.kind !== 'order') return false
        onDone(
          answer.complete
            ? t('Bei der Bank eingereicht.')
            : t('Ein Teil ist eingereicht ({count} Aufträge).', { count: answer.accepted }),
        )
        return true
      }}
      onClose={onClose}
    />
  )
}
