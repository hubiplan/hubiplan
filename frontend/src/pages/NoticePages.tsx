// Verständliche Hinweise statt stiller Umleitung auf die Startseite.
import { Link } from 'react-router-dom'
import { displayName, rolePreviewApi } from '../api/orgs.ts'
import type { OrgSummary } from '../api/orgs.ts'
import { useOrg } from '../org/OrgContext.tsx'
import { usePageTitle } from '../components/pageTitle.ts'
import { t } from '../i18n/index.ts'
import { AppOpenLink } from '../components/AppOpenLink.tsx'
import { useAuthOptional } from '../auth/AuthContext.tsx'

/**
 * Eine Karte für jeden Fall von „kein Zugriff“ (UX-Audit 16.11. VW-09, VW-35): fehlendes Recht,
 * ausgeschaltetes Modul oder falscher Arbeitsbereich, immer mit Überschrift und Ausweg.
 * `embedded`: innerhalb einer Seite mit eigenem Kopf (Überschrift zweiter Ebene, Titel bleibt).
 */
export function NoAccessPage({
  reason,
  embedded = false,
  need,
}: {
  reason: 'right' | 'workspace'
  embedded?: boolean
  /**
   * Was die Seite braucht. Damit bietet die Karte den Wechsel in die Einheiten an, in denen die
   * Person die Seite öffnen darf (UX-Audit 16.11. VW-10).
   */
  need?: { kind: 'org'; allows: (org: OrgSummary) => boolean } | { kind: 'dept' }
}) {
  usePageTitle(embedded ? null : t('Kein Zugriff'))
  const Heading = embedded ? 'h2' : 'h1'
  const { active, activeDept, activePortal, orgs, departments, select, refresh } = useOrg()
  // Ruhende Rechte zeigt PausedPage genau (S4); dieser Hinweis bleibt für ältere Server
  // ohne Angabe ruhender Rechte (UI-/UX-Audit 17.12. W-02)
  const user = useAuthOptional()?.user
  const mfaPaused = reason === 'right' && !!user?.mfa_required_by && !active?.paused_permissions
  // Wie beim Wechsel oben rechts: Die Ansicht als Rolle gilt nur in ihrer Einheit
  // (Sicherheitsprüfung 13.12.2026, L-11)
  const switchTo = async (key: string) => {
    const previewOrg = orgs.find((o) => o.role_preview?.active)
    if (previewOrg && key !== String(previewOrg.id)) {
      try {
        await rolePreviewApi.stop(previewOrg.id)
        await refresh()
      } catch {
        // Ohne Antwort bleibt die Ansicht bestehen; der Hinweis zeigt sie weiter
      }
    }
    select(key)
  }
  const targets: { key: string; name: string }[] = !need
    ? []
    : need.kind === 'dept'
      ? departments
          .filter((d) => d.id !== activeDept?.id)
          .map((d) => ({ key: `d:${d.id}`, name: displayName(d) }))
      : orgs
          .filter((o) => o.id !== active?.id && need.allows(o))
          .map((o) => ({ key: String(o.id), name: displayName(o) }))
  const current = active
    ? displayName(active)
    : activeDept
      ? displayName(activeDept)
      : activePortal
        ? t('Meine Daten ({x})', { x: activePortal.club_display_name || activePortal.club_name })
        : null
  return (
    <section className="card" data-testid="kein-zugriff">
      <Heading>{t('Kein Zugriff in dieser Einheit')}</Heading>
      <p>
        {reason === 'right'
          ? t('Für diese Seite fehlt dir in der gewählten Einheit das nötige Recht.')
          : t('Diese Seite gehört zu einer anderen Einheit.')}
        {current && t(' Aktuell gewählt: {current}.', { current })}
      </p>
      {mfaPaused && (
        <div className="alert alert-info" role="status" data-testid="recht-ruht">
          <p>
            {user?.mfa_overdue
              ? t(
                  'Deine Rechte ruhen, weil die Frist für die Zwei-Faktor-Anmeldung abgelaufen ist. Sobald du sie eingerichtet hast, gelten sie wieder.',
                )
              : t(
                  'Vielleicht ruht das Recht nur: Ohne Zwei-Faktor-Anmeldung ruhen Rundschreiben, Exporte und das Buchen in der Kasse. Sobald du sie eingerichtet hast, gelten sie wieder.',
                )}
          </p>
          <div className="button-row">
            <Link to="/mein-konto/anmeldung#zwei-faktor" className="button button-primary">
              {t('Zwei-Faktor-Anmeldung einrichten')}
            </Link>
          </div>
        </div>
      )}
      <p className="muted">
        {targets.length > 0
          ? t('In diesen Einheiten darfst du die Seite öffnen:')
          : t(
              'Falls du in mehreren Einheiten arbeitest, wechsle oben rechts die Einheit. Sonst hilft dir weiter, wer bei euch die Konten verwaltet.',
            )}
      </p>
      <div className="button-row">
        {targets.slice(0, 8).map((x, i) => (
          <button
            key={x.key}
            type="button"
            className={i === 0 ? 'button button-primary' : 'button'}
            onClick={() => void switchTo(x.key)}
          >
            {t('Weiter in {x}', { x: x.name })}
          </button>
        ))}
        <Link to="/" className={targets.length > 0 ? 'button' : 'button button-primary'}>
          {t('Zur Startseite')}
        </Link>
      </div>
    </section>
  )
}

