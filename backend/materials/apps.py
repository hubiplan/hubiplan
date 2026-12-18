from django.apps import AppConfig


class MaterialsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "materials"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        from documents import speicher

        speicher.register_usage("materials", "materials.MaterialPhoto")
        from . import aufgaben, auskunft

        aufgaben.register()
        auskunft.register()
        from . import uebernahme

        uebernahme.register()
        from django.utils.translation import gettext_lazy

        from . import anschluesse

        # Ausgegebenes Material bleibt, bis es zurück ist (Uniform, Instrument, Trikot)
        anschluesse.register_lent(
            "loans",
            _lent_items,
            gettext_lazy("Bitte das ausgegebene Material vor dem Löschen zurücknehmen."),
        )
        from django.db.models.signals import post_delete, post_save, pre_delete

        from .signals import member_removed, photo_deleted

        post_delete.connect(
            photo_deleted, sender="materials.MaterialPhoto", dispatch_uid="material_photo_delete"
        )

        post_save.connect(
            member_removed, sender="members.Membership", dispatch_uid="material_member_purge"
        )
        pre_delete.connect(
            member_removed, sender="members.Membership", dispatch_uid="material_member_delete"
        )


def _lent_items(items):
    from .models import MaterialLoan

    return items.filter(pk__in=MaterialLoan.objects.filter(returned_at=None).values("item_id"))
