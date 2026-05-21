import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  ArrowLeft, ArrowRight, Check, GraduationCap, Briefcase, Star, Sparkles, 
  Users, Target, Zap, Heart, Code, Globe, Rocket, Palette, Gamepad, 
  BookOpen, Monitor, TrendingUp, Award, Building2, Landmark, Mail, Phone, MapPin,
  Calendar, Clock as ClockIcon, Coffee, Compass
} from 'lucide-react';
import API from '../../services/api';
import { useTheme } from '../../context/ThemeContext';

// ─── Animations ───────────────────────────────────────────────
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const fadeSlide = keyframes`
  from { opacity: 0; transform: translateX(20px); }
  to   { opacity: 1; transform: translateX(0); }
`;
const StyledInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 11px;
  color: #fff;
  font-size: 14px;
  outline: none;
  transition: all 0.2s;

  &::placeholder { color: rgba(255,255,255,0.2); }
  &:focus {
    border-color: rgba(251,183,36,0.4);
    background: rgba(255,255,255,0.06);
    box-shadow: 0 0 0 3px rgba(251,183,36,0.06);
  }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(-2deg); }
  50%       { transform: translateY(-10px) rotate(-2deg); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

// ─── Layout ───────────────────────────────────────────────────
const Page = styled.div`
  min-height: 100vh;
  display: flex;
  background: ${p => p.theme?.background || '#0A0A0F'};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -100px; left: -100px;
    width: 400px; height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(251,183,36,0.07) 0%, transparent 65%);
    pointer-events: none;
  }
`;

// ─── LEFT PANEL ───────────────────────────────────────────────
const LeftPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -100px; left: -100px;
    width: 400px; height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(251,183,36,0.07) 0%, transparent 65%);
    pointer-events: none;
  }
`;

const LeftInner = styled.div`
  max-width: 380px;
  width: 100%;
  z-index: 1;
  animation: ${fadeIn} 0.5s ease both;
`;

const LogoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
`;

const LogoIcon = styled.div`
  width: 48px; height: 48px;
  background: rgba(251,183,36,0.1);
  border: 1.5px solid rgba(251,183,36,0.25);
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  animation: ${float} 4s ease-in-out infinite;
`;

const LogoText = styled.span`
  font-size: 26px;
  font-weight: 800;
  color: #FBB724;
  letter-spacing: -0.8px;
`;

const LeftTitle = styled.h2`
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.5px;
  margin-bottom: 12px;
  line-height: 1.3;

  span {
    background: linear-gradient(90deg, #FBB724, #F59E0B);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const LeftDesc = styled.p`
  font-size: 14px;
  color: rgba(255,255,255,0.4);
  line-height: 1.7;
  margin-bottom: 36px;
`;

// ─── Step Timeline ────────────────────────────────────────────
const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

const TimelineStep = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  position: relative;
`;

const TimelineLine = styled.div`
  position: absolute;
  left: 15px;
  top: 32px;
  width: 2px;
  height: calc(100% - 4px);
  background: ${p => p.$done ? 'rgba(155,89,230,0.4)' : 'rgba(255,255,255,0.06)'};
`;

const TimelineCircle = styled.div`
  width: 32px; height: 32px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700;
  transition: all 0.3s;
  background: ${p =>
    p.$done ? '#9B59E6' :
    p.$active ? 'rgba(251,183,36,0.15)' :
    'rgba(255,255,255,0.05)'};
  border: 1.5px solid ${p =>
    p.$done ? '#9B59E6' :
    p.$active ? '#FBB724' :
    'rgba(255,255,255,0.1)'};
  color: ${p =>
    p.$done ? '#fff' :
    p.$active ? '#FBB724' :
    'rgba(255,255,255,0.3)'};
  margin-bottom: 28px;
`;

const TimelineContent = styled.div`
  padding-top: 5px;
  margin-bottom: 28px;
`;

const TimelineLabel = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${p => p.$active ? '#fff' : 'rgba(255,255,255,0.35)'};
  transition: color 0.3s;
`;

const TimelineSub = styled.div`
  font-size: 12px;
  color: rgba(255,255,255,0.25);
  margin-top: 2px;
