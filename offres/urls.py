from django.urls import path
from . import views

urlpatterns = [
    path('list/', views.OffreListView.as_view(), name='offre-list'),
    path('recommended/', views.OffreRecommendedView.as_view(), name='offre-recommended'),
    path('stats/', views.OffreStatsView.as_view(), name='offre-stats'),
]