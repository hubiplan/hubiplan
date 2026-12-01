"""Eine gespeicherte Datei als Antwort ausliefern."""

from __future__ import annotations

from django.http import FileResponse

from core import virenscan

from . import services
from .models import DocumentVersion


def file_response(request, version: DocumentVersion, cache: str = "private") -> FileResponse:
    virenscan.ensure_released(version.file)
    inline = version.content_type in services.INLINE_TYPES
    response = FileResponse(
        version.file.open("rb"),
        content_type=version.content_type,
        as_attachment=not inline or request.query_params.get("download") == "1",
        filename=version.name,
    )
    response["Cache-Control"] = f"{cache}, max-age=300"
    response["X-Content-Type-Options"] = "nosniff"
    return response
