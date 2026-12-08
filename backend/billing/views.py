"""API für Beiträge und Rechnungen: /api/orgs/<org_id>/billing/…"""

from __future__ import annotations

import datetime
from decimal import Decimal

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.db.models import Count, Q, Sum
from django.http import Http404, HttpResponse
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext, gettext_lazy
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import extend_schema
from rest_framework import serializers, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.catalog import BILLING_EDIT, BILLING_VIEW
from access.modules import module_on
from audit.log import diff, record, snapshot
from core import idempotency
from core.versioning import check_request, lock_and_check
from finance.models import Project
from members.models import Membership
from members.personsearch import name_ids
from organizations.models import Department, Organization
from organizations.terms import fill

from . import pdf, sepa, services, units
from .archive import archived_cancellation, archived_pdf
from .models import (
    DebitRun,
    FeeRun,
    Invoice,
    Payment,
)
from .sending import (
    _as_drf,
    combined_pdf,
    send_cancellation,
    send_invoice,
)
from .serializers import (
    InvoiceDetailSerializer,
    InvoiceInputSerializer,
    InvoiceListSerializer,
    PaymentCreateSerializer,
    PaymentSerializer,
)


class BillingMixin(OrgScopedMixin):
    read_permission = BILLING_VIEW
    write_permission = BILLING_EDIT
    # Untereinheit mit eigenem Arbeitsbereich: Rechnungen an ihre Mitglieder,
    # ohne Beitragsläufe und Lastschrift
    allowed_org_types = (
        Organization.Type.CLUB,
        Organization.Type.FEDERATION,
        Organization.Type.UNIT,
    )
    WITHOUT_UNITS = (Organization.Type.CLUB, Organization.Type.FEDERATION)

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not module_on(self.org, "billing"):
            raise NotFound(gettext("Beiträge und Rechnungen sind hier nicht freigeschaltet."))

    @property
    def is_federation(self) -> bool:
        return self.org.type == Organization.Type.FEDERATION

    @property
    def is_unit(self) -> bool:
        return self.org.type == Organization.Type.UNIT

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["org"] = getattr(self, "org", None)
        return ctx


# --- Einstellungen und Beitragssätze ---


def pdf_response(invoices: list[Invoice], name: str, download: bool) -> HttpResponse:
    response = HttpResponse(combined_pdf(invoices), content_type="application/pdf")
    disposition = "attachment" if download else "inline"
    response["Content-Disposition"] = f'{disposition}; filename="{name}"'
    response["Cache-Control"] = "private, no-store"
    return response


def cancellation_pdf_response(invoice: Invoice, download: bool) -> HttpResponse:
    """Die abgelegte Stornorechnung (404, wenn es keine gibt)."""
    try:
        content = archived_cancellation(invoice)
    except DjangoValidationError as exc:
        raise _as_drf(exc) from exc
    if content is None:
        raise Http404
    response = HttpResponse(content, content_type="application/pdf")
    disposition = "attachment" if download else "inline"
    response["Content-Disposition"] = (
        f'{disposition}; filename="{pdf.cancellation_filename(invoice)}"'
    )
    response["Cache-Control"] = "private, no-store"
    return response


def invoice_pdf_response(invoice: Invoice, download: bool) -> HttpResponse:
    """Eine Rechnung als PDF, in der ausgegebenen Fassung (siehe billing/archive.py)."""
    response = HttpResponse(archived_pdf(invoice), content_type="application/pdf")
    disposition = "attachment" if download else "inline"
    response["Content-Disposition"] = f'{disposition}; filename="{pdf.filename(invoice)}"'
    response["Cache-Control"] = "private, no-store"
    return response


def _invoice_qs(org):
    return Invoice.objects.filter(organization=org).select_related(
        "organization",
        "department",
        "club",
        "household",
        "run",
        "membership__person",
        "project",
    )


# --- Beitragsläufe ---


# --- Rechnungen ---


class InvoicePagination(PageNumberPagination):
    page_size = 100
    page_size_query_param = "page_size"
    max_page_size = 1000


# Gleichzeitiges Bearbeiten (core/versioning.py)
INVOICE_STALE = gettext_lazy("Die Rechnung wurde inzwischen geändert. Bitte neu laden.")


