import { NextcloudPick } from '../NextcloudFiles.tsx'
import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError, sendingVersion } from '../../api/client.ts'
import { baseUrl, circularApi, emptySelections } from '../../api/circulars.ts'
import { showNotice } from '../undo.ts'
import type {
  Circular,
  CircularBase,
  CircularFilters,
  CircularOptions,
} from '../../api/circulars.ts'
import { alertDialog, confirmDialog, promptDialog } from '../dialog.ts'
import { errorMessage, useAutoSave, useForm } from '../forms.ts'
import { Alert, Field, SaveStatus, SelectField } from '../ui.tsx'
import { MarkupEditor, MarkupPreview } from './MarkupEditor.tsx'
import { DeliveryField } from './DeliveryField.tsx'
import { RecipientPanel } from './RecipientPanel.tsx'
import { t, tn } from '../../i18n/index.ts'
import { Term, Why } from '../../learning/Aids.tsx'
import { Checklist } from '../../learning/Checklist.tsx'
import { circularSendChecks } from '../../learning/checks.ts'

type DraftValues = {
  kind: Circular['kind']
  audience: Circular['audience']
  subject: string
  body: string
  reply_to: string
  via_app: boolean
  also_mail: boolean
  filters: CircularFilters
  mailing_list: number | null
}

