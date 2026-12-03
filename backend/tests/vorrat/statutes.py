"""Gemeinsame Testvoraussetzungen, vorher in test_statutes.py."""

from django.core.files.uploadedfile import SimpleUploadedFile


def pdf(name="satzung.pdf", body=b"%PDF-1.4 erfundene Satzung"):
    return SimpleUploadedFile(name, body, content_type="application/pdf")


def upload(client, org, valid_from="2020-05-01", department=None, file=None, note=""):
    data = {"file": file or pdf(), "valid_from": valid_from, "note": note}
    if department:
        data["department"] = department.pk
    return client.post(f"/api/orgs/{org.pk}/statutes/", data)


def body(resp) -> bytes:
    return b"".join(resp.streaming_content)
