"""Verwaltung der Inhalte der Webseite (Recht „Inhalte der Webseite bearbeiten“)."""

from __future__ import annotations

from django.db import transaction
from django.http import FileResponse
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext, gettext_lazy
from rest_framework import serializers, status
from rest_framework.exceptions import NotFound, ValidationError
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import ModelCleanMixin
from access.catalog import CHRONICLE_EDIT, WEBSITE_CONTENT, WEBSITE_MANAGE
from access.modules import module_on
from access.reorder import reorder_response
from audit.log import diff, record, snapshot
from core.versioning import lock_and_check

from . import content, services, timeline
from .content_models import (
    CREDIT_MAX,
    TIMELINE_SLUG,
    WebsiteImage,
    WebsiteRevision,
    WebsiteText,
)
from .home import has_custom, normalize_page, normalize_unit
from .options import page_section_options, unit_section_options
from .views import _WebsiteMixin


class _ContentMixin(_WebsiteMixin):
    """Lesen und Ändern: Inhalte bearbeiten oder Webseite verwalten."""

    write_permission = None

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if self.via_chronicle:
            return
        if request.method not in ("GET", "HEAD", "OPTIONS") and not (
            {WEBSITE_CONTENT, WEBSITE_MANAGE} & self.org_permissions
        ):
            raise NotFound()


def image_data(org_id: int, image: WebsiteImage | None, used: bool | None = None) -> dict | None:
    if image is None:
        return None
    base = f"/api/orgs/{org_id}/website/images/{image.pk}/file/?v={image.version}"
    data = {
        "id": image.pk,
        "key": image.key,
        "caption": image.caption,
        "alt_text": image.alt_text,
        "credit": image.credit,
        "decorative": image.decorative,
        "width": image.width,
        "height": image.height,
        "url": base,
        "small_url": f"{base}&size=small",
        "original_url": f"{base}&size=original",
        "markdown": f"![{image.alt_text or image.caption}](bild:{image.key})",
        "department": image.department_id,
        "department_name": (image.department.short_name or image.department.name)
        if image.department_id
        else None,
        "crop": image.crop or {},
        "version": image.version,
        "uploaded_at": image.uploaded_at,
        "taken_at": image.taken_at,
        "file_name": image.file_name,
        "updated_at": image.updated_at,
    }
    if used is not None:
        data["used"] = used
    return data


def area_label(website, slug: str) -> str:
    """Name eines festen Bereichs wie im Menü (eigener Name, sonst Standard)."""
    from .models import BLOCKS

    if slug == "units":
        fallback = website.organization.department_label_plural or BLOCKS["units"]
    else:
        fallback = gettext(BLOCKS.get(slug, slug))
    return website.block_name(slug) or fallback


def text_data(org_id: int, t: WebsiteText, full: bool = False) -> dict:
    data = {
        "id": t.pk,
        "version": t.version,
        "kind": t.kind,
        "kind_label": t.get_kind_display(),
        "department": t.department_id,
        "department_name": t.department.name if t.department_id else None,
        "slug": t.slug,
        # Einleitung (G5): Name des Bereichs, wie im Menü
        "area_label": area_label(t.website, t.slug) if t.kind == WebsiteText.Kind.INTRO else None,
        "menu_position": t.menu_position,
        "show_in_menu": t.show_in_menu,
        "title": t.title,
        "is_published": t.is_published,
        "has_changes": t.has_changes,
        "published_at": t.published_at,
        "updated_at": t.updated_at,
        # Veranstaltungsseite (A4): zugehöriger Termin, Eckdaten kommen von dort
        "event": {
            "id": t.event_id,
            "title": t.event.title,
            "starts_at": t.event.starts_at,
            "ends_at": t.event.ends_at,
            "is_public": t.event.visibility == "public",
        }
        if t.event_id
        else None,
        "hide_after_event": t.hide_after_event,
    }
    if full:
        data.update(
            {
                "body": t.body,
                "image": t.image_id,
                "image_data": image_data(org_id, t.image),
                "gallery": list(t.gallery or []),
                "gallery_interval": t.gallery_interval,
                "gallery_random": t.gallery_random,
                "show_captions": t.show_captions,
                "timeline": list(t.timeline or []),
                "timeline_newest_first": t.timeline_newest_first,
                "sections": normalize_unit(t.sections)
                if t.kind == WebsiteText.Kind.UNIT
                else normalize_page(t.sections),
                "has_timeline": is_chronicle(t) and module_on(t.website.organization, "chronicle"),
                "published_title": t.published_title,
                "published_body": t.published_body,
                "revisions": [
                    {
                        "id": r.pk,
                        "title": r.title,
                        "published_at": r.published_at,
                        "published_by": (r.published_by.get_full_name() or r.published_by.email)
                        if r.published_by
                        else "",
                    }
                    for r in t.revisions.select_related("published_by")[: content.MAX_REVISIONS]
                ],
            }
        )
    return data


