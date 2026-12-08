from django.urls import path

from . import views

urlpatterns = [
    path("", views.TeamListView.as_view()),
    path("next-season/", views.NextSeasonView.as_view()),
    path("<int:pk>/", views.TeamDetailView.as_view()),
    path("<int:pk>/candidates/", views.CandidatesView.as_view()),
    path("<int:pk>/members/", views.MembersView.as_view()),
    path("<int:pk>/members/<int:member>/", views.MemberView.as_view()),
]
