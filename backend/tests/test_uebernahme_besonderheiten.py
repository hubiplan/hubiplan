"""Vereinsübernahme: Bereiche melden ihre Besonderheiten an (core/uebernahme.py)."""

import ast
import inspect
import re
import textwrap

from core import uebernahme
from datatransfer import tables

TABELLE = re.compile(r"^[a-z_]+\.[a-z_]+$")


def test_bereiche_melden_ihre_besonderheiten_an():
    assert {
        "website.galleryalbum",
        "places.place",
        "meetings.attendance",
        "materials.materialitem",
        "circulars.mailinglist",
        "competitions.photosample",
        "todos.todo",
        "todos.todoseries",
        "bookings.booking",
    } <= uebernahme.angemeldet()


def test_load_tables_nennt_keine_tabellen_beim_namen():
    """Sonderfälle gehören in ``<bereich>/uebernahme.py``, nicht in den Sammler.

    Ausgenommen: Anhänge, die auf die Ablage verweisen (gilt für zwei Bereiche gleich), und
    Verweise auf Benutzerkonten (allgemein, kein Sonderfall eines Bereichs)."""
    baum = ast.parse(textwrap.dedent(inspect.getsource(tables.load_tables)))
    namen = {
        k.value
        for k in ast.walk(baum)
        if isinstance(k, ast.Constant) and isinstance(k.value, str) and TABELLE.match(k.value)
    }
    # Benutzerkonten werden nie übernommen (Verweise darauf entfallen)
    assert namen <= {"todos.todoattachment", "events.eventattachment", "accounts.user"}


def test_reihenfolge_vor_verweisen_auf_die_eigene_tabelle():
    zeilen = [{"id": 2, "parent": 1}, {"id": 1, "parent": None}, "kaputt"]
    assert [
        z["id"] if isinstance(z, dict) else z for z in uebernahme.ordnen("places.place", zeilen)
    ] == [1, "kaputt", 2]
