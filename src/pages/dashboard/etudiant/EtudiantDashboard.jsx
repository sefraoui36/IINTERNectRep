import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, TrendingUp, 
  Sparkles, Bell, Search, ArrowUpRight, MapPin, Clock, Users, 
  ChevronRight, Zap, Settings, GraduationCap
} from 'lucide-react';
import { Sidebar } from '../../../components/Layout/Sidebar.jsx';
import { GlassCard } from '../../../components/UI/Card.jsx';
import { Button } from '../../../components/UI/Button.jsx';
import { useAuth } from '../../../context/AuthContext';
import API from '../../../services/api';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';  // ← AJOUTÉ

// ─── Animations ───────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.5; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-6px); }
`;

// ─── Layout ───────────────────────────────────────────────────
const Container = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.background};
  position: relative;
  overflow: hidden;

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

  &::after {
    content: '';
    position: fixed;
    bottom: -150px;
    left: 100px;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(89, 168, 230, 0.05) 0%, transparent 65%);
    pointer-events: none;
    z-index: 0;
  }
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 28px 36px 48px;
  position: relative;
  z-index: 1;
`;

// ─── Top Bar ─────────────────────────────────────────────────
const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.4s ease both;
`;

const PageTitle = styled.div`
  h1 {
    font-size: 26px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    letter-spacing: -0.5px;
  }
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-top: 2px;
  }
`;

const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  border: 1px solid ${p => p.theme.border};
  border-radius: 10px;
  padding: 8px 14px;
  width: 220px;
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'};
    border-color: rgba(155, 89, 230, 0.3);
  }

  span {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }

  svg { color: ${p => p.theme.text.secondary}; }
`;

const NotifBtn = styled.button`
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.2s;

  &:hover {
    background: rgba(155, 89, 230, 0.12);
    border-color: rgba(155, 89, 230, 0.3);
    color: ${p => p.theme.text.primary};
  }

  &::after {
    content: '';
    position: absolute;
    top: 8px;
    right: 8px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #9B59E6;
    border: 2px solid ${p => p.theme.background};
  }
`;

// ─── Hero Welcome Card ────────────────────────────────────────
const HeroCard = styled.div`
  background: linear-gradient(135deg, rgba(155, 89, 230, 0.15) 0%, rgba(89, 130, 230, 0.08) 50%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(155, 89, 230, 0.2);
  border-radius: 20px;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  animation: ${fadeUp} 0.4s 0.1s ease both;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(155,89,230,0.5), transparent);
  }
`;

const HeroText = styled.div`
  h2 {
    font-size: 24px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    letter-spacing: -0.3px;
    margin-bottom: 6px;
  }
  p {
    font-size: 14px;
    color: ${p => p.theme.text.secondary};
    max-width: 340px;
    line-height: 1.6;
  }
`;

const HeroActions = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-shrink: 0;
`;

const PrimaryBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 20px rgba(155, 89, 230, 0.3);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 24px rgba(155, 89, 230, 0.45);
  }
`;

const SecondaryBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.09)'};
    border-color: rgba(255,255,255,0.18);
  }
`;

const ProfileCompletionBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  background: rgba(251, 191, 36, 0.08);
  border: 1px solid rgba(251, 191, 36, 0.2);
  border-radius: 10px;

  span {
    font-size: 13px;
    color: #FBB724;
    font-weight: 500;
  }

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #FBB724;
    animation: ${pulse} 2s infinite;
  }
`;

// ─── KPI Grid ─────────────────────────────────────────────────
const KPIGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 32px;
`;

const KPIItem = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  transition: all 0.25s;
  animation: ${fadeUp} 0.4s ${p => p.$delay || '0.2s'} ease both;
  position: relative;
  overflow: hidden;
  cursor: default;

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(155, 89, 230, 0.2);
    transform: translateY(-2px);
  }

  &::before {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 2px;
    background: ${p => p.$color || 'rgba(155,89,230,0.5)'};
    border-radius: 0 0 16px 16px;
    opacity: 0;
    transition: opacity 0.25s;
  }

  &:hover::before { opacity: 1; }
`;

const KPIIcon = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.12)'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
  color: ${p => p.$color || '#9B59E6'};
`;

const KPIValue = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  letter-spacing: -0.5px;
  line-height: 1;
  margin-bottom: 4px;
`;