class InvoiceViewSet(BillingMixin, viewsets.ModelViewSet):
    pagination_class = InvoicePagination
    http_method_names = ["get", "post", "patch", "delete"]

    def get_serializer_class(self):
        return InvoiceListSerializer if self.action == "list" else InvoiceDetailSerializer

    def get_queryset(self):
        qs = _invoice_qs(self.org)
        if self.action != "list":
            return qs.prefetch_related(
                "lines__membership__person",
                "payments__booking__account",
                "payments__booking",
                "dunnings",
            )
        p = self.request.query_params
        if (s := p.get("status")) in Invoice.Status.values:
            qs = qs.filter(status=s)
        if p.get("offen") in ("1", "true"):
            qs = qs.filter(status=Invoice.Status.OPEN)
        if p.get("ueberfaellig") in ("1", "true"):
            qs = qs.filter(status=Invoice.Status.OPEN, due_date__lt=timezone.localdate())
        if (run := p.get("lauf")) and run.isdigit():
            qs = qs.filter(run_id=run)
        if (year := p.get("jahr")) and year.isdigit():
            qs = qs.filter(Q(year=int(year)) | Q(year__isnull=True, run__year=int(year)))
        if (m := p.get("mitglied")) and m.isdigit():
            qs = qs.filter(Q(membership_id=m) | Q(lines__membership_id=m)).distinct()
        if (d := p.get("abteilung")) and d.isdigit():
            qs = qs.filter(department_id=d)
        if (c := p.get("verein")) and c.isdigit():
            qs = qs.filter(club_id=c)
        if (v := p.get("veranstaltung")) and v.isdigit():
            qs = qs.filter(project_id=v)
        if p.get("gemahnt") in ("1", "true"):
            qs = qs.filter(dunning_level__gt=0)
        if term := p.get("suche", "").strip():
            q = Q(pk__in=name_ids(qs, term, fields=("recipient_name",))) | Q(
                subject__icontains=term
            )
            if term.upper().startswith("R") and "-" in term:
                try:
                    q |= Q(number=int(term.rsplit("-", 1)[1]))
                except ValueError:
                    pass
            qs = qs.filter(q)
        return qs.order_by("-date", "-number", "-pk")

    def _recipient(self, data, invoice: Invoice | None) -> dict:
        """Empfänger: ein Mitglied oder eine direkte Untereinheit.

        Für alle Einheiten gleich: „unit“ ist eine Untereinheit, technisch wird sie
        zu ``club`` (Einheit mit eigenen Mitgliedern) oder ``department``. Die alten
        Angaben ``club``/``department`` gelten weiter.
        """
        kind = data.get("recipient_kind") or (invoice.recipient_kind if invoice else None)
        empty = {"membership": None, "department": None, "club": None}
        if kind == Invoice.Recipient.HOUSEHOLD:
            # Haushaltsrechnungen entstehen nur im Beitragslauf (H2); im Entwurf bleibt
            # der Haushalt Empfänger
            if invoice is None or invoice.recipient_kind != Invoice.Recipient.HOUSEHOLD:
                raise serializers.ValidationError(
                    {
                        "recipient_kind": gettext(
                            "Rechnungen an einen Haushalt entstehen im Beitragslauf."
                        )
                    }
                )
            return {**empty, "recipient_kind": kind}
        if kind == Invoice.Recipient.MEMBER:
            if not (self.is_unit or self.org.keeps_members):
                raise serializers.ValidationError(
                    {"recipient_kind": gettext("Hier gibt es keine eigenen Mitglieder.")}
                )
            mid = data.get("membership") or (invoice.membership_id if invoice else None)
            if self.is_unit:
                membership = units.member_of(self.org, mid)
            else:
                membership = Membership.objects.filter(organization=self.org, pk=mid or 0).first()
            if membership is None:
                raise serializers.ValidationError(
                    {"membership": gettext("Bitte ein Mitglied wählen.")}
                )
            return {**empty, "recipient_kind": kind, "membership": membership}
        if self.is_unit:
            raise serializers.ValidationError(
                {"recipient_kind": gettext("Hier gehen Rechnungen nur an Mitglieder.")}
            )
        if kind is None and not self.is_federation:
            raise serializers.ValidationError(
                {"recipient_kind": gettext("Bitte den Empfänger wählen.")}
            )
        field = "unit" if data.get("unit") is not None or kind == "unit" else None
        if self.is_federation:
            field = field or "club"
            cid = data.get(field) or (invoice.club_id if invoice else None)
            club = Organization.objects.filter(
                parent=self.org, type=Organization.Type.CLUB, pk=cid or 0
            ).first()
            if club is None:
                raise serializers.ValidationError({field: fill("Bitte {einen} wählen.", self.org)})
            return {**empty, "recipient_kind": Invoice.Recipient.CLUB, "club": club}
        if kind not in ("unit", Invoice.Recipient.DEPARTMENT):
            raise serializers.ValidationError(
                {"recipient_kind": gettext("Bitte den Empfänger wählen.")}
            )
        field = field or "department"
        did = data.get(field) or (invoice.department_id if invoice else None)
        dept = Department.objects.filter(organization=self.org, pk=did or 0).first()
        if dept is None:
            raise serializers.ValidationError({field: fill("Bitte {einen} wählen.", self.org)})
        return {**empty, "recipient_kind": Invoice.Recipient.DEPARTMENT, "department": dept}

    def _set_project(self, invoice: Invoice, project_id) -> None:
        """Veranstaltung setzen; Buchungen bisheriger Zahlungen ziehen mit."""

        project = None
        if project_id:
            project = Project.objects.filter(organization=self.org, pk=project_id).first()
            if project is None:
                raise serializers.ValidationError({"project": gettext("Unbekannte Veranstaltung.")})
        if invoice.pk and invoice.project_id != (project.pk if project else None):
            from finance.models import Booking

            Booking.objects.filter(
                organization=self.org,
                payment__invoice=invoice,
                project_id=invoice.project_id,
            ).update(project=project)
        invoice.project = project

    def _save(self, invoice: Invoice, data: dict) -> Invoice:
        for key, value in self._recipient(data, invoice if invoice.pk else None).items():
            setattr(invoice, key, value)
        for key in ("date", "due_date", "subject", "note"):
            if key in data:
                setattr(invoice, key, data[key])
        if "project" in data:
            self._set_project(invoice, data["project"])
        if invoice.due_date < invoice.date:
            raise serializers.ValidationError(
                {"due_date": gettext("Fällig vor dem Rechnungsdatum?")}
            )
        services.refresh_recipient(invoice)
        invoice.save()
        if "lines" in data:
            services.save_lines(self.org, invoice, data["lines"])
        services.recalc_total(invoice)
        invoice.save(update_fields=["total", "updated_at"])
        return invoice

    @transaction.atomic
    def create(self, request, org_id: int):
        ser = InvoiceInputSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        data = ser.validated_data
        if "lines" not in data:
            raise serializers.ValidationError(
                {"lines": gettext("Bitte mindestens einen Posten angeben.")}
            )
        claim = idempotency.claim(request, f"billing.invoice.new.{self.org.pk}")
        if claim.done:
            invoice = get_object_or_404(self.get_queryset(), pk=claim.result.get("invoice", 0))
            return Response(InvoiceDetailSerializer(invoice).data, status=status.HTTP_200_OK)
        today = timezone.localdate()
        cfg = services.settings_for(self.org)
        date = data.get("date") or today
        invoice = Invoice(
            organization=self.org,
            date=date,
            due_date=data.get("due_date") or date + datetime.timedelta(days=cfg.due_days),
            subject=data.get("subject") or "Rechnung",
            created_by=request.user,
        )
        self._save(invoice, data)
        claim.remember({"invoice": invoice.pk})
        record(
            self.org,
            request.user,
            "create",
            invoice,
            {"Rechnung": [None, f"Entwurf für {invoice.recipient_name.splitlines()[0]}"]},
        )
        return Response(
            InvoiceDetailSerializer(self.get_queryset().get(pk=invoice.pk)).data,
            status=status.HTTP_201_CREATED,
        )

    def _locked_object(self) -> Invoice:
        """Rechnung sperren und frisch lesen: Zahlung, Festschreiben oder Lastschrift
        dazwischen werden nicht mit einem veralteten Stand überschrieben."""
        invoice = self.get_object()
        services.lock_invoice(invoice, fields=None)
        return invoice

    @transaction.atomic
    def partial_update(self, request, org_id: int, pk: int):
        invoice = self._locked_object()
        if invoice.electronic_data:
            raise serializers.ValidationError(
                gettext("Bitte E-Rechnungen im Bereich Leistungsrechnungen bearbeiten.")
            )
        # Dieselbe Änderung erneut gesendet (Wiederholung nach Verbindungsabbruch)
        claim = idempotency.claim(request, f"billing.invoice.{invoice.pk}")
        if claim.done:
            return self._detail(invoice)
        check_request(request, invoice, INVOICE_STALE)
        ser = InvoiceInputSerializer(data=request.data, partial=True)
        ser.is_valid(raise_exception=True)
        data = ser.validated_data
        if invoice.status != Invoice.Status.DRAFT:
            # Festgeschrieben: nur noch Hinweis, Fälligkeit und Veranstaltung änderbar
            allowed = {"note", "due_date", "project"}
            if set(data) - allowed:
                raise serializers.ValidationError(
                    gettext(
                        "Festgeschriebene Rechnungen lassen sich nicht mehr ändern. Bitte "
                        "stornieren und neu anlegen."
                    )
                )
            before = snapshot(invoice)
            if "project" in data:
                self._set_project(invoice, data.pop("project"))
            for key, value in data.items():
                setattr(invoice, key, value)
            if invoice.due_date < invoice.date:
                raise serializers.ValidationError(
                    {"due_date": gettext("Fällig vor dem Rechnungsdatum?")}
                )
            invoice.save(update_fields=[*data, "project", "updated_at"])
            record(self.org, request.user, "update", invoice, diff(before, snapshot(invoice)))
        else:
            self._save(invoice, data)
        claim.remember({"invoice": invoice.pk})
        return self._detail(invoice)

    @transaction.atomic
    def destroy(self, request, org_id: int, pk: int):
        invoice = self._locked_object()
        check_request(request, invoice, INVOICE_STALE)
        if invoice.status != Invoice.Status.DRAFT:
            raise serializers.ValidationError(
                gettext(
                    "Nur Entwürfe lassen sich löschen. Festgeschriebene Rechnungen bitte "
                    "stornieren."
                )
            )
        record(
            self.org,
            request.user,
            "delete",
            invoice,
            {"Rechnung": [f"Entwurf für {invoice.recipient_name.splitlines()[0]}", None]},
        )
        invoice.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    def _detail(self, invoice):
        return Response(InvoiceDetailSerializer(self.get_queryset().get(pk=invoice.pk)).data)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def finalize(self, request, org_id: int, pk: int):
        invoice = self.get_object()
        # Festschreiben nur in der Fassung, die die Person gesehen hat
        lock_and_check(request, invoice, INVOICE_STALE)
        try:
            services.finalize(invoice)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        record(
            self.org,
            request.user,
            "update",
            invoice,
            {"Rechnung": ["Entwurf", f"{invoice.display_number} festgeschrieben"]},
        )
        return self._detail(invoice)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def cancel(self, request, org_id: int, pk: int):
        invoice = self.get_object()
        reason = request.data.get("reason", "") if isinstance(request.data, dict) else ""
        try:
            services.cancel(invoice, str(reason or ""), request.user)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        record(
            self.org,
            request.user,
            "update",
            invoice,
            {
                "Rechnung": [
                    invoice.display_number,
                    f"storniert mit {invoice.cancellation_number}: {invoice.cancel_reason}",
                ]
            },
        )
        return self._detail(invoice)

    @extend_schema(responses={(200, "*/*"): OpenApiTypes.BINARY})
    @action(detail=True, methods=["get"], url_path="cancellation-pdf")
    def cancellation_pdf(self, request, org_id: int, pk: int):
        invoice = self.get_object()
        return cancellation_pdf_response(invoice, request.query_params.get("download") == "1")

    @action(detail=True, methods=["post"], url_path="send-cancellation")
    @transaction.atomic
    def send_cancellation(self, request, org_id: int, pk: int):
        invoice = self.get_object()
        if invoice.status != Invoice.Status.CANCELLED or not invoice.cancellation_pdf:
            raise serializers.ValidationError(
                gettext("Zu dieser Rechnung gibt es keine Stornorechnung.")
            )
        if not invoice.recipient_email:
            raise serializers.ValidationError(
                gettext("Für den Empfänger ist keine E-Mail-Adresse bekannt.")
            )
        if not send_cancellation(invoice):
            raise serializers.ValidationError(gettext("Die E-Mail konnte nicht verschickt werden."))
        record(
            self.org,
            request.user,
            "update",
            invoice,
            {
                "Rechnung": [
                    None,
                    f"{invoice.cancellation_number} an {invoice.recipient_email} verschickt",
                ]
            },
        )
        return self._detail(invoice)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def refund(self, request, org_id: int, pk: int):
        """Guthaben einer stornierten Rechnung erstatten (Gegenbuchung in der Kasse)."""
        invoice = self.get_object()
        credit = services.credit_of(invoice)
        try:
            counters = services.refund_credit(invoice, request.user)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        record(
            self.org,
            request.user,
            "update",
            invoice,
            {
                "Guthaben": [
                    f"{credit:.2f}",
                    "erstattet: " + ", ".join(c.display_number for c in counters),
                ]
            },
        )
        return self._detail(invoice)

    @action(detail=True, methods=["get"], url_path="credit-targets")
    def credit_targets(self, request, org_id: int, pk: int):
        invoice = self.get_object()
        return Response(
            [
                {
                    "id": t.pk,
                    "number": t.display_number,
                    "date": t.date,
                    "subject": t.subject,
                    "outstanding": f"{t.outstanding:.2f}",
                }
                for t in services.credit_targets(invoice)
            ]
        )

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def credit(self, request, org_id: int, pk: int):
        """Guthaben einer stornierten Rechnung mit einer offenen Rechnung verrechnen."""
        invoice = self.get_object()
        target_id = request.data.get("target") if isinstance(request.data, dict) else None
        target = (
            _invoice_qs(self.org).filter(pk=target_id).first()
            if str(target_id or "").isdigit()
            else None
        )
        if target is None:
            raise serializers.ValidationError({"target": gettext("Bitte eine Rechnung wählen.")})
        credit = services.credit_of(invoice)
        try:
            services.apply_credit(invoice, target)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        record(
            self.org,
            request.user,
            "update",
            invoice,
            {"Guthaben": [f"{credit:.2f}", f"verrechnet mit {target.display_number}"]},
        )
        return self._detail(invoice)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def copy(self, request, org_id: int, pk: int):
        """Rechnung als neuen Entwurf anlegen („Stornieren und neu anlegen“)."""
        invoice = self.get_object()
        if invoice.status == Invoice.Status.DRAFT:
            raise serializers.ValidationError(gettext("Ein Entwurf lässt sich direkt bearbeiten."))
        try:
            copy = services.copy_as_draft(invoice, request.user)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        record(
            self.org,
            request.user,
            "create",
            copy,
            {"Rechnung": [None, f"Kopie von {invoice.display_number}"]},
        )
        return self._detail(copy)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def send(self, request, org_id: int, pk: int):
        invoice = self.get_object()
        if invoice.status != Invoice.Status.OPEN:
            raise serializers.ValidationError(
                gettext("Verschicken lassen sich nur offene Rechnungen.")
            )
        if not invoice.recipient_email:
            raise serializers.ValidationError(
                gettext("Für den Empfänger ist keine E-Mail-Adresse bekannt.")
            )
        if not send_invoice(invoice):
            raise serializers.ValidationError(gettext("Die E-Mail konnte nicht verschickt werden."))
        record(
            self.org,
            request.user,
            "update",
            invoice,
            {
                "Rechnung": [
                    None,
                    f"{invoice.display_number} an {invoice.recipient_email} verschickt",
                ]
            },
        )
        return self._detail(invoice)

    @extend_schema(responses={(200, "*/*"): OpenApiTypes.BINARY})
    @action(detail=True, methods=["get"])
    def pdf(self, request, org_id: int, pk: int):
        invoice = self.get_object()
        return invoice_pdf_response(invoice, request.query_params.get("download") == "1")

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def payments(self, request, org_id: int, pk: int):
        invoice = self.get_object()
        ser = PaymentCreateSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        data = ser.validated_data
        # Dieselbe Zahlung erneut gesendet (Doppelklick, Wiederholung): nicht noch einmal buchen
        claim = idempotency.claim(request, f"billing.payment.{invoice.pk}", required=True)
        if claim.done:
            return self._detail(invoice)
        # Ohne Betrag: der offene Rest. Eine ausdrückliche 0 bleibt 0 (und wird abgelehnt).
        amount = data.get("amount")
        try:
            payment = services.add_payment(
                invoice,
                date=data["date"],
                amount=invoice.outstanding if amount is None else amount,
                method=data["method"],
                account=data["account"],
                user=request.user,
            )
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        record(
            self.org,
            request.user,
            "create",
            payment,
            {
                "Zahlung": [
                    None,
                    f"{pdf.euro(payment.amount)} zu {invoice.display_number} "
                    f"({payment.get_method_display()}, Buchung {payment.booking.display_number})",
                ]
            },
        )
        claim.remember({"payment": payment.pk})
        return self._detail(invoice)


