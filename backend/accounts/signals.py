"""Signale rund um das Konto (docs/architektur.md, „Schichten“).

Höhere Bereiche (Aufgaben, Geräte, Mitgliederbereich, Verbund, Anmeldung für andere Dienste)
hängen sich hier an, statt dass ``accounts`` sie importiert. Gesendet wird mit ``send``:
Schlägt ein Empfänger fehl, schlägt der Vorgang fehl.
"""

from django.dispatch import Signal

# Das Konto wird gelöscht: in der Transaktion, unmittelbar vor dem Löschen, ohne
# Änderungsprotokoll und ohne RLS. Argument: ``user``.
account_deleting = Signal()

# Offene Links und Codes des Kontos entwerten. Argumente: ``user``, ``now`` und ``recovery``
# (Wiederherstellung durch die Verwaltung: auch Anmeldeverknüpfungen anderer Instanzen).
links_revoked = Signal()

# App-Geräte des Kontos abmelden. Argument: ``user``.
devices_revoked = Signal()
