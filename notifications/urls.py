from django.urls import path
from . import views

urlpatterns = [
    path('', views.notification_list, name='notification-list'),
    path('stats/', views.notification_stats, name='notification-stats'),
    path('<int:pk>/read/', views.mark_as_read, name='notification-read'),
    path('<int:pk>/', views.notification_delete, name='notification-delete'),
    path('mark-all-read/', views.mark_all_read, name='notification-mark-all-read'),
]