"""Pfade der Verwaltung in der App unter ``/api/app/v1/admin/u/<Einheit>/`` (Schritt B2).

Gleiche Unterpfade wie im Browser (``/api/orgs/<Einheit>/…``), damit die App dieselben
Antworten bekommt. Diese Felder sind damit Teil der App-Schnittstelle: Änderungen nur
abwärtskompatibel (neue Felder ja, umbenennen oder entfernen nein).
"""

from django.urls import include, path
from rest_framework.routers import SimpleRouter

from access import staff_views
from access.module_gate import gate_names, needs_module
from admission import views as admission_views
from billing import rate_views as billing_rate_views
from billing import views as billing_views
from bookings import views as booking_views
from cards import views as card_views
from changes import views as change_views
from competitions import stand_views as competition_stand_views
from competitions import views as competition_views
from customfields import views as field_views
from events import response_views as events_response_views
from events import views as event_views
from finance import quittung_views
from finance import receipt_views as finance_receipt_views
from finance import report_views as finance_report_views
from finance import views as finance_views
from meetings import live_views as meeting_live_views
from meetings import views as meeting_views
from members import erasure_views as members_erasure_views
from members import field_views as member_field_views
from members import honorary_views as honorary_views_views
from members import jubilee_views, photo_views, workflow_views
from members import record_views as members_record_views
from members import type_views as members_type_views
from members import views as member_views
from obligations import views as obligation_views
from organizations import department_views as organizations_department_views
from partners import views as partner_views_views
from portal import views as portal_views
from qualifications import views as qualification_views
from registrations import views as registration_views
from todos import attachment_views as todo_attachments_views
from todos import cross_views as todo_cross_views
from todos import reminder_views as todo_reminder_views
from todos import remote_views as todo_remote
from todos import series_views as todo_series_views
from todos import views as todo_views
from todos.event_views import EventChoicesView

from . import admin_finance, admin_members
from .admin_api import for_app

org_router = SimpleRouter()
org_router.register(
    "member-types",
    for_app(members_type_views.MemberTypeViewSet, True),
    basename="app-admin-member-type",
)
org_router.register(
    "fields", for_app(field_views.FieldDefinitionViewSet, True), basename="app-admin-field"
)
org_router.register(
    "departments",
    for_app(organizations_department_views.DepartmentChoicesViewSet, True),
    basename="app-admin-department",
)
org_router.register(
    "honorary-titles",
    for_app(honorary_views_views.HonoraryTitleViewSet, True),
    basename="app-admin-honorary-title",
)
# Wettbewerbe (konzepte/schiessen-android.md): lesen; erfasst wird im Standmodus
org_router.register(
    "competitions",
    for_app(competition_views.CompetitionViewSet, True),
    basename="app-admin-competition",
)
org_router.register(
    "billing/mandates", admin_members.AppMandateViewSet, basename="app-admin-mandate"
)
# Geschäftspartner (konzepte/geschaeftspartner.md, P5): Kontaktsuche, nur lesen
org_router.register(
    "billing/partners",
    for_app(partner_views_views.PartnerLookupViewSet, True),
    basename="app-admin-partner",
)
# B4 Kasse: Konten und Kategorien nur lesen, Buchungen lesen (neu nur mit Beleg, s. u.)
org_router.register(
    "finance/accounts", for_app(finance_views.AccountViewSet, True), basename="app-admin-account"
)
org_router.register(
    "finance/categories",
    for_app(finance_views.CategoryViewSet, True),
    basename="app-admin-category",
)
org_router.register(
    "finance/bookings", for_app(finance_views.BookingViewSet, True), basename="app-admin-booking"
)
# B5 Beiträge: Rechnungen suchen und lesen (Barzahlung über einen eigenen Pfad, s. u.)
org_router.register(
    "billing/invoices", for_app(billing_views.InvoiceViewSet, True), basename="app-admin-invoice"
)
# Quittung mit Unterschrift (konzepte/digitale-quittung.md): wie im Browser
org_router.register(
    "finance/cash-receipts",
    for_app(quittung_views.CashReceiptViewSet),
    basename="app-admin-cash-receipt",
)

