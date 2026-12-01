"""Immutable commercial snapshots with explicit offer/acceptance/confirmation steps."""

import hashlib

from django.core.files.base import ContentFile
from django.db import transaction
from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response

from audit.log import record
from changes import idempotency
from core.i18n import language_of
from finance.services import lock_bank_sources
from letterhead.data import letter_data

from .engagement_documents import (
    create_confirmation,
    create_offer,
    data,
    ensure_offer_possible,
    existing_confirmation,
    label,
    pdf,
    resolve_offer,
)
from .guest import NoStore
from .models import EngagementDocument
from .settlement import SettlementView


class OfferInput(serializers.Serializer):
    valid_until = serializers.DateField()
    terms = serializers.CharField(max_length=8000)


class EngagementView(NoStore, SettlementView):
    def get(self, request, org_id, pk):
        performance = self.account(pk)
        documents = performance.engagement_documents.select_related("offer").order_by("-pk")
        if "document" in request.query_params:
            document = get_object_or_404(
                documents,
                pk=serializers.IntegerField(min_value=1).run_validation(
                    request.query_params["document"]
                ),
            )
            if not document.file:
                from rest_framework.exceptions import NotFound

                raise NotFound()
            content = document.file.read()
            if hashlib.sha256(content).hexdigest() != document.sha256:
                raise serializers.ValidationError(
                    gettext("Das archivierte Dokument konnte nicht geprüft werden.")
                )
            response = HttpResponse(content, content_type="application/pdf")
            response["Content-Disposition"] = f'attachment; filename="{label(document)}.pdf"'
            return response
        return Response({"documents": [data(document) for document in documents]})

    @transaction.atomic
    def post(self, request, org_id, pk):
        if "music.edit" not in self.org_permissions:
            raise PermissionDenied()
        lock_bank_sources(self.org)
        performance = self.account(pk)
        key = idempotency.claim(request, f"music.engagement.{self.org.pk}.{pk}", required=True)
        if key.done:
            return Response(
                data(
                    get_object_or_404(
                        EngagementDocument, performance=performance, pk=key.result["document"]
                    )
                )
            )
        action = serializers.ChoiceField(
            choices=["offer", "accept", "reject", "cancel", "confirm"]
        ).run_validation(request.data.get("action"))
        if action == "offer":
            ensure_offer_possible(performance)
            form = OfferInput(data=request.data)
            form.is_valid(raise_exception=True)
            document = create_offer(self.org, request.user, performance, form.validated_data)
            self.archive(document)
        else:
            document = get_object_or_404(
                EngagementDocument,
                performance=performance,
                organization=self.org,
                kind="offer",
                pk=serializers.IntegerField(min_value=1).run_validation(
                    request.data.get("document")
                ),
            )
            if action == "confirm":
                existing = existing_confirmation(document)
                if existing:
                    key.remember({"document": existing.pk})
                    return Response(data(existing))
                document = create_confirmation(self.org, request.user, performance, document)
                self.archive(document)
            else:
                note = serializers.CharField(max_length=1000).run_validation(
                    request.data.get("acceptance_note")
                )
                resolve_offer(performance, document, action, note)
        key.remember({"document": document.pk})
        record(
            self.org,
            request.user,
            "update",
            document,
            {"Auftrittsdokument": [None, {"id": document.pk, "action": action}]},
        )
        return Response(data(document))

    def archive(self, document):
        with language_of(self.org):
            content = pdf(document, letter_data(self.org))
        document.sha256 = hashlib.sha256(content).hexdigest()
        document.file.save(f"{label(document)}.pdf", ContentFile(content), save=False)
        document.save(update_fields=["file", "sha256"])
