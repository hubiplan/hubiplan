from django.apps import AppConfig


class DatakeysConfig(AppConfig):
    """Schlüsselwechsel, Schlüsselbestand und Verschlüsseln der privaten Dateien.

    Die Abläufe gehen durch die Daten aller Bereiche (Personenmarken, Anhänge im
    Postausgang) und stehen deshalb über den Fachmodulen. Schlüssel, Felder und
    Dateispeicher selbst bleiben im Kern.
    """

    name = "datakeys"
    verbose_name = "Datenschlüssel (Wechsel, Bestand, Dateien)"
