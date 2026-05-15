from django.urls import path
from .views import (
    register, login, profile, update_profile, 
    settings_view, change_password, get_skills, get_universites,
    universite_stats, universite_activity, universite_popular_jobs,
    universite_offres, universite_offre_detail, universite_evenements,
    universite_evenement_detail, universite_inscriptions, universite_candidatures
)

urlpatterns = [
    # Endpoints existants
    path('register/', register, name='register'),
    path('login/', login, name='login'),
    path('profile/', profile, name='profile'),
    path('update-profile/', update_profile, name='update-profile'),
    path('settings/', settings_view, name='settings'),
    path('change-password/', change_password, name='change-password'),
    path('skills/', get_skills, name='skills'),
    path('universites/list/', get_universites, name='universites-list'),
    
    # ========== NOUVEAUX ENDPOINTS POUR L'UNIVERSITÉ ==========
    
    # Dashboard stats
    path('universite/stats/', universite_stats, name='universite-stats'),
    path('universite/activity/', universite_activity, name='universite-activity'),
    path('universite/popular-jobs/', universite_popular_jobs, name='universite-popular-jobs'),
    
    # Gestion des offres (CRUD)
    path('universite/offres/', universite_offres, name='universite-offres'),
    path('universite/offres/<int:pk>/', universite_offre_detail, name='universite-offre-detail'),
    
    # Gestion des événements (CRUD)
    path('universite/evenements/', universite_evenements, name='universite-evenements'),
    path('universite/evenements/<int:pk>/', universite_evenement_detail, name='universite-evenement-detail'),
    
    # Suivi des inscriptions et candidatures
    path('universite/inscriptions/', universite_inscriptions, name='universite-inscriptions'),
    path('universite/candidatures/', universite_candidatures, name='universite-candidatures'),
]