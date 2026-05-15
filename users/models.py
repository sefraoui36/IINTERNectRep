from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    USER_TYPE_CHOICES = (
        ('etudiant', 'Étudiant'),
        ('entreprise', 'Entreprise'),
        ('universite', 'Université'),  # ← MODIFIÉ : 'Université' → 'universite'
        ('association', 'Association'),
        ('admin', 'Administrateur'),
    )
    
    phone = models.CharField(max_length=15, blank=True, null=True)
    user_type = models.CharField(max_length=20, choices=USER_TYPE_CHOICES, default='etudiant')
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    bio = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # ===== CHAMPS POUR ÉTUDIANT =====
    niveau_etudes = models.CharField(max_length=50, blank=True, null=True)
    filiere = models.CharField(max_length=100, blank=True, null=True)
    situation = models.CharField(max_length=50, blank=True, null=True)
    experience = models.CharField(max_length=50, blank=True, null=True)
    interets = models.TextField(blank=True, null=True)
    ville = models.CharField(max_length=100, blank=True, null=True)
    
    # ===== CHAMPS POUR TOUS LES PROFILS =====
    cv_completion = models.IntegerField(default=0)
    lettre_motivation = models.IntegerField(default=0)
    
    # ===== CHAMPS POUR ÉTUDIANT =====
    releves_notes = models.IntegerField(default=0)
    diplomes_count = models.IntegerField(default=0)
    langues_count = models.IntegerField(default=0)
    activites_count = models.IntegerField(default=0)
    
    # ===== POUR ÉTUDIANT & STAGIAIRE =====
    disponibilites = models.TextField(blank=True, null=True)
    
    # ===== POUR STAGIAIRE =====
    experiences_count = models.IntegerField(default=0)
    
    # ===== POUR DIPLÔMÉ =====
    recommandations_count = models.IntegerField(default=0)
    
    # ===== POUR BACHELIER =====
    bac_note = models.FloatField(default=0, null=True, blank=True)
    
    # ===== NOUVEAUX CHAMPS POUR UNIVERSITÉ =====
    nom_etablissement = models.CharField(max_length=200, blank=True, null=True)
    site_web = models.URLField(blank=True, null=True)
    adresse = models.TextField(blank=True, null=True)
    description_etablissement = models.TextField(blank=True, null=True)
    nombre_etudiants = models.CharField(max_length=50, blank=True, null=True)
    annee_creation = models.CharField(max_length=20, blank=True, null=True)
    filieres_proposees = models.TextField(blank=True, null=True)  # Stocker les filières séparées par des virgules
    logo = models.ImageField(upload_to='logos/', blank=True, null=True)
    
    def __str__(self):
        return self.username