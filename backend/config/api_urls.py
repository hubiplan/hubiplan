from django.urls import include, path
from rest_framework.routers import SimpleRouter

from access import module_views, staff_views
from access import views as access_views
from access.module_gate import gate, gate_names, needs_module
from accounts import (
    appearance,
    help_done,
    home_action_views,
    language,
    learning,
    passkey_views,
    self_service,
    session_info,
    step_up_views,
)
from admission import urls as admission_urls
from billing import company_portal_views as billing_company_portal_views
from billing import dunning_views as billing_dunning_views
from billing import einvoice_views
from billing import feerun_views as billing_feerun_views
from billing import household_views as billing_household_views
from billing import portal_views as billing_portal_views
from billing import rate_views as billing_rate_views
from billing import received_views as billing_received_views
from billing import sepa_views as billing_sepa_views
from billing import split_views as billing_split_views
from billing import views as billing_views
from billing import workhour_views as billing_workhour_views
from bookings import portal as booking_portal
from cards import views as card_views
from changes import views as change_views
from circulars import urls as circular_urls
from competitions import urls as competition_urls
from core import views
from customfields import views as field_views
from datatransfer import views as transfer_views
from devices import context_views as device_context_views
from documents import views as doc_views
from entries import urls as entry_urls
from events import attachment_views as events_attachment_views
from events import category_views as events_category_views
from events import external_views as events_external_views
from events import feed_views as events_feed_views
from events import public_views as events_public_views
from events import response_views as events_response_views
from events import ride_views as events_ride_views
from events import rsvp_link_views
from events import sharing_views as events_sharing_views
from events import views as event_views
from exchange import views as exchange_views
from expenses import urls as expense_urls
from feeproofs import urls as feeproof_urls
from feeproofs import views as feeproof_views
from finance import (
    asset_views,
    bank_access_views,
    bank_views,
    bankenliste_views,
    bilanz_views,
    budget_views,
    cash_audit_views,
    cash_count_views,
    chart_views,
    donation_views,
    grant_views,
    quittung_views,
    reserve_views,
)
from finance import project_views as finance_project_views
from finance import receipt_views as finance_receipt_views
from finance import report_views as finance_report_views
from finance import settings_views as finance_settings_views
from finance import views as finance_views
from helpers import portal as helper_portal
from hometiles import views as hometiles_views
from honors import urls as honors_urls
from incoming import views as incoming_views
from letterhead import views as letterhead_views
from mcpserver import urls as mcp_urls
from meetings import portal as meeting_portal
from members import erasure_views as members_erasure_views
from members import (
    federation_views,
    household_views,
    jubilee_views,
    office_views,
    open_task_views,
    photo_views,
    statistics_views,
    workflow_views,
)
from members import field_views as member_field_views
from members import honorary_views as honorary_views_views
from members import record_views as members_record_views
from members import type_views as members_type_views
from members import views as member_views
from music import practice_views as music_practice_views
from music import score_views as music_scores_views
from music import staffing as music_staffing
from music import views as music_views
from music.availability_views import AbsenceViewSet, OwnAbsences
from music.catalogue_import import CatalogueImportView
from music.custody_reminder_views import CustodyReminderView
from music.engagements import EngagementView
from music.equipment import EquipmentView
from music.guest_views import GuestAccessView, GuestPerformanceView
from music.instruments import InstrumentViewSet
from music.live import MusicLeaderViewSet, OwnLive
from music.masterdata import (
    OwnUniformImage,
    PerformanceKindViewSet,
    UniformImageView,
    UniformViewSet,
)
from music.payouts import PayoutRunAction, PayoutRuns
from music.portal import OwnAssignments
from music.practice_portal import OwnPractice, OwnScoreFile
from music.rehearsal_guest import GuestRehearsalView, RehearsalGuestAccessView
from music.score_folders import OwnFolders, ScoreFolderItemViewSet, ScoreFolderViewSet
from music.settlement import FeeTemplateViewSet, PerformanceInvoiceView, SettlementView
from oidc import files_views as oidc_files
from oidc import urls as oidc_urls
from oidc import views as oidc_views
from onlinepay import portal_views as onlinepay_portal_views
from onlinepay import public_views as onlinepay_public_views
from onlinepay import views as onlinepay_views
from orders import portal as orders_portal
from organizations import (
    csp_reports,
    decoy_views,
    help_feedback,
    help_views,
    imprint_views,
    menu_views,
    setup_status_views,
    social_views,
)
from organizations import department_views as organizations_department_views
from organizations import platform_views as organizations_platform_views
from organizations import views as org_views
from organizations.addresses_views import TlsAskView
from organizations.platform_public_views import (
    PublicManifestView,
    PublicPlatformIconView,
    PublicPlatformView,
)
from outbox import views as outbox_views
from partnerapi import urls as partner_urls
from partners import agreements as partner_agreements
from partners import field_views as partner_field_views
from partners import files as partner_files
from partners import views as partner_views_views
from peering import urls as peering_urls
from pinboard import portal as pinboard_portal
from portal import accounts_view
from portal import department_views as portal_department_views
from portal import login_views as portal_login_views
from portal import member_views as portal_member_views
from portal import photo_views as portal_photo_views
from portal import start as portal_start
from portal import views as portal_views
from privacy import views as privacy_views
from qualifications import views as qualification_views
from registrations import leading_views as registration_leading
from registrations import public_views as registration_public
from registrations import views as registration_views
from statutes import views as statute_views
from surveys import link_views as survey_link_views
from surveys import portal as survey_portal
from tabs import portal as tabs_portal
from teams import portal as teams_portal
from todos import attachment_views as todo_attachments_views
from todos import cross_views as todo_cross_views
from todos import portal_views as todo_portal_views
from todos import reminder_views as todo_reminder_views
from todos import remote_views as todo_remote
from todos import series_views as todo_series_views
from todos import views as todo_views
from todos.event_views import EventChoicesView
from training import urls as training_urls
from website import urls as website_urls
from website.directory_views import PublicDirectoryView

org_router = SimpleRouter()
org_router.register(
    "departments", organizations_department_views.DepartmentViewSet, basename="department"
)
org_router.register(
    "department-choices",
    organizations_department_views.DepartmentChoicesViewSet,
    basename="department-choice",
)
org_router.register("finance/accounts", finance_views.AccountViewSet, basename="finance-account")
org_router.register(
    "finance/categories", finance_views.CategoryViewSet, basename="finance-category"
)
org_router.register("finance/bookings", finance_views.BookingViewSet, basename="finance-booking")
org_router.register(
    "finance/projects", finance_project_views.ProjectViewSet, basename="finance-project"
)
org_router.register(
    "finance/series", finance_project_views.ProjectSeriesViewSet, basename="finance-series"
)
org_router.register(
    "finance/cash-receipts", quittung_views.CashReceiptViewSet, basename="finance-cash-receipt"
)
org_router.register(
    "finance/donations", donation_views.DonationViewSet, basename="finance-donation"
)
org_router.register("finance/earmarks", donation_views.EarmarkViewSet, basename="finance-earmark")
org_router.register(
    "finance/bank-statements", bank_views.BankStatementViewSet, basename="finance-bank-statement"
)
org_router.register("finance/bank-lines", bank_views.BankLineViewSet, basename="finance-bank-line")
org_router.register(
    "finance/bank-access", bank_access_views.BankAccessViewSet, basename="finance-bank-access"
)
org_router.register(
    "finance/bank-tasks", bank_access_views.BankTaskViewSet, basename="finance-bank-task"
)
org_router.register(
    "finance/cash-counts", cash_count_views.CashCountViewSet, basename="finance-cash-count"
)
org_router.register("finance/reserves", reserve_views.ReserveViewSet, basename="finance-reserve")
org_router.register("finance/grants", grant_views.GrantViewSet, basename="finance-grant")
org_router.register(
    "finance/year-end-items", bilanz_views.YearEndItemViewSet, basename="finance-year-end-item"
)
org_router.register("finance/assets", asset_views.FixedAssetViewSet, basename="finance-asset")
org_router.register("finance/audits", cash_audit_views.CashAuditViewSet, basename="finance-audit")
org_router.register(
    "finance/donation-statements",
    donation_views.DonationStatementViewSet,
    basename="finance-donation-statement",
)
org_router.register(
    "billing/age-rates", billing_rate_views.AgeRateViewSet, basename="billing-age-rate"
)
org_router.register(
    "fee-proofs/discounts", feeproof_views.DiscountViewSet, basename="fee-proof-discount"
)
org_router.register(
    "billing/size-rates", billing_rate_views.SizeRateViewSet, basename="billing-size-rate"
)
org_router.register("billing/runs", billing_feerun_views.FeeRunViewSet, basename="billing-run")
org_router.register("billing/invoices", billing_views.InvoiceViewSet, basename="billing-invoice")
org_router.register("music/musicians", music_views.MusicianViewSet, basename="music-musician")
org_router.register("music/fee-templates", FeeTemplateViewSet, basename="music-fee-template")
org_router.register("music/absences", AbsenceViewSet, basename="music-absence")
org_router.register(
    "music/ensemble-templates",
    music_staffing.EnsembleTemplateViewSet,
    basename="music-ensemble-template",
)
org_router.register("music/skills", music_views.SkillViewSet, basename="music-skill")
org_router.register("music/instruments", InstrumentViewSet, basename="music-instrument")
org_router.register("music/uniforms", UniformViewSet, basename="music-uniform")
org_router.register("music/performance-kinds", PerformanceKindViewSet, basename="music-kind")
org_router.register(
    "music/performances", music_views.PerformanceViewSet, basename="music-performance"
)
org_router.register("music/positions", music_views.PositionViewSet, basename="music-position")
org_router.register("music/assignments", music_views.AssignmentViewSet, basename="music-assignment")
org_router.register(
    "music/rehearsals", music_practice_views.RehearsalViewSet, basename="music-rehearsal"
)
org_router.register(
    "music/rehearsal-items",
    music_practice_views.RehearsalItemViewSet,
    basename="music-rehearsal-item",
)
org_router.register(
    "music/rehearsal-invitations",
    music_practice_views.RehearsalInvitationViewSet,
    basename="music-rehearsal-invitation",
)
org_router.register("music/pieces", music_scores_views.PieceViewSet, basename="music-piece")
org_router.register(
    "music/arrangements", music_scores_views.ArrangementViewSet, basename="music-arrangement"
)
org_router.register("music/parts", music_scores_views.ScorePartViewSet, basename="music-part")
org_router.register(
    "music/score-documents",
    music_scores_views.ScoreDocumentViewSet,
    basename="music-score-document",
)
org_router.register("music/score-folders", ScoreFolderViewSet, basename="music-score-folder")
org_router.register("music/leaders", MusicLeaderViewSet, basename="music-leader")
org_router.register(
    "music/score-folder-items", ScoreFolderItemViewSet, basename="music-score-folder-item"
)
org_router.register(
    "billing/partners", partner_views_views.PartnerViewSet, basename="billing-partner"
)
org_router.register(
    "billing/partner-fields",
    partner_field_views.PartnerFieldViewSet,
    basename="billing-partner-field",
)
org_router.register(
    "billing/electronic", einvoice_views.ElectronicInvoiceViewSet, basename="billing-electronic"
)
org_router.register(
    "finance/incoming", incoming_views.IncomingInvoiceViewSet, basename="finance-incoming"
)
org_router.register(
    "billing/dunning-levels",
    billing_dunning_views.DunningLevelViewSet,
    basename="billing-dunning-level",
)
org_router.register(
    "billing/mandates", billing_sepa_views.MandateViewSet, basename="billing-mandate"
)
org_router.register("billing/debits", billing_sepa_views.DebitRunViewSet, basename="billing-debit")
org_router.register("clubs", org_views.FederationClubViewSet, basename="federation-club")
org_router.register(
    "department-roles",
    organizations_department_views.DepartmentRoleViewSet,
    basename="department-role",
)
org_router.register("roles", access_views.RoleViewSet, basename="role")
org_router.register("assignments", access_views.AssignmentViewSet, basename="assignment")
org_router.register("member-types", members_type_views.MemberTypeViewSet, basename="member-type")
org_router.register("households", household_views.HouseholdViewSet, basename="household")
org_router.register(
    "honorary-titles", honorary_views_views.HonoraryTitleViewSet, basename="honorary-title"
)
org_router.register(
    "qualification-types", qualification_views.TypeViewSet, basename="qualification-type"
)
org_router.register("fields", field_views.FieldDefinitionViewSet, basename="field")
org_router.register("social-links", social_views.SocialLinkViewSet, basename="social-link")
org_router.register("exports", exchange_views.ExportJobViewSet, basename="export")
org_router.register(
    "export-templates", exchange_views.ExportTemplateViewSet, basename="export-template"
)
org_router.register("imports", exchange_views.ImportJobViewSet, basename="import")
org_router.register("nextcloud", oidc_views.ClientViewSet, basename="oidc-client")
org_router.register(
    "import-templates", exchange_views.ImportTemplateViewSet, basename="import-template"
)