MAX_GALLERY = 10  # Ralf: bis zu 10 Fotos je Einheit


# Felder der Textseite, die nur die Webseite betreffen (nicht über die Chronik änderbar)
CHRONICLE_LOCKED = frozenset({"slug", "show_in_menu", "menu_position", "kind", "department"})


def is_chronicle(t: WebsiteText) -> bool:
    """Nur die Chronik (Textseite „geschichte“) hat eine Zeitleiste."""
    return t.kind == WebsiteText.Kind.PAGE and t.slug == TIMELINE_SLUG


class TextSerializer(ModelCleanMixin, serializers.ModelSerializer):
    class Meta:
        model = WebsiteText
        fields = [
            "kind",
            "department",
            "slug",
            "menu_position",
            "show_in_menu",
            "title",
            "body",
            "image",
            "gallery",
            "gallery_interval",
            "gallery_random",
            "show_captions",
            "timeline",
            "timeline_newest_first",
            "sections",
            "hide_after_event",
        ]
        extra_kwargs = {"kind": {"required": False}}

    def validate_sections(self, value):
        # Textseite aus Abschnitten (G4): dieselben Arten wie auf der Startseite; Seiten der
        # Untereinheiten (#491) mit ihren festen Abschnitten (Kontakt, Termine …)
        from .home import Invalid, validate_page, validate_unit

        kind = self.instance.kind if self.instance is not None else self.initial_data.get("kind")
        check = validate_unit if kind == WebsiteText.Kind.UNIT else validate_page
        try:
            return check(value, self.context["website"])
        except Invalid as exc:
            raise serializers.ValidationError(str(exc)) from exc

    def extra_clean_attrs(self) -> dict:
        return {"website": self.context["website"]}

    def validate_kind(self, value):
        if self.instance is not None and value != self.instance.kind:
            raise serializers.ValidationError(
                gettext("Die Art eines Textes lässt sich nicht ändern.")
            )
        if self.instance is None and value == WebsiteText.Kind.GREETING:
            raise serializers.ValidationError(gettext("Die Begrüßung gibt es schon."))
        return value

    def validate_department(self, value):
        if value is not None and not (
            services.units_below(self.context["website"].organization).filter(pk=value.pk).exists()
        ):
            raise serializers.ValidationError(gettext("Unbekannte Untereinheit."))
        return value

    def validate_gallery(self, value):
        if not isinstance(value, list) or not all(
            isinstance(v, int) and not isinstance(v, bool) for v in value
        ):
            raise serializers.ValidationError(gettext("Bitte eine Liste von Bildern angeben."))
        if len(value) > MAX_GALLERY:
            raise serializers.ValidationError(
                gettext("Höchstens {MAX_GALLERY} Bilder im Karussell.").format(
                    MAX_GALLERY=MAX_GALLERY
                )
            )
        if len(set(value)) != len(value):
            raise serializers.ValidationError(gettext("Jedes Bild nur einmal."))
        known = set(
            WebsiteImage.objects.filter(website=self.context["website"], pk__in=value).values_list(
                "pk", flat=True
            )
        )
        if set(value) - known:
            raise serializers.ValidationError(gettext("Unbekanntes Bild."))
        return value

    def validate_timeline(self, value):
        return timeline.clean_timeline(value, self.context["website"])

    def validate_image(self, value):
        if value is not None and value.website_id != self.context["website"].pk:
            raise serializers.ValidationError(gettext("Unbekanntes Bild."))
        return value

    def validate(self, attrs):
        kind = attrs.get("kind") or (self.instance.kind if self.instance else WebsiteText.Kind.PAGE)
        attrs["kind"] = kind
        department = attrs.get("department", self.instance.department if self.instance else None)
        if kind == WebsiteText.Kind.UNIT and department is None:
            raise serializers.ValidationError(
                {"department": gettext("Bitte die Untereinheit wählen.")}
            )
        if kind != WebsiteText.Kind.UNIT:
            attrs["department"] = None
        if kind == WebsiteText.Kind.INTRO:
            # Einleitung eines festen Bereichs (G5): Adresse = Bereich, je Bereich einmal
            from .variants import INTRO_AREAS

            if attrs.get("slug", self.instance.slug if self.instance else "") not in INTRO_AREAS:
                raise serializers.ValidationError({"slug": gettext("Unbekannter Bereich.")})
        if kind in (WebsiteText.Kind.PAGE, WebsiteText.Kind.INTRO) and attrs.get("gallery"):
            raise serializers.ValidationError(
                {
                    "gallery": gettext(
                        "Ein Bilderkarussell gibt es nur auf Startseiten von Einheiten."
                    )
                }
            )
        if kind not in (WebsiteText.Kind.PAGE, WebsiteText.Kind.UNIT) and has_custom(
            attrs.get("sections")
        ):
            raise serializers.ValidationError(
                {
                    "sections": gettext(
                        "Abschnitte gibt es nur auf Textseiten und Seiten der Untereinheiten."
                    )
                }
            )
        slug = attrs.get("slug", self.instance.slug if self.instance else "")
        if attrs.get("timeline") and not (kind == WebsiteText.Kind.PAGE and slug == TIMELINE_SLUG):
            raise serializers.ValidationError(
                {"timeline": gettext("Eine Zeitleiste gibt es nur in der Chronik.")}
            )
        attrs = super().validate(attrs)
        website = self.context["website"]
        clash = WebsiteText.objects.filter(website=website, kind=kind)
        if self.instance is not None:
            clash = clash.exclude(pk=self.instance.pk)
        if (
            kind in (WebsiteText.Kind.PAGE, WebsiteText.Kind.INTRO)
            and clash.filter(
                slug=attrs.get("slug", self.instance.slug if self.instance else "")
            ).exists()
        ):
            raise serializers.ValidationError(
                {
                    "slug": gettext("Für diesen Bereich gibt es schon eine Einleitung.")
                    if kind == WebsiteText.Kind.INTRO
                    else gettext("Diese Adresse ist schon vergeben.")
                }
            )
        if kind == WebsiteText.Kind.UNIT and clash.filter(department=department).exists():
            raise serializers.ValidationError(
                {"department": gettext("Für diese Untereinheit gibt es schon einen Text.")}
            )
        return attrs


