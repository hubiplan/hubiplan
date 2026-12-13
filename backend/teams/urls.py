from django.urls import path

from . import match_views, poll_views, views

urlpatterns = [
    path("", views.TeamListView.as_view()),
    path("next-season/", views.NextSeasonView.as_view()),
    path("<int:pk>/", views.TeamDetailView.as_view()),
    path("<int:pk>/candidates/", views.CandidatesView.as_view()),
    path("<int:pk>/members/", views.MembersView.as_view()),
    path("<int:pk>/members/<int:member>/", views.MemberView.as_view()),
    path("<int:pk>/matches/", match_views.MatchListView.as_view()),
    path("<int:pk>/matches/import/", match_views.MatchImportView.as_view()),
    path("<int:pk>/feed/", match_views.FeedSyncView.as_view()),
    path("<int:pk>/stats/", match_views.StatsView.as_view()),
    path("<int:pk>/polls/", poll_views.PollListView.as_view()),
    path("polls/<int:poll>/", poll_views.PollDetailView.as_view()),
    path("polls/<int:poll>/answers/", poll_views.PollAnswersView.as_view()),
    path("polls/<int:poll>/remind/", poll_views.PollRemindView.as_view()),
    path("polls/<int:poll>/match/", poll_views.PollMatchView.as_view()),
    path("matches/<int:match>/result/", match_views.MatchResultView.as_view()),
    path("matches/<int:match>/", match_views.MatchDetailView.as_view()),
    path("matches/<int:match>/replies/", match_views.MatchReplyView.as_view()),
    path("matches/<int:match>/squad/", match_views.MatchSquadView.as_view()),
    path("matches/<int:match>/squad/publish/", match_views.MatchPublishView.as_view()),
]
