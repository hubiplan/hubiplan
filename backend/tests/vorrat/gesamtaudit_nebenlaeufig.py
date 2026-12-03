"""Gemeinsame Testvoraussetzungen, vorher in test_gesamtaudit_nebenlaeufig.py."""

import threading
import time

from django.db import connection, transaction

WAIT = 10


def in_thread(func):
    """Führt ``func`` in einem eigenen Thread (eigene DB-Verbindung) aus."""
    result: dict = {}

    def run():
        try:
            result["value"] = func()
        except Exception as exc:  # noqa: BLE001 - Ergebnis wird im Test geprüft
            result["error"] = exc
        finally:
            connection.close()

    thread = threading.Thread(target=run)
    thread.start()
    return thread, result


def hold_then(first, second):
    """``first`` läuft in einer offenen Transaktion, bis ``second`` nachweislich wartet."""
    holding = threading.Event()
    release = threading.Event()

    def run_first():
        with transaction.atomic():
            value = first()
            holding.set()
            release.wait(WAIT)
            return value

    def run_second():
        holding.wait(WAIT)
        return second()

    t1, r1 = in_thread(run_first)
    assert holding.wait(WAIT)
    t2, r2 = in_thread(run_second)
    time.sleep(0.5)
    waited = t2.is_alive()
    release.set()
    t1.join(WAIT)
    t2.join(WAIT)
    assert "error" not in r1, r1
    return waited, r2