const KPILabel = styled.div`
  font-size: 12px;
  color: ${p => p.theme.text.secondary};
  font-weight: 500;
`;

const KPITrend = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
  font-size: 11px;
  color: #34D399;
  font-weight: 500;
`;

// ─── Section ──────────────────────────────────────────────────
const Section = styled.section`
  margin-bottom: 36px;
  animation: ${fadeUp} 0.4s ${p => p.$delay || '0.3s'} ease both;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
`;

const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  letter-spacing: -0.3px;

  .icon-wrap {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: ${p => p.$iconBg || 'rgba(155,89,230,0.12)'};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${p => p.$iconColor || '#9B59E6'};
  }
`;

const SeeAllBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #9B59E6;
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.15s;

  &:hover {
    background: rgba(155,89,230,0.08);
  }
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
`;

// ─── Job Card ─────────────────────────────────────────────────
const JobCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  transition: all 0.25s;
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(155, 89, 230, 0.25);
    transform: translateY(-3px);
    box-shadow: 0 12px 32px rgba(0,0,0,0.25);
  }

  &:hover .apply-btn { opacity: 1; transform: translateY(0); }
`;

const JobHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 12px;
`;

const CompanyLogo = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.15)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: ${p => p.$color || '#9B59E6'};
  letter-spacing: -0.5px;
  flex-shrink: 0;
`;

const JobBadge = styled.span`
  font-size: 11px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 20px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.12)'};
  color: ${p => p.$color || '#9B59E6'};
  letter-spacing: 0.3px;
`;

const JobTitle = styled.h3`
  font-size: 15px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;
  line-height: 1.3;
`;

const JobCompany = styled.p`
  font-size: 13px;
  color: ${p => p.theme.text.secondary};
  margin-bottom: 12px;
`;

const JobMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
`;

const MetaChip = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: ${p => p.theme.text.secondary};

  svg { opacity: 0.6; }
`;

const JobSalary = styled.div`
  font-size: 15px;
  font-weight: 700;
  background: linear-gradient(90deg, #9B59E6, #7B8FE6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 14px;
`;

const ApplyBtn = styled.button`
  width: 100%;
  padding: 9px;
  border-radius: 10px;
  border: 1px solid rgba(155,89,230,0.3);
  background: rgba(155,89,230,0.08);
  color: #9B59E6;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  opacity: 0;
  transform: translateY(4px);

  &:hover {
    background: rgba(155,89,230,0.18);
    border-color: rgba(155,89,230,0.5);
  }
`;

// ─── Event Card ───────────────────────────────────────────────
const EventCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  transition: all 0.25s;
  cursor: pointer;
  display: flex;
  gap: 16px;
  align-items: flex-start;

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(89, 168, 230, 0.25);
    transform: translateY(-2px);
  }
`;

const EventDateBox = styled.div`
  width: 50px;
  flex-shrink: 0;
  text-align: center;
  background: rgba(89, 168, 230, 0.08);
  border: 1px solid rgba(89, 168, 230, 0.15);
  border-radius: 12px;
  padding: 8px 0;

  .month {
    font-size: 10px;
    font-weight: 700;
    color: #59A8E6;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .day {
    font-size: 22px;
    font-weight: 800;
    color: ${p => p.theme.text.primary};
    line-height: 1.1;
  }
`;

const EventInfo = styled.div`
  flex: 1;

  h3 {
    font-size: 14px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 6px;
    line-height: 1.3;
  }
`;

const EventMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 10px;
`;

const EventMetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: ${p => p.theme.text.secondary};
  svg { opacity: 0.55; }
`;

const ProgressWrap = styled.div`
  margin-top: 10px;

  .label {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 5px;
  }
`;

const ProgressBar = styled.div`
  height: 4px;
  border-radius: 99px;
  background: ${p => p.theme.border};
  overflow: hidden;

  div {
    height: 100%;
    border-radius: 99px;
    background: linear-gradient(90deg, #59A8E6, #9B59E6);
    width: ${p => p.$pct}%;
    transition: width 1s ease;
  }
`;

const RegisterBtn = styled.button`
  margin-top: 12px;
  width: 100%;
  padding: 8px;
  border-radius: 9px;
  border: 1px solid rgba(89, 168, 230, 0.25);
  background: rgba(89, 168, 230, 0.07);
  color: #59A8E6;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(89, 168, 230, 0.14);
  }
