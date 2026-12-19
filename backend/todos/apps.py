from django.apps import AppConfig


class TodosConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "todos"
    verbose_name = "Aufgaben"

    def ready(self):
        from . import datenschutz

        datenschutz.register()
        from . import uebernahme

        uebernahme.register()
        from changes.undo import register_undo

        # Protokoll der Rücknahme im Zeilenschutz der Einheit (Aufgaben sind zeilengeschützt)
        register_undo("todos", protokoll_im_zeilenschutz=True)
        from documents import speicher

        speicher.register_usage("todos", "todos.TodoAttachment", kind="file")
        from . import auskunft, open_tasks

        auskunft.register()
        open_tasks.register()
        from . import access, signals

        signals.connect()
        access.register()
