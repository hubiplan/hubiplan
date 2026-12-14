// Briefversand über einen Dienstleister (LetterXpress): Zugang der Einheit im Reiter „Brief“
// und der Knopf am versendeten Rundschreiben, der die offenen Briefe drucken und verschicken
// lässt. Gezahlt wird direkt beim Anbieter; im Testbetrieb wird nichts gedruckt.
import { useState } from 'react'
import { circularApi, letterServiceApi } from '../../api/circulars.ts'
import type { CircularBase, LetterService } from '../../api/circulars.ts'
import { confirmDialog } from '../dialog.ts'
import { errorMessage, useLoad } from '../forms.ts'
import { Alert, Checkbox, Field, LoadError, Loading } from '../ui.tsx'
import { t } from '../../i18n/index.ts'

function euro(value: string): string {
  return Number(value).toLocaleString(undefined, { style: 'currency', currency: 'EUR' })
}

export function LetterServiceCard({ orgId }: { orgId: number }) {
  const service = useLoad(() => letterServiceApi.get(orgId), [orgId])
  if (service.loading && !service.data) return <Loading />
  if (service.error || !service.data)
    return <LoadError message={service.error ?? ''} onRetry={() => void service.reload()} />
  return <LetterServiceForm orgId={orgId} initial={service.data} onReload={service.reload} />
}

function LetterServiceForm({
  orgId,
  initial,
  onReload,
}: {
  orgId: number
  initial: LetterService
  onReload: () => Promise<unknown> | void
}) {
  const [username, setUsername] = useState(initial.username)
  const [apiKey, setApiKey] = useState('')
  const [live, setLive] = useState(initial.live)
  const [color, setColor] = useState(initial.color)
  const [duplex, setDuplex] = useState(initial.duplex)
  const [notice, setNotice] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)
  const [busy, setBusy] = useState(false)

  async function save() {
    if (live && !initial.live) {
      const ok = await confirmDialog({
        title: t('Echtbetrieb einschalten?'),
        message: t('Eingereichte Briefe werden dann gedruckt, verschickt und berechnet.'),
        confirmLabel: t('Echtbetrieb einschalten'),
        danger: false,
      })
      if (!ok) return
    }
    setBusy(true)
    try {
      await letterServiceApi.save(orgId, { username, api_key: apiKey, live, color, duplex })
      setApiKey('')
      setNotice({ kind: 'success', text: t('Briefversand gespeichert.') })
      await onReload()
    } catch (err) {
      setNotice({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  async function remove() {
    const ok = await confirmDialog({
      message: t('Zugang zum Briefdienst entfernen?'),
      confirmLabel: t('Entfernen'),
      final: false,
    })
    if (!ok) return
    try {
      await letterServiceApi.remove(orgId)
      setUsername('')
      setNotice(null)
      await onReload()
    } catch (err) {
      setNotice({ kind: 'error', text: errorMessage(err) })
    }
  }

  return (
    <div className="card card-wide">
      <h2>{t('Briefversand')}</h2>
      <p className="muted small">
        {t(
          'Briefe an Mitglieder ohne E-Mail lässt LetterXpress drucken und verschicken. Den Zugang legst du dort an; gezahlt wird direkt beim Anbieter.',
        )}
      </p>
      <Field
        label={t('Benutzername bei LetterXpress')}
        value={username}
        autoComplete="off"
        onChange={(e) => setUsername(e.target.value)}
      />
      <Field
        label={t('API-Schlüssel')}
        type="password"
        autoComplete="new-password"
        value={apiKey}
        hint={initial.has_key ? t('Hinterlegt. Leer lassen, um ihn zu behalten.') : undefined}
        onChange={(e) => setApiKey(e.target.value)}
      />
      <Checkbox label={t('Farbdruck')} checked={color} onChange={setColor} />
      <Checkbox label={t('Beidseitig drucken')} checked={duplex} onChange={setDuplex} />
      <Checkbox
        label={t('Echtbetrieb')}
        hint={t('Ohne Haken landen die Briefe nur im Warenkorb des Anbieters.')}
        checked={live}
        onChange={setLive}
      />
      <div className="button-row">
        <button
          type="button"
          className="button button-primary"
          disabled={busy}
          onClick={() => void save()}
        >
          {t('Speichern')}
        </button>
        {initial.has_key && (
          <button type="button" className="button button-ghost" onClick={() => void remove()}>
            {t('Zugang entfernen')}
          </button>
        )}
      </div>
      {notice && <Alert kind={notice.kind}>{notice.text}</Alert>}
    </div>
  )
}

/** Knopf am versendeten Rundschreiben: offene Briefe beim Dienstleister einreichen. */
export function LetterShopButton({ base, id }: { base: CircularBase; id: number }) {
  const quote = useLoad(() => circularApi.letterQuote(base, id), [JSON.stringify(base), id])
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)
  const q = quote.data
  if (!q || !q.configured) return null

  async function submit() {
    if (!q) return
    const price = q.price_each
      ? t('Kosten laut Anbieter etwa {price} je Brief.', { price: euro(q.price_each) })
      : ''
    const ok = await confirmDialog({
      title: q.live ? t('Briefe drucken und verschicken?') : t('Briefe zum Test einreichen?'),
      message:
        (q.live
          ? t('{n} Briefe gehen an LetterXpress und werden gedruckt und verschickt.', {
              n: q.open,
            })
          : t('{n} Briefe gehen im Testbetrieb an LetterXpress; gedruckt wird nichts.', {
              n: q.open,
            })) + (price ? ` ${price}` : ''),
      confirmLabel: q.live ? t('Verschicken') : t('Einreichen'),
      danger: false,
    })
    if (!ok) return
    try {
      const r = await circularApi.submitLetters(base, id)
      setMessage(
        r.failed.length
          ? {
              kind: 'error',
              text: t('{n} Briefe eingereicht, {failed} fehlgeschlagen: {error}', {
                n: r.submitted,
                failed: r.failed.length,
                error: r.failed[0].error,
              }),
            }
          : { kind: 'success', text: t('{n} Briefe eingereicht.', { n: r.submitted }) },
      )
      await quote.reload()
    } catch (err) {
      setMessage({ kind: 'error', text: errorMessage(err) })
    }
  }

  return (
    <>
      {q.open > 0 && (
        <button type="button" className="button button-ghost" onClick={() => void submit()}>
          {t('Per LetterXpress verschicken ({n})', { n: q.open })}
        </button>
      )}
      {q.open === 0 && q.sent > 0 && (
        <span className="muted small">
          {t('{n} Briefe bei LetterXpress eingereicht', { n: q.sent })}
        </span>
      )}
      {message && <Alert kind={message.kind}>{message.text}</Alert>}
    </>
  )
}
