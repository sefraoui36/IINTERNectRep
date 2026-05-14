from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from .models import User
from .serializers import UserSerializer

@api_view(['POST']) #quand react envoie des donnnees pour creer un compte
@permission_classes([AllowAny]) #Tout le monde peut s"inscrire
def register(request): # données envoyé par React
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')
    user_type = request.data.get('user_type', 'etudiant')
    
    if User.objects.filter(username=username).exists():
        return Response({'error': 'Username already exists'}, status=400)
    
    if User.objects.filter(email=email).exists():
        return Response({'error': 'Email already exists'}, status=400)
    
    user = User.objects.create_user(
        username=username,
        email=email,
        password=password,
        user_type=user_type
    )
    
    refresh = RefreshToken.for_user(user)
    
    return Response({
        'access': str(refresh.access_token),
        'refresh': str(refresh),
        'user': UserSerializer(user).data
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    email = request.data.get('username')
    password = request.data.get('password')
    
    User = get_user_model()
    
    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        return Response({'error': 'Invalid credentials'}, status=401)
    
    if user.check_password(password):
        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': UserSerializer(user).data
        })
    return Response({'error': 'Invalid credentials'}, status=401)

@api_view(['GET', 'PUT']) # quand React envoie ou il recoie
@permission_classes([IsAuthenticated])
def profile(request):
    if request.method == 'GET': #Recoie
        serializer = UserSerializer(request.user) #conversion JSON
        return Response(serializer.data)
    
    elif request.method == 'PUT': #Envoie
        user = request.user
        user.first_name = request.data.get('first_name', user.first_name)
        user.last_name = request.data.get('last_name', user.last_name)
        user.phone = request.data.get('phone', user.phone)
        user.bio = request.data.get('bio', user.bio)
        user.save() #sauvegarder l'utilisateur envoyer
        serializer = UserSerializer(user) #conversion JSON
        return Response(serializer.data)
@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_profile(request):
    user = request.user
    user.first_name = request.data.get('first_name', user.first_name)
    user.last_name = request.data.get('last_name', user.last_name)
    user.phone = request.data.get('phone', getattr(user, 'phone', ''))
    user.ville = request.data.get('ville', getattr(user, 'ville', ''))
    user.niveau = request.data.get('niveau', getattr(user, 'niveau', ''))
    user.filiere = request.data.get('filiere', getattr(user, 'filiere', ''))
    user.bio = request.data.get('bio', getattr(user, 'bio', ''))
    user.save()
    serializer = UserSerializer(user)
    return Response(serializer.data)

@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def settings_view(request):
    if request.method == 'PUT':
        return Response({'message': 'Paramètres mis à jour'})
    
    return Response({
        'notifications': {
            'email': True,
            'push': True,
            'sms': False,
            'offers': True,
            'events': True,
        },
        'theme': 'dark',
        'language': 'fr'
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password(request):
    current_password = request.data.get('current_password')
    new_password = request.data.get('new_password')
    
    user = request.user
    if not user.check_password(current_password):
        return Response({'error': 'Mot de passe actuel incorrect'}, status=400)
    
    if len(new_password) < 6:
        return Response({'error': 'Le mot de passe doit contenir au moins 6 caractères'}, status=400)
    
    user.set_password(new_password)
    user.save()
    return Response({'message': 'Mot de passe modifié avec succès'})
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_skills(request):
    """Récupère les compétences/progression de l'utilisateur selon son type"""
    user = request.user
    
    # Structure de base des compétences
    if user.user_type == 'etudiant':
        skills = [
            {"name": "CV", "percentage": user.cv_completion},
            {"name": "Lettre de motivation", "percentage": user.lettre_motivation},
            {"name": "Relevés de notes", "percentage": user.releves_notes},
            {"name": "Diplômes", "percentage": user.diplomes_count},
            {"name": "Langues", "percentage": user.langues_count},
            {"name": "Disponibilités", "percentage": 100 if user.disponibilites else 0},
        ]
    
    elif user.user_type == 'stagiaire':
        skills = [
            {"name": "CV", "percentage": user.cv_completion},
            {"name": "Lettre de motivation", "percentage": user.lettre_motivation},
            {"name": "Expériences", "percentage": user.experiences_count},
            {"name": "Disponibilités", "percentage": 100 if user.disponibilites else 0},
        ]
    
    elif user.user_type == 'diplome':
        skills = [
            {"name": "CV", "percentage": user.cv_completion},
            {"name": "Diplômes", "percentage": user.diplomes_count},
            {"name": "Expériences", "percentage": user.experiences_count},
            {"name": "Recommandations", "percentage": user.recommandations_count},
        ]
    
    elif user.user_type == 'bachelier':
        skills = [
            {"name": "Relevés de notes", "percentage": user.releves_notes},
            {"name": "Diplômes", "percentage": user.diplomes_count},
            {"name": "Langues", "percentage": user.langues_count},
            {"name": "Note au Bac", "percentage": int((user.bac_note / 20) * 100) if user.bac_note else 0},
        ]
    
    else:
        # Pour entreprise, université, association, admin
        skills = [
            {"name": "CV", "percentage": user.cv_completion},
            {"name": "Lettre de motivation", "percentage": user.lettre_motivation},
        ]
    
    return Response(skills)