"""Mitgliederbereich: Überblick, eigene Daten, Änderungswünsche und Kündigung."""

from __future__ import annotations

from django.db import transaction
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.modules import active_modules, any_module_on, module_on
from core import vcard
from core.tenancy import tenant_context
from memberaccess.models import PortalAccess
from members.models import (
    Gender,
    Membership,
)
from members.serializers import TitleField
from organizations.imprint import ensure as ensure_imprint
from organizations.terms import department_terms
from organizations.theme import effective_theme
from tabs.services import balance as tab_balance
from teams.matches import open_matches
from teams.polls import open_polls
from teams.services import teams_of

from . import cancellation, services
from .access import _portal_access
from .changes import dept_member_detail, report_change
from .models import ChangeRequest
from .views import (
    change_request_data,
)


def _bookings_enabled(club) -> bool:
    """Gibt es Objekte, die Mitglieder im Mitgliederbereich anfragen dürfen?"""
    from bookings.portal import portal_items

    return portal_items(club).exists()


def _has_company(access) -> bool:
    from billing.company_portal import has_company

    return has_company(access)


def _is_musician(club, membership_id) -> bool:
    if not any_module_on(club, "music", "performances"):
        return False
    from music.models import Musician

    return Musician.objects.filter(
        organization=club, membership_id=membership_id, active=True
    ).exists()


def _training(access) -> dict:
    club = access.organization
    on = module_on(club, "training") and access.membership_id is not None
    out = {"training_enabled": on, "shooting_log_enabled": False, "training_checkin": 0}
    if on and access.contact_person_id is None:
        from training.portal import open_checkins

        out["shooting_log_enabled"] = module_on(club, "shooting")
        out["training_checkin"] = len(open_checkins(club))
    return out


def _open_surveys(club, membership_id) -> int:
    if not module_on(club, "surveys"):
        return 0
    from surveys.services import has_open

    return has_open(membership_id, club)


def _pinboard_new(club, access) -> int:
    if not module_on(club, "pinboard") or not access.membership_id:
        return 0
    from pinboard.services import new_count

    return new_count(club, access.membership_id)


def _orders_open(club, access) -> int:
    if not module_on(club, "orders") or not access.membership_id:
        return 0
    from orders.services import open_count

    return open_count(club, access.membership_id)


def _teams_enabled(club, access) -> bool:
    """Menüpunkt „Mannschaften“: Modul an und das Mitglied steht in einem Kader."""
    if not module_on(club, "teams") or not access.membership_id:
        return False
    # Erziehungsberechtigte sehen die Mannschaften des Kindes, andere Ansprechpartner nichts
    if access.contact_person_id is not None and not access.contact_person.is_guardian:
        return False
    return teams_of([access.membership_id]).exists()


def _teams_open(club, access) -> int:
    """Spiele mit laufender Abfrage und Verfügbarkeitsabfragen, auf die das Mitglied noch nicht
    geantwortet hat."""
    if not _teams_enabled(club, access):
        return 0
    return len(open_matches(access.membership_id)) + len(open_polls(access.membership_id))


def _tab_balance(club, access) -> str | None:
    """Offener Betrag auf dem Verzehrkonto (None ohne Modul oder Mitgliedschaft)."""
    if not module_on(club, "tabs") or not access.membership_id:
        return None
    return str(tab_balance(club, access.membership_id))


def _expenses_enabled(access) -> bool:
    from expenses.services import enabled

    return access.contact_person_id is None and enabled(access.organization)


def _expense_questions(access) -> int:
    if not _expenses_enabled(access):
        return 0
    from expenses.portal import has_open

    return has_open(access)


def _fee_proofs(access) -> dict:
    if access.contact_person_id is not None or access.membership_id is None:
        return {"fee_proofs_enabled": False, "fee_proofs_due": 0}
    from feeproofs.services import portal_summary as proofs_summary
    from members.models import today

    enabled, due = proofs_summary(access.membership, today())
    return {"fee_proofs_enabled": enabled, "fee_proofs_due": due}