export function DraftEditor({
  base,
  root,
  initial,
  options,
  onSent,
}: {
  base: CircularBase
  root: string
  initial: Circular
  options: CircularOptions
  onSent: () => Promise<void>
}) {
  const navigate = useNavigate()
  const form = useForm<DraftValues>({
    kind: initial.kind,
    audience: initial.audience,
    subject: initial.subject,
    body: initial.body,
    reply_to: initial.reply_to,
    via_app: initial.via_app ?? true,
    also_mail: initial.also_mail ?? false,
    filters: initial.filters ?? {},
    mailing_list: initial.mailing_list ?? null,
  })
  const { values: v, errors, set } = form
  const [attachments, setAttachments] = useState(initial.attachments)
  const [notice, setNotice] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)
  const [preview, setPreview] = useState(false)
  // Probemail in dieser Sitzung verschickt (für die Prüfliste)
  const [tested, setTested] = useState(false)
  // Nach jedem Speichern die Empfängerliste neu laden
  const [version, setVersion] = useState(0)
  const auto = useAutoSave(form, (changes) => circularApi.update(base, initial.id, changes), {
    version: initial.version,
    onSaved: () => setVersion((n) => n + 1),
  })
  const fileInput = useRef<HTMLInputElement>(null)

  const setFilters = (patch: Partial<CircularFilters>) => set('filters', { ...v.filters, ...patch })
  const short = v.kind === 'short'
  // Gibt es Verteiler, geht ein Rundschreiben immer an einen davon (Ralf 2026-10-31)
  const lists = options.lists ?? []
  const byList = lists.length > 0
  const chosenList = lists.find((l) => l.id === v.mailing_list)
  const shortMax = options.max_short_body ?? 500

  async function act(action: () => Promise<unknown>, success?: string) {
    setNotice(null)
    try {
      if (!(await auto.flush())) {
        setNotice({
          kind: 'error',
          text: t('Die Änderungen sind noch nicht gespeichert. Erst danach geht es weiter.'),
        })
        return
      }
      await action()
      if (success) setNotice({ kind: 'success', text: success })
    } catch (err) {
      if (err instanceof ApiError) form.setErrors((e) => ({ ...e, ...err.fieldErrors }))
      setNotice({ kind: 'error', text: errorMessage(err) })
    }
  }

  async function upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    await act(async () => {
      const c = await circularApi.upload(base, initial.id, file)
      setAttachments(c.attachments)
    })
  }

  async function sendNow() {
    if (byList && !v.mailing_list) {
      await alertDialog(t('Bitte unter „An“ einen Verteiler wählen.'))
      return
    }
    if (!byList && emptySelections(v.filters).length > 0) {
      await alertDialog(
        t(
          'Bei „nur ausgewählte“ fehlt noch eine Auswahl. Bitte mindestens einen Eintrag anhaken ',
        ) + t('oder „alle“ wählen, bevor du versendest.'),
      )
      return
    }
    await act(async () => {
      const r = await circularApi.recipients(base, initial.id)
      const { mail, letter } = r.counts
      const app = r.counts.app ?? 0
      const portal = r.counts.portal ?? 0
      if (app + mail + letter + portal === 0) {
        await alertDialog(t('Für diese Auswahl gibt es keine Empfänger.'))
        return
      }
      const parts = [
        app ? t('{app} per App', { app }) : '',
        mail ? tn('{n} E-Mail', '{n} E-Mails', mail) : '',
        letter ? tn('{n} Brief zum Drucken', '{n} Briefe zum Drucken', letter) : '',
        portal ? t('{portal} nur im Mitgliederbereich', { portal }) : '',
      ].filter(Boolean)
      const ok = await confirmDialog({
        title: t('Rundschreiben versenden?'),
        message: t(
          '„{subject}“ geht jetzt raus: {x}. Versendete Mails lassen sich nicht zurückholen.',
          { subject: v.subject, x: parts.join(' und ') },
        ),
        confirmLabel: t('Jetzt versenden'),
        danger: false,
      })
      if (!ok) return
      await sendingVersion(auto.version(), () => circularApi.send(base, initial.id))
      await onSent()
    })
  }

  // Vorschau erst nach dem Speichern: sonst zeigt sie einen älteren Stand (UI-Audit NAF-01)
  async function letters() {
    setNotice(null)
    // Fenster sofort öffnen, sonst blockt der Browser es nach dem Warten
    const win = window.open('', '_blank')
    if (await auto.flush()) {
      const url = circularApi.lettersUrl(base, initial.id, true)
      if (win) {
        // Neues Fenster ohne Rückgriff auf diese Seite (Sicherheitsprüfung 04.12.2026, FE-L1)
        win.opener = null
        win.location.href = url
      } else window.location.assign(url)
    } else {
      win?.close()
      setNotice({
        kind: 'error',
        text: t('Die Vorschau wurde noch nicht erstellt. Bitte zuerst die Änderungen speichern.'),
      })
    }
  }

  async function saveTemplate() {
    const name = await promptDialog({
      title: t('Als Vorlage speichern'),
      label: t('Name der Vorlage'),
      defaultValue: v.subject,
    })
    if (!name) return
    await act(
      () =>
        circularApi.saveTemplate(base, { name, kind: v.kind, subject: v.subject, body: v.body }),
      t('Vorlage „{name}“ gespeichert.', { name }),
    )
  }

  async function remove() {
    if (
      !(await confirmDialog({
        final: true,
        message: t('Diesen Entwurf löschen?'),
        confirmLabel: t('Löschen'),
      }))
    )
      return
    await act(async () => {
      await sendingVersion(auto.version(), () => circularApi.remove(base, initial.id))
      showNotice(baseUrl(base), t('Entwurf gelöscht.'))
      navigate(root)
    })
  }

  return (
    <div className="stack">
      <div className="card card-wide">
        <div className="card-head">
          <h2>{t('Rundschreiben verfassen')}</h2>
          <span className="push-right">
            <SaveStatus auto={auto} />
          </span>
        </div>
        <div className="grid-2">
          <SelectField
            label={t('Art')}
            value={v.kind}
            onChange={(e) => set('kind', e.target.value as DraftValues['kind'])}
            hint={
              v.kind === 'info'
                ? t('Mitglieder können sich von Informationen abmelden.')
                : v.kind === 'short'
                  ? t(
                      'Kurz und ohne Anhang (bis {shortMax} Zeichen), z. B. „Treffen heute 18 Uhr am Vereinsheim“. Nie als Brief.',
                      { shortMax },
                    )
                  : t('Geht an alle, auch an Abgemeldete (z. B. Einladung zur Versammlung).')
            }
          >
            {options.kinds.map((k) => (
              <option key={k.value} value={k.value}>
                {k.label}
              </option>
            ))}
          </SelectField>
          {initial.event ? (
            <p>{t('An: Eingeladene von „{title}“', { title: initial.event.title })}</p>
          ) : byList ? (
            <SelectField
              label={t('An')}
              value={v.mailing_list ?? ''}
              error={errors.mailing_list}
              hint={
                chosenList
                  ? t('Empfänger wie im Verteiler eingestellt.')
                  : t('Bitte einen Verteiler wählen.')
              }
              onChange={(e) => set('mailing_list', e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">{t('Verteiler wählen …')}</option>
              {lists.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </SelectField>
          ) : (
            options.audiences && (
              <SelectField
                label={t('An')}
                value={v.audience}
                error={errors.audience}
                onChange={(e) => {
                  set('audience', e.target.value as DraftValues['audience'])
                }}
              >
                {options.audiences.map((a) => (
                  <option key={a.value} value={a.value}>
                    {a.label}
                  </option>
                ))}
                {v.audience === 'registered' && (
                  <option value="registered">{t('Angemeldete des Termins')}</option>
                )}
              </SelectField>
            )
          )}
        </div>
        <div className="aid-row">
          <Why k="circular_kind" />
          {v.kind === 'notice' && <Why k="circular_invite_form" />}
        </div>
        {v.kind === 'notice' && (
          <p className="muted small">
            {t('Für Einladungen zur Versammlung zählt die Form aus der Satzung. Oft genügt:')}{' '}
            <Term k="text_form">{t('Textform')}</Term>
          </p>
        )}
        <Field
          label={t('Betreff')}
          value={v.subject}
          error={errors.subject}
          maxLength={200}
          onChange={(e) => set('subject', e.target.value)}
        />
        <div className="card-head">
          <span className="small">
            <strong>{t('Text')}</strong>
          </span>
          <button
            type="button"
            className="link-button push-right"
            onClick={() => setPreview((p) => !p)}
          >
            {preview ? t('Bearbeiten') : t('Vorschau')}
          </button>
        </div>
        {preview ? (
          <MarkupPreview text={v.body} />
        ) : (
          <MarkupEditor
            value={v.body}
            onChange={(text) => set('body', text)}
            placeholders={options.placeholders}
            error={errors.body}
          />
        )}
        {short && (
          <p className={v.body.length > shortMax ? 'field-error small' : 'muted small'}>
            {v.body.length} {t('von {shortMax} Zeichen', { shortMax })}
          </p>
        )}
        <DeliveryField
          viaApp={v.via_app}
          alsoMail={v.also_mail}
          onChange={(change) => {
            set('via_app', change.via_app)
            set('also_mail', change.also_mail)
          }}
        />
        <Field
          label={t('Antworten gehen an')}
          type="email"
          value={v.reply_to}
          error={errors.reply_to}
          placeholder={options.reply_to}
          hint={t('Leer: deine E-Mail-Adresse.')}
          onChange={(e) => set('reply_to', e.target.value)}
        />
        {!short && <h3>{t('Anhänge (PDF)')}</h3>}
        {!short && attachments.length > 0 && (
          <ul className="plain-list">
            {attachments.map((a) => (
              <li key={a.id}>
                <a href={a.url} target="_blank" rel="noreferrer">
                  {a.name}
                </a>{' '}
                <span className="muted small">{Math.max(1, Math.round(a.size / 1024))} KB</span>
                <button
                  type="button"
                  className="link-button spaced"
                  onClick={() =>
                    void act(async () => {
                      await circularApi.removeAttachment(base, initial.id, a.id)
                      setAttachments((list) => list.filter((x) => x.id !== a.id))
                    })
                  }
                >
                  {t('entfernen')}
                </button>
              </li>
            ))}
          </ul>
        )}
        {!short && attachments.length < options.max_attachments && (
          <>
            <input
              ref={fileInput}
              type="file"
              accept="application/pdf"
              hidden
              aria-label={t('PDF anhängen')}
              onChange={(e) => void upload(e)}
            />
            <button
              type="button"
              className="button button-ghost"
              onClick={() => fileInput.current?.click()}
            >
              {t('PDF anhängen')}
            </button>
            <NextcloudPick
              accept={['.pdf']}
              onFile={(file) =>
                act(async () => {
                  const c = await circularApi.upload(base, initial.id, file)
                  setAttachments(c.attachments)
                })
              }
            />
            <p className="muted small">
              {t(
                'Bis {max_attachment_mb} MB je Datei. In Briefen stehen Anhänge als „Anlagen“ und werden separat gedruckt.',
                { max_attachment_mb: options.max_attachment_mb },
              )}
            </p>
          </>
        )}
      </div>

      {byList && !chosenList ? (
        <div className="card card-wide">
          <h2>{t('Empfänger')}</h2>
          <p className="muted">{t('Bitte oben unter „An“ einen Verteiler wählen.')}</p>
        </div>
      ) : (
        <RecipientPanel
          base={base}
          circularId={initial.id}
          options={options}
          audience={chosenList?.audience ?? v.audience}
          filters={v.filters}
          onFilters={setFilters}
          version={version}
          fixed={!!chosenList}
          event={initial.event}
        />
      )}

      <div className="card card-wide">
        <Checklist
          title={t('Vor dem Versenden')}
          items={circularSendChecks({
            subject: v.subject,
            kind: v.kind,
            tested,
            attachments: attachments.length,
          })}
        />
        <div className="button-row">
          <button type="button" className="button button-primary" onClick={() => void sendNow()}>
            {t('Versenden …')}
          </button>
          <button
            type="button"
            className="button button-ghost"
            onClick={() =>
              void act(async () => {
                const r = await circularApi.test(base, initial.id)
                setTested(true)
                setNotice({
                  kind: 'success',
                  text: t('Probemail an {sent_to} geschickt.', { sent_to: r.sent_to }),
                })
              })
            }
          >
            {t('Probemail an mich')}
          </button>
          <button type="button" className="button button-ghost" onClick={() => void letters()}>
            {t('Briefvorschau (PDF)')}
          </button>
          <button type="button" className="button button-ghost" onClick={() => void saveTemplate()}>
            {t('Als Vorlage speichern')}
          </button>
          <button
            type="button"
            className="button button-danger push-right"
            onClick={() => void remove()}
          >
            {t('Entwurf löschen')}
          </button>
        </div>
        {notice && <Alert kind={notice.kind}>{notice.text}</Alert>}
      </div>
    </div>
  )
}