class TextListView(_ContentMixin, APIView):
    """GET: alle Texte (Begrüßung wird bei Bedarf angelegt) · POST: neuer Text."""

    def get(self, request, org_id: int):
        website = self.website()
        can_edit = bool(self.org_permissions & {WEBSITE_CONTENT, WEBSITE_MANAGE})
        if can_edit:
            content.greeting(website)
        texts = WebsiteText.objects.filter(website=website).select_related("department", "event")
        units = services.in_tree_order(services.units_below(self.org))
        data = {
            "texts": [text_data(self.org.pk, t) for t in texts],
            "units": [{"id": u.pk, "name": u.name} for u in units],
            "link_targets": content.link_targets(website),
        }
        if can_edit:
            from .variants import INTRO_AREAS

            data["section_options"] = page_section_options(self.org, website)
            # Seiten der Untereinheiten (#491): feste Abschnitte Kontakt, Termine …
            data["unit_section_options"] = unit_section_options(self.org, website)
            # Bereiche mit Einleitungstext (G5)
            data["intro_areas"] = [
                {"area": a, "label": area_label(website, a)} for a in INTRO_AREAS
            ]
        return Response(data)

    @transaction.atomic
    def post(self, request, org_id: int):
        website = self.website()
        ser = TextSerializer(data=request.data, context={"website": website})
        ser.is_valid(raise_exception=True)
        text = ser.save(organization=self.org, website=website, updated_by=request.user)
        record(self.org, request.user, "create", text, diff({}, snapshot(text)))
        return Response(text_data(self.org.pk, text, full=True), status=status.HTTP_201_CREATED)


