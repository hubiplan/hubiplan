import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { PERM } from './api/orgs.ts'
import type { OrgSummary } from './api/orgs.ts'
import { RequireAuth, RequireAuthOrOffline } from './auth/RequireAuth.tsx'
import { Layout } from './components/Layout.tsx'
import { PublicShell } from './components/ImprintFooter.tsx'
import { AccessibilityPage, ImprintPage, LicensePage, PrivacyPage } from './pages/ImprintPages.tsx'
import { useOrg } from './org/OrgContext.tsx'
import { LoginPage } from './pages/LoginPage.tsx'
import {
  VerbundConfirmPage,
  VerbundFinishPage,
  VerbundStartPage,
} from './pages/VerbundLoginPages.tsx'
import { AppPairNoticePage, NoAccessPage, NotFoundPage, PausedPage } from './pages/NoticePages.tsx'
import { rightPaused } from './org/paused.ts'
import {
  EmailConfirmPage,
  LoginLinkRedeemPage,
  LoginLinkRequestPage,
} from './pages/LoginLinkPages.tsx'
import { PasswordRequestPage, PasswordResetPage } from './pages/PasswordPages.tsx'
import { McpConnectPage } from './pages/McpConnectPage.tsx'
import { AppLoginPage } from './pages/AppLoginPage.tsx'
import { AppUnlockPage } from './pages/AppUnlockPage.tsx'
import { NextcloudLoginPage } from './pages/NextcloudLoginPage.tsx'
import { NextcloudLogoutPage } from './pages/NextcloudLogoutPage.tsx'
import { lazyPage } from './lazyPages.ts'
import { NoLearningAids } from './learning/LearningContext.tsx'
import { LeaveGuard } from './components/leaveGuard.ts'
import { ColorSchemeSync } from './components/ColorSchemeSync.tsx'
import { SessionWatch } from './auth/SessionWatch.tsx'
import { formatTitle } from './components/pageTitle.ts'
import { t } from './i18n/index.ts'
import { prepareAnnouncements } from './components/announce.ts'