member_router = SimpleRouter()
member_router.register(
    "periods", for_app(members_record_views.PeriodViewSet), basename="app-admin-period"
)
member_router.register(
    "departments",
    for_app(members_record_views.DepartmentMembershipViewSet),
    basename="app-admin-member-department",
)
member_router.register(
    "department-roles",
    for_app(members_record_views.DepartmentRoleHolderViewSet),
    basename="app-admin-member-department-role",
)
member_router.register(
    "honorary-titles",
    for_app(honorary_views_views.MemberAwardViewSet),
    basename="app-admin-member-honorary-title",
)
# Qualifikationen am Mitglied (konzepte/fehlende-funktionen): nur lesen, gepflegt im Browser
member_router.register(
    "qualifications",
    for_app(qualification_views.MemberRecordViewSet, True),
    basename="app-admin-member-qualification",
)


def _p(route: str, view, name: str):
    return path(route, for_app(view).as_view(), name=f"app-admin-{name}")


def booking_patterns(prefix: str) -> list:
    """Belegungsanfragen sehen und freigeben (Verein und Untereinheit). Neue Buchungen und
    Änderungen bleiben im Browser."""
    return [
        path(
            "bookings/",
            for_app(booking_views.ListView, True).as_view(),
            name=f"{prefix}-bookings",
        ),
        path(
            "bookings/<int:pk>/",
            for_app(booking_views.DetailView, True).as_view(),
            name=f"{prefix}-booking",
        ),
        path(
            "bookings/<int:pk>/decision/",
            for_app(booking_views.DecisionView).as_view(),
            name=f"{prefix}-booking-decision",
        ),
    ]


def meeting_patterns(prefix: str) -> list:
    """Versammlung leiten: Anwesenheit, Anmeldung per App öffnen (Code zeigen), Abstimmungen
    anlegen, starten, beenden und übernehmen. Vorbereiten und Protokoll bleiben im Browser."""
    return [
        path(
            "meetings/",
            for_app(meeting_views.ListView, True).as_view(),
            name=f"{prefix}-meetings",
        ),
        path(
            "meetings/<int:pk>/",
            for_app(meeting_views.DetailView, True).as_view(),
            name=f"{prefix}-meeting",
        ),
        path(
            "meetings/<int:pk>/attendance/",
            for_app(meeting_views.AttendanceView).as_view(),
            name=f"{prefix}-meeting-attendance",
        ),
        path(
            "meetings/<int:pk>/attendance/<int:entry>/",
            for_app(meeting_views.AttendanceDetailView).as_view(),
            name=f"{prefix}-meeting-attendance-entry",
        ),
        path(
            "meetings/<int:pk>/live/",
            for_app(meeting_live_views.LiveView).as_view(),
            name=f"{prefix}-meeting-live",
        ),
        path(
            "meetings/<int:pk>/polls/",
            for_app(meeting_live_views.PollsView).as_view(),
            name=f"{prefix}-meeting-polls",
        ),
        path(
            "meetings/<int:pk>/polls/<int:poll>/",
            for_app(meeting_live_views.PollDetailView).as_view(),
            name=f"{prefix}-meeting-poll",
        ),
    ]