partner_router = SimpleRouter()
partner_router.register(
    "contacts", partner_views_views.PartnerContactViewSet, basename="billing-partner-contact"
)
partner_router.register(
    "agreements", partner_agreements.AgreementViewSet, basename="billing-partner-agreement"
)

member_router = SimpleRouter()
member_router.register("periods", members_record_views.PeriodViewSet, basename="member-period")
member_router.register(
    "contacts", members_record_views.ContactPersonViewSet, basename="member-contact-person"
)
member_router.register(
    "departments", members_record_views.DepartmentMembershipViewSet, basename="member-department"
)
member_router.register(
    "department-roles",
    members_record_views.DepartmentRoleHolderViewSet,
    basename="member-department-role",
)
member_router.register(
    "honorary-titles", honorary_views_views.MemberAwardViewSet, basename="member-honorary-title"
)
member_router.register(
    "qualifications", qualification_views.MemberRecordViewSet, basename="member-qualification"
)
member_router.register(
    "fee-discounts", feeproof_views.MemberAssignmentViewSet, basename="member-fee-discount"
)

federation_member_router = SimpleRouter()
federation_member_router.register(
    "honorary-titles",
    honorary_views_views.FederationAwardViewSet,
    basename="federation-member-honorary-title",
)

platform_router = SimpleRouter()
platform_router.register(
    "orgs", organizations_platform_views.PlatformOrganizationViewSet, basename="platform-org"
)
platform_router.register(
    "addresses", organizations_platform_views.InstanceAddressViewSet, basename="platform-address"
)

