from django.urls import path
from . import views

urlpatterns = [
    path('mes-candidatures/', views.MesCandidaturesView.as_view(), name='mes-candidatures'),
    path('postuler/<int:offre_id>/', views.PostulerView.as_view(), name='postuler'),
    path('<int:pk>/', views.CandidatureDetailView.as_view(), name='candidature-detail'),
]