// Öffentliche Seiten über Links: erst beim Aufruf laden, nie vorladen (Leistung 14.12.2026)
const PublicCardPage = lazyPage(() => import('./pages/PublicCardPage.tsx'), 'PublicCardPage', null)
const PublicPhotoPage = lazyPage(
  () => import('./pages/PublicPhotoPage.tsx'),
  'PublicPhotoPage',
  null,
)
const PublicImageUploadPage = lazyPage(
  () => import('./pages/PublicImageUploadPage.tsx'),
  'PublicImageUploadPage',
  null,
)
const PublicOptOutPage = lazyPage(
  () => import('./pages/PublicOptOutPage.tsx'),
  'PublicOptOutPage',
  null,
)
const PublicRsvpPage = lazyPage(() => import('./pages/PublicRsvpPage.tsx'), 'PublicRsvpPage', null)
const PublicScanPage = lazyPage(() => import('./pages/PublicScanPage.tsx'), 'PublicScanPage', null)
const JoinFormPage = lazyPage<{ kiosk?: boolean }>(
  () => import('./pages/join/JoinFormPage.tsx'),
  'JoinFormPage',
  null,
)
const JoinStatusPage = lazyPage(
  () => import('./pages/join/JoinStatusPage.tsx'),
  'JoinStatusPage',
  null,
)
const PublicMyRegistrationPage = lazyPage(
  () => import('./pages/events/PublicRegistrationPages.tsx'),
  'PublicMyRegistrationPage',
  null,
)
const PublicRegistrationConfirmPage = lazyPage(
  () => import('./pages/events/PublicRegistrationPages.tsx'),
  'PublicRegistrationConfirmPage',
  null,
)
const PublicRegistrationPage = lazyPage(
  () => import('./pages/events/PublicRegistrationPages.tsx'),
  'PublicRegistrationPage',
  null,
)
const PublicCircularConfirmPage = lazyPage(
  () => import('./pages/PublicCircularConfirmPage.tsx'),
  'PublicCircularConfirmPage',
  null,
)
const ImprintSettingsPage = lazyPage(
  () => import('./pages/settings/ImprintSettingsPage.tsx'),
  'ImprintSettingsPage',
)
const ModulesPage = lazyPage(() => import('./pages/settings/ModulesPage.tsx'), 'ModulesPage')
const MenuLayoutPage = lazyPage(
  () => import('./pages/settings/MenuLayoutPage.tsx'),
  'MenuLayoutPage',
)
const SetupOverviewPage = lazyPage(
  () => import('./pages/settings/SetupOverviewPage.tsx'),
  'SetupOverviewPage',
)
const PrivacySettingsPage = lazyPage(
  () => import('./pages/settings/PrivacySettingsPage.tsx'),
  'PrivacySettingsPage',
)
const PlatformImprintPage = lazyPage(
  () => import('./pages/settings/ImprintSettingsPage.tsx'),
  'PlatformImprintPage',
  '/plattform',
)
const TodosPage = lazyPage(() => import('./pages/TodosPage.tsx'), 'TodosPage', '/aufgaben')
const MusicRemindersRoute = lazyPage(
  () => import('./pages/music/CustodyRemindersPage.tsx'),
  'MusicRemindersRoute',
  '/aufgaben',
)
const HomePage = lazyPage(() => import('./pages/HomePage.tsx'), 'HomePage')
const DepartmentArea = lazyPage(
  () => import('./pages/department/DepartmentArea.tsx'),
  'DepartmentArea',
  '/abteilung',
)
const PortalPage = lazyPage(
  () => import('./pages/portal/PortalPage.tsx'),
  'PortalPage',
  '/mein-bereich',
)
const LeadingPage = lazyPage(
  () => import('./pages/leading/LeadingPage.tsx'),
  'LeadingPage',
  '/leitung',
)
const OutboxPage = lazyPage(() => import('./pages/settings/OutboxPage.tsx'), 'OutboxPage')
const PeeringPage = lazyPage(() => import('./pages/settings/PeeringPage.tsx'), 'PeeringPage')
const NextcloudPage = lazyPage(() => import('./pages/settings/NextcloudPage.tsx'), 'NextcloudPage')
const CircularsPage = lazyPage(
  () => import('./pages/circulars/CircularsPage.tsx'),
  'CircularsPage',
  '/rundschreiben',
)
const MembersPage = lazyPage(() => import('./pages/MembersPage.tsx'), 'MembersPage', '/mitglieder')
const FinanzenPage = lazyPage(
  () => import('./pages/finance/FinanzenPage.tsx'),
  'FinanzenPage',
  '/finanzen',
)
const MusicPage = lazyPage(() => import('./pages/music/MusicPage.tsx'), 'MusicPage', '/musik')
const GuestMusicPage = lazyPage(
  () => import('./pages/music/GuestMusicPage.tsx'),
  'GuestMusicPage',
  null,
)
const DocumentsPage = lazyPage(
  () => import('./pages/documents/DocumentsPage.tsx'),
  'DocumentsPage',
  '/dokumente',
)
const MaterialsPage = lazyPage<{ kind?: 'material' | 'facility' }>(
  () => import('./pages/materials/MaterialsPage.tsx'),
  'MaterialsPage',
  '/material',
)
const BookingsPage = lazyPage(
  () => import('./pages/bookings/BookingsPage.tsx'),
  'BookingsPage',
  '/belegung',
)
const MeetingsPage = lazyPage(
  () => import('./pages/meetings/MeetingsPage.tsx'),
  'MeetingsPage',
  '/versammlungen',
)
const ChronikPage = lazyPage(
  () => import('./pages/chronik/ChronikPage.tsx'),
  'ChronikPage',
  '/chronik',
)
const AreaOverviewPage = lazyPage(() => import('./pages/AreaOverviewPage.tsx'), 'AreaOverviewPage')
const PartnersPage = lazyPage(
  () => import('./pages/partners/PartnersPage.tsx'),
  'PartnersPage',
  '/geschaeftspartner',
)
const ScoresOnlyPage = lazyPage(
  () => import('./pages/music/ScoresOnlyPage.tsx'),
  'ScoresOnlyPage',
  '/noten',
)
const HelpersPage = lazyPage(
  () => import('./pages/helpers/HelpersPage.tsx'),
  'HelpersPage',
  '/helferdienste',
)
const SurveysPage = lazyPage(
  () => import('./pages/surveys/SurveysPage.tsx'),
  'SurveysPage',
  '/umfragen',
)
const PinboardPage = lazyPage(
  () => import('./pages/pinboard/PinboardPage.tsx'),
  'PinboardPage',
  '/pinnwand',
)
const TrainingPage = lazyPage(
  () => import('./pages/training/TrainingPage.tsx'),
  'TrainingPage',
  '/training',
)
const OrdersPage = lazyPage(
  () => import('./pages/orders/OrdersPage.tsx'),
  'OrdersPage',
  '/bestellungen',
)
const TabsPage = lazyPage(() => import('./pages/tabs/TabsPage.tsx'), 'TabsPage', '/verzehrkonto')
const TeamsPage = lazyPage(
  () => import('./pages/teams/TeamsPage.tsx'),
  'TeamsPage',
  '/mannschaften',
)
const PublicSurveyPage = lazyPage(
  () => import('./pages/PublicSurveyPage.tsx'),
  'PublicSurveyPage',
  null,
)
const PublicExpensePage = lazyPage(
  () => import('./pages/PublicExpensePage.tsx'),
  'PublicExpensePage',
  null,
)
const PublicDonatePage = lazyPage(
  () => import('./pages/PublicDonatePage.tsx'),
  'PublicDonatePage',
  null,
)
const DirectoryPage = lazyPage(() => import('./pages/DirectoryPage.tsx'), 'DirectoryPage', null)
const PublicFeeProofPage = lazyPage(
  () => import('./pages/PublicFeeProofPage.tsx'),
  'PublicFeeProofPage',
  null,
)
const DeptExpensesPage = lazyPage(
  () => import('./pages/expenses/DeptExpensesPage.tsx'),
  'DeptExpensesPage',
  '/auslagen',
)
const ObligationsPage = lazyPage(
  () => import('./pages/obligations/ObligationsPage.tsx'),
  'ObligationsPage',
  '/fristenkalender',
)
const DsgvoPage = lazyPage(() => import('./pages/dsgvo/DsgvoPage.tsx'), 'DsgvoPage', '/dsgvo')
const PlatformPrivacyPage = lazyPage(
  () => import('./pages/platform/PlatformPrivacyPage.tsx'),
  'PlatformPrivacyPage',
  '/plattform',
)
const PledgePage = lazyPage(() => import('./pages/dsgvo/PledgePage.tsx'), 'PledgePage')
const WebsitePage = lazyPage(
  () => import('./pages/website/WebsitePage.tsx'),
  'WebsitePage',
  '/webseite',
)
const EventsPage = lazyPage(() => import('./pages/events/EventsPage.tsx'), 'EventsPage', '/termine')
const CompetitionsPage = lazyPage(
  () => import('./pages/competitions/CompetitionsPage.tsx'),
  'CompetitionsPage',
  '/wettbewerbe',
)
const EntriesPage = lazyPage(
  () => import('./pages/entries/EntriesPage.tsx'),
  'EntriesPage',
  '/meldungen',
)
const StandPage = lazyPage(() => import('./pages/competitions/StandPage.tsx'), 'StandPage')
const StandTokenPage = lazyPage(
  () => import('./pages/competitions/StandPage.tsx'),
  'StandTokenPage',
  null,
)
const PlatformLayout = lazyPage(
  () => import('./pages/platform/PlatformLayout.tsx'),
  'PlatformLayout',
  '/plattform',
)
const PlatformMailPage = lazyPage(
  () => import('./pages/platform/PlatformMailPage.tsx'),
  'PlatformMailPage',
  '/plattform',
)
const PlatformOrgsPage = lazyPage(
  () => import('./pages/platform/PlatformOrgsPage.tsx'),
  'PlatformOrgsPage',
  '/plattform',
)
const PlatformModulesPage = lazyPage(
  () => import('./pages/platform/PlatformModulesPage.tsx'),
  'PlatformModulesPage',
  '/plattform',
)
const PlatformSettingsPage = lazyPage(
  () => import('./pages/platform/PlatformSettingsPage.tsx'),
  'PlatformSettingsPage',
  '/plattform',
)
const PlatformTransferPage = lazyPage(
  () => import('./pages/platform/PlatformTransferPage.tsx'),
  'PlatformTransferPage',
  '/plattform',
)
const PlatformVersionPage = lazyPage(
  () => import('./pages/platform/PlatformVersionPage.tsx'),
  'PlatformVersionPage',
  '/plattform',
)
const PlatformSecurityPage = lazyPage(
  () => import('./pages/platform/PlatformSecurityPage.tsx'),
  'PlatformSecurityPage',
  '/plattform',
)
const PlatformHelpPage = lazyPage(
  () => import('./pages/platform/PlatformHelpPage.tsx'),
  'PlatformHelpPage',
  '/plattform',
)
const HelpPage = lazyPage<{ tab?: 'anleitungen' | 'seiten' | 'begriffe' | 'neuigkeiten' }>(
  () => import('./help/HelpPage.tsx'),
  'HelpPage',
)
const HelpEntryPage = lazyPage(() => import('./help/HelpPage.tsx'), 'HelpEntryPage')
const AccountPage = lazyPage(() => import('./pages/settings/AccountPage.tsx'), 'AccountPage')
const AccountNotificationsPage = lazyPage(
  () => import('./pages/settings/AccountPage.tsx'),
  'AccountNotificationsPage',
)
const AccountLoginPage = lazyPage(
  () => import('./pages/settings/AccountPage.tsx'),
  'AccountLoginPage',
)
const AccountAppPage = lazyPage(() => import('./pages/settings/AccountPage.tsx'), 'AccountAppPage')
const AccountTemplatesPage = lazyPage(
  () => import('./pages/settings/AccountPage.tsx'),
  'AccountTemplatesPage',
)
const LetterheadPage = lazyPage(() => import('./pages/LetterheadPage.tsx'), 'LetterheadPage')
const LetterheadSettingsPage = lazyPage(
  () => import('./pages/settings/LetterheadSettingsPage.tsx'),
  'LetterheadSettingsPage',
)
const ApiAccessPage = lazyPage(() => import('./pages/settings/ApiAccessPage.tsx'), 'ApiAccessPage')
const PlacesPage = lazyPage(() => import('./pages/settings/PlacesPage.tsx'), 'PlacesPage')
const AppearancePage = lazyPage(
  () => import('./pages/settings/AppearancePage.tsx'),
  'AppearancePage',
)
const ColorSheetPage = lazyPage(
  () => import('./pages/settings/ColorSheetPage.tsx'),
  'ColorSheetPage',
)
const AuditPage = lazyPage(() => import('./pages/settings/AuditPage.tsx'), 'AuditPage')
const UnitsArea = lazyPage(() => import('./pages/settings/UnitsPage.tsx'), 'UnitsArea')
const UnitsRedirect = lazyPage(() => import('./pages/settings/UnitsPage.tsx'), 'UnitsRedirect')
const DataTransferPage = lazyPage(
  () => import('./pages/settings/DataTransferPage.tsx'),
  'DataTransferPage',
)
const OrganizationPage = lazyPage(
  () => import('./pages/settings/OrganizationPage.tsx'),
  'OrganizationPage',
)
const OrganizationTermsPage = lazyPage(
  () => import('./pages/settings/OrganizationPage.tsx'),
  'OrganizationTermsPage',
)
const OrganizationDocumentsPage = lazyPage(
  () => import('./pages/settings/OrganizationPage.tsx'),
  'OrganizationDocumentsPage',
)
const RolesPage = lazyPage(() => import('./pages/settings/RolesPage.tsx'), 'RolesPage')
const AccountsPage = lazyPage(() => import('./pages/settings/AccountsPage.tsx'), 'AccountsPage')
const StaffPage = lazyPage(() => import('./pages/settings/StaffPage.tsx'), 'StaffPage')
const SettingsLayout = lazyPage(
  () => import('./pages/settings/SettingsLayout.tsx'),
  'SettingsLayout',
)

