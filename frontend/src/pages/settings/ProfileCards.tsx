// Mein Konto: Name, Passwort und Anmelde-E-Mail selbst ändern.
import { useState } from 'react'
import type { FormEvent } from 'react'
import { accountApi } from '../../api/account.ts'
import type { AccountData } from '../../api/account.ts'
import { clearStandCache } from '../../api/standCache.ts'
import { useAuth } from '../../auth/AuthContext.tsx'
import { useAutoSave, useForm, useLoad } from '../../components/forms.ts'
import { clearShared } from '../../components/shared.ts'
import { clearUndo } from '../../components/undo.ts'
import { Alert, Field, SaveStatus, Loading } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { instanceName } from '../../theme/platform.ts'

/** Mein Konto › Profil: Name */
export function NameSection() {
  const { data, error, setData } = useLoad(() => accountApi.get(), [])
  if (error) return <Alert kind="error">{error}</Alert>
  if (!data) return <Loading />
  return <NameCard data={data} onSaved={setData} />
}

/** Mein Konto › Anmeldung & Sicherheit: Anmelde-E-Mail und Passwort */
export function LoginSections() {
  const { data, error, setData } = useLoad(() => accountApi.get(), [])
  if (error) return <Alert kind="error">{error}</Alert>
  if (!data) return <Loading />
  return (
    <>
      <EmailCard data={data} onSaved={setData} />
      <PasswordCard key={`p-${data.has_password}`} data={data} onSaved={setData} />
    </>
  )
}

/** Mein Konto › Anmeldung & Sicherheit: Konto löschen (Gesamtaudit 15.11., PF-02) */
export function DeleteAccountSection() {
  const { data, error } = useLoad(() => accountApi.get(), [])
  if (error) return <Alert kind="error">{error}</Alert>
  if (!data) return <Loading />
  return <DeleteAccountCard data={data} />
}

function DeleteAccountCard({ data }: { data: AccountData }) {
  const form = useForm({ email: '' })
  const [open, setOpen] = useState(false)
  const blockers = data.delete_blockers ?? []
  async function remove(e: FormEvent) {
    e.preventDefault()
    const done = await form.submit(async () => {
      await accountApi.deleteAccount({ email: form.values.email })
      return true
    }, t('Dein Konto ist gelöscht.'))
    if (done) {
      // Wie beim Abmelden: nichts vom gelöschten Konto im Browser lassen
      clearUndo()
      clearShared()
      clearStandCache()
      window.location.assign('/')
    }
  }
  return (
    <form className="card card-wide" onSubmit={remove}>
      <h2>{t('Konto löschen')}</h2>
      <p className="muted small">
        {t(
          'Löscht dein Konto mit Passkeys, verbundenen Geräten, Freigaben für Nextcloud und KI-Assistenten und deinen persönlichen Aufgaben. Was dein Verein über dich als Mitglied führt, bleibt; austreten oder die Löschung deiner Mitgliedsdaten verlangen kannst du nur beim Verein.',
        )}
      </p>
      {blockers.length > 0 ? (
        <Alert kind="info">
          {t('Du hast noch Ämter in: {names}. Bitte lass sie zuerst beenden.', {
            // „e.V.“ am Ende ergäbe sonst zwei Punkte (UX-Audit 16.11. VW-53)
            names: blockers.join(', ').replace(/\.$/, ''),
          })}
        </Alert>
      ) : open ? (
        <>
          <Field
            label={t('Deine Anmelde-E-Mail zur Bestätigung')}
            type="email"
            required
            autoComplete="off"
            value={form.values.email}
            error={form.errors.email}
            onChange={(e) => form.set('email', e.target.value)}
          />
          {form.message && <Alert kind={form.message.kind}>{form.message.text}</Alert>}
          <div className="button-row">
            <button type="submit" className="button button-danger" disabled={form.busy}>
              {t('Konto endgültig löschen')}
            </button>
            <button type="button" className="button" onClick={() => setOpen(false)}>
              {t('Abbrechen')}
            </button>
          </div>
        </>
      ) : (
        <button type="button" className="button" onClick={() => setOpen(true)}>
          {t('Konto löschen …')}
        </button>
      )}
    </form>
  )
}