class EventPageView(_ContentMixin, APIView):
    """POST ``{"event": id}``: Veranstaltungsseite zu einem öffentlichen Termin anlegen (als
    Entwurf) oder die vorhandene liefern (Anmeldung A4)."""

    @transaction.atomic
    def post(self, request, org_id: int):
        from events.models import Event

        from . import event_page

        website = self.website()
        try:
            pk = int(request.data.get("event"))
        except (TypeError, ValueError):
            raise ValidationError({"event": gettext("Bitte einen Termin angeben.")}) from None
        event = Event.objects.filter(pk=pk, organization=services.data_area(self.org)).first()
        if event is None:
            raise NotFound()
        if not event_page.shown(event, website):
            raise ValidationError(
                {
                    "event": gettext(
                        "Eine Veranstaltungsseite gibt es nur bei Terminen mit der Sichtbarkeit "
                        "„nach außen öffentlich“."
                    )
                }
            )
        text, created = event_page.create(event, website, request.user)
        if created:
            record(self.org, request.user, "create", text, diff({}, snapshot(text)))
        return Response(
            text_data(self.org.pk, text, full=True),
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )


class PageOrderView(_ContentMixin, APIView):
    """POST: Reihenfolge der eigenen Seiten im Menü (per Ziehen)."""

    def post(self, request, org_id: int):
        pages = WebsiteText.objects.filter(website=self.website(), kind=WebsiteText.Kind.PAGE)
        return reorder_response(request, self.org, pages, "menu_position")


# Gleichzeitiges Bearbeiten (core/versioning.py)
TEXT_STALE = gettext_lazy("Die Seite wurde inzwischen geändert. Bitte neu laden.")


class _TextMixin(_ContentMixin):
    chronicle_ok = True

    def text(self) -> WebsiteText:
        text = get_object_or_404(
            WebsiteText.objects.select_related("department", "image", "event"),
            website=self.website(),
            pk=self.kwargs["pk"],
        )
        if self.via_chronicle and not is_chronicle(text):
            raise NotFound()
        return text


