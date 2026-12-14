"""API der Kasse: /api/orgs/<org_id>/finance/…"""

from __future__ import annotations

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.db.models import Count, ProtectedError, Q
from django.http import HttpResponse
from django.utils.translation import gettext, gettext_lazy
from drf_spectacular.utils import extend_schema
from rest_framework import serializers, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response

from access.api_base import AuditMixin, OrgScopedMixin, revalidate
from access.catalog import FINANCE_EDIT, FINANCE_VIEW
from access.modules import module_on
from audit.log import diff, record, snapshot
from members.personsearch import name_ids
from organizations.models import Organization

from . import booking_rules, rechnungen, services
from .models import (
    Account,
    BankLine,
    Booking,
    Category,
    Receipt,
    TaxArea,
    YearClosing,
)
from .receipts import (
    QUITTUNG_LOCKED,
    _quittung_of,
)
from .serializers import (
    AccountSerializer,
    BookingSerializer,
    CategorySerializer,
    SplitPartSerializer,
)
from .year_closing import cash_ok


def _count(model, field: str):
    """Anzahl verbundener Zeilen als Unterabfrage (ohne Mehrfachzählung bei mehreren)."""
    from django.db.models import IntegerField, OuterRef, Subquery
    from django.db.models.functions import Coalesce

    rows = (
        model.objects.filter(**{field: OuterRef("pk")})
        .order_by()
        .values(field)
        .annotate(n=Count("pk"))
        .values("n")
    )
    return Coalesce(Subquery(rows, output_field=IntegerField()), 0)


class FinanceMixin(OrgScopedMixin):
    read_permission = FINANCE_VIEW
    write_permission = FINANCE_EDIT
    allowed_org_types = (
        Organization.Type.CLUB,
        Organization.Type.FEDERATION,
        Organization.Type.UNIT,
    )

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not module_on(self.org, "finance"):
            raise NotFound(gettext("Die Kasse ist für diese Organisation nicht freigeschaltet."))

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["org"] = getattr(self, "org", None)
        return ctx


class _ProtectedDeleteMixin:
    protected_message = "Wird noch verwendet."

    def destroy(self, request, *args, **kwargs):
        try:
            return super().destroy(request, *args, **kwargs)
        except ProtectedError as exc:
            raise serializers.ValidationError(self.protected_message) from exc


class AccountViewSet(FinanceMixin, AuditMixin, _ProtectedDeleteMixin, viewsets.ModelViewSet):
    serializer_class = AccountSerializer
    pagination_class = None
    protected_message = (
        "Auf dem Konto gibt es Buchungen. Statt zu löschen bitte auf „inaktiv“ setzen."
    )

    def get_queryset(self):
        # Anzahl Buchungen als Unterabfragen statt je Konto (PERF-02)
        return Account.objects.filter(organization=self.org).annotate(
            n_out=_count(Booking, "account"), n_in=_count(Booking, "to_account")
        )

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        if getattr(self, "org", None) is not None and self.action == "list":
            ctx["balances"] = services.balances(self.org.pk)
            ctx["balances_all"] = services.balances(self.org.pk, all_dates=True)
        return ctx

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org}

    @transaction.atomic
    def perform_update(self, serializer):
        if self._lock_and_refresh(serializer.instance):
            serializer = revalidate(serializer)
        instance = serializer.instance
        data = serializer.validated_data
        changes_opening = any(
            k in data and data[k] != getattr(instance, k)
            for k in ("opening_balance", "opening_date")
        )
        if changes_opening:
            dates = [instance.opening_date, data.get("opening_date", instance.opening_date)]
            has_entries = Booking.objects.filter(
                Q(account=instance) | Q(to_account=instance)
            ).exists()
            if services.fixed_on(self.org, min(dates), instance.created_at) and (
                has_entries or self.org.finance_locked_until
            ):
                raise serializers.ValidationError(
                    gettext("Der Anfangsbestand betrifft eine festgeschriebene Periode.")
                )
            first = min(self.org.fiscal_year_of(d) for d in dates)
            # Alle betroffenen Jahre gegen einen gleichzeitigen Abschluss sperren
            services.lock_years_from(self.org, first)
            if YearClosing.objects.filter(organization=self.org, year__gte=first).exists():
                raise serializers.ValidationError(
                    gettext(
                        "Der Anfangsbestand betrifft ein abgeschlossenes Geschäftsjahr und lässt "
                        "sich nicht mehr ändern."
                    )
                )
        with transaction.atomic():
            super().perform_update(serializer)
            account = serializer.instance
            if changes_opening or "kind" in data:
                cash_ok([account], account.opening_date)


