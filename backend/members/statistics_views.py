"""API der Mitgliederentwicklung für Verein und Dachverband (Abteilung: ``portal``)."""

from __future__ import annotations

from django.db import transaction
from django.http import HttpResponse
from django.utils.translation import gettext
from drf_spectacular.utils import extend_schema
from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record

from . import census, statistics, verbandsmeldung
from .federation_views import _FederationMixin
from .views import _ClubMixin


class ClubStatisticsView(_ClubMixin, APIView):
    def get(self, request, org_id: int):
        return Response(
            statistics.statistics(statistics.club_source(self.org), request.query_params)
        )


class FederationStatisticsView(_FederationMixin, APIView):
    def get(self, request, org_id: int):
        src = statistics.federation_source(self.org)
        return Response(statistics.statistics(src, request.query_params))


FILE_TYPES = {
    "pdf": "application/pdf",
    "xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "csv": "text/csv; charset=utf-8",
}


def census_response(request, org, src):
    """Stichtagsstatistik als JSON oder Datei (``?als=pdf|xlsx|csv``)."""
    data = census.census(src, request.query_params)
    fmt = request.query_params.get("als")
    if fmt not in FILE_TYPES:
        return Response(data)
    render = {"pdf": census.render_pdf, "xlsx": census.render_xlsx, "csv": census.render_csv}
    response = HttpResponse(render[fmt](org, data), content_type=FILE_TYPES[fmt])
    download = fmt != "pdf" or request.query_params.get("download") == "1"
    name = f"Mitglieder-Stichtag-{data['stichtag']:%Y-%m-%d}"
    response["Content-Disposition"] = (
        f'{"attachment" if download else "inline"}; filename="{name}.{fmt}"'
    )
    response["Cache-Control"] = "private, no-store"
    return response


class ClubCensusView(_ClubMixin, APIView):
    def get(self, request, org_id: int):
        return census_response(request, self.org, statistics.club_source(self.org))


class FederationCensusView(_FederationMixin, APIView):
    def get(self, request, org_id: int):
        return census_response(request, self.org, statistics.federation_source(self.org))


class _LsbMixin(_ClubMixin):
    """Nur mit eingeschalteter Bestandsmeldung (Einstellungen › Module, Mitglieder)."""

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not self.org.lsb_report_enabled:
            raise NotFound(gettext("Die Bestandsmeldung ist nicht eingeschaltet."))


class ClubLsbReportView(_LsbMixin, APIView):
    """Bestandsmeldung an den Landessportbund: Zahlen als JSON oder Datei (``?als=xml``)."""

    @extend_schema(responses=dict)
    def get(self, request, org_id: int):
        data = verbandsmeldung.report(
            self.org, statistics.club_source(self.org), request.query_params
        )
        if request.query_params.get("als") != "xml":
            return Response(data)
        response = HttpResponse(
            verbandsmeldung.render_xml(self.org, data), content_type="application/xml"
        )
        name = f"Bestandsmeldung-{data['stichtag']:%Y-%m-%d}.xml"
        response["Content-Disposition"] = f'attachment; filename="{name}"'
        response["Cache-Control"] = "private, no-store"
        return response


class ClubLsbSettingsView(_LsbMixin, APIView):
    """Vereinsnummer, Ansprechpartner und Fachverband je Abteilung für die Bestandsmeldung."""

    @extend_schema(responses=dict)
    def get(self, request, org_id: int):
        return Response(verbandsmeldung.settings(self.org))

    @extend_schema(request=dict, responses=dict)
    def post(self, request, org_id: int):
        with transaction.atomic():
            changes = verbandsmeldung.save_settings(self.org, request.data)
            if changes:
                record(self.org, request.user, "update", self.org, changes)
        return Response(verbandsmeldung.settings(self.org))