`;

// ─── Activity Feed ────────────────────────────────────────────
const ActivityGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
`;

const ActivityCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${p => p.theme.border};

  &:last-child { border-bottom: none; }
`;

const ActivityDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${p => p.$color || '#9B59E6'};
  flex-shrink: 0;
`;

const ActivityText = styled.div`
  flex: 1;
  p { font-size: 13px; color: ${p => p.theme.text.primary}; }
  span { font-size: 11px; color: ${p => p.theme.text.secondary}; }
`;

const SkillCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
`;

const SkillRow = styled.div`
  margin-bottom: 14px;

  &:last-child { margin-bottom: 0; }
`;

const SkillLabel = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  font-size: 13px;
  color: ${p => p.theme.text.primary};

  span { color: ${p => p.theme.text.secondary}; font-size: 12px; }
`;

const SkillBar = styled.div`
  height: 5px;
  border-radius: 99px;
  background: ${p => p.theme.border};
  overflow: hidden;

  div {
    height: 100%;
    border-radius: 99px;
    background: ${p => p.$gradient || 'linear-gradient(90deg, #9B59E6, #7B8FE6)'};
    width: ${p => p.$pct}%;
  }
`;

// ─── Default gradients pour les compétences ───────────────────
const getGradientForSkill = (skillName) => {
  const gradients = {
    'CV': 'linear-gradient(90deg, #9B59E6, #7B8FE6)',
    'Lettre de motivation': 'linear-gradient(90deg, #59A8E6, #9B59E6)',
    'Relevés de notes': 'linear-gradient(90deg, #FBB724, #FB8C24)',
    'Diplômes': 'linear-gradient(90deg, #34D399, #059669)',
    'Langues': 'linear-gradient(90deg, #9B59E6, #59A8E6)',
    'Disponibilités': 'linear-gradient(90deg, #FBB724, #9B59E6)',
    'Expériences': 'linear-gradient(90deg, #9B59E6, #FBB724)',
    'Recommandations': 'linear-gradient(90deg, #34D399, #059669)',
  };
  return gradients[skillName] || 'linear-gradient(90deg, #9B59E6, #7B8FE6)';
};

