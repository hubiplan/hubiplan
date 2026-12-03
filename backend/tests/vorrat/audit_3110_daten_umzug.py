"""Gemeinsame Testvoraussetzungen, vorher in test_audit_3110_daten_umzug.py."""

from organizations.models import Organization
from tests.vorrat.datatransfer import upload


def run_import(c, content):
    job = upload(c, "/api/platform", content)
    assert job["preview"]["error_count"] == 0, job["preview"]["errors"]
    c.post(f"/api/platform/datatransfer/imports/{job['id']}/run/")
    job = c.get(f"/api/platform/datatransfer/imports/{job['id']}/").json()
    assert job["status"] == "done", job
    return Organization.objects.get(pk=job["result_organization"]["id"])