org_patterns = [
    *admission_urls.org_patterns,
    path("nextcloud-dateien/", oidc_files.FilesView.as_view()),
    path("nextcloud-dateien/quelle/", oidc_files.SourceListView.as_view()),
    path("nextcloud-dateien/quelle/datei/", oidc_files.SourceFileView.as_view()),
    path("music/equipment/", EquipmentView.as_view()),
    path("music/custody-reminders/", CustodyReminderView.as_view()),
    path("music/payout-runs/", PayoutRuns.as_view()),
    path("music/payout-runs/<int:pk>/", PayoutRunAction.as_view()),
    path("music/catalogue-import/", CatalogueImportView.as_view()),
    path("music/assignments/<int:pk>/guest-access/", GuestAccessView.as_view()),
    path("music/rehearsal-invitations/<int:pk>/guest-access/", RehearsalGuestAccessView.as_view()),
    path("music/practice/", music_practice_views.PracticeOverview.as_view()),
    path("music/loans/", music_practice_views.LoanView.as_view()),
    path("music/performances/<int:pk>/program/", music_scores_views.ProgramView.as_view()),
    path("music/uniforms/<int:pk>/image/", UniformImageView.as_view()),
    path("music/performances/<int:pk>/staffing/", music_staffing.StaffingView.as_view()),
    path("music/performances/<int:pk>/settlement/", SettlementView.as_view()),
    path("music/performances/<int:pk>/engagement/", EngagementView.as_view()),
    path("music/performances/<int:pk>/invoice/", PerformanceInvoiceView.as_view()),
    path("todos/remote/", todo_remote.RemoteInboxView.as_view()),
    path("todos/remote/<int:remote_id>/adopt/", todo_remote.RemoteAdoptView.as_view()),
    path("todos/<int:pk>/remote/", todo_remote.RemoteSharesView.as_view()),
    path("todos/<int:pk>/remote-files/<int:att_id>/", todo_remote.RemoteFileView.as_view()),
    path("materials/", include("materials.urls")),
    path("facilities/", include("materials.urls"), {"kind": "facility"}),
    path("bookings/", include("bookings.urls")),
    path("meetings/", include("meetings.urls")),
    path("helpers/", include("helpers.urls")),
    path("surveys/", include("surveys.urls")),
    path("orders/", include("orders.urls")),
    path("tabs/", include("tabs.urls")),
    path("teams/", include("teams.urls")),
    path("pinboard/", include("pinboard.urls")),
    path("training/", include("training.urls")),
    path("obligations/", include("obligations.urls")),
    path("greetings/", include("greetings.urls")),
    path("privacy/", include("privacy.urls")),
    path("places/", include("places.urls")),
    path("todos/<int:pk>/progress/", todo_cross_views.ProgressView.as_view()),
    path("todos/<int:pk>/changes/<uuid:set_id>/undo/", todo_cross_views.TaskUndoView.as_view()),
    path("todos/<int:pk>/attachments/", todo_attachments_views.AttachmentListView.as_view()),
    path(
        "todos/<int:pk>/attachments/<int:att_id>/",
        todo_attachments_views.AttachmentDetailView.as_view(),
    ),
    path("todos/<int:pk>/series/", todo_series_views.SeriesView.as_view()),
    path("todos/cleanup/", todo_reminder_views.CleanupSettingsView.as_view()),
    path("todos/<int:pk>/reminders/", todo_reminder_views.ReminderSettingsView.as_view()),
    path("todos/orphans/", todo_views.OrphanTasksView.as_view()),
    path("todos/<int:pk>/take-over/", todo_views.TakeOverView.as_view()),
    path("todos/<int:pk>/portal/", todo_portal_views.PublicationView.as_view()),
    path("todos/events/", EventChoicesView.as_view()),
    path("todos/choices/", todo_views.TodoChoicesView.as_view()),
    path("todos/", todo_views.TodoListView.as_view()),
    path("todos/<int:pk>/", todo_views.TodoDetailView.as_view()),
    path("", org_views.OrganizationDetailView.as_view(), name="org-detail"),
    path("member-settings/", org_views.MemberSettingsView.as_view(), name="org-member-settings"),
    path("theme/", org_views.ThemeView.as_view(), name="org-theme"),
    path("modules/", module_views.OrgModulesView.as_view(), name="org-modules"),
    path("help/", help_views.OrgHelpView.as_view(), name="org-help"),
    path("help/notes/<str:key>/", help_views.OrgHelpNoteView.as_view(), name="org-help-note"),
    path("imprint/", imprint_views.OrgImprintView.as_view(), name="org-imprint"),
    path(
        "imprint/units/<int:unit_id>/",
        imprint_views.UnitImprintView.as_view(),
        name="unit-imprint",
    ),
    path("letterhead/", letterhead_views.OrgLetterheadView.as_view(), name="org-letterhead"),
    path(
        "letterhead/proposals/<int:pk>/",
        letterhead_views.LetterheadProposalView.as_view(),
        name="org-letterhead-proposal",
    ),
    path(
        "letterhead/logo/",
        letterhead_views.LetterheadLogoView.as_view(),
        name="org-letterhead-logo",
    ),
    path(
        "letterhead/units/<int:unit_id>/logo/",
        letterhead_views.LetterheadLogoView.as_view(),
        name="unit-letterhead-logo",
    ),
    path(
        "letterhead/units/<int:unit_id>/",
        letterhead_views.UnitLetterheadView.as_view(),
        name="unit-letterhead",
    ),
    path(
        "letterhead/preview/",
        letterhead_views.OrgLetterheadPreviewView.as_view(),
        name="org-letterhead-preview",
    ),
    path(
        "letterhead/download/",
        letterhead_views.OrgLetterheadDownloadView.as_view(),
        name="org-letterhead-download",
    ),
    path(
        "letterhead/publish/",
        letterhead_views.OrgLetterheadPublishView.as_view(),
        name="org-letterhead-publish",
    ),
    path("logo/", org_views.OrganizationLogoView.as_view(), name="org-logo"),
    path("logo-dark/", org_views.OrganizationLogoDarkView.as_view(), name="org-logo-dark"),
    path("icon/", org_views.OrganizationIconView.as_view(), name="org-icon"),
    path(
        "departments/<int:pk>/logo/",
        organizations_department_views.DepartmentLogoView.as_view(),
        name="department-logo",
    ),
    path(
        "departments/<int:pk>/logo-dark/",
        organizations_department_views.DepartmentLogoDarkView.as_view(),
        name="department-logo-dark",
    ),
    path(
        "departments/<int:pk>/homepage-image/",
        organizations_department_views.DepartmentHomepageImageView.as_view(),
        name="department-homepage-image",
    ),
    path("ansicht/", access_views.RolePreviewView.as_view(), name="org-role-preview"),
    path("audit/", access_views.AuditListView.as_view(), name="org-audit"),
    path("audit/kette/", access_views.AuditChainView.as_view(), name="org-audit-chain"),
    path("changes/<uuid:set_id>/undo/", change_views.UndoView.as_view(), name="org-change-undo"),
    path("members/", member_views.MemberListView.as_view(), name="member-list"),
    path("members/duplicates/", member_views.DuplicateView.as_view(), name="member-duplicates"),
    path("members/admit/", member_views.AdmitView.as_view(), name="member-admit"),
    path("members/<int:pk>/", member_views.MemberDetailView.as_view(), name="member-detail"),
    path(
        "members/<int:pk>/billing-address/",
        member_views.BillingAddressView.as_view(),
        name="member-billing-address",
    ),
    path(
        "members/<int:pk>/federation/",
        member_views.FederationEntryView.as_view(),
        name="member-federation",
    ),
    path(
        "members/<int:pk>/history/",
        members_erasure_views.MemberHistoryView.as_view(),
        name="member-history",
    ),
    path(
        "members/<int:pk>/change-type/",
        workflow_views.ChangeTypeView.as_view(),
        name="member-change-type",
    ),
    path("members/<int:pk>/exit/", workflow_views.ExitView.as_view(), name="member-exit"),
    path(
        "members/<int:pk>/correct-period/",
        workflow_views.CorrectPeriodView.as_view(),
        name="member-correct-period",
    ),
    path(
        "members/<int:pk>/auskunft/",
        members_erasure_views.MemberDisclosureView.as_view(),
        name="member-disclosure",
    ),
    path(
        "members/<int:pk>/erase/",
        members_erasure_views.MemberErasureView.as_view(),
        name="member-erase",
    ),
    path(
        "members/<int:pk>/erase-history/",
        members_erasure_views.MemberHistoryErasureView.as_view(),
        name="member-erase-history",
    ),
    path("members/<int:pk>/reentry/", workflow_views.ReentryView.as_view(), name="member-reentry"),
    path(
        "members/<int:pk>/fields/",
        member_field_views.MemberFieldsView.as_view(),
        name="member-fields",
    ),
    path(
        "jubilees/",
        needs_module("awards", jubilee_views.JubileeView.as_view()),
        name="jubilees",
    ),
    path(
        "unit-jubilees/",
        needs_module("awards", jubilee_views.UnitJubileeView.as_view()),
        name="unit-jubilees",
    ),
    path("birthdays/", jubilee_views.BirthdayView.as_view(), name="birthdays"),
    path(
        "members/statistics/",
        statistics_views.ClubStatisticsView.as_view(),
        name="member-statistics",
    ),
    path(
        "members/statistics/stichtag/",
        statistics_views.ClubCensusView.as_view(),
        name="member-census",
    ),
    path(
        "members/statistics/verbandsmeldung/",
        statistics_views.ClubLsbReportView.as_view(),
        name="member-lsb-report",
    ),
    path(
        "members/statistics/verbandsmeldung/angaben/",
        statistics_views.ClubLsbSettingsView.as_view(),
        name="member-lsb-settings",
    ),
    path(
        "federation/statistics/",
        statistics_views.FederationStatisticsView.as_view(),
        name="federation-statistics",
    ),
    path(
        "federation/statistics/stichtag/",
        statistics_views.FederationCensusView.as_view(),
        name="federation-census",
    ),
    path(
        "federation/members/",
        federation_views.FederationMemberListView.as_view(),
        name="federation-members",
    ),
    path(
        "federation/members/<int:pk>/",
        federation_views.FederationMemberDetailView.as_view(),
        name="federation-member",
    ),
    path(
        "federation/clubs/", federation_views.FederationClubsView.as_view(), name="federation-clubs"
    ),
    path("export-columns/", exchange_views.ColumnsView.as_view(), name="export-columns"),
    path(
        "exports/<int:pk>/download/",
        exchange_views.ExportDownloadView.as_view(),
        name="export-download",
    ),
    path("import-targets/", exchange_views.ImportTargetsView.as_view(), name="import-targets"),
    path(
        "imports/<int:pk>/values/", exchange_views.ImportValuesView.as_view(), name="import-values"
    ),
    path(
        "imports/<int:pk>/validate/",
        exchange_views.ImportValidateView.as_view(),
        name="import-validate",
    ),
    path("imports/<int:pk>/run/", exchange_views.ImportRunView.as_view(), name="import-run"),
    path("imports/<int:pk>/undo/", exchange_views.ImportUndoView.as_view(), name="import-undo"),
    path(
        "imports/<int:pk>/errors/",
        exchange_views.ImportErrorFileView.as_view(),
        name="import-errors",
    ),
    path("members/<int:pk>/photo/", photo_views.MemberPhotoView.as_view(), name="member-photo"),
    path(
        "members/<int:pk>/photo/rotate/",
        photo_views.PhotoRotateView.as_view(),
        name="member-photo-rotate",
    ),
    path(
        "members/<int:pk>/photo/approve/",
        photo_views.PhotoApproveView.as_view(),
        name="member-photo-approve",
    ),
    path(
        "members/<int:pk>/photo/consent/",
        photo_views.PhotoConsentView.as_view(),
        name="member-photo-consent",
    ),
    path("members/<int:pk>/photo-links/", photo_views.PhotoLinkView.as_view(), name="photo-links"),
    path(
        "members/<int:pk>/photo-links/<int:link_id>/revoke/",
        photo_views.PhotoLinkRevokeView.as_view(),
        name="photo-link-revoke",
    ),
    path(
        "billing/partners/<int:pk>/fields/",
        partner_field_views.PartnerFieldsView.as_view(),
        name="billing-partner-fields",
    ),
    path("billing/partners/<int:partner_pk>/", include(partner_router.urls)),
    path(
        "billing/partner-logos/",
        partner_agreements.PartnerLogosView.as_view(),
        name="billing-partner-logos",
    ),
    path(
        "billing/partners/<int:partner_pk>/documents/",
        partner_files.PartnerDocumentListView.as_view(),
        name="billing-partner-documents",
    ),
    path(
        "billing/partners/<int:partner_pk>/documents/<int:pk>/",
        partner_files.PartnerDocumentDetailView.as_view(),
        name="billing-partner-document",
    ),
    path(
        "members/<int:member_pk>/",
        include(gate_names("awards", member_router.urls, "member-honorary-title")),
    ),
    path(
        "federation/members/<int:member_pk>/",
        include(gate("awards", federation_member_router.urls)),
    ),
    path("transfers/", workflow_views.TransferListView.as_view(), name="transfer-list"),
    path(
        "transfers/<int:pk>/decide/",
        workflow_views.TransferDecisionView.as_view(),
        name="transfer-decide",
    ),
    path(
        "transfers/<int:pk>/cancel/",
        workflow_views.TransferCancelView.as_view(),
        name="transfer-cancel",
    ),
    path("members/<int:pk>/access/", portal_views.MemberAccessView.as_view(), name="member-access"),
    path("accounts/", accounts_view.AccountsView.as_view(), name="accounts"),
    path("accounts/resend/", accounts_view.AccountsResendView.as_view(), name="accounts-resend"),
    path("staff/", staff_views.StaffListView.as_view(), name="staff"),
    path("staff/templates/", staff_views.StaffTemplatesView.as_view(), name="staff-templates"),
    path("staff/<int:pk>/", staff_views.StaffDetailView.as_view(), name="staff-detail"),
    path("staff/<int:pk>/end/", staff_views.StaffEndView.as_view(), name="staff-end"),
    path("change-requests/", portal_views.ChangeRequestListView.as_view(), name="change-requests"),
    path("open-tasks/", open_task_views.OpenTasksView.as_view(), name="open-tasks"),
    path("home-tiles/", hometiles_views.OrgHomeTilesView.as_view(), name="home-tiles"),
    path("menu-layout/", menu_views.MenuLayoutView.as_view(), name="menu-layout"),
    path("menu-layout/undo/", menu_views.MenuLayoutUndoView.as_view(), name="menu-layout-undo"),
    path("setup-status/", setup_status_views.SetupStatusView.as_view(), name="setup-status"),
    path(
        "change-requests/<int:pk>/decide/",
        portal_views.ChangeRequestDecisionView.as_view(),
        name="change-request-decide",
    ),
    path("cancellations/", portal_views.CancellationListView.as_view(), name="cancellations"),
    path(
        "cancellations/<int:pk>/decide/",
        portal_views.CancellationDecisionView.as_view(),
        name="cancellation-decide",
    ),
    path("outbox/", outbox_views.OrgOutboxView.as_view(), name="org-outbox"),
    path(
        "outbox/settings/", outbox_views.OrgOutboxSettingsView.as_view(), name="org-outbox-settings"
    ),
    path(
        "outbox/<int:pk>/attachments/<int:index>/",
        outbox_views.OrgOutboxAttachmentView.as_view(),
        name="org-outbox-attachment",
    ),
    path("members/<int:pk>/card/", card_views.MemberCardView.as_view(), name="member-card"),
    path("cards/pdf/", card_views.OrgCardsPdfView.as_view(), name="cards-pdf"),
    path("finance/overview/", finance_report_views.OverviewView.as_view(), name="finance-overview"),
    path(
        "finance/statistics/",
        finance_report_views.StatisticsView.as_view(),
        name="finance-statistics",
    ),
    path("finance/budget/", budget_views.BudgetView.as_view(), name="finance-budget"),
    path(
        "finance/budget/status/",
        budget_views.BudgetStatusView.as_view(),
        name="finance-budget-status",
    ),
    path("finance/budget/copy/", budget_views.BudgetCopyView.as_view(), name="finance-budget-copy"),
    path("finance/tax/", finance_report_views.TaxReportView.as_view(), name="finance-tax"),
    path(
        "finance/allowances/",
        finance_report_views.AllowanceView.as_view(),
        name="finance-allowances",
    ),
    path("finance/vat/", finance_report_views.VatView.as_view(), name="finance-vat"),
    path(
        "finance/vat/elster/",
        finance_report_views.VatElsterView.as_view(),
        name="finance-vat-elster",
    ),
    path(
        "finance/artist-fees/",
        finance_report_views.ArtistFeeView.as_view(),
        name="finance-artist-fees",
    ),
    path(
        "finance/net-assets/",
        finance_report_views.NetAssetsView.as_view(),
        name="finance-net-assets",
    ),
    path(
        "finance/balance-sheet/",
        bilanz_views.BalanceSheetView.as_view(),
        name="finance-balance-sheet",
    ),
    path("finance/chart/", chart_views.ChartView.as_view(), name="finance-chart"),
    path(
        "finance/use-of-funds/",
        finance_report_views.UseOfFundsView.as_view(),
        name="finance-use-of-funds",
    ),
    path(
        "finance/settings/",
        finance_settings_views.FinanceSettingsView.as_view(),
        name="finance-settings",
    ),
    path(
        "finance/donation-settings/",
        donation_views.DonationSettingsView.as_view(),
        name="finance-donation-settings",
    ),
    path(
        "finance/donation-settings/simplified/",
        donation_views.SimplifiedProofView.as_view(),
        name="finance-donation-simplified",
    ),
    path(
        "finance/closings/",
        finance_settings_views.YearClosingView.as_view(),
        name="finance-closings",
    ),
    path(
        "finance/closings/aufbewahrung/",
        finance_settings_views.RetentionView.as_view(),
        name="finance-retention",
    ),
    path("finance/report/", finance_report_views.CashReportView.as_view(), name="finance-report"),
    path("finance/export/", finance_report_views.ExportView.as_view(), name="finance-export"),
    path(
        "finance/einvoice/",
        finance_receipt_views.EInvoiceReadView.as_view(),
        name="finance-einvoice",
    ),
    path("finance/datev/", finance_report_views.DatevExportView.as_view(), name="finance-datev"),
    path(
        "finance/bookings/<int:pk>/receipts/",
        finance_receipt_views.ReceiptUploadView.as_view(),
        name="finance-receipt-upload",
    ),
    path(
        "finance/receipts/<int:pk>/",
        finance_receipt_views.ReceiptView.as_view(),
        name="finance-receipt",
    ),
    path(
        "billing/settings/",
        billing_rate_views.BillingSettingsView.as_view(),
        name="billing-settings",
    ),
    path(
        "billing/online-payment/",
        onlinepay_views.OnlinePaymentView.as_view(),
        name="billing-online-payment",
    ),
    path(
        "billing/online-payment/check/",
        onlinepay_views.OnlinePaymentCheckView.as_view(),
        name="billing-online-payment-check",
    ),
    path(
        "billing/online-payment/payments/",
        onlinepay_views.OnlinePaymentListView.as_view(),
        name="billing-online-payment-payments",
    ),
    path("billing/fees/", billing_rate_views.FeeRatesView.as_view(), name="billing-fees"),
    path("billing/split/", billing_split_views.CostSplitView.as_view(), name="billing-split"),
    path(
        "billing/work-hours/",
        billing_workhour_views.WorkHoursView.as_view(),
        name="billing-work-hours",
    ),
    path(
        "billing/work-hours/balance/",
        billing_workhour_views.WorkHoursBalanceView.as_view(),
        name="billing-work-hours-balance",
    ),
    path(
        "billing/households/<int:pk>/payer/",
        billing_household_views.HouseholdPayerView.as_view(),
        name="billing-household-payer",
    ),
    path(
        "billing/household-fee-rules/",
        billing_household_views.HouseholdFeeRulesView.as_view(),
        name="billing-household-fee-rules",
    ),
    path("billing/payments/<int:pk>/", billing_views.PaymentView.as_view(), name="billing-payment"),
    path(
        "billing/payments/<int:pk>/receipt/",
        billing_views.PaymentReceiptView.as_view(),
        name="billing-payment-receipt",
    ),
    path("billing/overview/", billing_views.BillingOverviewView.as_view(), name="billing-overview"),
    path(
        "billing/members/", billing_rate_views.BillingMembersView.as_view(), name="billing-members"
    ),
    path(
        "billing/dunnings/", billing_dunning_views.DunningsView.as_view(), name="billing-dunnings"
    ),
    path(
        "billing/dunnings/pdf/",
        billing_dunning_views.DunningPdfView.as_view(),
        name="billing-dunning-pdf",
    ),
    path(
        "billing/received/",
        billing_received_views.ReceivedInvoicesView.as_view(),
        name="billing-received",
    ),
    path(
        "billing/received/<int:pk>/pdf/",
        billing_received_views.ReceivedInvoicePdfView.as_view(),
        name="billing-received-pdf",
    ),
    path("datatransfer/exports/", transfer_views.OrgExportView.as_view(), name="dt-exports"),
    path(
        "datatransfer/exports/<int:pk>/",
        transfer_views.OrgExportDetailView.as_view(),
        name="dt-export",
    ),
    path(
        "datatransfer/exports/<int:pk>/download/",
        transfer_views.OrgExportDownloadView.as_view(),
        name="dt-export-download",
    ),
    path("datatransfer/imports/", transfer_views.OrgImportView.as_view(), name="dt-imports"),
    path(
        "datatransfer/imports/<int:pk>/",
        transfer_views.OrgImportDetailView.as_view(),
        name="dt-import",
    ),
    path(
        "datatransfer/imports/<int:pk>/run/",
        transfer_views.OrgImportRunView.as_view(),
        name="dt-import-run",
    ),
    path(
        "federation/clubs/new/",
        transfer_views.FederationClubCreateView.as_view(),
        name="federation-club-create",
    ),
    path("documents/", doc_views.OrgOverviewView.as_view(), name="documents"),
    path("documents/trash/", doc_views.OrgTrashView.as_view(), name="documents-trash"),
    path("documents/folders/", doc_views.OrgFoldersView.as_view(), name="doc-folders"),
    path(
        "documents/folders/<int:pk>/",
        doc_views.OrgFolderDetailView.as_view(),
        name="doc-folder",
    ),
    path(
        "documents/folders/<int:pk>/documents/",
        doc_views.OrgFolderDocumentsView.as_view(),
        name="doc-folder-documents",
    ),
    path(
        "documents/<int:pk>/",
        doc_views.OrgDocumentDetailView.as_view(),
        name="document",
    ),
    path(
        "documents/<int:pk>/restore/",
        doc_views.OrgDocumentRestoreView.as_view(),
        name="document-restore",
    ),
    path(
        "documents/<int:pk>/versions/",
        doc_views.OrgDocumentVersionsView.as_view(),
        name="document-versions",
    ),
    path(
        "documents/versions/<int:pk>/",
        doc_views.OrgVersionView.as_view(),
        name="document-version",
    ),
    path("statutes/", statute_views.StatuteListView.as_view(), name="statutes"),
    path(
        "statutes/publication/",
        statute_views.StatutePublicationView.as_view(),
        name="statute-publication",
    ),
    path("statutes/<int:pk>/", statute_views.StatuteDetailView.as_view(), name="statute"),
    path("events/", event_views.OrgEventListView.as_view(), name="events"),
    path("events/program/", event_views.OrgProgramView.as_view(), name="events-program"),
    path("events/sharing/", events_sharing_views.OrgSharingView.as_view(), name="events-sharing"),
    path(
        "events/publication/",
        events_sharing_views.OrgPublicationView.as_view(),
        name="events-publication",
    ),
    path(
        "events/categories/",
        events_category_views.OrgCategoriesView.as_view(),
        name="event-categories",
    ),
    path(
        "events/categories/<int:pk>/",
        events_category_views.OrgCategoryDetailView.as_view(),
        name="event-category",
    ),
    path(
        "events/external/",
        events_external_views.OrgExternalCalendarsView.as_view(),
        name="events-external",
    ),
    path(
        "events/external/<int:pk>/",
        events_external_views.OrgExternalCalendarDetailView.as_view(),
        name="events-external-detail",
    ),
    path(
        "events/external/<int:pk>/sync/",
        events_external_views.OrgExternalCalendarSyncView.as_view(),
        name="events-external-sync",
    ),
    path(
        "events/external/<int:pk>/show/",
        events_external_views.OrgExternalCalendarShowView.as_view(),
        name="events-external-show",
    ),
    path("events/<int:pk>/hide/", event_views.OrgEventHideView.as_view(), name="event-hide"),
    path("events/<int:pk>/", event_views.OrgEventDetailView.as_view(), name="event"),
    path("events/<int:pk>/notify/", event_views.OrgEventNotifyView.as_view(), name="event-notify"),
    path("events/<int:pk>/video/", event_views.OrgEventVideoView.as_view(), name="event-video"),
    path(
        "events/<int:pk>/project/",
        finance_project_views.OrgEventProjectView.as_view(),
        name="event-project",
    ),
    path(
        "events/<int:pk>/registration/",
        registration_views.SetupView.as_view(),
        name="event-registration",
    ),
    path(
        "events/<int:pk>/registration/list/",
        registration_views.RegistrationListView.as_view(),
        name="event-registration-list",
    ),
    path(
        "events/<int:pk>/registration/export/",
        registration_views.RegistrationExportView.as_view(),
        name="event-registration-export",
    ),
    path(
        "events/<int:pk>/registration/checkin/",
        registration_views.CheckInView.as_view(),
        name="event-registration-checkin",
    ),
    path(
        "events/<int:pk>/registration/course/",
        registration_views.CourseView.as_view(),
        name="event-registration-course",
    ),
    path(
        "events/<int:pk>/registration/course/leaders/",
        registration_views.CourseLeadersView.as_view(),
        name="event-registration-course-leaders",
    ),
    path(
        "events/<int:pk>/registration/club/",
        registration_views.ClubRegistrationView.as_view(),
        name="event-registration-club",
    ),
    path(
        "events/<int:pk>/registration/materials/",
        registration_views.MaterialsView.as_view(),
        name="event-registration-materials",
    ),
    path(
        "events/<int:pk>/registration/materials/handout/",
        registration_views.HandoutView.as_view(),
        name="event-registration-handout",
    ),
    path(
        "events/<int:pk>/registration/materials/<int:material_id>/",
        registration_views.MaterialView.as_view(),
        name="event-registration-material",
    ),
    path(
        "events/<int:pk>/registration/scan-links/",
        registration_views.ScanLinksView.as_view(),
        name="event-registration-scan-links",
    ),
    path(
        "events/<int:pk>/registration/scan-links/<int:link_id>/",
        registration_views.ScanLinkView.as_view(),
        name="event-registration-scan-link",
    ),
    path(
        "registrations/club-offers/",
        registration_views.ClubOffersView.as_view(),
        name="registration-club-offers",
    ),
    path(
        "events/<int:pk>/registration/club/<int:reg_id>/cancel/",
        registration_views.ClubCancelView.as_view(),
        name="event-registration-club-cancel",
    ),
    path(
        "events/<int:pk>/registration/badges/",
        registration_views.BadgesView.as_view(),
        name="event-registration-badges",
    ),
    path(
        "events/<int:pk>/registration/certificates/",
        registration_views.CertificatesView.as_view(),
        name="event-registration-certificates",
    ),
    path(
        "events/<int:pk>/registration/qualification/",
        registration_views.QualificationView.as_view(),
        name="event-registration-qualification",
    ),
    path(
        "events/<int:pk>/registration/<int:reg_id>/tickets/",
        registration_views.RegistrationTicketsView.as_view(),
        name="event-registration-tickets",
    ),
    path(
        "events/<int:pk>/registration/<int:reg_id>/cancel/",
        registration_views.RegistrationCancelView.as_view(),
        name="event-registration-cancel",
    ),
    path(
        "events/<int:pk>/registration/<int:reg_id>/participants/<int:participant_id>/",
        registration_views.RegistrationSubstituteView.as_view(),
        name="event-registration-substitute",
    ),
    path(
        "events/<int:pk>/occurrence/",
        event_views.OrgEventOccurrenceView.as_view(),
        name="event-occurrence",
    ),
    path(
        "events/<int:pk>/attachments/",
        events_attachment_views.OrgAttachmentListView.as_view(),
        name="event-attachments",
    ),
    path(
        "events/<int:pk>/attachments/<int:att_id>/",
        events_attachment_views.OrgAttachmentView.as_view(),
        name="event-attachment",
    ),
    path(
        "events/<int:pk>/responses/",
        events_response_views.OrgResponsesView.as_view(),
        name="event-responses",
    ),
    path(
        "events/<int:pk>/responses/export/",
        events_response_views.OrgResponseExportView.as_view(),
        name="event-responses-export",
    ),
    path(
        "events/<int:pk>/responses/<int:membership_id>/",
        events_response_views.OrgResponseDetailView.as_view(),
        name="event-response",
    ),
    path("events/<int:pk>/ics/", events_feed_views.OrgEventIcsView.as_view(), name="event-ics"),
    *circular_urls.org_patterns,
    *expense_urls.org_patterns,
    *feeproof_urls.org_patterns,
    *training_urls.org_patterns,
    *partner_urls.org_patterns,
    *gate_names("social", website_urls.org_patterns, "website-social"),
    *gate("honors", honors_urls.org_patterns),
    *competition_urls.org_patterns,
    *entry_urls.org_patterns,
    path(
        "qualifications/",
        qualification_views.OverviewView.as_view(),
        name="qualification-overview",
    ),
    path("offices/", office_views.OfficesView.as_view(), name="offices"),
    path("offices/<int:pk>/", office_views.OfficeEntryView.as_view(), name="office-entry"),
    path(
        "offices/import/preview/",
        office_views.ImportPreviewView.as_view(),
        name="offices-import-preview",
    ),
    path("offices/import/", office_views.ImportView.as_view(), name="offices-import"),
    *gate_names("awards", org_router.urls, "honorary-title"),
]