class PaymentView(BillingMixin, APIView):
    @transaction.atomic
    def delete(self, request, org_id: int, pk: int):
        payment = get_object_or_404(
            Payment.objects.select_related("invoice__organization", "booking__organization"),
            organization=self.org,
            pk=pk,
        )
        invoice = payment.invoice
        record(
            self.org,
            request.user,
            "delete",
            payment,
            {
                "Zahlung": [
                    f"{pdf.euro(payment.amount)} zu {invoice.display_number} "
                    f"(Buchung {payment.booking.display_number})",
                    None,
                ]
            },
        )
        try:
            counter = services.remove_payment(payment, request.user)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        if counter is not None:
            record(
                self.org,
                request.user,
                "create",
                counter,
                {
                    "Storno": [
                        None,
                        f"{counter.cancels.display_number} storniert durch "
                        f"{counter.display_number}: {counter.cancel_reason}",
                    ]
                },
            )
        return Response(PaymentSerializer(many=True).to_representation([]))


class PaymentReceiptView(BillingMixin, APIView):
    """Quittung über eine Zahlung als PDF (``?download=1`` zum Speichern)."""

    def get(self, request, org_id: int, pk: int):
        payment = get_object_or_404(
            Payment.objects.select_related("invoice__organization", "booking", "created_by"),
            organization=self.org,
            pk=pk,
        )
        signed = getattr(payment, "cash_receipt", None)
        if signed is not None and signed.document_id:
            # Mit Unterschrift quittiert: das gespeicherte PDF (konzepte/digitale-quittung.md)
            from finance import quittung

            content, name = quittung.document_bytes(signed)
            response = HttpResponse(content, content_type="application/pdf")
            disposition = "attachment" if request.query_params.get("download") == "1" else "inline"
            response["Content-Disposition"] = f'{disposition}; filename="{name}"'
            response["Cache-Control"] = "private, no-store"
            return response
        response = HttpResponse(pdf.render_receipt(payment), content_type="application/pdf")
        disposition = "attachment" if request.query_params.get("download") == "1" else "inline"
        response["Content-Disposition"] = (
            f'{disposition}; filename="{pdf.receipt_filename(payment)}"'
        )
        response["Cache-Control"] = "private, no-store"
        return response


