from rest_framework import serializers
from .models import Inscription

class InscriptionSerializer(serializers.ModelSerializer):
    etudiant_nom = serializers.SerializerMethodField()
    etudiant_email = serializers.SerializerMethodField()
    event_titre = serializers.SerializerMethodField()
    
    class Meta:
        model = Inscription
        fields = ['id', 'etudiant', 'etudiant_nom', 'etudiant_email', 
                  'event', 'event_titre', 'date_inscription', 'status', 'present']
    
    def get_etudiant_nom(self, obj):
        return f"{obj.etudiant.first_name} {obj.etudiant.last_name}"
    
    def get_etudiant_email(self, obj):
        return obj.etudiant.email
    
    def get_event_titre(self, obj):
        return obj.event.titre