const WEBSITE_RIGHTS = [
  PERM.webcontentView,
  PERM.websiteView,
  PERM.websiteEdit,
  PERM.webcontentEdit,
]

/** Seitentitel für Vollbildseiten ohne Rahmen (WCAG 2.4.2, UX-Audit 16.11. VW-08) */
function Titled({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = formatTitle(title)
  }, [title])
  return <>{children}</>
}

/** Seite nur zeigen, wenn eine Organisation aktiv ist (und ggf. ein Recht vorliegt). */
function RequireOrg({
  permission,
  module,
  children,
}: {
  /** ein Recht oder mehrere (eines genügt) */
  permission?: string | string[]
  /** Modul, das für die Einheit eingeschaltet sein muss */
  module?: string
  children: ReactNode
}) {
  const { active, can } = useOrg()
  const needed = typeof permission === 'string' ? [permission] : permission
  const need = {
    kind: 'org' as const,
    allows: (o: OrgSummary) =>
      (!module || o.modules.includes(module)) &&
      (!needed || needed.some((p) => o.permissions.includes(p))),
  }
  if (!active) return <NoAccessPage reason="workspace" need={need} />
  if (module && !active.modules.includes(module)) return <NoAccessPage reason="right" need={need} />
  if (needed && !needed.some((p) => can(p))) {
    // Recht ruht nur bis zur Zwei-Faktor-Anmeldung (UI-/UX-Audit 17.12. S4)
    if (rightPaused(active, needed)) return <PausedPage />
    return <NoAccessPage reason="right" need={need} />
  }
  return <>{children}</>
}