function NameCard({ data, onSaved }: { data: AccountData; onSaved: (d: AccountData) => void }) {
  const { user, setUser } = useAuth()
  const form = useForm({ first_name: data.first_name, last_name: data.last_name })
  // Der Name speichert automatisch
  const auto = useAutoSave(
    form,
    (changes) => accountApi.updateName({ ...form.values, ...changes }),
    {
      onSaved: (result) => {
        const saved = result as AccountData
        onSaved(saved)
        if (user)
          setUser({
            ...user,
            display: t('{first_name} {last_name}', {
              first_name: saved.first_name,
              last_name: saved.last_name,
            }).trim(),
          })
      },
    },
  )
  return (
    <form className="card card-wide" onSubmit={(e) => e.preventDefault()}>
      <h2>{t('Name')}</h2>
      <SaveStatus auto={auto} />
      <div className="grid-2">
        <Field
          label={t('Vorname')}
          autoComplete="given-name"
          value={form.values.first_name}
          error={form.errors.first_name}
          onChange={(e) => form.set('first_name', e.target.value)}
        />
        <Field
          label={t('Nachname')}
          autoComplete="family-name"
          value={form.values.last_name}
          error={form.errors.last_name}
          onChange={(e) => form.set('last_name', e.target.value)}
        />
      </div>
    </form>
  )
}

function EmailCard({ data, onSaved }: { data: AccountData; onSaved: (d: AccountData) => void }) {
  const form = useForm({ email: '', password: '' })
  const [open, setOpen] = useState(false)

  async function save(e: FormEvent) {
    e.preventDefault()
    const saved = (await form.submit(
      () =>
        accountApi.changeEmail({
          email: form.values.email.trim(),
          ...(data.has_password ? { password: form.values.password } : {}),
        }),
      data.has_password
        ? t('Wir haben einen Bestätigungslink an die neue Adresse geschickt.')
        : t(
            'Wir haben Bestätigungslinks an die neue und an die bisherige Adresse geschickt. Bitte beide öffnen.',
          ),
    )) as AccountData | undefined
    if (saved) {
      onSaved(saved)
      form.setValues({ email: '', password: '' })
      setOpen(false)
    }
  }

  async function cancel() {
    await accountApi.cancelEmail()
    onSaved({ ...data, pending_email: null })
  }

  return (
    <div className="card card-wide">
      <h2>{t('Anmelde-E-Mail')}</h2>
      <p>
        {t('Du meldest dich an mit')} <strong>{data.email}</strong>.
      </p>
      {data.pending_email && (
        <Alert kind="info">
          {data.has_password
            ? t(
                'Neue Adresse {pending_email} wartet auf Bestätigung. Bitte den Link in der Mail an diese Adresse öffnen.',
                { pending_email: data.pending_email },
              )
            : t(
                'Neue Adresse {pending_email} wartet auf Bestätigung. Bitte die Links in den Mails an diese und an deine bisherige Adresse öffnen.',
                { pending_email: data.pending_email },
              )}{' '}
          <button type="button" className="link-button" onClick={() => void cancel()}>
            {t('Verwerfen')}
          </button>
        </Alert>
      )}
      {form.message?.kind === 'success' && <Alert kind="success">{form.message.text}</Alert>}
      {open ? (
        <form onSubmit={save}>
          <div className="grid-2">
            <Field
              label={t('Neue E-Mail-Adresse')}
              type="email"
              required
              autoComplete="email"
              value={form.values.email}
              error={form.errors.email}
              onChange={(e) => form.set('email', e.target.value)}
            />
            {data.has_password && (
              <Field
                label={t('Dein Passwort zur Bestätigung')}
                hint={t('Dein Passwort für {name}, nicht das Passwort deines E-Mail-Postfachs.', {
                  name: instanceName(),
                })}
                type="password"
                required
                autoComplete="current-password"
                value={form.values.password}
                error={form.errors.password}
                onChange={(e) => form.set('password', e.target.value)}
              />
            )}
          </div>
          {form.message?.kind === 'error' && <Alert kind="error">{form.message.text}</Alert>}
          <div className="button-row">
            <button type="submit" className="button button-primary" disabled={form.busy}>
              {t('Bestätigungslink senden')}
            </button>
            <button type="button" className="button button-ghost" onClick={() => setOpen(false)}>
              {t('Abbrechen')}
            </button>
          </div>
        </form>
      ) : (
        <button type="button" className="button button-ghost" onClick={() => setOpen(true)}>
          {t('Anmelde-E-Mail ändern')}
        </button>
      )}
      <p className="muted small">
        {t('Die Kontaktdaten, die dein Verein über dich führt, änderst du unter „Meine Daten“.')}
      </p>
    </div>
  )
}