`;

// ─── RIGHT PANEL ──────────────────────────────────────────────
const RightPanel = styled.div`
  width: 520px;
  flex-shrink: 0;
  background: ${p => p.theme?.surface || '#111118'};
  border-left: 1px solid rgba(255,255,255,0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 40px;
  overflow-y: auto;
`;

const FormBox = styled.div`
  width: 100%;
  max-width: 400px;
`;

// ─── Progress bar ─────────────────────────────────────────────
const ProgressWrap = styled.div`
  margin-bottom: 28px;
`;

const ProgressLabels = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const ProgLabel = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: ${p => p.$active ? '#FBB724' : 'rgba(255,255,255,0.25)'};
  transition: color 0.3s;
`;

const ProgressBar = styled.div`
  height: 3px;
  background: rgba(255,255,255,0.07);
  border-radius: 99px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, #FBB724, #9B59E6);
  width: ${p => p.$pct}%;
  transition: width 0.4s ease;
`;

// ─── Step Content ─────────────────────────────────────────────
const StepContent = styled.div`
  animation: ${fadeSlide} 0.3s ease both;
`;

const StepTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.3px;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const StepDesc = styled.p`
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  margin-bottom: 22px;
  line-height: 1.5;
`;

const StyledSelect = styled.select`
  width: 100%;
  padding: 12px 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 11px;
  color: #fff;
  font-size: 14px;
  outline: none;
  cursor: pointer;
  transition: all 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.3)' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;

  option { background: #1a1a2e; }

  &:focus {
    border-color: rgba(251,183,36,0.35);
    background-color: rgba(255,255,255,0.06);
    box-shadow: 0 0 0 3px rgba(251,183,36,0.06);
  }
`;

// ─── Input pour Recruteur ─────────────────────────────────────
const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
`;

const FullWidth = styled.div`
  grid-column: span 2;
`;

const StyledTextArea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 11px;
  color: #fff;
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
  resize: vertical;
  min-height: 100px;

  &:focus {
    border-color: rgba(251,183,36,0.35);
    background-color: rgba(255,255,255,0.06);
    box-shadow: 0 0 0 3px rgba(251,183,36,0.06);
  }
`;

// ─── Interest Pills ───────────────────────────────────────────
const InterestsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
`;

const InterestPill = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 99px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: 1.5px solid ${p => p.$active ? 'rgba(251,183,36,0.5)' : 'rgba(255,255,255,0.08)'};
  background: ${p => p.$active ? 'rgba(251,183,36,0.1)' : 'rgba(255,255,255,0.02)'};
  color: ${p => p.$active ? '#FBB724' : 'rgba(255,255,255,0.45)'};

  &:hover {
    border-color: rgba(251,183,36,0.35);
    color: #FBB724;
    background: rgba(251,183,36,0.07);
  }
`;

// ─── Actions ──────────────────────────────────────────────────
const Actions = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid rgba(255,255,255,0.06);
`;

const BackBtn = styled.button`
  display: flex; align-items: center; gap: 8px;
  padding: 11px 20px;
  border-radius: 11px;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.04);
  color: rgba(255,255,255,0.5);
  font-size: 14px; font-weight: 600;
  cursor: pointer; transition: all 0.2s;

  &:hover {
    background: rgba(255,255,255,0.08);
    border-color: rgba(255,255,255,0.2);
    color: #fff;
  }
`;

const NextBtn = styled.button`
  display: flex; align-items: center; gap: 8px;
  padding: 11px 24px;
  border-radius: 11px;
  border: none;
  background: linear-gradient(135deg, #FBB724, #F59E0B);
  color: #0A0A0F;
  font-size: 14px; font-weight: 700;
  cursor: pointer; transition: all 0.2s;
  box-shadow: 0 4px 16px rgba(251,183,36,0.2);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 24px rgba(251,183,36,0.35);
  }