dept_patterns = [
    path("materials/", include("materials.urls")),
    path("facilities/", include("materials.urls"), {"kind": "facility"}),
    path("bookings/", include("bookings.urls")),
    path("meetings/", include("meetings.urls")),
    path("helpers/", include("helpers.urls")),
    path("surveys/", include("surveys.urls")),
    path("pinboard/", include("pinboard.urls")),
    path("training/", include("training.urls")),
    path("places/", include("places.urls")),
    *entry_urls.dept_patterns,
    path(
        "changes/<uuid:set_id>/undo/",
        change_views.DeptUndoView.as_view(),
        name="dept-change-undo",
    ),
    path("datatransfer/exports/", transfer_views.DeptExportView.as_view(), name="dept-dt-exports"),
    path(
        "datatransfer/exports/<int:pk>/",
        transfer_views.DeptExportDetailView.as_view(),
        name="dept-dt-export",
    ),
    path(
        "datatransfer/exports/<int:pk>/download/",
        transfer_views.DeptExportDownloadView.as_view(),
        name="dept-dt-export-download",
    ),
    *expense_urls.dept_patterns,
    path("", portal_department_views.DepartmentInfoView.as_view(), name="dept-info"),
    path(
        "members/", portal_department_views.DepartmentMemberListView.as_view(), name="dept-members"
    ),
    path(
        "statistics/",
        portal_department_views.DepartmentStatisticsView.as_view(),
        name="dept-statistics",
    ),
    path(
        "statistics/stichtag/",
        portal_department_views.DepartmentCensusView.as_view(),
        name="dept-census",
    ),
    path(
        "members/<int:pk>/",
        portal_department_views.DepartmentMemberDetailView.as_view(),
        name="dept-member",
    ),
    path(
        "members/<int:pk>/access/",
        portal_department_views.DepartmentMemberAccessView.as_view(),
        name="dept-member-access",
    ),
    path("invoices/", billing_portal_views.DepartmentInvoicesView.as_view(), name="dept-invoices"),
    path(
        "invoices/<int:pk>/pdf/",
        billing_portal_views.DepartmentInvoicePdfView.as_view(),
        name="dept-invoice-pdf",
    ),
    path(
        "members/<int:pk>/card/", card_views.DeptMemberCardView.as_view(), name="dept-member-card"
    ),
    path("cards/pdf/", card_views.DeptCardsPdfView.as_view(), name="dept-cards-pdf"),
    path("events/", event_views.DeptEventListView.as_view(), name="dept-events"),
    path("events/program/", event_views.DeptProgramView.as_view(), name="dept-events-program"),
    path(
        "events/sharing/",
        events_sharing_views.DeptSharingView.as_view(),
        name="dept-events-sharing",
    ),
    path(
        "events/publication/",
        events_sharing_views.DeptPublicationView.as_view(),
        name="dept-events-publication",
    ),
    path("events/<int:pk>/", event_views.DeptEventDetailView.as_view(), name="dept-event"),
    path(
        "events/<int:pk>/notify/",
        event_views.DeptEventNotifyView.as_view(),
        name="dept-event-notify",
    ),
    path(
        "events/<int:pk>/video/",
        event_views.DeptEventVideoView.as_view(),
        name="dept-event-video",
    ),
    path(
        "events/<int:pk>/occurrence/",
        event_views.DeptEventOccurrenceView.as_view(),
        name="dept-event-occurrence",
    ),
    path(
        "events/<int:pk>/attachments/",
        events_attachment_views.DeptAttachmentListView.as_view(),
        name="dept-event-attachments",
    ),
    path(
        "events/<int:pk>/attachments/<int:att_id>/",
        events_attachment_views.DeptAttachmentView.as_view(),
        name="dept-event-attachment",
    ),
    path(
        "events/<int:pk>/responses/",
        events_response_views.DeptResponsesView.as_view(),
        name="dept-event-responses",
    ),
    path(
        "events/<int:pk>/responses/export/",
        events_response_views.DeptResponseExportView.as_view(),
        name="dept-event-responses-export",
    ),
    path(
        "events/<int:pk>/responses/<int:membership_id>/",
        events_response_views.DeptResponseDetailView.as_view(),
        name="dept-event-response",
    ),
    path(
        "events/<int:pk>/ics/", events_feed_views.DeptEventIcsView.as_view(), name="dept-event-ics"
    ),
    path("roles/", portal_department_views.DepartmentRolesView.as_view(), name="dept-roles"),
    path(
        "roles/reorder/",
        portal_department_views.DepartmentRoleOrderView.as_view(),
        name="dept-roles-reorder",
    ),
    path(
        "roles/<int:pk>/",
        portal_department_views.DepartmentRoleDetailView.as_view(),
        name="dept-role",
    ),
    path("documents/", doc_views.DeptOverviewView.as_view(), name="dept-documents"),
    path("documents/trash/", doc_views.DeptTrashView.as_view(), name="dept-documents-trash"),
    path("documents/folders/", doc_views.DeptFoldersView.as_view(), name="dept-doc-folders"),
    path(
        "documents/folders/<int:pk>/",
        doc_views.DeptFolderDetailView.as_view(),
        name="dept-doc-folder",
    ),
    path(
        "documents/folders/<int:pk>/documents/",
        doc_views.DeptFolderDocumentsView.as_view(),
        name="dept-doc-folder-documents",
    ),
    path(
        "documents/<int:pk>/",
        doc_views.DeptDocumentDetailView.as_view(),
        name="dept-document",
    ),
    path(
        "documents/<int:pk>/restore/",
        doc_views.DeptDocumentRestoreView.as_view(),
        name="dept-document-restore",
    ),
    path(
        "documents/<int:pk>/versions/",
        doc_views.DeptDocumentVersionsView.as_view(),
        name="dept-document-versions",
    ),
    path(
        "documents/versions/<int:pk>/",
        doc_views.DeptVersionView.as_view(),
        name="dept-document-version",
    ),
    path("holders/", portal_department_views.DepartmentHoldersView.as_view(), name="dept-holders"),
    path(
        "holders/<int:pk>/end/",
        portal_department_views.DepartmentHolderEndView.as_view(),
        name="dept-holder-end",
    ),
    *circular_urls.dept_patterns,
]

