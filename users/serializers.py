from rest_framework import serializers
from .models import User
#Classe qui convertit le modele User en JSON
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'user_type', 'phone', 'bio', 'first_name', 'last_name')