# --- Mahnungen ---


# --- Übersicht für die Finanzen-Startseite ---


class BillingOverviewView(BillingMixin, APIView):
    """Kennzahlen für die Finanzen-Übersicht: Entwürfe, offene und überfällige
    Rechnungen, fällige Mahnungen, Lastschriften."""

    def get(self, request, org_id: int):
        today = timezone.localdate()
        invoices = Invoice.objects.filter(organization=self.org)

        def sums(qs):
            agg = qs.aggregate(
                n=Count("pk"), total=Sum("total"), paid=Sum("paid"), prepaid=Sum("prepaid")
            )
            total = agg["total"] or Decimal("0")
            paid = agg["paid"] or Decimal("0")
            prepaid = agg["prepaid"] or Decimal("0")
            return {"count": agg["n"], "amount": f"{max(total - paid - prepaid, Decimal('0')):.2f}"}

        drafts = invoices.filter(status=Invoice.Status.DRAFT).aggregate(
            n=Count("pk"), total=Sum("total")
        )
        open_qs = invoices.filter(status=Invoice.Status.OPEN)
        sepa_on = services.settings_for(self.org).sepa_enabled and not self.is_unit
        last_run = FeeRun.objects.filter(organization=self.org).order_by("-created_at").first()
        pending_debits = DebitRun.objects.filter(
            organization=self.org, status=DebitRun.Status.CREATED
        ).order_by("collection_date")
        return Response(
            {
                "drafts": {
                    "count": drafts["n"],
                    "amount": f"{drafts['total'] or Decimal('0'):.2f}",
                },
                "open": sums(open_qs),
                "overdue": sums(open_qs.filter(due_date__lt=today)),
                "dunnings_due": len(services.dunning_proposals(self.org, today)),
                "sepa_enabled": sepa_on,
                "debits_ready": len(sepa.proposals(self.org, today)) if sepa_on else 0,
                "debits_pending": [
                    {"id": r.pk, "collection_date": r.collection_date, "total": f"{r.total:.2f}"}
                    for r in (pending_debits if sepa_on else [])
                ],
                "last_run": (
                    {"id": last_run.pk, "label": last_run.label, "created_at": last_run.created_at}
                    if last_run
                    else None
                ),
                "can_edit": BILLING_EDIT in self.org_permissions,
            }
        )


# --- Rechnungen des Dachverbands an den Verein ---


# --- SEPA-Lastschrift ---
