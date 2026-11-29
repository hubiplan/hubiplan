from django.apps import AppConfig


class MembersConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "members"
    verbose_name = "Mitglieder"

    def ready(self):
        from organizations import setup_status

        from . import setup

        setup_status.register("members", setup.points)

        from access import member_lookup

        member_lookup.register(person=_person_of_record, record=_latest_record)


def _person_of_record(org, membership_id):
    from .models import Membership

    membership = (
        Membership.objects.filter(organization=org, pk=membership_id)
        .select_related("person")
        .first()
    )
    return membership.person if membership else None


def _latest_record(org, person_id):
    from .models import Membership

    return (
        Membership.objects.filter(organization=org, person_id=person_id)
        .order_by("-pk")
        .values_list("pk", flat=True)
        .first()
    )
