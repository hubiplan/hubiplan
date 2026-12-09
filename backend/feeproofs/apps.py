from django.apps import AppConfig

from access import modules as access_modules


class FeeproofsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "feeproofs"
    verbose_name = "Beitragsnachweise"

    def ready(self):
        from . import auskunft, loeschung, open_tasks

        auskunft.register()
        loeschung.register()
        open_tasks.register()
        from billing import ermaessigung

        from . import mail, services

        # Ermäßigung im Beitragslauf nur mit Nachweis; Antworten mit Nachweis an +nw…-Adressen
        ermaessigung.register_context(services.BillingContext)
        ermaessigung.register_mail_handler("feeproofs", mail.process)
        from django.db.models.signals import post_delete

        from .models import ApplicationProof, FeeProof

        def drop(sender, instance, **kwargs):
            # Auch beim Löschen über Mitgliedschaft oder Antrag (CASCADE) die Datei entfernen
            if instance.file:
                from core.files import delete_on_commit

                delete_on_commit(instance.file)

        post_delete.connect(drop, sender=FeeProof, dispatch_uid="feeproof-file")
        post_delete.connect(drop, sender=ApplicationProof, dispatch_uid="application-proof-file")

        access_modules.register_org_flag("fee_proofs_enabled", _fee_proofs_enabled)
        # Zusatzfunktion „Beitragsnachweise“ des Moduls Beiträge (access/modules.py EXTRAS)
        access_modules.register_store("feeproofs", target=_settings, is_on=_setting_on)


def _settings(org):
    from .models import ProofSettings

    return ProofSettings.objects.get_or_create(organization=org)[0]


def _setting_on(org, field: str) -> bool:
    from .services import switched_on

    return switched_on(org)


def _fee_proofs_enabled(org) -> bool:
    """Menüpunkt Beitragsnachweise: Modul an und eine Ermäßigung mit Nachweis eingerichtet."""
    from .models import ProofDiscount
    from .services import module_on

    return module_on(org) and (
        ProofDiscount.objects.filter(organization=org, is_archived=False).exists()
    )
