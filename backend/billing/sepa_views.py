"""SEPA-Lastschrift: Mandate und Einzüge."""

from __future__ import annotations

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.db.models import Q
from django.http import HttpResponse
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound
from rest_framework.response import Response

from audit.log import record
from members.models import Membership
from members.personsearch import name_ids
from organizations.models import Organization
from organizations.terms import fill

from . import pdf, sepa, services
from .models import (
    DebitRun,
    Mandate,
)
from .sending import (
    _as_drf,
    send_prenotification,
)
from .serializers import (
    DebitRunSerializer,
    InvoiceListSerializer,
    MandateInputSerializer,
    MandateSerializer,
)
from .views import (
    BillingMixin,
    InvoicePagination,
)


class SepaMixin(BillingMixin):
    """Mandate und Lastschriften gibt es nur, wenn die Organisation sie eingeschaltet hat."""

    allowed_org_types = BillingMixin.WITHOUT_UNITS

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not services.settings_for(self.org).sepa_enabled:
            raise NotFound(gettext("SEPA-Lastschrift ist ausgeschaltet."))


class MandateViewSet(SepaMixin, viewsets.ReadOnlyModelViewSet):
    """Mandate: Liste, Papiermandat erfassen, widerrufen."""

    serializer_class = MandateSerializer
    pagination_class = InvoicePagination

    def get_queryset(self):
        qs = Mandate.objects.filter(organization=self.org).select_related(
            "membership__person", "club", "household"
        )
        p = self.request.query_params
        if (s := p.get("status")) in Mandate.Status.values:
            qs = qs.filter(status=s)
        if (m := p.get("mitglied")) and m.isdigit():
            qs = qs.filter(membership_id=m)
        if (h := p.get("haushalt")) and h.isdigit():
            qs = qs.filter(household_id=h)
        if term := p.get("suche", "").strip():
            # Kontoinhaber ist verschlüsselt (core/encfields.py): im Speicher suchen
            low = term.lower()
            by_holder = [
                pk for pk, holder in qs.values_list("pk", "holder") if low in holder.lower()
            ]
            qs = qs.filter(
                Q(reference__icontains=term)
                | Q(pk__in=by_holder)
                | Q(pk__in=name_ids(qs, term, fields=("membership__person__last_name",)))
                | Q(club__name__icontains=term)
            )
        return qs

    @transaction.atomic
    def create(self, request, org_id: int):
        ser = MandateInputSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        data = ser.validated_data
        membership = club = household = None
        if data.get("household") and not self.is_federation:
            from members.models import Household

            household = Household.objects.filter(
                organization=self.org, pk=data["household"]
            ).first()
            if household is None:
                raise serializers.ValidationError(
                    {"household": gettext("Bitte einen Haushalt wählen.")}
                )
        elif self.is_federation:
            club = Organization.objects.filter(
                parent=self.org, type=Organization.Type.CLUB, pk=data.get("club") or 0
            ).first()
            if club is None:
                raise serializers.ValidationError({"club": fill("Bitte {einen} wählen.", self.org)})
        else:
            membership = Membership.objects.filter(
                organization=self.org, pk=data.get("membership") or 0
            ).first()
            if membership is None:
                raise serializers.ValidationError(
                    {"membership": gettext("Bitte ein Mitglied wählen.")}
                )
        if data["signed_on"] > timezone.localdate():
            raise serializers.ValidationError(
                {"signed_on": gettext("Das Datum liegt in der Zukunft.")}
            )
        try:
            mandate = sepa.create_mandate(
                self.org,
                membership=membership,
                club=club,
                household=household,
                signed_on=data["signed_on"],
                source=Mandate.Source.PAPER,
                user=request.user,
                holder=data["holder"],
                iban=data["iban"],
                bic=data.get("bic", ""),
                scheme=data["scheme"],
            )
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        kind = " Firmenlastschrift" if mandate.scheme == sepa.B2B else ""
        record(
            self.org,
            request.user,
            "create",
            mandate,
            {
                "SEPA-Mandat": [
                    None,
                    f"{mandate.reference}{kind} ({sepa.masked_iban(mandate.iban)})",
                ]
            },
        )
        return Response(MandateSerializer(mandate).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def revoke(self, request, org_id: int, pk: int):
        mandate = self.get_object()
        try:
            sepa.revoke(mandate)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        record(
            self.org,
            request.user,
            "update",
            mandate,
            {"SEPA-Mandat": [mandate.reference, "widerrufen"]},
        )
        return Response(MandateSerializer(mandate).data)


class DebitRunViewSet(SepaMixin, viewsets.ReadOnlyModelViewSet):
    serializer_class = DebitRunSerializer
    pagination_class = None

    def get_queryset(self):
        return (
            DebitRun.objects.filter(organization=self.org)
            .select_related("account", "organization")
            .prefetch_related("items__invoice__organization", "items__mandate")
        )

    @action(detail=False, methods=["get"])
    def proposals(self, request, org_id: int):
        cfg = services.settings_for(self.org)
        return Response(
            {
                "creditor_id": cfg.creditor_id,
                "creditor_valid": sepa.creditor_id_valid(cfg.creditor_id),
                "expiring_soon": sepa.expiring_soon(self.org),
                "account": cfg.account.name if cfg.account else None,
                "account_has_iban": bool(cfg.account and cfg.account.iban),
                "earliest": sepa.earliest_collection(self.org),
                "prenotification_days": cfg.prenotification_days,
                "invoices": [
                    {
                        **InvoiceListSerializer(invoice).data,
                        "mandate": mandate.reference,
                        "holder": mandate.holder,
                        "iban_masked": sepa.masked_iban(mandate.iban),
                        "has_email": bool(invoice.recipient_email),
                    }
                    for invoice, mandate in sepa.proposals(self.org)
                ],
            }
        )

    @transaction.atomic
    def create(self, request, org_id: int):
        ids = [int(i) for i in request.data.get("invoices", []) if str(i).isdigit()]
        date = serializers.DateField().to_internal_value(request.data.get("collection_date"))
        try:
            run = sepa.create_run(self.org, ids, date, request.user)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        record(
            self.org,
            request.user,
            "create",
            run,
            {
                "Lastschriftlauf": [
                    None,
                    f"{run.items.count()} Lastschriften über {pdf.euro(run.total)} "
                    f"zum {run.collection_date:%d.%m.%Y}",
                ]
            },
        )
        sent = sum(
            1
            for item in run.items.select_related("invoice__organization", "mandate", "run")
            if send_prenotification(item)
        )
        data = DebitRunSerializer(self.get_queryset().get(pk=run.pk)).data
        return Response({**data, "prenotified": sent}, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["get"])
    def xml(self, request, org_id: int, pk: int):
        run = self.get_object()
        if run.status == DebitRun.Status.CANCELLED:
            raise serializers.ValidationError(gettext("Der Lauf ist verworfen."))
        problems = sepa.run_problems(run)
        if problems:
            raise serializers.ValidationError(
                "Die Datei passt nicht mehr zum Stand: "
                + "; ".join(problems)
                + ". Bitte den Lauf verwerfen und neu erstellen."
            )
        if not run.xml:
            run.xml = sepa.pain008(run).decode()
            run.save(update_fields=["xml"])
        response = HttpResponse(run.xml.encode(), content_type="application/xml")
        response["Content-Disposition"] = (
            f'attachment; filename="Lastschrift-{run.collection_date:%Y-%m-%d}-{run.pk}.xml"'
        )
        response["Cache-Control"] = "private, no-store"
        return response

    @action(detail=True, methods=["get"])
    def prenotifications(self, request, org_id: int, pk: int):
        """Vorabankündigungen zum Drucken (nur Zahler ohne E-Mail, ?alle=1 für alle)."""
        run = self.get_object()
        items = run.items.select_related("invoice__organization", "mandate", "run")
        if request.query_params.get("alle") != "1":
            items = items.filter(prenotified_at__isnull=True)
        response = HttpResponse(
            pdf.render_prenotifications(list(items)), content_type="application/pdf"
        )
        response["Content-Disposition"] = f'inline; filename="Vorabankuendigung-{run.pk}.pdf"'
        response["Cache-Control"] = "private, no-store"
        return response

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def book(self, request, org_id: int, pk: int):
        run = self.get_object()
        try:
            booked = sepa.book_run(run, request.user)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        record(
            self.org,
            request.user,
            "update",
            run,
            {"Lastschriftlauf": ["erstellt", f"gebucht ({booked} Zahlungen)"]},
        )
        data = DebitRunSerializer(self.get_queryset().get(pk=run.pk)).data
        return Response({**data, "booked": booked})

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def cancel(self, request, org_id: int, pk: int):
        run = self.get_object()
        try:
            sepa.cancel_run(run)
        except DjangoValidationError as exc:
            raise _as_drf(exc) from exc
        record(
            self.org, request.user, "update", run, {"Lastschriftlauf": ["erstellt", "verworfen"]}
        )
        return Response(DebitRunSerializer(self.get_queryset().get(pk=run.pk)).data)