export function NotFoundPage() {
  usePageTitle(t('Seite nicht gefunden'))
  return (
    <section className="card">
      <h1>{t('Seite nicht gefunden')}</h1>
      <p>{t('Diese Adresse gibt es nicht (mehr). Vielleicht ist der Link veraltet.')}</p>
      <div className="button-row">
        <Link to="/" className="button button-primary">
          {t('Zur Startseite')}
        </Link>
      </div>
    </section>
  )
}

/**
 * Unbekannter oder nicht erlaubter Unterpfad eines Bereichs (alter Link, fehlendes Recht):
 * Hinweis und Weg zurück statt leerer Seite (UX-Audit 31.10. W07).
 */
export function SubpageUnavailable({ to, label }: { to: string; label: string }) {
  return (
    <div className="card">
      <p>
        {t(
          'Diese Ansicht gibt es nicht oder sie ist in deiner Einheit nicht verfügbar, z. B. weil das Recht dafür fehlt oder der Link veraltet ist.',
        )}
      </p>
      <div className="button-row">
        <Link to={to} className="button button-primary">
          {label}
        </Link>
      </div>
    </div>
  )
}

// Ziel des QR-Codes „App verbinden“, wenn ihn die normale Kamera statt der App öffnet.
// Der Code steht im Fragment (#) und wird hier weder angezeigt noch gesendet.
export function AppPairNoticePage() {
  usePageTitle(t('App verbinden'))
  return (
    <section className="card">
      <h1>{t('App verbinden')}</h1>
      <p>
        {t(
          'Dieser QR-Code verbindet die HUBIplan-App mit deinem Konto. Ist die App auf diesem Telefon installiert, tippe auf den Knopf. Sonst öffne die App, tippe auf „Mit QR-Code verbinden“ und scanne den Code dort.',
        )}
      </p>
      {/* X-04: derselbe Einmalcode wie im QR-Code (aus dem Fragment, nie an den Server) */}
      <AppOpenLink pairUrl={window.location.href} />
      <p className="muted">
        {t(
          'Der Code gilt nur kurz und nur einmal. Falls er abgelaufen ist, erzeugst du unter „Mein Konto“ einen neuen.',
        )}
      </p>
    </section>
  )
}

/**
 * Die Seite braucht ein Recht, das nur ruht, weil die Zwei-Faktor-Anmeldung fehlt (UI-/UX-Audit
 * 17.12. S4): Grund und Weg statt „Kein Zugriff“.
 */
export function PausedPage() {
  usePageTitle(t('Ruht bis zur Zwei-Faktor-Anmeldung'))
  const user = useAuthOptional()?.user
  return (
    <section className="card" data-testid="recht-ruht-seite">
      <h1>{t('Ruht bis zur Zwei-Faktor-Anmeldung')}</h1>
      <p>
        {user?.mfa_overdue
          ? t(
              'Diese Funktion ruht, weil die Frist für die Zwei-Faktor-Anmeldung abgelaufen ist. Sobald du sie eingerichtet hast, gilt dein Recht sofort wieder.',
            )
          : t(
              'Diese Funktion ruht, bis du die Zwei-Faktor-Anmeldung eingerichtet hast. Sie schützt den Verein, falls ein Passwort in falsche Hände gerät. Das Einrichten dauert etwa zwei Minuten; danach gilt dein Recht sofort.',
            )}
      </p>
      <div className="button-row">
        <Link to="/mein-konto/anmeldung#zwei-faktor" className="button button-primary">
          {t('Zwei-Faktor-Anmeldung einrichten')}
        </Link>
        <Link to="/" className="button">
          {t('Zur Startseite')}
        </Link>
      </div>
    </section>
  )
}