urlpatterns = [
    path("music/guest/", GuestPerformanceView.as_view()),
    path("music/guest-rehearsal/", GuestRehearsalView.as_view()),
    path("portal/<int:access_id>/music/practice/", OwnPractice.as_view()),
    path("portal/<int:access_id>/music/files/<int:pk>/", OwnScoreFile.as_view()),
    path("portal/<int:access_id>/music/folders/", OwnFolders.as_view()),
    path("portal/<int:access_id>/music/live/<str:target>/", OwnLive.as_view()),
    path("portal/<int:access_id>/music/", OwnAssignments.as_view()),
    path("portal/<int:access_id>/music/uniforms/<int:pk>/image/", OwnUniformImage.as_view()),
    path("portal/<int:access_id>/music/absences/", OwnAbsences.as_view()),
    path(
        "depts/<int:dept_id>/todos/<int:pk>/attachments/",
        todo_attachments_views.AttachmentListView.as_view(),
    ),
    path(
        "depts/<int:dept_id>/todos/<int:pk>/attachments/<int:att_id>/",
        todo_attachments_views.AttachmentDetailView.as_view(),
    ),
    path("depts/<int:dept_id>/todos/<int:pk>/series/", todo_series_views.SeriesView.as_view()),
    path("depts/<int:dept_id>/todos/<int:pk>/progress/", todo_cross_views.ProgressView.as_view()),
    path(
        "depts/<int:dept_id>/todos/<int:pk>/changes/<uuid:set_id>/undo/",
        todo_cross_views.TaskUndoView.as_view(),
    ),
    path("me/todos/<int:pk>/", todo_views.PersonalTaskDeleteView.as_view()),
    path("depts/<int:dept_id>/todos/cleanup/", todo_reminder_views.CleanupSettingsView.as_view()),
    path(
        "depts/<int:dept_id>/todos/<int:pk>/reminders/",
        todo_reminder_views.ReminderSettingsView.as_view(),
    ),
    path("depts/<int:dept_id>/todos/orphans/", todo_views.OrphanTasksView.as_view()),
    path("depts/<int:dept_id>/todos/<int:pk>/take-over/", todo_views.TakeOverView.as_view()),
    path("depts/<int:dept_id>/todos/<int:pk>/portal/", todo_portal_views.PublicationView.as_view()),
    path("depts/<int:dept_id>/todos/<int:pk>/remote/", todo_remote.RemoteSharesView.as_view()),
    path(
        "depts/<int:dept_id>/todos/<int:pk>/remote-files/<int:att_id>/",
        todo_remote.RemoteFileView.as_view(),
    ),
    path("depts/<int:dept_id>/todos/events/", EventChoicesView.as_view()),
    path("depts/<int:dept_id>/todos/choices/", todo_views.TodoChoicesView.as_view()),
    path("me/todos/preferences/", todo_views.TodoPreferencesView.as_view()),
    path("depts/<int:dept_id>/todos/", todo_views.TodoListView.as_view()),
    path("depts/<int:dept_id>/todos/<int:pk>/", todo_views.TodoDetailView.as_view()),
    path("portal/<int:access_id>/company/", billing_company_portal_views.CompanyView.as_view()),
    path(
        "portal/<int:access_id>/company/<int:pk>/report/",
        billing_company_portal_views.CompanyReportView.as_view(),
    ),
    path(
        "portal/<int:access_id>/company/<int:pk>/members/<int:link_id>/end/",
        billing_company_portal_views.CompanyEndView.as_view(),
    ),
    path("portal/<int:access_id>/bookings/", booking_portal.ListView.as_view()),
    path("portal/<int:access_id>/meetings/", meeting_portal.ListView.as_view()),
    path("portal/<int:access_id>/meetings/<int:pk>/motions/", meeting_portal.MotionsView.as_view()),
    path(
        "portal/<int:access_id>/meetings/motions/<int:pk>/withdraw/",
        meeting_portal.WithdrawView.as_view(),
    ),
    path("portal/<int:access_id>/meetings/<int:pk>/minutes/", meeting_portal.MinutesView.as_view()),
    path("portal/<int:access_id>/meetings/<int:pk>/live/", meeting_portal.LiveView.as_view()),
    path(
        "portal/<int:access_id>/meetings/<int:pk>/live/checkin/",
        meeting_portal.CheckinView.as_view(),
    ),
    path(
        "portal/<int:access_id>/meetings/<int:pk>/live/leave/", meeting_portal.LeaveView.as_view()
    ),
    path(
        "portal/<int:access_id>/meetings/<int:pk>/polls/<int:poll>/vote/",
        meeting_portal.VoteView.as_view(),
    ),
    path("portal/<int:access_id>/", include(expense_urls.portal_patterns)),
    path("portal/<int:access_id>/", include(feeproof_urls.portal_patterns)),
    path("portal/<int:access_id>/", include(training_urls.portal_patterns)),
    path("portal/<int:access_id>/surveys/", survey_portal.ListView.as_view()),
    path(
        "portal/<int:access_id>/home-tiles/",
        hometiles_views.PortalHomeTilesView.as_view(),
        name="portal-home-tiles",
    ),
    path(
        "portal/<int:access_id>/start/",
        portal_start.PortalStartView.as_view(),
        name="portal-start",
    ),
    path("portal/<int:access_id>/surveys/<int:pk>/", survey_portal.DetailView.as_view()),
    path("portal/<int:access_id>/surveys/<int:pk>/answer/", survey_portal.AnswerView.as_view()),
    path("portal/<int:access_id>/surveys/<int:pk>/follow/", survey_portal.FollowView.as_view()),
    path("portal/<int:access_id>/orders/", orders_portal.ListView.as_view()),
    path("portal/<int:access_id>/orders/<int:pk>/", orders_portal.DetailView.as_view()),
    path("portal/<int:access_id>/orders/<int:pk>/order/", orders_portal.OrderView.as_view()),
    path("portal/<int:access_id>/courses/", registration_leading.CourseListView.as_view()),
    path("portal/<int:access_id>/courses/<int:pk>/", registration_leading.LedCourseView.as_view()),
    path("portal/<int:access_id>/tabs/", tabs_portal.TabView.as_view()),
    path("portal/<int:access_id>/teams/", teams_portal.TeamsView.as_view()),
    path(
        "portal/<int:access_id>/teams/<int:pk>/candidates/",
        teams_portal.CandidatesView.as_view(),
    ),
    path("portal/<int:access_id>/teams/<int:pk>/members/", teams_portal.MembersView.as_view()),
    path("portal/<int:access_id>/teams/<int:pk>/matches/", teams_portal.MatchListView.as_view()),
    path(
        "portal/<int:access_id>/teams/<int:pk>/matches/import/",
        teams_portal.MatchImportView.as_view(),
    ),
    path("portal/<int:access_id>/teams/<int:pk>/feed/", teams_portal.FeedSyncView.as_view()),
    path("portal/<int:access_id>/teams/<int:pk>/stats/", teams_portal.StatsView.as_view()),
    path(
        "portal/<int:access_id>/teams/matches/<int:match>/result/",
        teams_portal.MatchResultView.as_view(),
    ),
    path(
        "portal/<int:access_id>/teams/matches/<int:match>/vote/",
        teams_portal.MatchVoteView.as_view(),
    ),
    path(
        "portal/<int:access_id>/teams/matches/<int:match>/",
        teams_portal.MatchDetailView.as_view(),
    ),
    path(
        "portal/<int:access_id>/teams/matches/<int:match>/reply/",
        teams_portal.MatchReplyView.as_view(),
    ),
    path(
        "portal/<int:access_id>/teams/matches/<int:match>/squad/",
        teams_portal.MatchSquadView.as_view(),
    ),
    path(
        "portal/<int:access_id>/teams/matches/<int:match>/squad/publish/",
        teams_portal.MatchPublishView.as_view(),
    ),
    path(
        "portal/<int:access_id>/teams/<int:pk>/members/<int:member>/",
        teams_portal.MemberView.as_view(),
    ),
    path("portal/<int:access_id>/teams/<int:pk>/polls/", teams_portal.PollListView.as_view()),
    path(
        "portal/<int:access_id>/teams/polls/<int:poll>/",
        teams_portal.PollDetailView.as_view(),
    ),
    path(
        "portal/<int:access_id>/teams/polls/<int:poll>/answers/",
        teams_portal.PollAnswersView.as_view(),
    ),
    path(
        "portal/<int:access_id>/teams/polls/<int:poll>/remind/",
        teams_portal.PollRemindView.as_view(),
    ),
    path(
        "portal/<int:access_id>/teams/polls/<int:poll>/match/",
        teams_portal.PollMatchView.as_view(),
    ),
    path("portal/<int:access_id>/pinboard/", pinboard_portal.ListView.as_view()),
    path("portal/<int:access_id>/pinboard/<int:pk>/", pinboard_portal.DetailView.as_view()),
    path(
        "portal/<int:access_id>/pinboard/<int:pk>/photos/<int:photo_id>/",
        pinboard_portal.PhotoView.as_view(),
    ),
    path("portal/<int:access_id>/helpers/", helper_portal.ListView.as_view()),
    path("portal/<int:access_id>/helpers/calendar/", helper_portal.CalendarView.as_view()),
    path(
        "portal/<int:access_id>/helpers/shifts/<int:pk>/signup/",
        helper_portal.SignupView.as_view(),
    ),
    path(
        "portal/<int:access_id>/helpers/assignments/<int:pk>/cancel/",
        helper_portal.CancelView.as_view(),
    ),
    path(
        "portal/<int:access_id>/bookings/<int:pk>/cancel/",
        booking_portal.CancelView.as_view(),
    ),
    path(
        "portal/<int:access_id>/todos/",
        needs_module("todos", todo_portal_views.PortalTaskListView.as_view()),
    ),
    path(
        "portal/<int:access_id>/todos/<int:pk>/remote-files/<int:att_id>/",
        needs_module("todos", todo_portal_views.PortalRemoteFileView.as_view()),
    ),
    path(
        "portal/<int:access_id>/todos/<int:pk>/",
        needs_module("todos", todo_portal_views.PortalTaskDetailView.as_view()),
    ),
    path(
        "portal/<int:access_id>/todos/<int:pk>/attachments/<int:att_id>/",
        needs_module("todos", todo_portal_views.PortalTaskFileView.as_view()),
    ),
    path("me/todos/export/", todo_views.PersonalExportView.as_view()),
    path("health/", views.health, name="health"),
    # Android-App (Anmeldung, Geräte); Inhalte über /api/portal/…
    path("app/v1/", include("devices.urls")),
    path(
        "public/imprint/",
        imprint_views.PublicPlatformImprintView.as_view(),
        name="public-platform-imprint",
    ),
    path(
        "public/imprint/<str:key>/",
        imprint_views.PublicImprintView.as_view(),
        name="public-imprint",
    ),
    *circular_urls.public_patterns,
    *website_urls.public_patterns,
    path("portal/<int:access_id>/", include(gate("circulars", circular_urls.portal_patterns))),
    path(
        "public/photo/<str:token>/",
        photo_views.PublicPhotoUploadView.as_view(),
        name="public-photo-upload",
    ),
    path("", include(peering_urls)),
    path("", include(oidc_urls)),
    # KI-Schnittstelle (MCP): Hilfe ohne Anmeldung, Verein mit Anmeldung (docs/mcp.md)
    *mcp_urls.api_patterns,
    # API für andere Programme: Schlüssel hpk_…, nur lesen (docs/api.md)
    *partner_urls.api_patterns,
    path("public/card/<str:token>/", card_views.PublicCardView.as_view(), name="public-card"),
    path(
        "public/pay/hook/<str:token>/",
        onlinepay_portal_views.PayHookView.as_view(),
        name="public-pay-hook",
    ),
    path(
        "public/donate/<str:key>/",
        onlinepay_public_views.PublicDonateView.as_view(),
    ),
    path(
        "public/donate/<str:key>/check/",
        onlinepay_public_views.PublicDonateCheckView.as_view(),
    ),
    *admission_urls.public_patterns,
    *expense_urls.public_patterns,
    *feeproof_urls.public_patterns,
    path("public/rsvp/<str:token>/", rsvp_link_views.PublicRsvpView.as_view(), name="public-rsvp"),
    # Öffentliche Anmeldung zu Terminen (Stufe A4)
    path(
        "public/registration/confirm/<str:token>/",
        registration_public.ConfirmView.as_view(),
        name="public-registration-confirm",
    ),
    path(
        "public/registration/mine/<str:token>/",
        registration_public.MineView.as_view(),
        name="public-registration-mine",
    ),
    path(
        "public/registration/mine/<str:token>/tickets/",
        registration_public.MineTicketsView.as_view(),
        name="public-registration-tickets",
    ),
    path(
        "public/registration/mine/<str:token>/cancel/",
        registration_public.MineCancelView.as_view(),
        name="public-registration-cancel",
    ),
    path(
        "public/registration/mine/<str:token>/pay/",
        registration_public.MinePayView.as_view(),
        name="public-registration-pay",
    ),
    path(
        "public/registration/mine/<str:token>/pay/check/",
        registration_public.MinePayCheckView.as_view(),
        name="public-registration-pay-check",
    ),
    path(
        "public/scan/<str:token>/cash/",
        registration_public.ScanCashView.as_view(),
        name="public-registration-scan-cash",
    ),
    path(
        "public/scan/<str:token>/search/",
        registration_public.ScanSearchView.as_view(),
        name="public-registration-scan-search",
    ),
    path(
        "public/scan/<str:token>/",
        registration_public.ScanView.as_view(),
        name="public-registration-scan",
    ),
    path(
        "public/registration/<str:key>/",
        registration_public.FormView.as_view(),
        name="public-registration",
    ),
    path(
        "public/survey/<str:token>/",
        survey_link_views.PublicSurveyView.as_view(),
        name="public-survey",
    ),
    path(
        "public/rsvp/<str:token>/attachments/<int:att_id>/",
        rsvp_link_views.PublicRsvpAttachmentView.as_view(),
        name="public-rsvp-attachment",
    ),
    *competition_urls.public_patterns,
    path(
        "public/card/<str:token>/photo/",
        card_views.PublicCardPhotoView.as_view(),
        name="public-card-photo",
    ),
    path(
        "public/login-link/",
        portal_login_views.LoginLinkRequestView.as_view(),
        name="login-link-request",
    ),
    path(
        "public/login-link/<str:token>/",
        portal_login_views.LoginLinkUseView.as_view(),
        name="login-link-use",
    ),
    path(
        "public/statutes/<str:key>/",
        statute_views.PublicStatuteView.as_view(),
        name="public-statute",
    ),
    path(
        "public/statutes/<str:key>/info/",
        statute_views.PublicStatuteInfoView.as_view(),
        name="public-statute-info",
    ),
    path(
        "public/statutes/<str:key>/<int:pk>/",
        statute_views.PublicStatuteVersionView.as_view(),
        name="public-statute-version",
    ),
    path(
        "public/calendar/<str:key>/",
        events_public_views.PublicCalendarView.as_view(),
        name="public-calendar",
    ),
    path(
        "public/calendar/<str:key>/termine.ics",
        events_public_views.PublicCalendarIcsView.as_view(),
        name="public-calendar-ics",
    ),
    path(
        "public/feed/<str:key>/termine.ics",
        events_feed_views.PersonalCalendarIcsView.as_view(),
        name="personal-calendar-ics",
    ),
    path(
        "public/feed/<str:key>/vorstand.ics",
        events_feed_views.BoardCalendarIcsView.as_view(),
        name="board-calendar-ics",
    ),
    path("csrf/", views.csrf, name="csrf"),
    path("me/", views.me, name="me"),
    path("me/account/", self_service.AccountView.as_view(), name="my-account"),
    path("me/account/delete/", self_service.DeleteAccountView.as_view(), name="my-account-delete"),
    path("me/signature/", quittung_views.MySignatureView.as_view(), name="my-signature"),
    path("me/letterheads/", letterhead_views.MyLetterheadsView.as_view(), name="my-letterheads"),
    path(
        "me/letterheads/preview/",
        letterhead_views.MyLetterheadPreviewView.as_view(),
        name="my-letterhead-preview",
    ),
    path(
        "me/letterheads/download/",
        letterhead_views.MyLetterheadDownloadView.as_view(),
        name="my-letterhead-download",
    ),
    path(
        "me/letterheads/dismiss/",
        letterhead_views.MyLetterheadDismissView.as_view(),
        name="my-letterhead-dismiss",
    ),
    path("me/password/", self_service.PasswordView.as_view(), name="my-password"),
    path("me/confirm/", step_up_views.StepUpView.as_view(), name="my-step-up"),
    path("me/passkeys/", passkey_views.PasskeyListView.as_view(), name="my-passkeys"),
    path(
        "public/passkey-elsewhere/",
        passkey_views.PasskeyElsewhereView.as_view(),
        name="public-passkey-elsewhere",
    ),
    path("me/email/", self_service.EmailChangeView.as_view(), name="my-email"),
    path("me/language/", language.MyLanguageView.as_view(), name="my-language"),
    path("public/languages/", language.PublicLanguagesView.as_view(), name="public-languages"),
    path("public/platform/", PublicPlatformView.as_view(), name="public-platform"),
    path("public/vereine/", PublicDirectoryView.as_view(), name="public-directory"),
    path("intern/tls/", TlsAskView.as_view(), name="intern-tls-ask"),
    path(
        "public/platform/icon-<str:name>.png",
        PublicPlatformIconView.as_view(),
        name="public-platform-icon",
    ),
    path(
        "public/platform/manifest.webmanifest",
        PublicManifestView.as_view(),
        name="public-platform-manifest",
    ),
    path("me/learning/", learning.LearningView.as_view(), name="my-learning"),
    path("me/appearance/", appearance.AppearanceView.as_view(), name="my-appearance"),
    path("me/session/", session_info.SessionInfoView.as_view(), name="my-session"),
    path("me/home-actions/", home_action_views.HomeActionsView.as_view(), name="my-home-actions"),
    path("help/feedback/", help_feedback.HelpFeedbackView.as_view(), name="help-feedback"),
    path(
        "help/search-miss/",
        help_feedback.HelpSearchMissView.as_view(),
        name="help-search-miss",
    ),
    path("csp-report/", csp_reports.CspReportView.as_view(), name="csp-report"),
    path("me/help/", help_done.HelpDoneView.as_view(), name="my-help"),
    path("me/help/<str:key>/", help_done.HelpDoneKeyView.as_view(), name="my-help-step"),
    path("me/learning/<slug:key>/hide/", learning.LearningHideView.as_view(), name="learning-hide"),
    path("me/learning/<slug:key>/show/", learning.LearningShowView.as_view(), name="learning-show"),
    path(
        "public/email-confirm/<str:token>/",
        self_service.EmailConfirmView.as_view(),
        name="email-confirm",
    ),
    path("me/organizations/", access_views.my_organizations, name="my-organizations"),
    path("permissions/", access_views.permission_catalog, name="permission-catalog"),
    path("modules/templates/", access_views.module_templates, name="module-templates"),
    path("modules/", access_views.module_directory, name="module-directory"),
    path("me/contexts/", device_context_views.MyContextsView.as_view(), name="my-contexts"),
    path("orgs/<int:org_id>/", include(org_patterns)),
    path("depts/<int:dept_id>/", include(dept_patterns)),
    path("portal/<int:access_id>/club.vcf", portal_member_views.PortalClubVcardView.as_view()),
    path("portal/<int:access_id>/", portal_member_views.PortalDetailView.as_view(), name="portal"),
    *entry_urls.portal_patterns,
    *competition_urls.portal_patterns,
    *website_urls.portal_patterns,
    path(
        "portal/<int:access_id>/invoices/",
        billing_portal_views.PortalInvoicesView.as_view(),
        name="portal-invoices",
    ),
    path(
        "portal/<int:access_id>/invoices/<int:pk>/pdf/",
        billing_portal_views.PortalInvoicePdfView.as_view(),
        name="portal-invoice-pdf",
    ),
    path(
        "portal/<int:access_id>/invoices/<int:pk>/pay/",
        onlinepay_portal_views.PortalPayView.as_view(),
        name="portal-invoice-pay",
    ),
    path(
        "portal/<int:access_id>/invoices/<int:pk>/pay/check/",
        onlinepay_portal_views.PortalPayCheckView.as_view(),
        name="portal-invoice-pay-check",
    ),
    path(
        "portal/<int:access_id>/mandate/",
        billing_portal_views.PortalMandateView.as_view(),
        name="portal-mandate",
    ),
    path(
        "portal/<int:access_id>/change-requests/",
        portal_member_views.PortalChangeRequestView.as_view(),
        name="portal-change-request",
    ),
    path(
        "portal/<int:access_id>/cancellation/",
        portal_member_views.PortalCancellationView.as_view(),
        name="portal-cancellation",
    ),
    path(
        "portal/<int:access_id>/cancellation/<int:pk>/",
        portal_member_views.PortalCancellationView.as_view(),
        name="portal-cancellation-withdraw",
    ),
    path(
        "portal/<int:access_id>/documents/",
        needs_module("docs", doc_views.PortalOverviewView.as_view()),
        name="portal-documents",
    ),
    path(
        "portal/<int:access_id>/documents/versions/<int:pk>/",
        needs_module("docs", doc_views.PortalVersionView.as_view()),
        name="portal-document-version",
    ),
    path(
        "public/documents/<str:key>/",
        doc_views.PublicFolderView.as_view(),
        name="public-documents",
    ),
    path(
        "public/documents/<str:key>/<int:pk>/",
        doc_views.PublicDocumentView.as_view(),
        name="public-document",
    ),
    path(
        "portal/<int:access_id>/events/",
        event_views.PortalEventListView.as_view(),
        name="portal-events",
    ),
    path(
        "portal/<int:access_id>/events/program/",
        event_views.PortalProgramView.as_view(),
        name="portal-events-program",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/",
        event_views.PortalEventDetailView.as_view(),
        name="portal-event",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/attachments/<int:att_id>/",
        events_attachment_views.PortalAttachmentView.as_view(),
        name="portal-event-attachment",
    ),
    path(
        "portal/<int:access_id>/events/feed/",
        events_feed_views.PortalFeedView.as_view(),
        name="portal-events-feed",
    ),
    path(
        "portal/<int:access_id>/events/board-feed/",
        events_feed_views.PortalBoardFeedView.as_view(),
        name="portal-events-board-feed",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/response/",
        events_response_views.PortalMyResponseView.as_view(),
        name="portal-event-response",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/rides/",
        events_ride_views.PortalRidesView.as_view(),
        name="portal-event-rides",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/rides/<int:ride_id>/seat/",
        events_ride_views.PortalRideSeatView.as_view(),
        name="portal-event-ride-seat",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/rides/seat/",
        events_ride_views.PortalRideLeaveView.as_view(),
        name="portal-event-ride-leave",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/rides/search/",
        events_ride_views.PortalRideSearchView.as_view(),
        name="portal-event-ride-search",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/registration/",
        registration_views.MemberRegistrationView.as_view(),
        name="portal-event-registration",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/registration/<int:reg_id>/tickets/",
        registration_views.MemberTicketsView.as_view(),
        name="portal-event-registration-tickets",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/registration/<int:reg_id>/cancel/",
        registration_views.MemberCancelView.as_view(),
        name="portal-event-registration-cancel",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/registration/<int:reg_id>/participants/<int:participant_id>/",
        registration_views.MemberSubstituteView.as_view(),
        name="portal-event-registration-substitute",
    ),
    path(
        "portal/<int:access_id>/registrations/",
        registration_views.MemberRegistrationsView.as_view(),
        name="portal-registrations",
    ),
    path(
        "portal/<int:access_id>/events/<int:pk>/ics/",
        events_feed_views.PortalEventIcsView.as_view(),
        name="portal-event-ics",
    ),
    path(
        "portal/<int:access_id>/card/",
        needs_module("cards", card_views.PortalCardView.as_view()),
        name="portal-card",
    ),
    path(
        "portal/<int:access_id>/card/wallet/<str:provider>/",
        needs_module("cards", card_views.PortalCardWalletView.as_view()),
        name="portal-card-wallet",
    ),
    path(
        "portal/<int:access_id>/photo/",
        portal_photo_views.PortalPhotoView.as_view(),
        name="portal-photo",
    ),
    path(
        "portal/<int:access_id>/photo/image/",
        portal_photo_views.PortalPhotoImageView.as_view(),
        name="portal-photo-image",
    ),
    path(
        "portal/<int:access_id>/card/pdf/",
        needs_module("cards", card_views.PortalCardPdfView.as_view()),
        name="portal-card-pdf",
    ),
    path("platform/outbox/", outbox_views.PlatformOutboxView.as_view(), name="platform-outbox"),
    path(
        "platform/outbox/<int:pk>/attachments/<int:index>/",
        outbox_views.PlatformOutboxAttachmentView.as_view(),
        name="platform-outbox-attachment",
    ),
    path(
        "platform/settings/",
        organizations_platform_views.PlatformSettingsView.as_view(),
        name="platform-settings",
    ),
    path(
        "platform/privacy/",
        privacy_views.PlatformPrivacyView.as_view(),
        name="platform-privacy",
    ),
    path(
        "platform/icon/",
        organizations_platform_views.PlatformIconView.as_view(),
        name="platform-icon",
    ),
    path(
        "platform/update/",
        organizations_platform_views.PlatformUpdateView.as_view(),
        name="platform-update",
    ),
    path(
        "platform/fints-bankenliste/",
        bankenliste_views.PlatformBankListView.as_view(),
        name="platform-fints-bank-list",
    ),
    path("platform/decoys/", decoy_views.PlatformDecoysView.as_view(), name="platform-decoys"),
    path(
        "platform/decoys/<int:pk>/", decoy_views.PlatformDecoyView.as_view(), name="platform-decoy"
    ),
    path(
        "platform/decoy-hits/",
        decoy_views.PlatformDecoyHitsView.as_view(),
        name="platform-decoy-hits",
    ),
    path(
        "platform/csp-reports/",
        csp_reports.PlatformCspReportsView.as_view(),
        name="platform-csp-reports",
    ),
    path(
        "platform/csp-reports/<int:pk>/",
        csp_reports.PlatformCspReportView.as_view(),
        name="platform-csp-report",
    ),
    path(
        "platform/help-feedback/",
        help_feedback.PlatformHelpFeedbackView.as_view(),
        name="platform-help-feedback",
    ),
    path(
        "platform/help-feedback/comments/<int:pk>/",
        help_feedback.PlatformHelpCommentView.as_view(),
        name="platform-help-comment",
    ),
    path(
        "platform/help-feedback/misses/<int:pk>/",
        help_feedback.PlatformHelpMissView.as_view(),
        name="platform-help-miss",
    ),
    path("platform/imprint/", imprint_views.PlatformImprintView.as_view(), name="platform-imprint"),
    path(
        "platform/orgs/<int:pk>/board/",
        organizations_platform_views.PlatformBoardView.as_view(),
        name="platform-board",
    ),
    path(
        "platform/datatransfer/exports/",
        transfer_views.PlatformExportView.as_view(),
        name="platform-dt-exports",
    ),
    path(
        "platform/datatransfer/exports/<int:pk>/",
        transfer_views.PlatformExportDetailView.as_view(),
        name="platform-dt-export",
    ),
    path(
        "platform/datatransfer/exports/<int:pk>/download/",
        transfer_views.PlatformExportDownloadView.as_view(),
        name="platform-dt-export-download",
    ),
    path(
        "platform/datatransfer/imports/",
        transfer_views.PlatformImportView.as_view(),
        name="platform-dt-imports",
    ),
    path(
        "platform/datatransfer/imports/<int:pk>/",
        transfer_views.PlatformImportDetailView.as_view(),
        name="platform-dt-import",
    ),
    path(
        "platform/datatransfer/imports/<int:pk>/run/",
        transfer_views.PlatformImportRunView.as_view(),
        name="platform-dt-import-run",
    ),
    path("platform/", include(platform_router.urls)),
]

# Mitarbeitende als Leitung eigener Gruppen, Kurse und Mannschaften (access/leads.py): dieselben
# Ansichten wie im Mitgliederbereich, nur über die Beschäftigung statt über den Zugang
_PORTAL = "portal/<int:access_id>/"
_LED = (f"{_PORTAL}teams/", f"{_PORTAL}courses/")
urlpatterns += [
    *(
        path(f"leading/<int:employment_id>/{str(p.pattern).removeprefix(_PORTAL)}", p.callback)
        for p in urlpatterns
        if str(p.pattern).startswith(_LED)
    ),
    path("leading/<int:employment_id>/", include(training_urls.leading_patterns)),
    path("leading/<int:employment_id>/helpers/", helper_portal.StaffShiftsView.as_view()),
]