// ─── Component ────────────────────────────────────────────────
function EtudiantDashboard() {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [skills, setSkills] = useState([]);
  const [dashboardData, setDashboardData] = useState({
    stats: { candidatures: 0, evenements: 0, offres: 0, profilScore: 0 },
    jobs: [],
    events: [],
    recentActivity: []
  });

  const user = { 
    name: authUser?.first_name + ' ' + authUser?.last_name || 'Ahmed Alaoui', 
    role: 'Étudiant • Bac+3' 
  };

  // NAVITEMS
  const navItems = [
    { path: '/dashboard/etudiant', icon: LayoutDashboard, label: 'Tableau de bord' },
    { path: '/dashboard/etudiant/petits-jobs', icon: Briefcase, label: 'Petits jobs' },
    { path: '/dashboard/etudiant/evenements', icon: Calendar, label: 'Événements' },
    { path: '/dashboard/etudiant/universites', icon: GraduationCap, label: 'Universités' },
    { path: '/dashboard/etudiant/candidatures', icon: FileText, label: 'Mes candidatures' },
  ];

  useEffect(() => {
    fetchDashboardData();
    fetchSkills();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, jobsRes, eventsRes, activityRes] = await Promise.all([
        API.get('/dashboard/stats/'),
        API.get('/offres/recommended/'),
        API.get('/evenements/upcoming/'),
        API.get('/dashboard/activity/')
      ]);

      setDashboardData({
        stats: statsRes.data,
        jobs: jobsRes.data,
        events: eventsRes.data,
        recentActivity: activityRes.data
      });
    } catch (error) {
      console.error('Erreur chargement dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  // NOUVELLE FONCTION pour récupérer les compétences
  const fetchSkills = async () => {
    try {
      const response = await API.get('/skills/');
      setSkills(response.data);
    } catch (error) {
      console.error('Erreur chargement compétences:', error);
    }
  };

  const handlePostuler = async (jobId) => {
    try {
      await API.post(`/candidatures/postuler/${jobId}/`);
      alert('Candidature envoyée avec succès !');
      fetchDashboardData();
    } catch (error) {
      alert('Erreur lors de la candidature');
    }
  };

  const handleInscrireEvent = async (eventId) => {
    try {
      await API.post(`/evenements/${eventId}/inscrire/`);
      alert('Inscription confirmée !');
      fetchDashboardData();
    } catch (error) {
      alert('Erreur lors de l\'inscription');
    }
  };

  if (loading) {
    return (
      <Container>
        <Sidebar user={user} navItems={navItems} />
        <MainContent>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
            Chargement...
          </div>
        </MainContent>
      </Container>
    );
  }

  const { stats, jobs, events, recentActivity } = dashboardData;

  return (
    <Container>
      <Sidebar user={user} navItems={navItems} />
      <MainContent>

        {/* Top Bar */}
        <TopBar>
          <PageTitle>
            <h1>Tableau de bord</h1>
            <p>{new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={14} />
              <span>Rechercher…</span>
            </SearchBar>
            <NotifBtn><Bell size={16} /></NotifBtn>
            <ThemeToggle />  {/* ← BOUTON DARK/LIGHT MODE AJOUTÉ ICI */}
          </TopBarActions>
        </TopBar>

        {/* Hero Welcome */}
        <HeroCard>
          <HeroText>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              Bonjour, {user.name.split(' ')[0]} <Sparkles size={24} color="#FBB724" />
            </h2>
            <p>Vous avez <strong style={{ color: p => p.theme.text.primary }}>{stats.offres || 0} nouvelles offres</strong> qui correspondent à votre profil. Continuez à explorer les opportunités !</p>
          </HeroText>
          <HeroActions>
            <ProfileCompletionBadge>
              <div className="dot" />
              <span>Profil complété à {stats.profilScore || 68}%</span>
            </ProfileCompletionBadge>
            <PrimaryBtn>
              <Zap size={15} />
              Compléter mon profil
            </PrimaryBtn>
          </HeroActions>
        </HeroCard>

        {/* KPIs */}
        <KPIGrid>
          {[
            { icon: <FileText size={18} />, val: stats.candidatures || '0', label: 'Candidatures actives', trend: '+3 cette semaine', bg: 'rgba(155,89,230,0.1)', color: '#9B59E6', accent: 'rgba(155,89,230,0.6)', delay: '0.15s' },
            { icon: <Calendar size={18} />, val: stats.evenements || '0', label: 'Événements à venir', trend: '2 cette semaine', bg: 'rgba(89,168,230,0.1)', color: '#59A8E6', accent: 'rgba(89,168,230,0.6)', delay: '0.2s' },
            { icon: <Sparkles size={18} />, val: stats.offres || '0', label: 'Nouvelles offres', trend: 'Aujourd\'hui', bg: 'rgba(251,191,36,0.1)', color: '#FBB724', accent: 'rgba(251,191,36,0.6)', delay: '0.25s' },
            { icon: <TrendingUp size={18} />, val: `${stats.profilScore || 68}%`, label: 'Score de profil', trend: '+5% ce mois', bg: 'rgba(52,211,153,0.1)', color: '#34D399', accent: 'rgba(52,211,153,0.6)', delay: '0.3s' },
          ].map((k, i) => (
            <KPIItem key={i} $delay={k.delay} $color={k.accent}>
              <KPIIcon $bg={k.bg} $color={k.color}>{k.icon}</KPIIcon>
              <KPIValue>{k.val}</KPIValue>
              <KPILabel>{k.label}</KPILabel>
              <KPITrend><ArrowUpRight size={12} />{k.trend}</KPITrend>
            </KPIItem>
          ))}
        </KPIGrid>

        {/* Jobs Section */}
        <Section $delay="0.35s">
          <SectionHeader>
            <SectionTitle $iconBg="rgba(155,89,230,0.1)" $iconColor="#9B59E6">
              <div className="icon-wrap"><Briefcase size={16} /></div>
              Petits jobs recommandés
            </SectionTitle>
            <SeeAllBtn>Voir tout <ChevronRight size={14} /></SeeAllBtn>
          </SectionHeader>
          <CardsGrid>
            {jobs.slice(0, 3).map(job => (
              <JobCard key={job.id}>
                <JobHeader>
                  <CompanyLogo $bg={job.bg || 'rgba(155,89,230,0.15)'} $color={job.color || '#9B59E6'}>{job.initials || job.company?.charAt(0)}</CompanyLogo>
                  <JobBadge $bg={job.badgeBg || 'rgba(155,89,230,0.1)'} $color={job.badgeColor || '#9B59E6'}>{job.badge || job.type}</JobBadge>
                </JobHeader>
                <JobTitle>{job.title}</JobTitle>
                <JobCompany>{job.company}</JobCompany>
                <JobMeta>
                  <MetaChip><MapPin size={12} />{job.location}</MetaChip>
                  <MetaChip><Clock size={12} />{job.type}</MetaChip>
                </JobMeta>
                <JobSalary>{job.salary}</JobSalary>
                <ApplyBtn className="apply-btn" onClick={() => handlePostuler(job.id)}>Postuler maintenant →</ApplyBtn>
              </JobCard>
            ))}
          </CardsGrid>
        </Section>

        {/* Events Section */}
        <Section $delay="0.4s">
          <SectionHeader>
            <SectionTitle $iconBg="rgba(89,168,230,0.1)" $iconColor="#59A8E6">
              <div className="icon-wrap"><Calendar size={16} /></div>
              Événements à venir
            </SectionTitle>
            <SeeAllBtn>Voir tout <ChevronRight size={14} /></SeeAllBtn>
          </SectionHeader>
          <CardsGrid style={{ gridTemplateColumns: '1fr 1fr' }}>
            {events.slice(0, 2).map(ev => {
              const date = new Date(ev.date);
              const month = date.toLocaleString('fr', { month: 'short' }).toUpperCase();
              const day = date.getDate();
              const percentage = Math.round((ev.participants / ev.maxParticipants) * 100);
              
              return (
                <EventCard key={ev.id}>
                  <EventDateBox>
                    <div className="month">{month}</div>
                    <div className="day">{day}</div>
                  </EventDateBox>
                  <EventInfo>
                    <h3>{ev.title}</h3>
                    <EventMeta>
                      <EventMetaRow><MapPin size={12} />{ev.location}</EventMetaRow>
                      <EventMetaRow><Users size={12} />{ev.participants || 0} / {ev.maxParticipants} inscrits</EventMetaRow>
                    </EventMeta>
                    <ProgressWrap>
                      <div className="label">
                        <span>Places restantes</span>
                        <span>{(ev.maxParticipants || 0) - (ev.participants || 0)}</span>
                      </div>
                      <ProgressBar $pct={percentage}>
                        <div />
                      </ProgressBar>
                    </ProgressWrap>
                    <RegisterBtn onClick={() => handleInscrireEvent(ev.id)}>S'inscrire à l'événement</RegisterBtn>
                  </EventInfo>
                </EventCard>
              );
            })}
          </CardsGrid>
        </Section>

        {/* Bottom: Activity + Skills */}
        <Section $delay="0.45s">
          <ActivityGrid>
            <ActivityCard>
              <SectionTitle style={{ marginBottom: 16, fontSize: 15 }}>Activité récente</SectionTitle>
              <ActivityList>
                {recentActivity.slice(0, 4).map((activity, i) => (
                  <ActivityItem key={i}>
                    <ActivityDot $color={activity.color || '#9B59E6'} />
                    <ActivityText>
                      <p>{activity.text}</p>
                      <span>{activity.time}</span>
                    </ActivityText>
                  </ActivityItem>
                ))}
              </ActivityList>
            </ActivityCard>

            {/* SKILLS CARD - DYNAMIQUE AVEC API */}
            <SkillCard>
              <SectionTitle style={{ marginBottom: 16, fontSize: 15 }}>Compétences à compléter</SectionTitle>
              {skills.length > 0 ? (
                skills.map((skill, i) => (
                  <SkillRow key={i}>
                    <SkillLabel>
                      {skill.name}
                      <span>{skill.percentage}%</span>
                    </SkillLabel>
                    <SkillBar $pct={skill.percentage} $gradient={getGradientForSkill(skill.name)}>
                      <div />
                    </SkillBar>
                  </SkillRow>
                ))
              ) : (
                <p style={{ color: '#A1A1AA', textAlign: 'center', padding: '20px 0' }}>
                  Aucune compétence disponible
                </p>
              )}
            </SkillCard>
          </ActivityGrid>
        </Section>

      </MainContent>
    </Container>
  );
}

export default EtudiantDashboard;