def _kann(access, club) -> list[str]:
    """Was diese Person in diesem Zugang sieht: Bereiche des Mitgliederbereichs und der App.

    Der Server entscheidet, die Oberflächen zeigen nur an (Prüfung der Modularisierung
    08.12.2026, T3): Modul an und die Regel für die Person (Mitgliedschaft, Ansprechpartner,
    Kader, Musikerprofil …). Ein neuer Bereich kommt hier dazu, nicht als eigenes Feld."""
    mods = active_modules(club)
    member = access.membership_id is not None
    person = access.contact_person_id is None
    musician = _is_musician(club, access.membership_id)
    training = _training(access)
    regeln = {
        "events": "events" in mods,
        "results": "competitions" in mods,
        "entries": "entries" in mods,
        "bookings": _bookings_enabled(club),
        "helpers": "helpers" in mods,
        "rides": "rides" in mods and member,
        "todos": "todos" in mods,
        "cards": "cards" in mods,
        "invoices": "billing" in mods,
        "meetings": "meetings" in mods,
        "pinboard": "pinboard" in mods,
        "surveys": "surveys" in mods,
        "orders": "orders" in mods,
        "tabs": "tabs" in mods and member,
        "punchcards": "punchcards" in mods and member and person,
        "teams": _teams_enabled(club, access),
        "training": training["training_enabled"] and person,
        "shooting_log": training["shooting_log_enabled"],
        "expenses": _expenses_enabled(access),
        "fee_proofs": _fee_proofs(access)["fee_proofs_enabled"],
        "docs": "docs" in mods,
        "circulars": "circulars" in mods,
        "absences": musician,
        "scores": musician and {"music", "scores"} <= mods,
        "company": _has_company(access),
    }
    return sorted(name for name, on in regeln.items() if on)


def portal_summary(access: PortalAccess) -> dict:
    club = access.organization
    with tenant_context(club.pk, access.user_id):
        person = access.membership.person
        first_name, last_name = person.first_name, person.last_name
        if access.contact_person_id is not None:
            # Ansprechpartner: eigener Name, die Mitgliedschaft gehört der Organisation (J5)
            first_name, last_name = services.contact_names(access.contact_person)
        return {
            "id": access.pk,
            "club_id": club.pk,
            "club_name": club.name,
            "club_display_name": club.display_name,
            "first_name": first_name,
            "last_name": last_name,
            "member_kind": person.kind,
            "member_name": person.display_name,
            "date_precision": club.date_precision,
            "theme": effective_theme(club.ancestors()),
            "events_enabled": module_on(club, "events"),
            "entries_enabled": module_on(club, "entries"),
            "competitions_enabled": module_on(club, "competitions"),
            "bookings_enabled": _bookings_enabled(club),
            "helpers_enabled": module_on(club, "helpers"),
            "surveys_enabled": module_on(club, "surveys"),
            # Offene, noch nicht beantwortete Umfragen (Hinweis im Mitgliederbereich und in der App)
            "surveys_open": _open_surveys(club, access.membership_id),
            # Pinnwand: Menüpunkt und Zahl neuer Beiträge seit dem letzten Lesen
            "pinboard_enabled": module_on(club, "pinboard"),
            "pinboard_new": _pinboard_new(club, access),
            # Training: Menüpunkt, Schießbuch (mit Schießsport) und offenes Einchecken
            **_training(access),
            # Sammelbestellungen: Menüpunkt und offene ohne eigene Bestellung
            "orders_enabled": module_on(club, "orders"),
            "orders_open": _orders_open(club, access),
            # Verzehrkonto: Menüpunkt und offener Betrag
            "tabs_enabled": module_on(club, "tabs") and bool(access.membership_id),
            "tabs_balance": _tab_balance(club, access),
            # Mannschaften: Menüpunkt, wenn das Mitglied in einem Kader steht
            "teams_enabled": _teams_enabled(club, access),
            "teams_open": _teams_open(club, access),
            "meetings_enabled": module_on(club, "meetings"),
            # Auslagen erstatten: Menüpunkt und offene Rückfragen der Kasse
            "expenses_enabled": _expenses_enabled(access),
            "expenses_questions": _expense_questions(access),
            # Beitragsnachweise: Menüpunkt und Jahre, für die noch ein Nachweis fehlt
            **_fee_proofs(access),
            "todos_enabled": module_on(club, "todos"),
            "docs_enabled": module_on(club, "docs"),
            "circulars_enabled": module_on(club, "circulars"),
            "cards_enabled": module_on(club, "cards"),
            # Ansprechpartner einer Firma, die für Mitarbeiter zahlt (H5)
            "company": _has_company(access),
            # Musiker sehen in Mein Bereich den Punkt „Musik“ (Menüprüfung 2, N-09)
            "musician": _is_musician(club, access.membership_id),
            # Alle eingeschalteten Module (Modulverzeichnis)
            "modules": sorted(active_modules(club)),
            # Was die Person hier sieht; die Schalter …_enabled oben bleiben nur für App-Stände
            # vor „kann“ und entfallen mit der übernächsten Fassung
            "kann": _kann(access, club),
            "terms": department_terms(club),
            "imprint_key": ensure_imprint(club).public_key,
        }


