// src/pages/diplome/OffreEmploiDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import {
  Briefcase, MapPin, Calendar, Clock, Send, Bookmark, Share2,
  CheckCircle, TrendingUp, Home, Heart, Activity, Shield,
  ArrowLeft, Building, DollarSign, FileText, Users, Award,
  ChevronRight, ExternalLink, CalendarDays, AlertCircle
} from 'lucide-react';
import SidebarDiplome from '../../../components/Layout/SidebarDiplome';
import { useAuth } from "../../../context/AuthContext";
import API from "../../../services/api";
import { ThemeToggle } from "../../../components/UI/ThemeToggle";

// ─── Animations ───────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.02); }
`;

const slideUp = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

// ─── Layout ───────────────────────────────────────────────────
const Container = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.background};
  position: relative;
  overflow-x: hidden;

  &::before {
    content: '';
    position: fixed;
    top: -200px;
    right: -200px;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(155, 89, 230, 0.07) 0%, transparent 65%);
    pointer-events: none;
    z-index: 0;
  }
`;

const MainContent = styled.main`
  margin-left: 260px;
  position: relative;
  z-index: 1;
  min-height: 100vh;
`;

// ─── Top Bar ─────────────────────────────────────────────────
const TopBar = styled.div`
  position: sticky;
  top: 0;
  height: 72px;
  background: ${p => p.theme.background}d9;
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${p => p.theme.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  z-index: 40;
`;

const TopBarLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const BackButton = styled.button`
  background: none;
  border: none;
  color: ${p => p.theme.text.secondary};
  cursor: pointer;
  padding: 8px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  &:hover {
    background: ${p => p.theme.purple.light};
    color: ${p => p.theme.purple.secondary};
  }
`;

const PageTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: ${p => p.theme.purple.secondary};
`;

const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  padding: 8px;
  border-radius: 10px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &:hover {
    background: ${p => p.theme.purple.light};
    color: ${p => p.theme.purple.secondary};
  }
`;

const NotificationBadge = styled.span`
  position: absolute;
  top: 4px;
  right: 4px;
  width: 8px;
  height: 8px;
  background: ${p => p.theme.yellow.primary};
  border-radius: 50%;
  border: 2px solid ${p => p.theme.background};
`;

// ─── Hero Section ────────────────────────────────────────────
const HeroSection = styled.section`
  padding: 32px 32px 24px;
  background: linear-gradient(to bottom, ${p => p.theme.surface}50, transparent);
`;

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
`;

const CompanyLogo = styled.div`
  width: 96px;
  height: 96px;
  border-radius: 20px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`;

const HeroInfo = styled.div`
  flex: 1;
`;

const Badges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
`;

const Badge = styled.span`
  padding: 4px 12px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 600;
  background: ${p => p.$bg || p.theme.purple.primary}15;
  color: ${p => p.$color || p.theme.purple.secondary};
  border: 1px solid ${p => p.$color || p.theme.purple.primary}30;
`;

const JobTitle = styled.h1`
  font-size: 36px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 12px;
`;

const JobMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  color: ${p => p.theme.text.secondary};
  font-size: 14px;

  span {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const HeroActions = styled.div`
  display: flex;
  gap: 12px;
  flex-shrink: 0;
`;

const ActionButton = styled.button`
  padding: 10px;
  border-radius: 12px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.surface};
  color: ${p => p.theme.text.secondary};
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: ${p => p.theme.purple.primary};
    background: ${p => p.theme.purple.light};
    color: ${p => p.theme.purple.secondary};
  }
`;

// ─── Content Grid ────────────────────────────────────────────
const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  padding: 32px;

  @media (min-width: 1024px) {
    grid-template-columns: 2fr 1fr;
  }
`;

// ─── Left Column Cards ───────────────────────────────────────
const InfoCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 28px;
  margin-bottom: 24px;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${p => p.theme.purple.primary}30;
  }
`;

const CardTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${p => p.theme.purple.secondary};
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Description = styled.p`
  font-size: 15px;
  color: ${p => p.theme.text.secondary};
  line-height: 1.6;
  margin-bottom: 24px;
`;

const MissionsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
`;

const MissionItem = styled.li`
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  font-size: 14px;
  color: ${p => p.theme.text.secondary};

  svg {
    color: ${p => p.theme.yellow.primary};
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
`;

const SkillTag = styled.span`
  background: ${p => p.theme.surfaceHover};
  border: 1px solid ${p => p.theme.border};
  border-radius: 40px;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 500;
  color: ${p => p.theme.text.primary};
`;

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const BenefitCard = styled.div`
  background: ${p => p.theme.surfaceHover};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 16px;
  text-align: center;

  svg {
    width: 28px;
    height: 28px;
    color: ${p => p.theme.purple.secondary};
    margin-bottom: 8px;
  }

  .label {
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 4px;
  }

  .value {
    font-size: 13px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
  }
`;

// ─── Right Column ────────────────────────────────────────────
const CompanyCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 24px;
  position: sticky;
  top: 100px;
`;

const CompanyHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
`;

const SmallLogo = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`;

const CompanyInfo = styled.div`
  h4 {
    font-size: 18px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
  }
  p {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
`;

const CompanyDetails = styled.div`
  margin: 20px 0;
  padding: 16px 0;
  border-top: 1px solid ${p => p.theme.border};
  border-bottom: 1px solid ${p => p.theme.border};
`;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 10px 0;

  span:first-child {
    color: ${p => p.theme.text.secondary};
    font-size: 13px;
  }
  span:last-child {
    color: ${p => p.theme.text.primary};
    font-weight: 500;
    font-size: 13px;
  }
`;

const MapContainer = styled.div`
  border-radius: 16px;
  overflow: hidden;
  height: 160px;
  background: ${p => p.theme.surfaceHover};
  position: relative;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(0.5);
    transition: all 0.3s;
  }

  &:hover img {
    filter: grayscale(0);
  }

  .pin {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const PinIcon = styled.div`
  background: ${p => p.theme.yellow.primary};
  border-radius: 50%;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${pulse} 1.5s infinite;

  svg {
    color: ${p => p.theme.text.dark || '#1a1a2e'};
  }
`;

const ApplyCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  text-align: center;
  background: ${p => p.theme.purple.primary}08;
`;

const ApplyTitle = styled.h4`
  font-size: 16px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 8px;
`;

const ApplyText = styled.p`
  font-size: 12px;
  color: ${p => p.theme.text.secondary};
  margin-bottom: 20px;
`;

const PrimaryButton = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #FBB724, #F9D423);
  color: ${p => p.theme.text.dark || '#1a1a2e'};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 15px rgba(251, 183, 36, 0.3);
  }
`;

// ─── Similar Offers Section ──────────────────────────────────
const SimilarSection = styled.section`
  padding: 0 32px 48px;
`;

const SimilarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;

  h2 {
    font-size: 28px;
    font-weight: 700;
    color: ${p => p.theme.purple.secondary};
  }

  button {
    display: flex;
    align-items: center;
    gap: 4px;
    background: none;
    border: none;
    color: ${p => p.theme.purple.secondary};
    font-size: 13px;
    cursor: pointer;
  }
`;

const SimilarGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const SimilarCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${p => p.theme.purple.primary}40;
  }
`;

const SimilarCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

const SimilarLogo = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`;

const SimilarBadge = styled.span`
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 10px;
  font-weight: 600;
  background: ${p => p.theme.surfaceHover};
  color: ${p => p.theme.text.secondary};
`;

const SimilarTitle = styled.h4`
  font-size: 15px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;

  ${SimilarCard}:hover & {
    color: ${p => p.theme.purple.secondary};
  }
`;

const SimilarCompany = styled.p`
  font-size: 12px;
  color: ${p => p.theme.text.secondary};
  margin-bottom: 12px;
`;

const SimilarSalary = styled.p`
  font-size: 13px;
  font-weight: 700;
  color: ${p => p.theme.yellow.primary};
`;

// ─── Sticky Bottom Bar ───────────────────────────────────────
const StickyBar = styled.div`
  position: fixed;
  bottom: 0;
  left: 260px;
  right: 0;
  background: ${p => p.theme.surface}dd;
  backdrop-filter: blur(20px);
  border-top: 1px solid ${p => p.theme.border};
  padding: 16px 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transform: translateY(100%);
  transition: transform 0.3s ease;
  z-index: 90;

  &.visible {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    left: 0;
    flex-direction: column;
    gap: 12px;
  }
`;

const StickyInfo = styled.div`
  .label {
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
  }
  .date {
    font-size: 14px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
  }
`;

const StickyButtons = styled.div`
  display: flex;
  gap: 16px;
`;

const StickySaveButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  border-radius: 10px;
  border: 1px solid ${p => p.theme.border};
  background: transparent;
  color: ${p => p.theme.text.secondary};
  font-size: 13px;
  cursor: pointer;

  &:hover {
    border-color: ${p => p.theme.purple.primary};
    color: ${p => p.theme.purple.secondary};
  }
`;

const StickyApplyButton = styled(PrimaryButton)`
  width: auto;
  padding: 8px 28px;
  font-size: 13px;
`;

// ─── Toast ───────────────────────────────────────────────────
const Toast = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #10B981;
  color: white;
  padding: 12px 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 1100;
  animation: ${fadeUp} 0.3s ease;
`;

// ─── Loading State ───────────────────────────────────────────
const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;

  .spinner {
    width: 50px;
    height: 50px;
    border: 3px solid ${p => p.theme.border};
    border-top-color: ${p => p.theme.purple.primary};
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

// ─── Main Component ───────────────────────────────────────────
function OffreEmploiDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [offer, setOffer] = useState(null);
  const [similarOffers, setSimilarOffers] = useState([]);
  const [saved, setSaved] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [applying, setApplying] = useState(false);

  const user = {
    name: authUser?.first_name + ' ' + authUser?.last_name || 'Ahmed El Mansouri',
    role: 'Diplômé • Recherche CDI/CDD',
    avatar: authUser?.avatar || 'AE'
  };

  const navItems = [
    { path: '/dashboard/diplome', icon: Briefcase, label: 'Tableau de bord' },
    { path: '/dashboard/diplome/offres', icon: Briefcase, label: 'Offres d\'emploi' },
    { path: '/dashboard/diplome/evenements', icon: Calendar, label: 'Événements' },
    { path: '/dashboard/diplome/candidatures', icon: FileText, label: 'Mes candidatures' },
    { path: '/dashboard/diplome/profil', icon: User, label: 'Profil' },
  ];

  useEffect(() => {
    fetchOfferDetail();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [id]);

  const handleScroll = () => {
    setShowStickyBar(window.scrollY > 400);
  };

  const fetchOfferDetail = async () => {
    try {
      setLoading(true);
      // Simulation API - à remplacer par ton appel réel
      setTimeout(() => {
        const mockOffer = {
          id: parseInt(id),
          title: 'Consultant Cloud Junior',
          company: 'Oracle Maroc',
          logo: 'https://placehold.co/200x200/FFFFFF/9B59E6?text=Oracle',
          location: 'Casablanca, Maroc',
          salary: '35k - 45k MAD / an',
          contract: 'CDI',
          type: 'Temps plein',
          deadline: '2024-11-15',
          postedAt: '2024-01-10',
          description: `Rejoignez notre équipe d'élite en tant que Consultant Cloud Junior. Dans ce rôle stimulant pour nouveaux diplômés, vous aiderez nos clients à transformer leur infrastructure numérique. Vous travaillerez aux côtés d'architectes expérimentés pour concevoir, déployer et optimiser des solutions cloud de pointe qui redéfinissent les standards du marché marocain.`,
          missions: [
            'Assister à la conception d\'architectures cloud hybrides pour des clients grands comptes.',
            'Automatiser le déploiement des ressources via des outils Infrastructure as Code (Terraform, Ansible).',
            'Participer à la migration de données critiques vers des environnements sécurisés.',
            'Assurer une veille technologique constante sur les services AWS, Azure et GCP.'
          ],
          skills: ['Cloud Computing', 'DevOps', 'Terraform', 'Python', 'Français Bilingue', 'Anglais Technique'],
          benefits: [
            { icon: 'home', label: 'Télétravail', value: 'Hybride' },
            { icon: 'health', label: 'Assurance', value: 'Premium' },
            { icon: 'sport', label: 'Sport', value: 'Abonnement' },
            { icon: 'bonus', label: 'Performance', value: 'Bonus' }
          ],
          companyInfo: {
            name: 'Oracle Maroc',
            industry: 'Technologie & Logiciels',
            size: '10,000+ Employés',
            founded: 1977,
            website: 'oracle.com/ma',
            description: 'Leader mondial des solutions cloud et de bases de données.'
          }
        };
        setOffer(mockOffer);

        // Offres similaires
        setSimilarOffers([
          { id: 2, title: 'Ingénieur Systèmes Junior', company: 'IBM', logo: 'https://placehold.co/200x200/FFFFFF/9B59E6?text=IBM', salary: 'À partir de 12k MAD', contract: 'CDI' },
          { id: 3, title: 'Développeur Fullstack', company: 'Microsoft', logo: 'https://placehold.co/200x200/FFFFFF/9B59E6?text=MS', salary: 'À partir de 15k MAD', contract: 'CDI' },
          { id: 4, title: 'Analyste Cybersécurité', company: 'Capgemini', logo: 'https://placehold.co/200x200/FFFFFF/9B59E6?text=CG', salary: 'À partir de 10k MAD', contract: 'Diplômé' }
        ]);
        setLoading(false);
      }, 800);
    } catch (error) {
      console.error('Erreur chargement offre:', error);
      setLoading(false);
    }
  };

  const handleApply = async () => {
    setApplying(true);
    setTimeout(() => {
      setApplying(false);
      setToastMessage(`Candidature envoyée pour "${offer?.title}"`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };

  const handleSave = () => {
    setSaved(!saved);
    setToastMessage(saved ? 'Offre retirée des favoris' : 'Offre sauvegardée');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setToastMessage('Lien copié dans le presse-papier');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const getBenefitIcon = (iconName) => {
    switch(iconName) {
      case 'home': return <Home size={24} />;
      case 'health': return <Activity size={24} />;
      case 'sport': return <TrendingUp size={24} />;
      default: return <Award size={24} />;
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  if (loading) {
    return (
      <Container>
        <SidebarDiplome user={user} navItems={navItems} />
        <MainContent>
          <TopBar>
            <TopBarLeft>
              <BackButton onClick={() => navigate(-1)}>
                <ArrowLeft size={20} />
              </BackButton>
              <PageTitle>Détails de l'offre</PageTitle>
            </TopBarLeft>
            <TopBarActions>
              <IconButton><Share2 size={20} /></IconButton>
              <IconButton><Bell size={20} /></IconButton>
              <ThemeToggle />
            </TopBarActions>
          </TopBar>
          <LoadingContainer>
            <div className="spinner" />
            <p>Chargement des détails...</p>
          </LoadingContainer>
        </MainContent>
      </Container>
    );
  }

  if (!offer) return null;

  return (
    <Container>
      <SidebarDiplome user={user} navItems={navItems} />
      <MainContent>
        {/* Top Bar */}
        <TopBar>
          <TopBarLeft>
            <BackButton onClick={() => navigate('/dashboard/diplome/offres')}>
              <ArrowLeft size={20} />
            </BackButton>
            <PageTitle>Détails de l'offre</PageTitle>
          </TopBarLeft>
          <TopBarActions>
            <IconButton onClick={handleShare}>
              <Share2 size={20} />
            </IconButton>
            <IconButton>
              <Bell size={20} />
              <NotificationBadge />
            </IconButton>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        {/* Hero Section */}
        <HeroSection>
          <HeroContent>
            <CompanyLogo>
              <img src={offer.logo} alt={offer.company} />
            </CompanyLogo>
            <HeroInfo>
              <Badges>
                <Badge $bg="rgba(155,89,230,0.1)" $color="#9B59E6">DIPLÔMÉ</Badge>
                <Badge $bg="rgba(155,89,230,0.1)" $color="#9B59E6">TEMPS PLEIN</Badge>
              </Badges>
              <JobTitle>{offer.title}</JobTitle>
              <JobMeta>
                <span><MapPin size={16} /> {offer.location}</span>
                <span><DollarSign size={16} /> {offer.salary}</span>
                <span><AlertCircle size={16} /> Expire le {formatDate(offer.deadline)}</span>
              </JobMeta>
            </HeroInfo>
            <HeroActions>
              <ActionButton onClick={handleSave}>
                {saved ? <Heart size={20} fill="#FBB724" color="#FBB724" /> : <Bookmark size={20} />}
              </ActionButton>
            </HeroActions>
          </HeroContent>
        </HeroSection>

        {/* Content Grid */}
        <ContentGrid>
          {/* Left Column */}
          <div>
            {/* Description */}
            <InfoCard>
              <CardTitle><Briefcase size={22} /> À propos du rôle</CardTitle>
              <Description>{offer.description}</Description>
              <CardTitle><CheckCircle size={22} /> Missions</CardTitle>
              <MissionsList>
                {offer.missions?.map((mission, idx) => (
                  <MissionItem key={idx}>
                    <CheckCircle size={18} />
                    {mission}
                  </MissionItem>
                ))}
              </MissionsList>
              <CardTitle><Users size={22} /> Profil recherché</CardTitle>
              <SkillsContainer>
                {offer.skills?.map((skill, idx) => (
                  <SkillTag key={idx}>{skill}</SkillTag>
                ))}
              </SkillsContainer>
            </InfoCard>

            {/* Benefits */}
            <InfoCard>
              <CardTitle><Award size={22} /> Conditions &amp; Avantages</CardTitle>
              <BenefitsGrid>
                {offer.benefits?.map((benefit, idx) => (
                  <BenefitCard key={idx}>
                    {getBenefitIcon(benefit.icon)}
                    <div className="label">{benefit.label}</div>
                    <div className="value">{benefit.value}</div>
                  </BenefitCard>
                ))}
              </BenefitsGrid>
            </InfoCard>
          </div>

          {/* Right Column */}
          <div>
            {/* Company Card */}
            <CompanyCard>
              <CompanyHeader>
                <SmallLogo>
                  <img src={offer.logo} alt={offer.company} />
                </SmallLogo>
                <CompanyInfo>
                  <h4>{offer.companyInfo?.name}</h4>
                  <p>{offer.companyInfo?.industry}</p>
                </CompanyInfo>
              </CompanyHeader>
              <CompanyDescription>
                {offer.companyInfo?.description}
              </CompanyDescription>
              <CompanyDetails>
                <DetailRow>
                  <span>Taille</span>
                  <span>{offer.companyInfo?.size}</span>
                </DetailRow>
                <DetailRow>
                  <span>Site Web</span>
                  <span style={{ color: '#FBB724' }}>{offer.companyInfo?.website}</span>
                </DetailRow>
                <DetailRow>
                  <span>Fondation</span>
                  <span>{offer.companyInfo?.founded}</span>
                </DetailRow>
              </CompanyDetails>
              <MapContainer>
                <img src="https://placehold.co/600x200/1a1a2e/9B59E6?text=Map+Location" alt="Map" />
                <div className="pin">
                  <PinIcon>
                    <MapPin size={20} />
                  </PinIcon>
                </div>
              </MapContainer>
            </CompanyCard>

            {/* Apply Card */}
            <ApplyCard>
              <ApplyTitle>Prêt pour le décollage ?</ApplyTitle>
              <ApplyText>
                Plus de 120 candidats ont déjà postulé à cette offre d'élite.
              </ApplyText>
              <PrimaryButton onClick={handleApply} disabled={applying}>
                {applying ? 'Envoi en cours...' : 'Postuler maintenant'}
              </PrimaryButton>
            </ApplyCard>
          </div>
        </ContentGrid>

        {/* Similar Offers */}
        <SimilarSection>
          <SimilarHeader>
            <h2>Offres similaires</h2>
            <button onClick={() => navigate('/dashboard/diplome/offres')}>
              Voir tout <ChevronRight size={16} />
            </button>
          </SimilarHeader>
          <SimilarGrid>
            {similarOffers.map((similar) => (
              <SimilarCard key={similar.id} onClick={() => navigate(`/dashboard/diplome/offres/${similar.id}`)}>
                <SimilarCardHeader>
                  <SimilarLogo>
                    <img src={similar.logo} alt={similar.company} />
                  </SimilarLogo>
                  <SimilarBadge>{similar.contract}</SimilarBadge>
                </SimilarCardHeader>
                <SimilarTitle>{similar.title}</SimilarTitle>
                <SimilarCompany>{similar.company}</SimilarCompany>
                <SimilarSalary>{similar.salary}</SimilarSalary>
              </SimilarCard>
            ))}
          </SimilarGrid>
        </SimilarSection>
      </MainContent>

      {/* Sticky Bottom Bar */}
      <StickyBar className={showStickyBar ? 'visible' : ''}>
        <StickyInfo>
          <div className="label">Poste ouvert jusqu'au</div>
          <div className="date">{formatDate(offer.deadline)}</div>
        </StickyInfo>
        <StickyButtons>
          <StickySaveButton onClick={handleSave}>
            <Heart size={16} />
            Enregistrer
          </StickySaveButton>
          <StickyApplyButton onClick={handleApply}>
            Postuler maintenant
          </StickyApplyButton>
        </StickyButtons>
      </StickyBar>

      {/* Toast */}
      {showToast && (
        <Toast>
          <CheckCircle size={18} />
          {toastMessage}
        </Toast>
      )}
    </Container>
  );
}

export default OffreEmploiDetail;