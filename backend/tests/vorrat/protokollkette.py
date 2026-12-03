"""Gemeinsame Testvoraussetzungen, vorher in test_protokollkette.py."""

from contextlib import contextmanager

from django.db import connection


def _siegelschutz(zustand: str) -> None:
    # Nur der Eigentümer darf den Auslöser schalten: Rolle der Anwendung kurz verlassen.
    # Offene Fremdschlüsselprüfungen vorher abschließen, sonst lehnt PostgreSQL ALTER TABLE ab.
    with connection.cursor() as cursor:
        cursor.execute("SELECT current_user, session_user")
        current, session = cursor.fetchone()
        if current != session:
            cursor.execute("RESET ROLE")
        cursor.execute("SET CONSTRAINTS ALL IMMEDIATE")
        cursor.execute(f"ALTER TABLE audit_auditentry {zustand} TRIGGER audit_entry_sealed")
        cursor.execute("SET CONSTRAINTS ALL DEFERRED")
        if current != session:
            cursor.execute(f'SET ROLE "{current}"')


@contextmanager
def ohne_siegelschutz():
    """Wie jemand mit Eigentümerrechten an der Datenbank: Auslöser aus, ändern, wieder an."""
    _siegelschutz("DISABLE")
    try:
        yield
    finally:
        _siegelschutz("ENABLE")
