from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from datetime import datetime
from .models import User
from .serializers import UserSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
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
    
    UserModel = get_user_model()
    
    try:
        user = UserModel.objects.get(email=email)
    except UserModel.DoesNotExist:
        return Response({'error': 'Invalid credentials'}, status=401)
    
    if user.check_password(password):
        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': UserSerializer(user).data
        })
    return Response({'error': 'Invalid credentials'}, status=401)


@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def profile(request):
    if request.method == 'GET':
        serializer = UserSerializer(request.user)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        user = request.user
        user.first_name = request.data.get('first_name', user.first_name)
        user.last_name = request.data.get('last_name', user.last_name)
        user.phone = request.data.get('phone', user.phone)
        user.bio = request.data.get('bio', user.bio)
        user.save()
        serializer = UserSerializer(user)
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
    user = request.user
    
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
        skills = [
            {"name": "CV", "percentage": user.cv_completion},
            {"name": "Lettre de motivation", "percentage": user.lettre_motivation},
        ]
    
    return Response(skills)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_universites(request):
    universites = User.objects.filter(user_type='universite')
    
    data = []
    for uni in universites:
        data.append({
            'id': uni.id,
            'nom': getattr(uni, 'nom_etablissement', None) or uni.username,
            'ville': getattr(uni, 'ville', '') or '',
            'type': 'universite',
            'site_web': getattr(uni, 'site_web', ''),
            'nombre_etudiants': getattr(uni, 'nombre_etudiants', '5 000+'),
            'filieres': getattr(uni, 'filieres_proposees', ''),
            'description': getattr(uni, 'description_etablissement', ''),
            'logo': getattr(uni, 'logo', None),
        })
    
    return Response(data)


# ========== ENDPOINTS POUR L'UNIVERSITÉ ==========

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def universite_stats(request):
    from offres.models import Offre
    from evenements.models import Evenement
    from inscriptions.models import Inscription
    from candidatures.models import Candidature
    
    user = request.user
    
    if user.user_type != 'universite':
        return Response({'error': 'Accès non autorisé'}, status=403)
    
    stats = {
        'offres': Offre.objects.filter(entreprise=user, actif=True).count(),
        'evenements': Evenement.objects.filter(date__gte=datetime.now()).count(),
        'inscriptions': Inscription.objects.filter(event__createur=user).count(),
        'candidatures': Candidature.objects.filter(offre__entreprise=user).count(),
        'vues': 1240,
    }
    return Response(stats)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def universite_activity(request):
    from candidatures.models import Candidature
    from inscriptions.models import Inscription
    
    user = request.user
    
    if user.user_type != 'universite':
        return Response({'error': 'Accès non autorisé'}, status=403)
    
    activities = []
    
    candidatures = Candidature.objects.filter(offre__entreprise=user).order_by('-date_candidature')[:5]
    for c in candidatures:
        activities.append({
            'text': f"Nouvelle candidature pour {c.offre.titre}",
            'time': c.date_candidature.strftime("%H:%M"),
            'color': '#9B59E6'
        })
    
    return Response(activities[:10])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def universite_popular_jobs(request):
    from offres.models import Offre
    from candidatures.models import Candidature
    
    user = request.user
    
    if user.user_type != 'universite':
        return Response({'error': 'Accès non autorisé'}, status=403)
    
    offres = Offre.objects.filter(entreprise=user).order_by('-id')[:5]
    data = []
    for offre in offres:
        data.append({
            'id': offre.id,
            'title': offre.titre,
            'vues': 0,
            'candidatures': Candidature.objects.filter(offre=offre).count(),
        })
    
    return Response(data)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def universite_offres(request):
    from offres.models import Offre
    from offres.serializers import OffreSerializer
    
    user = request.user
    
    if user.user_type != 'universite':
        return Response({'error': 'Accès non autorisé'}, status=403)
    
    if request.method == 'GET':
        offres = Offre.objects.filter(entreprise=user).order_by('-date_publication')
        serializer = OffreSerializer(offres, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = OffreSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(entreprise=user)
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def universite_offre_detail(request, pk):
    from offres.models import Offre
    from offres.serializers import OffreSerializer
    
    user = request.user
    
    if user.user_type != 'universite':
        return Response({'error': 'Accès non autorisé'}, status=403)
    
    try:
        offre = Offre.objects.get(pk=pk, entreprise=user)
    except Offre.DoesNotExist:
        return Response({'error': 'Offre non trouvée'}, status=404)
    
    if request.method == 'GET':
        serializer = OffreSerializer(offre)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = OffreSerializer(offre, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
    
    elif request.method == 'DELETE':
        offre.delete()
        return Response({'message': 'Offre supprimée'}, status=204)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def universite_evenements(request):
    from evenements.models import Evenement
    from evenements.serializers import EvenementSerializer
    
    user = request.user
    
    if user.user_type != 'universite':
        return Response({'error': 'Accès non autorisé'}, status=403)
    
    if request.method == 'GET':
        evenements = Evenement.objects.all().order_by('-date')
        serializer = EvenementSerializer(evenements, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = EvenementSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def universite_evenement_detail(request, pk):
    from evenements.models import Evenement
    from evenements.serializers import EvenementSerializer
    
    user = request.user
    
    if user.user_type != 'universite':
        return Response({'error': 'Accès non autorisé'}, status=403)
    
    try:
        evenement = Evenement.objects.get(pk=pk)
    except Evenement.DoesNotExist:
        return Response({'error': 'Événement non trouvé'}, status=404)
    
    if request.method == 'GET':
        serializer = EvenementSerializer(evenement)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = EvenementSerializer(evenement, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
    
    elif request.method == 'DELETE':
        evenement.delete()
        return Response({'message': 'Événement supprimé'}, status=204)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def universite_inscriptions(request):
    from inscriptions.models import Inscription
    from inscriptions.serializers import InscriptionSerializer
    
    user = request.user
    
    if user.user_type != 'universite':
        return Response({'error': 'Accès non autorisé'}, status=403)
    
    inscriptions = Inscription.objects.all().order_by('-date_inscription')
    serializer = InscriptionSerializer(inscriptions, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def universite_candidatures(request):
    from candidatures.models import Candidature
    from candidatures.serializers import CandidatureSerializer
    
    user = request.user
    
    if user.user_type != 'universite':
        return Response({'error': 'Accès non autorisé'}, status=403)
    
    candidatures = Candidature.objects.filter(offre__entreprise=user).order_by('-date_candidature')
    serializer = CandidatureSerializer(candidatures, many=True)
    return Response(serializer.data)