function RequireDept({ children }: { children: ReactNode }) {
  const { activeDept } = useOrg()
  if (!activeDept) return <NoAccessPage reason="workspace" need={{ kind: 'dept' }} />
  return <>{children}</>
}

const LEGACY_KASSE: Record<string, string> = {
  '': '/finanzen',
  buchungen: '/finanzen/kassenbuch',
  konten: '/finanzen/einrichtung/konten',
  kategorien: '/finanzen/einrichtung/kategorien',
  abschluss: '/finanzen/abschluss',
}

const LEGACY_BEITRAEGE: Record<string, string> = {
  '': '/finanzen/rechnungen',
  laeufe: '/finanzen/rechnungen/beitragslaeufe',
  mahnungen: '/finanzen/rechnungen/mahnungen',
  dachverband: '/finanzen/rechnungen/dachverband',
  lastschrift: '/finanzen/lastschrift',
  regeln: '/finanzen/einrichtung',
}

/** Leitet alte Lesezeichen (/kasse/…, /beitraege/…) samt Filtern auf Finanzen um. */
function LegacyRedirect({ map }: { map: Record<string, string> }) {
  const rest = useParams()['*'] ?? ''
  const { search } = useLocation()
  const target = map[rest.replace(/\/$/, '')] ?? '/finanzen'
  return <Navigate to={`${target}${search}`} replace />
}