function PasswordCard({ data, onSaved }: { data: AccountData; onSaved: (d: AccountData) => void }) {
  const { user, setUser } = useAuth()
  const form = useForm({ current_password: '', new_password: '', repeat: '' })
  async function save(e: FormEvent) {
    e.preventDefault()
    if (form.values.new_password !== form.values.repeat) {
      form.setMessage({ kind: 'error', text: t('Die beiden neuen Passwörter sind verschieden.') })
      return
    }
    const saved = (await form.submit(
      () =>
        accountApi.changePassword({
          ...(data.has_password ? { current_password: form.values.current_password } : {}),
          new_password: form.values.new_password,
        }),
      data.has_password ? t('Passwort geändert.') : t('Passwort festgelegt.'),
    )) as AccountData | undefined
    if (saved) {
      form.setValues({ current_password: '', new_password: '', repeat: '' })
      onSaved(saved)
      if (user?.must_change_password) setUser({ ...user, must_change_password: false })
    }
  }
  return (
    <form className="card card-wide" onSubmit={save}>
      <h2>{data.has_password ? t('Passwort ändern') : t('Passwort festlegen')}</h2>
      {user?.must_change_password && (
        <Alert kind="info">
          {t(
            'Du bist mit einem Startpasswort angemeldet. Bitte lege zuerst ein eigenes Passwort fest; das Startpasswort gilt nur wenige Tage.',
          )}
        </Alert>
      )}
      {!data.has_password && (
        <p className="muted small">
          {t(
            'Du meldest dich bisher per Anmeldelink an. Mit einem Passwort geht es auch ohne Link.',
          )}
        </p>
      )}
      <div className="grid-3">
        {data.has_password && (
          <Field
            label={t('Bisheriges Passwort')}
            type="password"
            required
            autoComplete="current-password"
            value={form.values.current_password}
            error={form.errors.current_password}
            onChange={(e) => form.set('current_password', e.target.value)}
          />
        )}
        <Field
          label={t('Neues Passwort')}
          type="password"
          required
          autoComplete="new-password"
          value={form.values.new_password}
          error={form.errors.new_password}
          hint={t('mindestens 8 Zeichen, nicht zu einfach')}
          onChange={(e) => form.set('new_password', e.target.value)}
        />
        <Field
          label={t('Neues Passwort wiederholen')}
          type="password"
          required
          autoComplete="new-password"
          value={form.values.repeat}
          onChange={(e) => form.set('repeat', e.target.value)}
        />
      </div>
      {form.message && <Alert kind={form.message.kind}>{form.message.text}</Alert>}
      <button type="submit" className="button button-primary" disabled={form.busy}>
        {data.has_password ? t('Passwort ändern') : t('Passwort festlegen')}
      </button>
    </form>
  )
}
