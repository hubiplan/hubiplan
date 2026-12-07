from django.urls import path

from . import views

urlpatterns = [
    path("", views.OverviewView.as_view()),
    path("members/", views.MembersView.as_view()),
    path("entries/", views.EntriesView.as_view()),
    path("entries/<int:pk>/cancel/", views.CancelView.as_view()),
    path("items/", views.ItemsView.as_view()),
    path("items/<int:pk>/", views.ItemView.as_view()),
    path("settings/", views.SettingsView.as_view()),
    path("settle/", views.SettleView.as_view()),
]
