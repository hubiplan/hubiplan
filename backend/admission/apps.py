from django.apps import AppConfig


class AdmissionConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "admission"
    verbose_name = "Mitgliedsanträge"

    def ready(self):
        from . import auskunft, loeschung, open_tasks

        auskunft.register()
        loeschung.register()
        open_tasks.register()
        from organizations import facts

        facts.register("admission.privacy", _privacy)
        facts.register("admission.form_key", _form_key)


def _privacy(org) -> dict | None:
    """Pflichtangaben des Online-Mitgliedsantrags, wenn er eingeschaltet ist."""
    from core.tenancy import rls_bypass

    from .models import ApplicationForm
    from .public import FIELD_KEYS, sepa_state

    with rls_bypass():
        form = ApplicationForm.objects.filter(organization=org, enabled=True).first()
        if form is None:
            return None
        sepa, _ = sepa_state(form)
    fields = {k: (form.fields or {}).get(k, "off") for k in FIELD_KEYS}
    required = {k for k, state in fields.items() if state == "required"}
    return {
        "required": required,
        "birth_date_off": fields["birth_date"] == "off",
        "sepa": sepa == "required",
        "minors": form.minors,
        "min_age": form.min_age,
    }


def _form_key(org) -> str | None:
    from .models import ApplicationForm

    form = ApplicationForm.objects.filter(organization=org).first()
    return form.public_key if form is not None and form.enabled else None
