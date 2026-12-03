"""Gemeinsame Testvoraussetzungen, vorher in test_rls.py."""

from contextlib import contextmanager

from django.db import connection

from core.rls import APP_ROLE
from core.tenancy import set_rls


@contextmanager
def as_app_role():
    with connection.cursor() as cursor:
        cursor.execute(f"SET ROLE {APP_ROLE}")
    try:
        yield
    finally:
        with connection.cursor() as cursor:
            cursor.execute("RESET ROLE")
        set_rls(None, None, False)