class CategoryViewSet(FinanceMixin, AuditMixin, viewsets.ModelViewSet):
    """Kategorien. Gebuchte Kategorien werden archiviert (``is_active=False``), nie gelöscht,
    damit Buchungen und Kassenberichte unverändert bleiben."""

    serializer_class = CategorySerializer
    pagination_class = None

    def get_queryset(self):
        return Category.objects.filter(organization=self.org).annotate(
            n_bookings=_count(Booking, "category")
        )

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org}

    def _reasons(self, category: Category) -> list[str]:
        BillingSettings = rechnungen.settings_model()

        reasons = []
        count = category.bookings.count()
        if count:
            years = sorted(set(category.bookings.values_list("year", flat=True)))
            labels = ", ".join(self.org.fiscal_label(y) for y in years)
            reasons.append(
                f"in {count} {'Buchung' if count == 1 else 'Buchungen'} verwendet "
                f"(Geschäftsjahr {labels})"
            )
        if BillingSettings.objects.filter(organization=self.org, category=category).exists():
            reasons.append("als Kategorie für Beitragszahlungen eingestellt")
        return reasons

    @action(detail=True, methods=["get"])
    def usage(self, request, org_id: int, pk: int):
        """Vorschau: wird die Kategorie gelöscht oder archiviert, und warum?"""
        category = self.get_object()
        reasons = self._reasons(category)
        return Response(
            {
                "deletable": not reasons,
                "reasons": reasons,
                "is_archived": not category.is_active,
            }
        )

    @transaction.atomic
    def destroy(self, request, *args, **kwargs):
        """Löschen, wenn unbenutzt; sonst 409 mit Grund (dann archivieren)."""
        category = self.get_object()
        reasons = self._reasons(category)
        if reasons:
            return Response(
                {
                    "detail": gettext(
                        "„{name}“ wird noch verwendet und kann nur archiviert werden."
                    ).format(name=category.name),
                    "reasons": reasons,
                    "can_archive": category.is_active,
                },
                status=status.HTTP_409_CONFLICT,
            )
        try:
            self.perform_destroy(category)
        except ProtectedError as exc:  # gleichzeitig gebucht
            raise serializers.ValidationError(
                gettext("Die Kategorie wurde gerade gebucht. Bitte archivieren.")
            ) from exc
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def archive(self, request, org_id: int, pk: int):
        return self._set_archived(True)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def restore(self, request, org_id: int, pk: int):
        return self._set_archived(False)

    def _set_archived(self, archived: bool):
        category = self.get_object()
        if category.is_active == archived:
            category.is_active = not archived
            category.save(update_fields=["is_active"])
            record(
                self.org,
                self.request.user,
                "update",
                category,
                {"archiviert": [not archived, archived]},
            )
        return Response(self.get_serializer(category).data)

    @extend_schema(request=dict, responses=dict)
    @action(detail=False, methods=["get", "post"])
    def templates(self, request, org_id: int):
        """Vorlagen für Kategorien (Konzept S8): ansehen und fehlende Kategorien anlegen."""
        from . import category_templates

        if request.method == "GET":
            return Response(category_templates.listing(self.org))
        key = str(request.data.get("template") or "")
        if key not in category_templates.TEMPLATES:
            raise serializers.ValidationError({"template": gettext("Bitte eine Vorlage wählen.")})
        with transaction.atomic():
            created = category_templates.apply(self.org, key)
            for category in created:
                record(self.org, request.user, "create", category, {"Name": [None, category.name]})
        return Response(
            {"created": [c.name for c in created]},
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )


