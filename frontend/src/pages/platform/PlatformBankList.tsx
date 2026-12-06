// Plattform › Einstellungen: Bankenliste der Deutschen Kreditwirtschaft für den Vorschlag der
// FinTS-Adresse beim Bankzugang. Nur sichtbar, wenn die Bankanbindung auf der Instanz eingerichtet
// ist. Die Liste wird nie angezeigt oder ausgeliefert, nur ob eine vorliegt und wie viele Banken.
import { useState } from 'react'
import type { FormEvent } from 'react'
import { platformBankListApi } from '../../api/bank.ts'
import type { PlatformBankList as BankListState } from '../../api/bank.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { errorMessage, formatDateTime, useLoad } from '../../components/forms.ts'
import { Alert } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'

export function PlatformBankList() {
  const { data, setData } = useLoad(() => platformBankListApi.state(), [])
  const [file, setFile] = useState<File | null>(null)
  const [inputKey, setInputKey] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<string | null>(null)

  if (!data || !data.available) return null

  async function change(action: () => Promise<BankListState>, message: string) {
    setBusy(true)
    setError(null)
    setDone(null)
    try {
      setData(await action())
      setDone(message)
      return true
    } catch (err) {
      setError(errorMessage(err))
      return false
    } finally {
      setBusy(false)
    }
  }

  async function upload(e: FormEvent) {
    e.preventDefault()
    if (!file) return
    if (await change(() => platformBankListApi.upload(file), t('Bankenliste eingespielt.'))) {
      setFile(null)
      setInputKey((k) => k + 1)
    }
  }

  async function remove() {
    const ok = await confirmDialog({
      title: t('Bankenliste löschen?'),
      message: t(
        'Danach schlägt HUBIplan beim Bankzugang keine FinTS-Adresse mehr vor. Eingerichtete Bankzugänge bleiben unverändert.',
      ),
      confirmLabel: t('Bankenliste löschen'),
      danger: true,
      final: false,
    })
    if (ok) await change(() => platformBankListApi.remove(), t('Bankenliste gelöscht.'))
  }

  return (
    <div className="card card-wide">
      <h2>{t('Bankenliste für die Bankanbindung')}</h2>
      <p className="muted">
        {t(
          'Mit der Registrierung für FinTS schickt die Deutsche Kreditwirtschaft eine Bankenliste (ZIP-Datei). Liegt sie hier vor, schlägt HUBIplan beim Einrichten eines Bankzugangs die FinTS-Adresse zur Bankleitzahl vor. Die Liste ist nur für dich als Betreiber bestimmt; HUBIplan zeigt sie niemandem und gibt sie nicht heraus.',
        )}
      </p>
      {data.present ? (
        <p>
          {t('Eingespielt am {date}: {n} Banken mit FinTS-Adresse.', {
            date: data.loaded_at ? formatDateTime(data.loaded_at) : '–',
            n: data.banks,
          })}
        </p>
      ) : (
        <p>{t('Noch keine Bankenliste eingespielt.')}</p>
      )}
      {!data.writable && (
        <Alert kind="info">
          {data.custom_path
            ? t(
                'Der in der Server-Einstellung HUBIPLAN_FINTS_BANKENLISTE genannte Ort ist nicht beschreibbar. Hochladen ist deshalb nicht möglich.',
              )
            : t(
                'Der Ablageort auf dem Server ist nicht beschreibbar. Hochladen ist deshalb nicht möglich.',
              )}
        </Alert>
      )}
      {error && <Alert kind="error">{error}</Alert>}
      {done && <Alert kind="success">{done}</Alert>}
      {data.writable && (
        <form onSubmit={upload}>
          <label className="field">
            <span>{t('ZIP-Datei der DK oder die CSV-Datei daraus')}</span>
            <input
              key={inputKey}
              type="file"
              accept=".zip,.csv,application/zip,text/csv"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <div className="actions">
            <button type="submit" className="button button-primary" disabled={busy || !file}>
              {data.present ? t('Bankenliste ersetzen') : t('Bankenliste hochladen')}
            </button>
            {data.present && (
              <button
                type="button"
                className="button"
                disabled={busy}
                onClick={() => void remove()}
              >
                {t('Bankenliste löschen')}
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  )
}