/** Weiterleitung, die Anker (#begriff-…) mitnimmt, etwa vom alten /glossar. */
function KeepHash({ to }: { to: string }) {
  const { hash } = useLocation()
  return <Navigate to={`${to}${hash}`} replace />
}

export default function App() {
  // Ansage-Regionen stehen, bevor die erste Meldung kommt (VW-29)
  useEffect(prepareAnnouncements, [])
  return (
    <>
      <LeaveGuard />
      <ColorSchemeSync />
      <SessionWatch />
      <Routes>
        <Route element={<PublicShell />}>
          <Route path="/musik-gast" element={<GuestMusicPage />} />
          <Route path="/anmelden" element={<LoginPage />} />
          <Route path="/anmelden/link" element={<LoginLinkRequestPage />} />
          <Route path="/anmelden/link/:token" element={<LoginLinkRedeemPage />} />
          <Route path="/konto/email/:token" element={<EmailConfirmPage />} />
          <Route path="/passwort-vergessen" element={<PasswordRequestPage />} />
          <Route path="/foto/:token" element={<PublicPhotoPage />} />
          <Route path="/bilder-hochladen/:token" element={<PublicImageUploadPage />} />
          <Route path="/app/verbinden" element={<AppPairNoticePage />} />
          <Route
            path="/app/anmelden"
            element={
              <RequireAuth>
                <AppLoginPage />
              </RequireAuth>
            }
          />
          <Route
            path="/app/freischalten"
            element={
              <RequireAuth>
                <AppUnlockPage />
              </RequireAuth>
            }
          />
          <Route path="/verbund/start" element={<VerbundStartPage />} />
          <Route path="/verbund/angemeldet" element={<VerbundFinishPage />} />
          <Route
            path="/verbund/anmelden"
            element={
              <RequireAuth>
                <VerbundConfirmPage />
              </RequireAuth>
            }
          />
          <Route
            path="/ki/verbinden"
            element={
              <RequireAuth>
                <McpConnectPage />
              </RequireAuth>
            }
          />
          <Route
            path="/oidc/anmelden"
            element={
              <RequireAuth>
                <NextcloudLoginPage />
              </RequireAuth>
            }
          />
          <Route path="/oidc/abmelden" element={<NextcloudLogoutPage />} />
          <Route path="/rundschreiben/abmelden/:token" element={<PublicOptOutPage />} />
          <Route path="/rueckmeldung/:token" element={<PublicRsvpPage />} />
          <Route path="/kartenscan/:token" element={<PublicScanPage />} />
          <Route path="/umfrage/:token" element={<PublicSurveyPage />} />
          <Route path="/auslage/:token" element={<PublicExpensePage />} />
          <Route path="/nachweis/:token" element={<PublicFeeProofPage />} />
          <Route path="/spenden/:key" element={<PublicDonatePage />} />
          <Route path="/vereine" element={<DirectoryPage />} />
          <Route path="/mitglied-werden/stand/:token" element={<JoinFormPage kiosk />} />
          <Route path="/mitglied-werden/:key" element={<JoinFormPage />} />
          <Route path="/antrag/:token" element={<JoinStatusPage />} />
          <Route path="/anmeldung/bestaetigen/:token" element={<PublicRegistrationConfirmPage />} />
          <Route path="/anmeldung/:key" element={<PublicRegistrationPage />} />
          <Route path="/meine-anmeldung/:token" element={<PublicMyRegistrationPage />} />
          <Route path="/rundschreiben/bestaetigen/:token" element={<PublicCircularConfirmPage />} />
          <Route path="/ausweis/:token" element={<PublicCardPage />} />
          <Route path="/passwort-zuruecksetzen/:key" element={<PasswordResetPage />} />
          <Route path="/impressum" element={<ImprintPage />} />
          <Route path="/impressum/:key" element={<ImprintPage />} />
          <Route path="/datenschutz" element={<PrivacyPage />} />
          <Route path="/datenschutz/:key" element={<PrivacyPage />} />
          <Route path="/lizenz" element={<LicensePage />} />
          <Route path="/barrierefreiheit" element={<AccessibilityPage />} />
        </Route>
        {/* Standmodus: Vollbild ohne Menü (Tablet, Handy am Schießstand) */}
        <Route
          path="/stand/:org/:id"
          element={
            <RequireAuthOrOffline>
              <Titled title={t('Standmodus')}>
                <StandPage />
              </Titled>
            </RequireAuthOrOffline>
          }
        />
        {/* Standzugang ohne Konto (Link bzw. QR-Code für ein geliehenes Gerät) */}
        <Route
          path="/stand/zugang"
          element={
            <Titled title={t('Standmodus')}>
              <StandTokenPage />
            </Titled>
          }
        />
        <Route
          path="/stand/zugang/:token"
          element={
            <Titled title={t('Standmodus')}>
              <StandTokenPage />
            </Titled>
          }
        />
        <Route
          element={
            <RequireAuth>
              <Layout />
            </RequireAuth>
          }
        >
          <Route index element={<HomePage />} />
          <Route
            path="mitglieder/*"
            element={
              <RequireOrg permission={PERM.membersView}>
                <MembersPage />
              </RequireOrg>
            }
          />
          <Route
            path="finanzen/*"
            element={
              <RequireOrg>
                <FinanzenPage />
              </RequireOrg>
            }
          />
          {/* alte Adressen von Kasse und Beiträge */}
          <Route path="kasse/*" element={<LegacyRedirect map={LEGACY_KASSE} />} />
          <Route path="beitraege/*" element={<LegacyRedirect map={LEGACY_BEITRAEGE} />} />
          <Route
            path="abteilung/*"
            element={
              <RequireDept>
                <DepartmentArea />
              </RequireDept>
            }
          />
          <Route path="rundschreiben/*" element={<CircularsPage />} />
          <Route path="aufgaben" element={<TodosPage />} />
          <Route path="aufgaben/erinnerungen" element={<MusicRemindersRoute />} />
          <Route path="material/*" element={<MaterialsPage />} />
          <Route path="infrastruktur/*" element={<MaterialsPage kind="facility" />} />
          <Route path="belegung" element={<BookingsPage />} />
          <Route path="versammlungen" element={<MeetingsPage />} />
          <Route path="chronik" element={<ChronikPage />} />
          <Route path="bereich/:area" element={<AreaOverviewPage />} />
          <Route
            path="geschaeftspartner"
            element={
              <RequireOrg permission={[PERM.partnersView, PERM.financeView, PERM.billingView]}>
                <PartnersPage />
              </RequireOrg>
            }
          />
          <Route path="noten" element={<ScoresOnlyPage />} />
          <Route path="helferdienste" element={<HelpersPage />} />
          <Route path="umfragen" element={<SurveysPage />} />
          <Route path="pinnwand" element={<PinboardPage />} />
          <Route path="training" element={<TrainingPage />} />
          <Route path="mannschaften" element={<TeamsPage />} />
          <Route path="bestellungen" element={<OrdersPage />} />
          <Route path="verzehrkonto" element={<TabsPage />} />
          <Route path="auslagen" element={<DeptExpensesPage />} />
          <Route path="fristenkalender" element={<ObligationsPage />} />
          <Route path="dsgvo/*" element={<DsgvoPage />} />
          <Route path="vertraulichkeit" element={<PledgePage />} />
          <Route path="termine/*" element={<EventsPage />} />
          <Route
            path="musik/*"
            element={
              <RequireOrg>
                <MusicPage />
              </RequireOrg>
            }
          />
          <Route
            path="wettbewerbe/*"
            element={
              <RequireOrg>
                <CompetitionsPage />
              </RequireOrg>
            }
          />
          <Route
            path="meldungen/*"
            element={
              <RequireOrg>
                <EntriesPage />
              </RequireOrg>
            }
          />
          <Route path="dokumente/*" element={<DocumentsPage />} />
          {/* Rückkehr von Meta: außerhalb von /webseite/, das Caddy an die Vereinswebseite gibt */}
          <Route path="social-rueckkehr" element={<SocialReturn />} />
          <Route
            path="webseite/*"
            element={
              // Ohne Webseitenrecht antwortet die Schnittstelle mit 404; das sah wie ein
              // Ladefehler aus (UX-Audit 16.11. VW-35)
              <RequireOrg module="website" permission={WEBSITE_RIGHTS}>
                <WebsitePage />
              </RequireOrg>
            }
          />
          <Route
            path="mein-bereich/*"
            element={
              <NoLearningAids>
                <PortalPage />
              </NoLearningAids>
            }
          />
          <Route
            path="leitung"
            element={
              <NoLearningAids>
                <LeadingPage />
              </NoLearningAids>
            }
          />
          <Route path="mein-konto" element={<AccountPage />} />
          <Route path="mein-konto/benachrichtigungen" element={<AccountNotificationsPage />} />
          <Route path="mein-konto/anmeldung" element={<AccountLoginPage />} />
          <Route path="mein-konto/app" element={<AccountAppPage />} />
          <Route path="mein-konto/briefvorlage" element={<AccountTemplatesPage />} />
          <Route path="briefvorlage" element={<LetterheadPage />} />
          {/* Glossar und „Was ist neu“ stehen jetzt als Reiter in der Hilfe; alte Adressen leiten weiter */}
          <Route path="glossar" element={<KeepHash to="/hilfe/begriffe" />} />
          <Route path="hilfe/was-ist-neu" element={<Navigate to="/hilfe/neuigkeiten" replace />} />
          <Route path="hilfe" element={<HelpPage />} />
          <Route path="hilfe/anleitungen" element={<HelpPage tab="anleitungen" />} />
          <Route path="hilfe/seiten" element={<HelpPage tab="seiten" />} />
          <Route path="hilfe/begriffe" element={<HelpPage tab="begriffe" />} />
          <Route path="hilfe/neuigkeiten" element={<HelpPage tab="neuigkeiten" />} />
          <Route path="hilfe/*" element={<HelpEntryPage />} />
          <Route
            path="untereinheiten"
            element={
              <RequireOrg>
                <UnitsArea />
              </RequireOrg>
            }
          />
          {/* alte Adresse von „Mein Konto“ */}
          <Route path="einstellungen/konto" element={<Navigate to="/mein-konto" replace />} />
          {/* kurze Adressen der Einstellungen (UX-Audit VW-54) */}
          <Route path="rollen" element={<Navigate to="/einstellungen/rollen" replace />} />
          <Route
            path="erscheinungsbild"
            element={<Navigate to="/einstellungen/erscheinungsbild" replace />}
          />
          <Route
            path="organisation"
            element={<Navigate to="/einstellungen/organisation" replace />}
          />
          <Route path="einstellungen" element={<SettingsLayout />}>
            <Route
              path="einrichtung"
              element={
                <RequireOrg>
                  <SetupOverviewPage />
                </RequireOrg>
              }
            />
            <Route
              path="organisation"
              element={
                <RequireOrg>
                  <OrganizationPage />
                </RequireOrg>
              }
            />
            <Route
              path="bezeichnungen"
              element={
                <RequireOrg>
                  <OrganizationTermsPage />
                </RequireOrg>
              }
            />
            <Route
              path="vereinsdokumente"
              element={
                <RequireOrg>
                  <OrganizationDocumentsPage />
                </RequireOrg>
              }
            />
            <Route
              path="module"
              element={
                <RequireOrg>
                  <ModulesPage />
                </RequireOrg>
              }
            />
            <Route
              path="menue"
              element={
                <RequireOrg>
                  <MenuLayoutPage />
                </RequireOrg>
              }
            />
            <Route
              path="impressum"
              element={
                <RequireOrg>
                  <ImprintSettingsPage />
                </RequireOrg>
              }
            />
            <Route
              path="datenschutz"
              element={
                <RequireOrg>
                  <PrivacySettingsPage />
                </RequireOrg>
              }
            />
            <Route
              path="briefbogen"
              element={
                <RequireOrg>
                  <LetterheadSettingsPage />
                </RequireOrg>
              }
            />
            <Route
              path="orte"
              element={
                <RequireOrg>
                  <PlacesPage />
                </RequireOrg>
              }
            />
            {/* Untereinheiten stehen jetzt im Hauptmenü; frühere Adressen */}
            <Route path="untereinheiten" element={<UnitsRedirect />} />
            <Route path="abteilungen" element={<UnitsRedirect />} />
            <Route path="vereine" element={<UnitsRedirect />} />
            {/* Mitgliedsarten und Zusatzfelder stehen unter Mitglieder › Einrichtung */}
            <Route
              path="zusatzfelder"
              element={<Navigate to="/mitglieder/einrichtung/zusatzfelder" replace />}
            />
            <Route
              path="mitgliedsarten"
              element={<Navigate to="/mitglieder/einrichtung/mitgliedsarten" replace />}
            />
            <Route
              path="rollen"
              element={
                <RequireOrg permission={[PERM.rolesView, PERM.rolesEdit]}>
                  <RolesPage />
                </RequireOrg>
              }
            />
            <Route
              path="konten"
              element={
                <RequireOrg permission={[PERM.rolesView, PERM.loginsView]}>
                  <AccountsPage />
                </RequireOrg>
              }
            />
            <Route
              path="mitarbeitende"
              element={
                <RequireOrg permission={[PERM.rolesView, PERM.rolesEdit]} module="staff">
                  <StaffPage />
                </RequireOrg>
              }
            />
            <Route
              path="erscheinungsbild"
              element={
                <RequireOrg>
                  <AppearancePage />
                </RequireOrg>
              }
            />
            <Route
              path="erscheinungsbild/farbblatt"
              element={
                <RequireOrg>
                  <ColorSheetPage />
                </RequireOrg>
              }
            />
            <Route
              path="protokoll"
              element={
                <RequireOrg permission={PERM.auditView}>
                  <AuditPage />
                </RequireOrg>
              }
            />
            <Route
              path="postausgang"
              element={
                <RequireOrg permission={PERM.auditView}>
                  <OutboxPage />
                </RequireOrg>
              }
            />
            <Route
              path="verbund"
              element={
                <RequireOrg permission={PERM.peeringEdit}>
                  <PeeringPage />
                </RequireOrg>
              }
            />
            <Route
              path="nextcloud"
              element={
                <RequireOrg permission={PERM.rolesEdit}>
                  <NextcloudPage />
                </RequireOrg>
              }
            />
            <Route
              path="api"
              element={
                <RequireOrg module="api" permission={PERM.apiManage}>
                  <ApiAccessPage />
                </RequireOrg>
              }
            />
            <Route
              path="datenuebernahme"
              element={
                <RequireOrg>
                  <DataTransferPage />
                </RequireOrg>
              }
            />
          </Route>
          <Route
            path="plattform"
            element={
              <RequireOrg permission={PERM.platformEdit}>
                <PlatformLayout />
              </RequireOrg>
            }
          >
            <Route path="organisationen" element={<PlatformOrgsPage />} />
            <Route path="module" element={<PlatformModulesPage />} />
            <Route path="einstellungen" element={<PlatformSettingsPage />} />
            <Route path="impressum" element={<PlatformImprintPage />} />
            <Route path="datenschutz" element={<PlatformPrivacyPage />} />
            <Route path="postfach" element={<PlatformMailPage />} />
            <Route path="datenuebernahme" element={<PlatformTransferPage />} />
            <Route path="version" element={<PlatformVersionPage />} />
            <Route path="sicherheit" element={<PlatformSecurityPage />} />
            <Route path="hilfe" element={<PlatformHelpPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

/** Rückkehr nach dem Verbinden mit Meta: weiter zur Seite „Social Media“. */
function SocialReturn() {
  const { search } = useLocation()
  return <Navigate to={`/webseite/beitraege${search}`} replace />
}