class BookingPagination(PageNumberPagination):
    page_size = 100
    page_size_query_param = "page_size"
    max_page_size = 1000


class BookingListPagination(BookingPagination):
    """Blättert erst über die Nummern, lädt dann nur die Buchungen der Seite.

    Mit RLS schätzt PostgreSQL die gefilterten Buchungen viel zu niedrig und verbindet
    sonst alle Buchungen mit allen Nachbartabellen, bevor es sortiert und die Seite
    abschneidet (bei 5.000 Buchungen rund 250 ms statt 10 ms).
    """

    def paginate_queryset(self, queryset, request, view=None):
        ids = queryset.select_related(None).prefetch_related(None).values_list("pk", flat=True)
        page = super().paginate_queryset(ids, request, view)
        if page is None:
            return None
        rows = queryset.order_by().filter(pk__in=page).in_bulk()
        return [rows[pk] for pk in page if pk in rows]


class BookingViewSet(FinanceMixin, AuditMixin, _ProtectedDeleteMixin, viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    protected_message = (
        "Die Buchung gehört zu einem Zahlungseingang. Bitte die Zahlung unter "
        "Beiträge → Rechnungen entfernen."
    )
    pagination_class = BookingListPagination
    version_conflict = gettext_lazy("Die Buchung wurde inzwischen geändert. Bitte neu laden.")

    def get_queryset(self):
        qs = Booking.objects.filter(organization=self.org).select_related(
            "organization",
            "partner",
            "earmark",
            "grant",
            "account",
            "to_account",
            "category",
            "membership__person",
            "department",
            "payment__invoice__organization",
            "incoming_invoice",
            "project",
            "cancels__organization",
            "cancellation__organization",
            "split_of__organization",
            # Rückverweis: sonst fragt die Festschreibung je Buchung einzeln nach
            "performance_expense",
        )
        if self.action != "list":
            return qs.prefetch_related("receipts", "split_parts__organization")
        p = self.request.query_params
        year = p.get("jahr")
        if year and year.isdigit():
            qs = qs.filter(year=int(year))
        if (account := p.get("konto")) and account.isdigit():
            qs = qs.filter(account_id=account) | qs.filter(to_account_id=account)
        if (cat := p.get("kategorie")) and cat.isdigit():
            qs = qs.filter(category_id=cat)
        if (kind := p.get("art")) in Booking.Kind.values:
            qs = qs.filter(kind=kind)
        if (area := p.get("bereich")) is not None and (area in TaxArea.values or area == "-"):
            qs = qs.filter(category__tax_area="" if area == "-" else area)
        if (member := p.get("mitglied")) and member.isdigit():
            qs = qs.filter(membership_id=member)
        if (project := p.get("veranstaltung")) == "-":
            qs = qs.filter(project__isnull=True)
        elif project and project.isdigit():
            qs = qs.filter(project_id=project)
        if von := _date_param(p.get("von")):
            qs = qs.filter(date__gte=von)
        if bis := _date_param(p.get("bis")):
            qs = qs.filter(date__lte=bis)
        if partner := p.get("partner", "").strip():
            qs = qs.filter(pk__in=name_ids(qs, partner, fields=("counterparty",), exact=True))
        if (partner_id := p.get("geschaeftspartner", "")).isdigit():
            qs = qs.filter(partner_id=int(partner_id))
        if p.get("ohne_beleg") in ("1", "true"):
            # Ausgeblendete Belege zählen nicht
            visible = Receipt.objects.filter(organization=self.org, hidden_at__isnull=True)
            # Teile einer Splitbuchung haben den Beleg beim ersten Teil
            qs = qs.exclude(pk__in=visible.values("booking_id")).exclude(
                split_of__in=visible.values("booking_id")
            )
        if term := p.get("suche", "").strip():
            qs = qs.filter(services.search_filter(qs, term))
        # Ohne DISTINCT: kein Filter verbindet mit einer Mehrfachbeziehung, jede Buchung
        # kommt genau einmal vor. Mit DISTINCT zählte die Seitenzahl über alle Spalten
        # sämtlicher verbundenen Tabellen (Gesamtaudit 11.11., P-02).
        return qs.prefetch_related("receipts", "split_parts__organization").order_by(
            "-date", "-number"
        )

    @transaction.atomic
    def perform_create(self, serializer):
        self._open(date=serializer.validated_data["date"])
        self._not_locked(serializer.validated_data["date"])
        year = self.org.fiscal_year_of(serializer.validated_data["date"])
        number = services.next_number(self.org.pk, year)
        instance = serializer.save(
            organization=self.org,
            year=year,
            number=number,
            created_by=self.request.user,
        )
        cash_ok([instance.account, instance.to_account], instance.date)
        record(self.org, self.request.user, "create", instance, diff({}, snapshot(instance)))

    @action(detail=False, methods=["get"])
    def counterparties(self, request, org_id: int):
        """Bisherige Empfänger/Zahler als Vorschläge, häufige zuerst.

        ?art=expense|income bevorzugt Namen dieser Art, ?jahr= begrenzt auf ein Jahr.
        """
        qs = Booking.objects.filter(organization=self.org).exclude(counterparty="")
        p = request.query_params
        if (year := p.get("jahr")) and year.isdigit():
            qs = qs.filter(year=int(year))
        rows = qs.order_by("pk").values("counterparty", "kind", "date")
        kind = p.get("art")
        names: dict[str, dict] = {}
        for row in rows:
            key = row["counterparty"].casefold()
            entry = names.setdefault(
                key, {"name": row["counterparty"], "count": 0, "same": 0, "last": row["date"]}
            )
            entry["count"] += 1
            if row["kind"] == kind:
                entry["same"] += 1
            if row["date"] and (entry["last"] is None or row["date"] > entry["last"]):
                entry["last"] = row["date"]
        result = sorted(
            names.values(), key=lambda e: (-e["same"], -e["count"], e["name"].casefold())
        )
        # Geschäftspartner zuerst (P2), mit Standardkategorie; frühere Freitexte danach
        BusinessPartner = rechnungen.partner_model()

        partners = []
        taken = set()
        for partner in BusinessPartner.objects.filter(organization=self.org, is_active=True):
            taken.add(partner.name.casefold())
            used = names.get(partner.name.casefold(), {})
            partners.append(
                {
                    "name": partner.name,
                    "count": used.get("count", 0),
                    "partner": partner.pk,
                    "category": partner.default_category_id,
                }
            )
        partners.sort(key=lambda e: (-e["count"], e["name"].casefold()))
        rest = [
            {"name": e["name"], "count": e["count"]}
            for e in result
            if e["name"].casefold() not in taken
        ]
        return Response((partners + rest)[:500])

    @action(detail=False, methods=["post"])
    @transaction.atomic
    def renumber(self, request, org_id: int):
        """Buchungsnummern eines Geschäftsjahres nach Datum neu vergeben."""
        year = request.data.get("year")
        try:
            year = int(year)
        except (TypeError, ValueError) as exc:
            raise serializers.ValidationError(
                {"year": gettext("Bitte ein Geschäftsjahr angeben.")}
            ) from exc
        self._open(year=year)
        try:
            changed = services.renumber(self.org, year)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(" ".join(exc.messages)) from exc
        if changed:
            record(
                self.org,
                request.user,
                "update",
                self.org,
                {
                    "Buchungsnummern": [
                        None,
                        f"Geschäftsjahr {self.org.fiscal_label(year)} nach Datum neu nummeriert "
                        f"({changed} geändert)",
                    ]
                },
            )
        return Response({"changed": changed})

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def storno(self, request, org_id: int, pk: int):
        """Storno mit Pflicht-Grund: Gegenbuchung im laufenden Jahr, Buchung bleibt."""
        booking = self.get_object()
        self._lock_and_refresh(booking)
        self._check_version(booking)
        try:
            counter = services.cancel_booking(booking, request.user, request.data.get("reason"))
        except DjangoValidationError as exc:
            if hasattr(exc, "message_dict"):
                raise serializers.ValidationError(exc.message_dict) from exc
            raise serializers.ValidationError(" ".join(exc.messages)) from exc
        record(
            self.org,
            request.user,
            "create",
            counter,
            {
                "Storno": [
                    None,
                    f"{booking.display_number} storniert durch {counter.display_number}: "
                    f"{counter.cancel_reason}",
                ]
            },
        )
        fresh = self.get_queryset().get(pk=booking.pk)
        return Response(self.get_serializer(fresh).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def split(self, request, org_id: int, pk: int):
        """Splitbuchung: {parts: [{category, amount, project?, text?}, …]}."""
        booking = self.get_object()
        self._lock_and_refresh(booking)
        self._check_version(booking)
        raw = request.data.get("parts")
        if not isinstance(raw, list):
            raise serializers.ValidationError({"parts": gettext("Bitte die Teile angeben.")})
        ser = SplitPartSerializer(data=raw, many=True, context=self.get_serializer_context())
        ser.is_valid(raise_exception=True)
        before = {"Betrag": str(booking.amount), "Kategorie": booking.category_label}
        try:
            result = services.split_booking(booking, ser.validated_data, request.user)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(" ".join(exc.messages)) from exc
        lead = result[0]
        record(
            self.org,
            request.user,
            "update",
            lead,
            {
                "Splitbuchung": [
                    f"{before['Betrag']} € {before['Kategorie'] or ''}".strip(),
                    "aufgeteilt in "
                    + ", ".join(f"{b.display_number} ({b.amount} €)" for b in result),
                ]
            },
        )
        for part in result[1:]:
            record(self.org, request.user, "create", part, diff({}, snapshot(part)))
        fresh = self.get_queryset().filter(pk__in=[b.pk for b in result]).order_by("number")
        return Response(self.get_serializer(fresh, many=True).data, status=status.HTTP_201_CREATED)

    def _open(self, **kwargs):
        try:
            services.ensure_open(self.org, **kwargs)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(" ".join(exc.messages)) from exc

    def _not_locked(self, date):
        try:
            services.ensure_not_locked(self.org, date)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(" ".join(exc.messages)) from exc

    @staticmethod
    def _donation_editable(instance):
        try:
            services.editable_booking_donation(instance.pk)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(" ".join(exc.messages)) from exc

    @transaction.atomic
    def perform_update(self, serializer):
        # Alles in einer Transaktion: Zeile sperren, frisch prüfen, Jahr sperren, schreiben.
        # Sonst endet die Jahressperre vor dem Schreiben, und ein paralleler Abschluss
        # könnte dazwischenkommen. Die Jahressperre kommt zuerst, in derselben Reihenfolge wie
        # beim Jahresabschluss; sonst können sich beide gegenseitig blockieren (B-M03).
        years = {serializer.instance.year}
        if serializer.validated_data.get("date"):
            years.add(self.org.fiscal_year_of(serializer.validated_data["date"]))
        for year in sorted(years):
            services.lock_year_shared(self.org, year)
        stale = self._lock_and_refresh(serializer.instance)
        self._check_version(serializer.instance)
        if stale:
            serializer = revalidate(serializer)
        instance = serializer.instance
        changed = {k for k, v in serializer.validated_data.items() if v != getattr(instance, k)}
        if changed:
            self._donation_editable(instance)
        if changed <= {"project", "allowance", "artist_fee", "earmark", "grant"}:
            # Nur Veranstaltung, Aufwandsvergütung, Künstlerhonorar, Zweckbindung bzw. Zuschuss:
            # ändert keine Beträge, auch in abgeschlossenen Jahren
            super().perform_update(serializer)
            return
        self._open(year=instance.year)
        if "date" in serializer.validated_data:
            self._open(date=serializer.validated_data["date"])
            if serializer.validated_data["date"] != instance.date:
                self._not_locked(serializer.validated_data["date"])
        booking_rules.ensure_change_allowed(instance, serializer.validated_data)
        before = (instance.account, instance.to_account, instance.date)
        with transaction.atomic():
            super().perform_update(serializer)
            after = serializer.instance
            # Unbestätigte Zuwendung zieht Betrag und Datum mit (Datenaudit 08.11. DA-03)
            services.sync_booking_donation(after)
            cash_ok(
                [before[0], before[1], after.account, after.to_account],
                min(before[2], after.date),
            )

    @transaction.atomic
    def perform_destroy(self, instance):
        self._lock_and_refresh(instance)
        self._check_version(instance)
        self._donation_editable(instance)
        self._open(year=instance.year)
        if _quittung_of(instance) is not None:
            raise serializers.ValidationError(QUITTUNG_LOCKED)
        if hasattr(instance, "payment"):
            raise serializers.ValidationError(self.protected_message)
        if instance.receipts.exists():
            raise serializers.ValidationError(gettext("Buchungen mit Belegen bitte stornieren."))
        if instance.split_parts.exists():
            raise serializers.ValidationError(
                gettext(
                    "Die Buchung ist aufgeteilt. Bitte zuerst die übrigen Teile löschen oder "
                    "stornieren."
                )
            )
        # GoBD: Löschen nur am Tag der Erfassung vor der Festschreibung, sonst Storno
        if not services.deletable(instance):
            raise serializers.ValidationError(
                gettext(
                    "Die Buchung {display_number} lässt sich nicht mehr löschen (nur am Tag "
                    "der Erfassung). Bitte stornieren: Das legt eine Gegenbuchung an, und "
                    "beides bleibt nachvollziehbar."
                ).format(display_number=instance.display_number)
            )
        accounts, since = [instance.account, instance.to_account], instance.date
        with transaction.atomic():
            # Zugeordnete Kontoumsätze wieder öffnen statt sie „erledigt“ ohne Buchung
            # stehen zu lassen (Audit 31.10. FIN31-R03)
            for line in BankLine.objects.select_for_update().filter(booking=instance):
                line.status = BankLine.Status.OPEN
                line.booking = None
                line.done_by = None
                line.done_at = None
                line.save(update_fields=["status", "booking", "done_by", "done_at"])
                record(
                    self.org,
                    self.request.user,
                    "update",
                    line,
                    {"Kontoumsatz": ["erledigt", "wieder offen (Buchung gelöscht)"]},
                )
            # Unbestätigte Zuwendung verschwindet mit der Buchung, statt ohne Buchung
            # bestätigbar zu bleiben (Datenaudit 08.11. DA-03)
            services.remove_booking_donation(instance.pk)
            super().perform_destroy(instance)
            cash_ok(accounts, since)


def _date_param(value):
    import datetime

    try:
        return datetime.date.fromisoformat(value) if value else None
    except ValueError:
        return None


# --- Veranstaltungen ---


def _file_response(content: bytes, name: str, fmt: str, download: bool) -> HttpResponse:
    types = {
        "pdf": "application/pdf",
        "xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }
    response = HttpResponse(content, content_type=types[fmt])
    disposition = "attachment" if download or fmt == "xlsx" else "inline"
    safe = "".join(c if c.isalnum() or c in "-_" else "-" for c in name)[:80] or "Auswertung"
    response["Content-Disposition"] = f'{disposition}; filename="{safe}.{fmt}"'
    response["Cache-Control"] = "private, no-store"
    return response