class PortalDetailView(APIView):
    def get(self, request, access_id: int):
        access = _portal_access(request.user, access_id)
        club = access.organization
        with tenant_context(club.pk, request.user.pk):
            membership = (
                Membership.objects.select_related("person").filter(pk=access.membership_id).first()
            )
            if membership is None:
                raise NotFound()
            data = dept_member_detail(club, membership, with_access=False)
            current = membership.current_period()
            data["status"] = "active" if current else "former"
            data["contact_changes_need_approval"] = club.contact_changes_need_approval
            data["club"] = {
                "name": club.name,
                "address_extra": club.address_extra,
                "street": club.street,
                "postal_code": club.postal_code,
                "city": club.city,
                "email": club.contact_email,
                "phone": club.contact_phone,
                "website": club.website,
            }
            data["change_requests"] = [
                change_request_data(cr)
                for cr in ChangeRequest.objects.filter(membership=membership).select_related(
                    "membership__person"
                )[:20]
            ]
            data["cancellation"] = cancellation.info(club, membership)
        return Response(data)


class PortalClubVcardView(APIView):
    """„Kontakt speichern“ in der Kontaktkarte: Anschrift und Kontaktwege des Vereins als vCard.

    Nur Angaben der Einheit selbst (wie in der Karte „Kontakt“), keine Personen."""

    def get(self, request, access_id: int):
        access = _portal_access(request.user, access_id)
        club = access.organization
        address = vcard.Address(
            extra=club.address_extra,
            street=club.street,
            postal_code=club.postal_code,
            city=club.city,
        )
        card = vcard.Card(
            name=club.name,
            company=True,
            emails=[club.contact_email],
            phones=[club.contact_phone],
            address=address or None,
            url=club.website,
        )
        return vcard.response([card], club.name)


class PortalChangeSerializer(serializers.Serializer):
    last_name = serializers.CharField(max_length=100, required=False)
    first_name = serializers.CharField(max_length=100, required=False)
    birth_date = serializers.DateField(required=False)
    gender = serializers.ChoiceField(choices=Gender.choices, required=False, allow_blank=True)
    title = TitleField(required=False)
    email = serializers.EmailField(required=False)
    phone = serializers.CharField(required=False, allow_blank=True, max_length=50)
    street = serializers.CharField(max_length=200, required=False)
    postal_code = serializers.CharField(max_length=10, required=False)
    city = serializers.CharField(max_length=100, required=False)
    country = serializers.CharField(max_length=100, required=False)
    message = serializers.CharField(max_length=500, required=False, allow_blank=True)


class PortalChangeRequestView(APIView):
    @transaction.atomic
    def post(self, request, access_id: int):
        access = _portal_access(request.user, access_id)
        # Daten des Mitglieds ändert nur, wer es vertritt (Sicherheitsprüfung 29.11.2026, M-01)
        if not services.contact_may(access, request.user, represent=True):
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))
        club = access.organization
        data = PortalChangeSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        values = dict(data.validated_data)
        message = values.pop("message", "")
        with tenant_context(club.pk, request.user.pk):
            direct, cr = report_change(club, request.user, access.membership_id, values, message)
            return Response(
                {
                    "applied": direct,
                    "request": change_request_data(cr) if cr else None,
                },
                status=status.HTTP_201_CREATED if cr else status.HTTP_200_OK,
            )


class PortalCancellationSerializer(serializers.Serializer):
    exit_date = serializers.DateField(required=False, allow_null=True)
    message = serializers.CharField(max_length=500, required=False, allow_blank=True)
    # Bewusst bestätigt: „Ja, ich kündige meine Mitgliedschaft“
    confirm = serializers.BooleanField()


class PortalCancellationView(APIView):
    """Kündigung der eigenen Mitgliedschaft einreichen (POST) oder zurücknehmen (DELETE)."""

    @staticmethod
    def _require_representative(access, user) -> None:
        # Kündigen darf das Mitglied selbst oder wer es vertritt (A-H05)
        if not services.contact_may(access, user, represent=True):
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))

    def post(self, request, access_id: int):
        access = _portal_access(request.user, access_id)
        self._require_representative(access, request.user)
        club = access.organization
        data = PortalCancellationSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        v = data.validated_data
        if not v["confirm"]:
            raise serializers.ValidationError(
                {"confirm": gettext("Bitte bestätige, dass du kündigen möchtest.")}
            )
        with tenant_context(club.pk, request.user.pk):
            membership = Membership.objects.select_related("person").get(pk=access.membership_id)
            c = cancellation.submit(
                club, membership, request.user, v.get("exit_date"), v.get("message", "")
            )
            return Response(cancellation.request_data(c), status=status.HTTP_201_CREATED)

    def delete(self, request, access_id: int, pk: int):
        access = _portal_access(request.user, access_id)
        self._require_representative(access, request.user)
        club = access.organization
        with tenant_context(club.pk, request.user.pk):
            membership = Membership.objects.select_related("person").get(pk=access.membership_id)
            c = cancellation.withdraw(club, membership, request.user, pk)
            return Response(cancellation.request_data(c))