class TextDetailView(_TextMixin, APIView):
    """GET/PUT: Entwurf · DELETE: Text löschen (nicht die Begrüßung)."""

    def get(self, request, org_id: int, pk: int):
        return Response(text_data(self.org.pk, self.text(), full=True))

    @transaction.atomic
    def put(self, request, org_id: int, pk: int):
        text = self.text()
        lock_and_check(request, text, TEXT_STALE)
        before = snapshot(text)
        data = request.data
        if self.via_chronicle:
            # Adresse und Menü gehören zur Webseite
            data = {k: v for k, v in data.items() if k not in CHRONICLE_LOCKED}
        ser = TextSerializer(text, data=data, partial=True, context={"website": text.website})
        ser.is_valid(raise_exception=True)
        ser.save(updated_by=request.user)
        changes = diff(before, snapshot(text))
        changes.pop("updated_by", None)
        if changes:
            record(self.org, request.user, "update", text, changes)
        return Response(text_data(self.org.pk, text, full=True))

    @transaction.atomic
    def delete(self, request, org_id: int, pk: int):
        text = self.text()
        lock_and_check(request, text, TEXT_STALE)
        if self.via_chronicle:
            raise NotFound()
        if text.kind == WebsiteText.Kind.GREETING:
            raise ValidationError(gettext("Die Begrüßung lässt sich nicht löschen, nur leeren."))
        record(self.org, request.user, "delete", text, {"Text": [str(text), None]})
        text.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class TextPublishView(_TextMixin, APIView):
    """POST: Entwurf veröffentlichen · DELETE: Veröffentlichung zurücknehmen."""

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        text = self.text()
        lock_and_check(request, text, TEXT_STALE)
        content.publish(text, request.user)
        record(self.org, request.user, "update", text, {"veröffentlicht": [None, str(text)]})
        return Response(text_data(self.org.pk, text, full=True))

    @transaction.atomic
    def delete(self, request, org_id: int, pk: int):
        text = self.text()
        lock_and_check(request, text, TEXT_STALE)
        if text.is_published:
            content.unpublish(text, request.user)
            record(self.org, request.user, "update", text, {"veröffentlicht": [str(text), None]})
        return Response(text_data(self.org.pk, text, full=True))


class TextRestoreView(_TextMixin, APIView):
    """POST: frühere Fassung in den Entwurf holen."""

    @transaction.atomic
    def post(self, request, org_id: int, pk: int, rev: int):
        text = self.text()
        lock_and_check(request, text, TEXT_STALE)
        revision = get_object_or_404(WebsiteRevision, text=text, pk=rev)
        content.restore(text, revision, request.user)
        record(
            self.org, request.user, "update", text, {"Entwurf": [None, f"zurückgeholt: {revision}"]}
        )
        return Response(text_data(self.org.pk, text, full=True))


class TimelineImportView(_TextMixin, APIView):
    """POST (Datei): Einträge für die Zeitleiste lesen. Speichert nichts; der Browser
    hängt sie an den Entwurf an."""

    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, org_id: int, pk: int):
        import tempfile
        from pathlib import Path

        if not is_chronicle(self.text()):
            raise NotFound()
        upload = request.FILES.get("file")
        if upload is None:
            raise ValidationError({"file": gettext("Bitte eine Datei auswählen.")})
        if upload.size > 5 * 1024 * 1024:
            raise ValidationError({"file": gettext("Die Datei darf höchstens 5 MB groß sein.")})
        with tempfile.NamedTemporaryFile(suffix=Path(upload.name).suffix.lower()) as tmp:
            for chunk in upload.chunks():
                tmp.write(chunk)
            tmp.flush()
            result = timeline.read_import(tmp.name, upload.name)
        if result["error"]:
            raise ValidationError({"file": result["error"]})
        return Response({"entries": result["entries"], "errors": result["errors"]})


class ImageUploadSerializer(serializers.Serializer):
    caption = serializers.CharField(max_length=300, required=False, allow_blank=True, default="")
    alt_text = serializers.CharField(max_length=300, required=False, allow_blank=True, default="")
    credit = serializers.CharField(
        max_length=CREDIT_MAX, required=False, allow_blank=True, default=""
    )
    decorative = serializers.BooleanField(required=False, default=False)
    department = serializers.IntegerField(required=False, allow_null=True, default=None)


def _department(website, value):
    """Untereinheit für „Gehört zu“ (leer: Verein allgemein)."""
    if value in (None, "", 0):
        return None
    dept = services.units_below(website.organization).filter(pk=value).first()
    if dept is None:
        raise ValidationError({"department": gettext("Unbekannte Untereinheit.")})
    return dept


def _image_files(request) -> tuple:
    """Hochgeladener Ausschnitt (``file``), optional ganzes Original und Ausschnitt."""
    upload = request.FILES.get("file")
    if upload is None:
        raise ValidationError({"file": gettext("Bitte ein Bild auswählen.")})
    original = request.FILES.get("original")
    crop = content.clean_crop(request.data.get("crop")) if original is not None else {}
    return upload, original, crop