`;

// ─── STEPS PAR TYPE DE CANDIDAT ───────────────────────────────

// Étapes pour ÉTUDIANT
const etudiantSteps = [
  { label: 'Situation', sub: 'Votre statut actuel', icon: Briefcase },
  { label: 'Études', sub: 'Niveau académique', icon: GraduationCap },
  { label: 'Expérience', sub: 'Années de travail', icon: Star },
  { label: 'Intérêts', sub: 'Domaines préférés', icon: Heart },
];

// Étapes pour STAGIAIRE
const stagiaireSteps = [
  { label: 'Type de stage', sub: 'Stage ouvrier / employé / fin d\'études', icon: Briefcase },
  { label: 'Durée', sub: 'Période souhaitée', icon: Calendar },
  { label: 'Domaine', sub: 'Secteur d\'activité', icon: Target },
  { label: 'Disponibilité', sub: 'Date de début', icon: ClockIcon },
];

// Étapes pour DIPLÔMÉ
const diplomeSteps = [
  { label: 'Dernier diplôme', sub: 'Niveau d\'études atteint', icon: GraduationCap },
  { label: 'Spécialité', sub: 'Filière / Domaine', icon: BookOpen },
  { label: 'Année d\'obtention', sub: 'Diplômé(e) depuis', icon: Calendar },
  { label: 'Mobilité', sub: 'Disponibilité géographique', icon: Compass },
];

// Recruteur steps
const recruteurSteps = [
  { label: 'Identité', sub: 'Informations établissement', icon: Building2 },
  { label: 'Contact', sub: 'Coordonnées', icon: Mail },
  { label: 'Description', sub: 'Présentation', icon: Globe },
  { label: 'Filières', sub: 'Domaines d\'activité', icon: BookOpen },
];

const interestsList = ['Management', 'Engineering', 'IT / Informatique', 'Marketing', 'Finance', 'Logistics', 'Commerce', 'Droit', 'Santé', 'Design', 'Éducation', 'Communication'];

function BrandMark({ size = 24, color = '#FBB724' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="8" cy="28" r="5" stroke={color} strokeWidth="2.5" />
      <circle cx="22" cy="28" r="5" stroke={color} strokeWidth="2.5" />
      <circle cx="9" cy="28" r="1.5" fill={color} />
      <circle cx="14" cy="28" r="1.5" fill={color} />
      <circle cx="19" cy="28" r="1.5" fill={color} />
      <path d="M22 28 Q28 20 34 10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M29 8 L35 10 L33 16" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RegisterProfil() {
  const location = useLocation();
  const navigate = useNavigate();
  const userData = location.state?.userData || {};
  const apiData = location.state?.apiData || {};
  const userType = location.state?.userType || userData.role || apiData?.user?.user_type;
  const isRecruteur = ['universite', 'entreprise', 'association'].includes(userType);
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Déterminer les steps selon le type
  const getSteps = () => {
    if (isRecruteur) return recruteurSteps;
    if (userType === 'stagiaire') return stagiaireSteps;
    if (userType === 'diplome') return diplomeSteps;
    return etudiantSteps; // Par défaut pour étudiant
  };
  
  const steps = getSteps();
  
  // Données pour ÉTUDIANT
  const [etudiantData, setEtudiantData] = useState({ 
    situation: '', 
    niveauEtudes: '', 
    experience: '', 
    interests: [] 
  });
  
  // Données pour STAGIAIRE
  const [stagiaireData, setStagiaireData] = useState({
    typeStage: '',
    duree: '',
    domaine: '',
    disponibilite: ''
  });
  
  // Données pour DIPLÔMÉ
  const [diplomeData, setDiplomeData] = useState({
    dernierDiplome: '',
    specialite: '',
    anneeObtention: '',
    mobilite: ''
  });
  
  // Données pour RECRUTEUR
  const [recruteurData, setRecruteurData] = useState({
    nomEtablissement: userData.nom || '',
    emailContact: '',
    telephone: '',
    adresse: '',
    siteWeb: '',
    description: '',
    filieres: ''
  });

  const toggleInterest = (i) => setEtudiantData(p => ({
    ...p,
    interests: p.interests.includes(i) ? p.interests.filter(x => x !== i) : [...p.interests, i],
  }));

  const handleNext = async () => {
    if (step < steps.length) {
      setStep(s => s + 1);
    } else {
      setLoading(true);
      try {
        if (isRecruteur) {
          await API.put('/users/update-profile/', {
            nom_etablissement: recruteurData.nomEtablissement,
            email: recruteurData.emailContact,
            phone: recruteurData.telephone,
            adresse: recruteurData.adresse,
            site_web: recruteurData.siteWeb,
            description_etablissement: recruteurData.description,
            filieres_proposees: recruteurData.filieres
          });
          
          if (userType === 'universite') navigate('/dashboard/universite');
          else if (userType === 'entreprise') navigate('/dashboard/entreprise');
          else navigate('/dashboard/association');
        } 
        else if (userType === 'stagiaire') {
          await API.put('/users/update-profile/', {
            situation: stagiaireData.typeStage,
            experience: stagiaireData.duree,
            filiere: stagiaireData.domaine,
            disponibilites: stagiaireData.disponibilite
          });
          navigate('/dashboard/stagiaire');
        }
        else if (userType === 'diplome') {
          await API.put('/users/update-profile/', {
            niveau_etudes: diplomeData.dernierDiplome,
            filiere: diplomeData.specialite,
            annee_creation: diplomeData.anneeObtention,
            ville: diplomeData.mobilite
          });
          navigate('/dashboard/diplome');
        }
        else {
          await API.put('/users/update-profile/', {
            situation: etudiantData.situation,
            niveau_etudes: etudiantData.niveauEtudes,
            experience: etudiantData.experience,
            interets: etudiantData.interests.join(',')
          });
          navigate('/dashboard/etudiant');
        }
      } catch (error) {
        console.error('Erreur sauvegarde profil:', error);
        alert('Erreur lors de la sauvegarde du profil');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBack = () => { 
    if (step > 1) setStep(s => s - 1); 
    else navigate('/register'); 
  };

  const progress = (step / steps.length) * 100;

  // Rendu des champs selon le type et l'étape
  const renderStepContent = () => {
    // ÉTUDIANT
    if (!isRecruteur && userType === 'etudiant') {
      if (step === 1) {
        return (
          <StepContent key="1">
            <StepTitle><Briefcase size={18} /> Quelle est votre situation ?</StepTitle>
            <StepDesc>Sélectionnez votre statut actuel pour personnaliser votre expérience.</StepDesc>
            <StyledSelect value={etudiantData.situation} onChange={e => setEtudiantData({ ...etudiantData, situation: e.target.value })}>
              <option value="">Sélectionnez votre situation</option>
              <option value="student">Étudiant (lycée / université)</option>
              <option value="bachelor">Bachelier récent</option>
              <option value="intern">Stagiaire (stage obligatoire)</option>
              <option value="graduate">Diplômé</option>
              <option value="longTerm">Sans emploi depuis +6 mois</option>
            </StyledSelect>
          </StepContent>
        );
      }
      if (step === 2) {
        return (
          <StepContent key="2">
            <StepTitle><GraduationCap size={18} /> Niveau d'études</StepTitle>
            <StepDesc>Votre niveau académique nous aide à filtrer les offres adaptées.</StepDesc>
            <StyledSelect value={etudiantData.niveauEtudes} onChange={e => setEtudiantData({ ...etudiantData, niveauEtudes: e.target.value })}>
              <option value="">Sélectionnez votre niveau</option>
              <option value="highschool">Lycée</option>
              <option value="baccalaureate">Baccalauréat</option>
              <option value="bac2">Bac+2 (DEUG, DUT, BTS)</option>
              <option value="bac3">Bac+3 (Licence)</option>
              <option value="bac5">Bac+5 (Master, Ingénieur)</option>
              <option value="bac8">Bac+8 (Doctorat)</option>
            </StyledSelect>
          </StepContent>
        );
      }
      if (step === 3) {
        return (
          <StepContent key="3">
            <StepTitle><Star size={18} /> Expérience professionnelle</StepTitle>
            <StepDesc>Vos années d'expérience permettent d'affiner les recommandations.</StepDesc>
            <StyledSelect value={etudiantData.experience} onChange={e => setEtudiantData({ ...etudiantData, experience: e.target.value })}>
              <option value="">Sélectionnez votre expérience</option>
              <option value="0">0 an (aucune expérience)</option>
              <option value="less2">Moins de 2 ans</option>
              <option value="2-5">2 à 5 ans</option>
              <option value="5-10">5 à 10 ans</option>
              <option value="plus10">Plus de 10 ans</option>
            </StyledSelect>
          </StepContent>
        );
      }
      if (step === 4) {
        return (
          <StepContent key="4">
            <StepTitle><Heart size={18} /> Centres d'intérêt</StepTitle>
            <StepDesc>Choisissez les domaines qui vous passionnent (plusieurs choix possibles).</StepDesc>
            <InterestsGrid>
              {interestsList.map(interest => (
                <InterestPill
                  key={interest}
                  type="button"
                  $active={etudiantData.interests.includes(interest)}
                  onClick={() => toggleInterest(interest)}
                >
                  {etudiantData.interests.includes(interest) && <Check size={12} />}
                  {interest}
                </InterestPill>
              ))}
            </InterestsGrid>
          </StepContent>
        );
      }
    }

    // STAGIAIRE
    if (!isRecruteur && userType === 'stagiaire') {
      if (step === 1) {
        return (
          <StepContent key="stagiaire1">
            <StepTitle><Briefcase size={18} /> Type de stage recherché</StepTitle>
            <StepDesc>Quel type de stage correspond à votre cursus ?</StepDesc>
            <StyledSelect value={stagiaireData.typeStage} onChange={e => setStagiaireData({ ...stagiaireData, typeStage: e.target.value })}>
              <option value="">Sélectionnez le type de stage</option>
              <option value="ouvrier">Stage ouvrier</option>
              <option value="employe">Stage employé</option>
              <option value="findetudes">Stage de fin d'études</option>
              <option value="immersion">Stage d'immersion</option>
            </StyledSelect>
          </StepContent>
        );
      }
      if (step === 2) {
        return (
          <StepContent key="stagiaire2">
            <StepTitle><Calendar size={18} /> Durée du stage</StepTitle>
            <StepDesc>Quelle durée recherchez-vous ?</StepDesc>
            <StyledSelect value={stagiaireData.duree} onChange={e => setStagiaireData({ ...stagiaireData, duree: e.target.value })}>
              <option value="">Sélectionnez la durée</option>
              <option value="1-2">1 à 2 mois</option>
              <option value="3-4">3 à 4 mois</option>
              <option value="5-6">5 à 6 mois</option>
              <option value="6+">Plus de 6 mois</option>
            </StyledSelect>
          </StepContent>
        );
      }
      if (step === 3) {
        return (
          <StepContent key="stagiaire3">
            <StepTitle><Target size={18} /> Domaine souhaité</StepTitle>
            <StepDesc>Dans quel secteur d'activité souhaitez-vous faire votre stage ?</StepDesc>
            <StyledSelect value={stagiaireData.domaine} onChange={e => setStagiaireData({ ...stagiaireData, domaine: e.target.value })}>
              <option value="">Sélectionnez un domaine</option>
              <option value="informatique">Informatique / Tech</option>
              <option value="finance">Finance / Comptabilité</option>
              <option value="marketing">Marketing / Communication</option>
              <option value="rh">Ressources Humaines</option>
              <option value="commercial">Commercial / Vente</option>
              <option value="logistique">Logistique / Transport</option>
            </StyledSelect>
          </StepContent>
        );
      }
      if (step === 4) {
        return (
          <StepContent key="stagiaire4">
            <StepTitle><ClockIcon size={18} /> Disponibilité</StepTitle>
            <StepDesc>À partir de quand êtes-vous disponible ?</StepDesc>
            <StyledSelect value={stagiaireData.disponibilite} onChange={e => setStagiaireData({ ...stagiaireData, disponibilite: e.target.value })}>
              <option value="">Sélectionnez votre disponibilité</option>
              <option value="immediate">Immédiate</option>
              <option value="1mois">Dans 1 mois</option>
              <option value="2mois">Dans 2 mois</option>
              <option value="3mois">Dans 3 mois</option>
            </StyledSelect>
          </StepContent>
        );
      }
    }

    // DIPLÔMÉ
    if (!isRecruteur && userType === 'diplome') {
      if (step === 1) {
        return (
          <StepContent key="diplome1">
            <StepTitle><GraduationCap size={18} /> Dernier diplôme obtenu</StepTitle>
            <StepDesc>Quel est votre plus haut niveau d'études ?</StepDesc>
            <StyledSelect value={diplomeData.dernierDiplome} onChange={e => setDiplomeData({ ...diplomeData, dernierDiplome: e.target.value })}>
              <option value="">Sélectionnez votre diplôme</option>
              <option value="bac">Baccalauréat</option>
              <option value="bac2">Bac+2 (DEUG, DUT, BTS)</option>
              <option value="bac3">Bac+3 (Licence)</option>
              <option value="bac5">Bac+5 (Master, Ingénieur)</option>
              <option value="bac8">Bac+8 (Doctorat)</option>
            </StyledSelect>
          </StepContent>
        );
      }
      if (step === 2) {
        return (
          <StepContent key="diplome2">
            <StepTitle><BookOpen size={18} /> Spécialité / Filière</StepTitle>
            <StepDesc>Dans quel domaine vous êtes-vous spécialisé ?</StepDesc>
            <StyledSelect value={diplomeData.specialite} onChange={e => setDiplomeData({ ...diplomeData, specialite: e.target.value })}>
              <option value="">Sélectionnez votre spécialité</option>
              <option value="informatique">Informatique / Tech</option>
              <option value="finance">Finance / Comptabilité</option>
              <option value="marketing">Marketing / Communication</option>
              <option value="rh">Ressources Humaines</option>
              <option value="commercial">Commercial / Vente</option>
              <option value="logistique">Logistique / Transport</option>
              <option value="droit">Droit</option>
              <option value="sante">Santé</option>
            </StyledSelect>
          </StepContent>
        );
      }
      if (step === 3) {
        return (
          <StepContent key="diplome3">
            <StepTitle><Calendar size={18} /> Année d'obtention</StepTitle>
            <StepDesc>Quand avez-vous obtenu votre diplôme ?</StepDesc>
            <StyledSelect value={diplomeData.anneeObtention} onChange={e => setDiplomeData({ ...diplomeData, anneeObtention: e.target.value })}>
              <option value="">Sélectionnez l'année</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
              <option value="2019">2019 ou avant</option>
            </StyledSelect>
          </StepContent>
        );
      }
      if (step === 4) {
        return (
          <StepContent key="diplome4">
            <StepTitle><Compass size={18} /> Mobilité géographique</StepTitle>
            <StepDesc>Êtes-vous prêt à vous déplacer pour travailler ?</StepDesc>
            <StyledSelect value={diplomeData.mobilite} onChange={e => setDiplomeData({ ...diplomeData, mobilite: e.target.value })}>
              <option value="">Sélectionnez votre mobilité</option>
              <option value="local">Uniquement dans ma ville</option>
              <option value="regional">Dans ma région</option>
              <option value="national">Dans tout le Maroc</option>
              <option value="international">International</option>
            </StyledSelect>
          </StepContent>
        );
      }
    }

    // RECRUTEUR
    if (isRecruteur) {
      if (step === 1) {
        return (
          <StepContent key="rec1">
            <StepTitle><Building2 size={18} /> Identité de l'établissement</StepTitle>
            <StepDesc>Informations générales sur votre organisation.</StepDesc>
            <FormGrid>
              <div>
                <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 6, display: 'block' }}>Nom de l'établissement</label>
                <StyledInput 
                  placeholder="Université Hassan II, TechCorp, etc."
                  value={recruteurData.nomEtablissement}
                  onChange={(e) => setRecruteurData({...recruteurData, nomEtablissement: e.target.value})}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 6, display: 'block' }}>Site web</label>
                <StyledInput 
                  placeholder="https://www.example.com"
                  value={recruteurData.siteWeb}
                  onChange={(e) => setRecruteurData({...recruteurData, siteWeb: e.target.value})}
                />
              </div>
            </FormGrid>
          </StepContent>
        );
      }
      if (step === 2) {
        return (
          <StepContent key="rec2">
            <StepTitle><Mail size={18} /> Coordonnées de contact</StepTitle>
            <StepDesc>Comment les candidats peuvent vous joindre ?</StepDesc>
            <FormGrid>
              <div>
                <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 6, display: 'block' }}>Email de contact</label>
                <StyledInput 
                  type="email"
                  placeholder="contact@example.com"
                  value={recruteurData.emailContact}
                  onChange={(e) => setRecruteurData({...recruteurData, emailContact: e.target.value})}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 6, display: 'block' }}>Téléphone</label>
                <StyledInput 
                  type="tel"
                  placeholder="+212 5 22 33 44 55"
                  value={recruteurData.telephone}
                  onChange={(e) => setRecruteurData({...recruteurData, telephone: e.target.value})}
                />
              </div>
              <FullWidth>
                <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 6, display: 'block' }}>Adresse</label>
                <StyledInput 
                  placeholder="Adresse complète"
                  value={recruteurData.adresse}
                  onChange={(e) => setRecruteurData({...recruteurData, adresse: e.target.value})}
                />
              </FullWidth>
            </FormGrid>
          </StepContent>
        );
      }
      if (step === 3) {
        return (
          <StepContent key="rec3">
            <StepTitle><Globe size={18} /> Description de l'établissement</StepTitle>
            <StepDesc>Présentez votre organisation aux candidats.</StepDesc>
            <StyledTextArea 
              placeholder="Décrivez votre université, entreprise ou association..."
              value={recruteurData.description}
              onChange={(e) => setRecruteurData({...recruteurData, description: e.target.value})}
            />
          </StepContent>
        );
      }
      if (step === 4) {
        return (
          <StepContent key="rec4">
            <StepTitle><BookOpen size={18} /> Filières / Domaines d'activité</StepTitle>
            <StepDesc>Précisez vos domaines d'expertise (séparés par des virgules).</StepDesc>
            <StyledTextArea 
              placeholder="Informatique, Marketing, Finance, Génie Civil, etc."
              value={recruteurData.filieres}
              onChange={(e) => setRecruteurData({...recruteurData, filieres: e.target.value})}
            />
          </StepContent>
        );
      }
    }
    
    return null;
  };

  return (
    <Page>
      {/* ── LEFT ── */}
      <LeftPanel>
        <LeftInner>
          <LogoRow>
            <LogoIcon><BrandMark size={26} /></LogoIcon>
            <LogoText>INTERNect</LogoText>
          </LogoRow>

          <LeftTitle>
            Complétez votre <span>profil</span>
          </LeftTitle>
          <LeftDesc>
            {isRecruteur 
              ? "Ces informations permettront aux candidats de mieux connaître votre établissement."
              : userType === 'stagiaire'
                ? "Ces informations nous aideront à vous trouver le stage idéal."
                : userType === 'diplome'
                  ? "Ces informations nous permettront de vous proposer des emplois adaptés."
                  : "Ces informations nous aident à vous proposer des offres et événements parfaitement adaptés à votre parcours."}
          </LeftDesc>

          <Timeline>
            {steps.map((s, i) => {
              const num = i + 1;
              const isActive = step === num;
              const isDone = step > num;
              const isLast = i === steps.length - 1;
              return (
                <div key={s.label} style={{ position: 'relative' }}>
                  {!isLast && <TimelineLine $done={isDone} />}
                  <div style={{ display: 'flex', gap: 14 }}>
                    <TimelineCircle $active={isActive} $done={isDone}>
                      {isDone ? <Check size={14} /> : num}
                    </TimelineCircle>
                    <TimelineContent>
                      <TimelineLabel $active={isActive || isDone}>{s.label}</TimelineLabel>
                      <TimelineSub>{s.sub}</TimelineSub>
                    </TimelineContent>
                  </div>
                </div>
              );
            })}
          </Timeline>
        </LeftInner>
      </LeftPanel>

      {/* ── RIGHT ── */}
      <RightPanel>
        <FormBox>
          <ProgressWrap>
            <ProgressLabels>
              {steps.map((s, i) => (
                <ProgLabel key={s.label} $active={step >= i + 1}>{s.label}</ProgLabel>
              ))}
            </ProgressLabels>
            <ProgressBar><ProgressFill $pct={progress} /></ProgressBar>
          </ProgressWrap>

          {renderStepContent()}

          <Actions>
            <BackBtn type="button" onClick={handleBack}>
              <ArrowLeft size={15} />
              {step === 1 ? 'Retour' : 'Précédent'}
            </BackBtn>
            <NextBtn type="button" onClick={handleNext} disabled={loading}>
              {loading ? 'Enregistrement...' : (step === steps.length ? 'Terminer' : 'Suivant')}
              <ArrowRight size={15} />
            </NextBtn>
          </Actions>
        </FormBox>
      </RightPanel>
    </Page>
  );
}

export default RegisterProfil;