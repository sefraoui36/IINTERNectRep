from django.urls import path
from . import views

urlpatterns = [
    path('list/', views.EvenementListView.as_view(), name='evenement-list'),
    path('upcoming/', views.EvenementUpcomingView.as_view(), name='evenement-upcoming'),
    path('stats/', views.EvenementStatsView.as_view(), name='evenement-stats'),
    path('<int:pk>/inscrire/', views.InscrireEvenementView.as_view(), name='evenement-inscrire'),
]