def _with_department(qs):
    return qs.select_related("department")


class ImageListView(_ContentMixin, APIView):
    """GET: Bilder · POST: Bild hochladen (verkleinert, ohne Metadaten)."""

    chronicle_ok = True

    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get(self, request, org_id: int):
        website = self.website()
        used = content.used_image_ids(website)
        return Response(
            [
                image_data(self.org.pk, i, used=i.pk in used)
                for i in _with_department(WebsiteImage.objects.filter(website=website))
            ]
        )

    @transaction.atomic
    def post(self, request, org_id: int):
        website = self.website()
        upload, original, crop = _image_files(request)
        ser = ImageUploadSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        image = content.store_image(
            website,
            upload,
            ser.validated_data["caption"],
            ser.validated_data["alt_text"],
            request.user,
            decorative=ser.validated_data["decorative"],
            credit=content.clean_credit(ser.validated_data["credit"]),
            original=original,
            crop=crop,
            department=_department(website, ser.validated_data["department"]),
        )
        record(self.org, request.user, "create", image, {"Bild": [None, str(image)]})
        return Response(image_data(self.org.pk, image, used=False), status=status.HTTP_201_CREATED)


class _ImageMixin(_ContentMixin):
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    chronicle_ok = True

    def image(self) -> WebsiteImage:
        return get_object_or_404(
            _with_department(WebsiteImage.objects), website=self.website(), pk=self.kwargs["pk"]
        )

    def data(self, image: WebsiteImage) -> dict:
        used = bool(content.image_usage(image))
        return image_data(self.org.pk, image, used=used)


class ImageDetailView(_ImageMixin, APIView):
    """GET: Bild mit Stellen · PUT: Angaben ändern · DELETE: löschen (benutzt: nach Rückfrage)."""

    def get(self, request, org_id: int, pk: int):
        image = self.image()
        usage = content.image_usage(image)
        return Response({**image_data(self.org.pk, image, used=bool(usage)), "usage": usage})

    @transaction.atomic
    def put(self, request, org_id: int, pk: int):
        image = self.image()
        ser = ImageUploadSerializer(data=request.data, partial=True)
        ser.is_valid(raise_exception=True)
        before = snapshot(image)
        values = dict(ser.validated_data)
        if "department" in request.data:
            image.department = _department(image.website, values.pop("department", None))
        else:
            values.pop("department", None)
        if "credit" in values:
            values["credit"] = content.clean_credit(values["credit"])
        for key, value in values.items():
            setattr(image, key, value)
        image.updated_by = request.user
        image.save()
        changes = diff(before, snapshot(image))
        if changes:
            record(self.org, request.user, "update", image, changes)
        return Response(self.data(image))

    @transaction.atomic
    def delete(self, request, org_id: int, pk: int):
        image = self.image()
        if self.via_chronicle:
            # Bilder können auf der Webseite benutzt sein; löschen nur mit Rechten dort
            raise NotFound()
        places = content.image_in_use(image)
        older = content.image_in_revisions(image)
        confirmed = request.query_params.get("trotzdem") == "1" or (
            # ältere Oberfläche: Rückfrage nur zu früheren Fassungen
            not places and request.query_params.get("fruehere_fassungen") == "1"
        )
        if (places or older) and not confirmed:
            # Erst nach Rückfrage; die Rückfrage nennt alle Stellen
            lines = []
            if places:
                lines.append("Das Bild wird noch verwendet: " + "; ".join(places) + ".")
            if older:
                shown = ", ".join(older[:5]) + (
                    f" und {len(older) - 5} weitere" if len(older) > 5 else ""
                )
                lines.append(f"Es steht außerdem in früheren Fassungen: {shown}.")
            lines.append(
                "Beim Löschen wird das Bild dort entfernt, der übrige Inhalt bleibt."
                if places
                else "Nach dem Löschen lassen sie sich nur noch ohne dieses Bild zurückholen."
            )
            return Response(
                {"detail": " ".join(lines), "places": places, "revisions": older},
                status=status.HTTP_409_CONFLICT,
            )
        for text in content.remove_image_references(image, request.user):
            record(self.org, request.user, "update", text, {"Bild entfernt": [str(image), None]})
        record(self.org, request.user, "delete", image, {"Bild": [str(image), None]})
        content.delete_image(image)
        return Response(status=status.HTTP_204_NO_CONTENT)


