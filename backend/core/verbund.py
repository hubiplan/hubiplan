"""Fehler im Verbund gekoppelter Instanzen, die auch tiefere Bereiche auslösen und abfangen.

Der Verbund (``peering``) baut auf den Fachbereichen auf. Bereiche wie die Aufgaben
beantworten Anfragen fremder Instanzen und rufen sie auf; dafür brauchen sie dieselben
Ausnahmen wie der Verbund, ohne ihn zu importieren. ``peering.services.Refused`` und
``peering.transport.PeerError`` sind diese Klassen.
"""

from __future__ import annotations


class Refused(Exception):
    """Anfrage einer fremden Instanz abgelehnt, mit HTTP-Status für die Antwort."""

    def __init__(self, status: int, message: str):
        super().__init__(message)
        self.status = status


class PeerError(Exception):
    """Andere Instanz nicht erreichbar oder Antwort ungültig."""
