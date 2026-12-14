"""Einstellungen für gunicorn (liest es selbst aus dem Arbeitsverzeichnis /app).

Vorwärmen: Jeder neue Prozess beantwortet vor der ersten echten Anfrage zwei Abrufe
an sich selbst und lädt damit Anwendungs-/Resolvercode. Django-Verbindungen sind
threadlokal: gthread öffnet sie bewusst erst bei der ersten Anfrage im jeweiligen
Requestthread. Die Hauptthread-Verbindung wird nach dem Vorwärmen geschlossen.

Danach baut jeder Prozess die Adressmuster aller Sprachen vorab und friert den bis dahin
geladenen Code für die Speicherbereinigung ein (gc.freeze): Sonst durchsucht jede volle
Bereinigung auch die rund 300.000 Objekte von Django und HUBIplan, die nie Abfall werden,
und hält einzelne Anfragen um 100 bis 400 ms auf (Messung Leistung 14.12.2026).
"""

# Zugriffslog ohne Geheimnisse im Pfad (core/accesslog.py)
logger_class = "core.accesslog.AccessLogger"

WARMUP_PATHS = ("/api/health/", "/api/public/site/v1/resolve/")


def post_worker_init(worker):
    warm_up(worker.wsgi, worker.log)


def warm_up(app, log) -> None:
    from django.db import connections

    try:
        _warm_up(app, log)
        _compile_routes(log)
    finally:
        # gthread bearbeitet Anfragen in anderen Threads. Die hier geöffnete
        # Verbindung kann dort nicht wiederverwendet werden.
        connections.close_all()
        _freeze()


def _compile_routes(log) -> None:
    """Baut die Adressmuster aller Sprachen, statt bei der ersten Anfrage je Sprache."""
    from django.conf import settings
    from django.urls import get_resolver
    from django.utils import translation

    def walk(resolver) -> None:
        for entry in resolver.url_patterns:
            entry.pattern.regex  # noqa: B018 – der Zugriff baut und merkt den Ausdruck
            if hasattr(entry, "url_patterns"):
                walk(entry)

    try:
        for code, _name in settings.LANGUAGES:
            with translation.override(code):
                walk(get_resolver())
    except Exception as exc:  # noqa: BLE001 – Vorwärmen darf den Start nie verhindern
        log.warning("Adressmuster vorab bauen fehlgeschlagen: %s", exc)


def _freeze() -> None:
    import gc

    gc.collect()
    gc.freeze()


def _warm_up(app, log) -> None:
    import io

    for path in WARMUP_PATHS:
        environ = {
            "REQUEST_METHOD": "GET",
            "PATH_INFO": path,
            "QUERY_STRING": "host=aufwaermen.invalid",
            "SERVER_NAME": "localhost",
            "SERVER_PORT": "8000",
            "HTTP_HOST": "localhost",
            "REMOTE_ADDR": "127.0.0.1",
            "SERVER_PROTOCOL": "HTTP/1.1",
            "wsgi.url_scheme": "http",
            "wsgi.input": io.BytesIO(),
            "wsgi.errors": io.StringIO(),
            "wsgi.version": (1, 0),
            "wsgi.multithread": True,
            "wsgi.multiprocess": True,
            "wsgi.run_once": False,
        }
        status: list[str] = []
        body = None
        try:
            body = app(environ, _collect(status))
            for _ in body:
                pass
            log.info("Vorwärmen %s: %s", path, status[0] if status else "?")
        except Exception as exc:  # noqa: BLE001 – Vorwärmen darf den Start nie verhindern
            log.warning("Vorwärmen %s fehlgeschlagen: %s", path, exc)
        finally:
            if body is not None and hasattr(body, "close"):
                try:
                    body.close()
                except Exception as exc:  # noqa: BLE001
                    log.warning("Vorwärmen %s: Schließen fehlgeschlagen: %s", path, exc)


def _collect(status: list[str]):
    def start_response(value, headers, exc_info=None):
        status.append(value)

    return start_response