class ImageCropView(_ImageMixin, APIView):
    """POST: neuer Ausschnitt aus dem Original (``file`` = Ausschnitt, ``crop``)."""

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        image = self.image()
        upload = request.FILES.get("file")
        if upload is None:
            raise ValidationError({"file": gettext("Bitte ein Bild auswählen.")})
        crop = content.clean_crop(request.data.get("crop"))
        content.recrop_image(image, upload, crop, request.user)
        record(self.org, request.user, "update", image, {"Ausschnitt": ["", "neu gewählt"]})
        return Response(self.data(image))


class ImageReplaceView(_ImageMixin, APIView):
    """POST: neue Datei für dasselbe Bild; Stellen und Angaben bleiben."""

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        image = self.image()
        upload, original, crop = _image_files(request)
        content.replace_image(image, upload, original, crop, request.user)
        record(self.org, request.user, "update", image, {"Datei": ["", "ersetzt"]})
        return Response(self.data(image))


class ImageCopyView(_ImageMixin, APIView):
    """POST: zweites Bild aus demselben Original mit eigenem Ausschnitt."""

    chronicle_ok = False

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        image = self.image()
        upload = request.FILES.get("file")
        if upload is None:
            raise ValidationError({"file": gettext("Bitte ein Bild auswählen.")})
        crop = content.clean_crop(request.data.get("crop"))
        copy = content.copy_image(image, upload, crop, request.user)
        record(self.org, request.user, "create", copy, {"Bild": [None, str(copy)]})
        return Response(image_data(self.org.pk, copy, used=False), status=status.HTTP_201_CREATED)


class ImageFileView(_ContentMixin, APIView):
    """GET: Bilddatei für die Verwaltung."""

    chronicle_ok = True

    def get(self, request, org_id: int, pk: int):
        image = get_object_or_404(WebsiteImage, website=self.website(), pk=pk)
        size = request.query_params.get("size")
        f = image.small if size == "small" else image.file
        if size == "original" and image.original.name:
            f = image.original
        ctype = "image/png" if f.name.endswith(".png") else "image/jpeg"
        response = FileResponse(f.open("rb"), content_type=ctype)
        response["Cache-Control"] = "private, max-age=3600"
        response["X-Content-Type-Options"] = "nosniff"
        return response


class ChronicleView(_ContentMixin, APIView):
    """GET: die Chronik (Textseite „geschichte“ mit Zeitleiste), bei Bedarf angelegt.

    Eigener Menüpunkt „Chronik“ (Modul „Chronik“); gespeichert wird wie bisher als Textseite
    der Webseite, damit Entwurf, Fassungen, Bilder und die öffentliche Schnittstelle bleiben.
    """

    chronicle_ok = True

    def get(self, request, org_id: int):
        if not module_on(self.org, "chronicle"):
            raise NotFound()
        can_edit = CHRONICLE_EDIT in self.org_permissions or bool(
            {WEBSITE_CONTENT, WEBSITE_MANAGE} & self.org_permissions
        )
        website = services.website_of(self.org)
        if website is None and can_edit:
            website = self.website() if self.via_chronicle else None
        text = (
            WebsiteText.objects.filter(
                website=website, kind=WebsiteText.Kind.PAGE, slug=TIMELINE_SLUG
            ).first()
            if website
            else None
        )
        if text is None and website is not None and can_edit:
            text = content.chronicle(website)
            record(self.org, request.user, "create", text, diff({}, snapshot(text)))
        return Response(
            {
                "text": text_data(self.org.pk, text, full=True) if text else None,
                "can_edit": can_edit,
                "website": services.module_enabled(self.org),
            }
        )