urlpatterns = [
    path("todos/<int:pk>/remote/", for_app(todo_remote.RemoteSharesView).as_view()),
    path(
        "todos/<int:pk>/remote-files/<int:att_id>/", for_app(todo_remote.RemoteFileView).as_view()
    ),
    path("todos/remote/", for_app(todo_remote.RemoteInboxView).as_view()),
    path("todos/remote/<int:remote_id>/adopt/", for_app(todo_remote.RemoteAdoptView).as_view()),
    path("todos/<int:pk>/progress/", for_app(todo_cross_views.ProgressView).as_view()),
    path(
        "todos/<int:pk>/changes/<uuid:set_id>/undo/",
        for_app(todo_cross_views.TaskUndoView).as_view(),
    ),
    path(
        "todos/<int:pk>/attachments/", for_app(todo_attachments_views.AttachmentListView).as_view()
    ),
    path(
        "todos/<int:pk>/attachments/<int:att_id>/",
        for_app(todo_attachments_views.AttachmentDetailView).as_view(),
    ),
    path("todos/<int:pk>/series/", for_app(todo_series_views.SeriesView).as_view()),
    path("todos/<int:pk>/reminders/", for_app(todo_reminder_views.ReminderSettingsView).as_view()),
    path("todos/orphans/", for_app(todo_views.OrphanTasksView).as_view()),
    path("todos/<int:pk>/take-over/", for_app(todo_views.TakeOverView).as_view()),
    path("todos/events/", for_app(EventChoicesView).as_view()),
    path("todos/choices/", for_app(todo_views.TodoChoicesView).as_view()),
    path("todos/", for_app(todo_views.TodoListView).as_view()),
    path("todos/<int:pk>/", for_app(todo_views.TodoDetailView).as_view()),
    _p("members/", member_views.MemberListView, "members"),
    _p("members/duplicates/", member_views.DuplicateView, "member-duplicates"),
    _p("members/admit/", member_views.AdmitView, "member-admit"),
    _p("members/<int:pk>/", member_views.MemberDetailView, "member"),
    _p("members/<int:pk>/history/", members_erasure_views.MemberHistoryView, "member-history"),
    _p("members/<int:pk>/change-type/", workflow_views.ChangeTypeView, "member-change-type"),
    _p("members/<int:pk>/exit/", workflow_views.ExitView, "member-exit"),
    _p("members/<int:pk>/reentry/", workflow_views.ReentryView, "member-reentry"),
    _p("members/<int:pk>/fields/", member_field_views.MemberFieldsView, "member-fields"),
    _p("members/<int:pk>/photo/", photo_views.MemberPhotoView, "member-photo"),
    _p("members/<int:pk>/photo/approve/", photo_views.PhotoApproveView, "member-photo-approve"),
    _p("members/<int:pk>/photo/rotate/", photo_views.PhotoRotateView, "member-photo-rotate"),
    _p("members/<int:pk>/photo/consent/", photo_views.PhotoConsentView, "member-photo-consent"),
    _p("members/<int:pk>/card/", card_views.MemberCardView, "member-card"),
    path(
        "members/<int:pk>/preview/",
        for_app(admin_members.MemberPreviewView).as_view(),
        name="app-admin-member-preview",
    ),
    path(
        "members/<int:pk>/move/",
        for_app(admin_members.MemberMoveView).as_view(),
        name="app-admin-member-move",
    ),
    path(
        "members/<int:member_pk>/",
        include(gate_names("awards", member_router.urls, "app-admin-member-honorary-title")),
    ),
    _p("change-requests/", portal_views.ChangeRequestListView, "change-requests"),
    _p(
        "change-requests/<int:pk>/decide/",
        portal_views.ChangeRequestDecisionView,
        "change-request-decide",
    ),
    _p("cancellations/", portal_views.CancellationListView, "cancellations"),
    _p(
        "cancellations/<int:pk>/decide/",
        portal_views.CancellationDecisionView,
        "cancellation-decide",
    ),
    _p("changes/<uuid:set_id>/undo/", change_views.UndoView, "undo"),
    _p("birthdays/", jubilee_views.BirthdayView, "birthdays"),
    path(
        "jubilees/",
        needs_module("awards", for_app(jubilee_views.JubileeView).as_view()),
        name="app-admin-jubilees",
    ),
    path(
        "cards/check/",
        needs_module("cards", for_app(admin_members.CardCheckView).as_view()),
        name="app-admin-card-check",
    ),
    # B3: Termine der Einheit, Rückmeldungen (gleiche Rechte wie im Browser: events.manage)
    _p("events/", event_views.OrgEventListView, "events"),
    _p("events/<int:pk>/", event_views.OrgEventDetailView, "event"),
    _p("events/<int:pk>/notify/", event_views.OrgEventNotifyView, "event-notify"),
    _p("events/<int:pk>/occurrence/", event_views.OrgEventOccurrenceView, "event-occurrence"),
    _p("events/<int:pk>/responses/", events_response_views.OrgResponsesView, "event-responses"),
    # Anmeldung A6/A7: Einlass vor Ort mit dem Kamera-Scanner der App
    _p(
        "events/<int:pk>/registration/checkin/",
        registration_views.CheckInView,
        "event-registration-checkin",
    ),
    _p(
        "events/<int:pk>/responses/<int:membership_id>/",
        events_response_views.OrgResponseDetailView,
        "event-response",
    ),
    # Wettbewerbe: Standzugang für den Standmodus in der App (Rechte wie im Browser); die
    # Rangliste zeigt der Standmodus selbst
    _p(
        "competitions/<int:competition_id>/stand-access/",
        competition_stand_views.StandAccessListView,
        "competition-stand-accesses",
    ),
    _p(
        "competitions/<int:competition_id>/stand-access/<int:pk>/",
        competition_stand_views.StandAccessView,
        "competition-stand-access",
    ),
    # Mitarbeitende nachsehen (docs/mitarbeitende.md): nur lesen, gepflegt im Browser
    path("staff/", for_app(staff_views.StaffListView, True).as_view(), name="app-admin-staff"),
    # B4: Kasse
    _p("finance/overview/", finance_report_views.OverviewView, "finance-overview"),
    path(
        "finance/receipts/<int:pk>/",
        for_app(finance_receipt_views.ReceiptView, True).as_view(),
        name="app-admin-finance-receipt",
    ),
    _p(
        "finance/bookings/<int:pk>/receipts/",
        finance_receipt_views.ReceiptUploadView,
        "finance-receipt-upload",
    ),
    path(
        "finance/app-booking/",
        admin_finance.AppBookingView.as_view(),
        name="app-admin-finance-booking",
    ),
    # B5: Barzahlung und Quittung
    path(
        "billing/settings/",
        for_app(billing_rate_views.BillingSettingsView, True).as_view(),
        name="app-admin-billing-settings",
    ),
    path(
        "billing/invoices/<int:pk>/cash/",
        admin_finance.AppCashPaymentView.as_view(),
        name="app-admin-invoice-cash",
    ),
    _p(
        "billing/payments/<int:pk>/receipt/",
        billing_views.PaymentReceiptView,
        "billing-payment-receipt",
    ),
    # Qualifikationen (bald ablaufende Nachweise) und Fristenkalender: nur lesen
    path(
        "qualifications/",
        for_app(qualification_views.OverviewView, True).as_view(),
        name="app-admin-qualifications",
    ),
    path(
        "obligations/",
        for_app(obligation_views.ListView, True).as_view(),
        name="app-admin-obligations",
    ),
    # Beitrittsanträge prüfen, zustimmen, annehmen oder ablehnen (wie im Browser; Korrekturen,
    # Formular und Sammelannahme bleiben im Browser)
    path(
        "admission/",
        for_app(admission_views.ApplicationListView, True).as_view(),
        name="app-admin-admission",
    ),
    path(
        "admission/<int:pk>/",
        for_app(admission_views.ApplicationDetailView, True).as_view(),
        name="app-admin-admission-detail",
    ),
    _p("admission/<int:pk>/<str:action>/", admission_views.ActionView, "admission-action"),
    *booking_patterns("app-admin"),
    *meeting_patterns("app-admin"),
    path("", include(gate_names("awards", org_router.urls, "app-admin-honorary-title"))),
]
