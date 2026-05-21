// src/pages/dashboard/etudiant/EtudiantUniversites.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import Select from 'react-select';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, Bell, Settings,
  GraduationCap, MapPin, Star, Users, BookOpen, Heart, Search,
  TrendingUp, Sparkles, Award, ChevronRight, Globe, Building2,
  GraduationCap as GradIcon, School, Filter, ArrowUpRight, Zap
} from 'lucide-react';
import { Sidebar } from '../../../components/Layout/Sidebar.jsx';
import { GlassCard } from '../../../components/UI/Card.jsx';
import { Button } from '../../../components/UI/Button.jsx';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import API from '../../../services/api';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';

// ─── Animations ─────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
`;

const glowPulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(155, 89, 230, 0.4); }
  50% { box-shadow: 0 0 0 12px rgba(155, 89, 230, 0); }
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
    animation: ${float} 20s ease-in-out infinite;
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
    animation: ${float} 15s ease-in-out infinite reverse;
  }
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 28px 36px 48px;
  position: relative;
  z-index: 1;
`;

const FloatingShape = styled.div`
  position: fixed;
  width: ${p => p.size || '100px'};
  height: ${p => p.size || '100px'};
  background: ${p => p.$bg || 'rgba(155, 89, 230, 0.03)'};
  border-radius: ${p => p.radius || '50%'};
  top: ${p => p.top || 'auto'};
  bottom: ${p => p.bottom || 'auto'};
  left: ${p => p.left || 'auto'};
  right: ${p => p.right || 'auto'};
  z-index: 0;
  pointer-events: none;
  animation: ${float} ${p => p.duration || '15s'} ease-in-out infinite;
  backdrop-filter: blur(5px);
`;

// ─── Top Bar ─────────────────────────────────────────────────
const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
`;

const PageTitle = styled.div`
  h1 {
    font-size: 28px;
    font-weight: 700;
    background: linear-gradient(135deg, #FFC107, #F9D423);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    display: inline-block;
    letter-spacing: -0.5px;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 0;
      width: 60px;
      height: 3px;
      background: linear-gradient(90deg, #FFC107, transparent);
      border-radius: 3px;
    }
  }
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-top: 10px;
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
  border-radius: 12px;
  padding: 8px 16px;
  width: 240px;
  transition: all 0.3s;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'};
    border-color: rgba(89, 168, 230, 0.4);
    transform: translateY(-1px);
  }

  span {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }

  svg { color: ${p => p.theme.text.secondary}; }
`;

const NotifBtn = styled.button`
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.3s;

  &:hover {
    background: rgba(89, 168, 230, 0.12);
    border-color: rgba(89, 168, 230, 0.4);
    color: ${p => p.theme.text.primary};
    transform: translateY(-1px);
  }

  &::after {
    content: '';
    position: absolute;
    top: 10px;
    right: 10px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #59A8E6;
    border: 2px solid ${p => p.theme.background};
    animation: ${pulse} 2s infinite;
  }
`;

const SettingsBtn = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.3s;

  &:hover {
    background: rgba(89, 168, 230, 0.12);
    border-color: rgba(89, 168, 230, 0.4);
    color: ${p => p.theme.text.primary};
    transform: translateY(-1px);
  }
`;

// ─── Welcome Card ─────────────────────────────────────────────
const WelcomeCard = styled.div`
  background: linear-gradient(135deg, rgba(155, 89, 230, 0.12) 0%, rgba(89, 130, 230, 0.06) 50%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(155, 89, 230, 0.2);
  border-radius: 24px;
  padding: 24px 32px;
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  animation: ${fadeUp} 0.5s 0.05s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
    animation: ${shimmer} 3s infinite;
  }
`;

const WelcomeText = styled.div`
  h2 {
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${p => p.theme.text.primary};
  }
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }
`;

const WelcomeBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 20px;
  background: rgba(52, 211, 153, 0.1);
  border: 1px solid rgba(52, 211, 153, 0.2);
  border-radius: 40px;
  animation: ${glowPulse} 2s infinite;
  
  .grad-icon {
    animation: ${pulse} 1s infinite;
  }
  
  span {
    font-size: 14px;
    font-weight: 600;
    color: #34D399;
  }
`;

// ─── Stats Grid ─────────────────────────────────────────────
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
  
  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s;
  animation: ${fadeUp} 0.5s ${p => p.$delay} both;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(155, 89, 230, 0.3);
    transform: translateY(-3px);
  }
`;

const StatIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.12)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color || '#9B59E6'};
`;

const StatInfo = styled.div`
  flex: 1;
  
  .value {
    font-size: 24px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    line-height: 1;
    margin-bottom: 4px;
  }
  
  .label {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
`;

const StatTrend = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #34D399;
  margin-top: 6px;
`;

// ─── Filter Bar ───────────────────────────────────────────────
const FilterBar = styled(GlassCard)`
  margin-bottom: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-end;
  animation: ${fadeUp} 0.5s 0.1s both;
  padding: 24px;
  position: relative;
  overflow: visible;
  z-index: 10;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(155,89,230,0.5), transparent);
  }
`;

const FilterGroup = styled.div`
  flex: 1;
  min-width: 150px;
  position: relative;
  z-index: 10;
  
  label {
    display: block;
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 8px;
    text-transform: uppercase;
    font-weight: 600;
    letter-spacing: 0.8px;
  }
`;

// Styles personnalisés pour react-select - VERSION DYNAMIQUE
const getCustomSelectStyles = (isDark) => ({
  control: (base, { isFocused }) => ({
    ...base,
    background: isDark ? '#1A1A2E' : '#FFFFFF',
    borderColor: isFocused ? '#FBB724' : (isDark ? '#2A2A3E' : '#E0E0E8'),
    borderRadius: '12px',
    padding: '2px 4px',
    cursor: 'pointer',
    boxShadow: isFocused ? '0 0 0 3px rgba(251, 191, 36, 0.15)' : 'none',
    minHeight: '44px',
    '&:hover': {
      borderColor: '#9B59E6'
    }
  }),
  menu: (base) => ({
    ...base,
    background: isDark ? '#1A1A2E' : '#FFFFFF',
    borderRadius: '12px',
    border: `1px solid ${isDark ? '#2A2A3E' : '#E0E0E8'}`,
    overflow: 'hidden',
    zIndex: 9999,
    marginTop: '8px',
    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.3)'
  }),
  menuList: (base) => ({
    ...base,
    padding: 0,
    maxHeight: '200px',
    overflowY: 'auto',
    '&::-webkit-scrollbar': {
      width: '6px',
    },
    '&::-webkit-scrollbar-track': {
      background: isDark ? '#1A1A2E' : '#F0F0F4',
    },
    '&::-webkit-scrollbar-thumb': {
      background: '#9B59E6',
      borderRadius: '3px',
    }
  }),
  option: (base, { isFocused, isSelected }) => ({
    ...base,
    background: isSelected ? '#9B59E6' : isFocused ? (isDark ? 'rgba(155, 89, 230, 0.2)' : 'rgba(155, 89, 230, 0.1)') : (isDark ? '#1A1A2E' : '#FFFFFF'),
    color: isSelected ? 'white' : (isDark ? '#fff' : '#1A1A1A'),
    padding: '10px 16px',
    cursor: 'pointer',
    '&:active': {
      background: '#7B3FCA'
    }
  }),
  singleValue: (base) => ({
    ...base,
    color: isDark ? '#fff' : '#1A1A1A'
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: '#9B59E6',
    padding: '0 6px',
    '&:hover': {
      color: '#FBB724'
    }
  }),
  clearIndicator: (base) => ({
    ...base,
    color: isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)',
    '&:hover': {
      color: '#FF6B6B'
    }
  }),
  indicatorSeparator: (base) => ({
    ...base,
    backgroundColor: isDark ? '#2A2A3E' : '#E0E0E8'
  }),
  placeholder: (base) => ({
    ...base,
    color: isDark ? '#A1A1AA' : '#6B6B7A'
  }),
  input: (base) => ({
    ...base,
    color: isDark ? '#fff' : '#1A1A1A'
  }),
  valueContainer: (base) => ({
    ...base,
    padding: '2px 8px'
  })
});

const FilterButton = styled(Button)`
  height: 42px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

// Options pour les selects
const villeOptions = [
  { value: '', label: 'Toutes les villes' },
  { value: 'Casablanca', label: 'Casablanca' },
  { value: 'Rabat', label: 'Rabat' },
  { value: 'Tanger', label: 'Tanger' },
  { value: 'Marrakech', label: 'Marrakech' },
];

const typeOptions = [
  { value: '', label: 'Tous les types' },
  { value: 'universite', label: 'Université' },
  { value: 'ecole_ingenieurs', label: "École d'ingénieurs" },
  { value: 'ecole_commerce', label: 'École de commerce' },
  { value: 'lycee', label: 'Lycée' },
];

// ─── Universities Grid ─────────────────────────────────────────
const UniversitiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 48px;
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const UniversityCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  padding: 24px;
  transition: all 0.4s;
  cursor: pointer;
  animation: ${fadeUp} 0.5s ${p => p.$delay} both;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #9B59E6, #59A8E6);
    transform: translateX(-100%);
    transition: transform 0.4s ease;
  }

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(89, 168, 230, 0.4);
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    
    &::before {
      transform: translateX(0);
    }
  }
`;

const UniversityLogo = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 18px;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  transition: transform 0.2s;

  ${UniversityCard}:hover & {
    transform: scale(1.05);
  }
`;

const UniversityName = styled.h3`
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  color: ${p => p.theme.text.primary};
  transition: color 0.2s;

  ${UniversityCard}:hover & {
    color: #9B59E6;
  }
`;

const UniversityType = styled.span`
  display: inline-block;
  padding: 4px 10px;
  background: rgba(89, 168, 230, 0.1);
  border: 1px solid rgba(89, 168, 230, 0.2);
  border-radius: 20px;
  font-size: 11px;
  color: #59A8E6;
  margin-bottom: 12px;
`;

const UniversityInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${p => p.theme.text.secondary};
  
  svg { opacity: 0.6; }
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

const Tag = styled.span`
  padding: 4px 10px;
  background: rgba(155,89,230,0.1);
  border-radius: 20px;
  font-size: 10px;
  color: #9B59E6;
`;

const FollowBtn = styled.button`
  width: 100%;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid rgba(155,89,230,0.3);
  background: rgba(155,89,230,0.08);
  color: #9B59E6;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: rgba(155,89,230,0.18);
    border-color: rgba(155,89,230,0.5);
    transform: translateY(-1px);
  }
`;

// ─── Component ───────────────────────────────────────────────
function EtudiantUniversites() {
  const { user: authUser } = useAuth();
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(true);
  const [universities, setUniversities] = useState([]);
  const [filters, setFilters] = useState({ ville: '', type: '' });

  const customSelectStyles = getCustomSelectStyles(isDark);

  const user = { 
    name: authUser?.first_name + ' ' + authUser?.last_name || 'Ahmed Alaoui', 
    role: 'Étudiant • Bac+3' 
  };

  const navItems = [
    { path: '/dashboard/etudiant', icon: LayoutDashboard, label: 'Tableau de bord' },
    { path: '/dashboard/etudiant/petits-jobs', icon: Briefcase, label: 'Petits jobs' },
    { path: '/dashboard/etudiant/evenements', icon: Calendar, label: 'Événements' },
    { path: '/dashboard/etudiant/universites', icon: GraduationCap, label: 'Universités' },
    { path: '/dashboard/etudiant/candidatures', icon: FileText, label: 'Mes candidatures' },
  ];

  useEffect(() => {
    fetchUniversities();
  }, [filters]);

  const fetchUniversities = async () => {
    try {
      setLoading(true);
      let url = '/universites/list/';
      const params = new URLSearchParams();
      if (filters.ville) params.append('ville', filters.ville);
      if (filters.type) params.append('type', filters.type);
      if (params.toString()) url += `?${params.toString()}`;
      
      const response = await API.get(url);
      setUniversities(response.data);
    } catch (error) {
      console.error('Erreur chargement universités:', error);
    } finally {
      setLoading(false);
    }
  };
const handleViewUniversity = (uniId) => {
  navigate(`/universite/${uniId}`);
};
  const handleFollow = async (uniId) => {
    try {
      await API.post(`/universites/${uniId}/follow/`);
      alert('Université ajoutée à vos favoris !');
    } catch (error) {
      alert('Erreur');
    }
  };

  const selectedVille = villeOptions.find(opt => opt.value === filters.ville);
  const selectedType = typeOptions.find(opt => opt.value === filters.type);

  const stats = {
    total: universities.length,
    partenaires: 45,
    formations: 128
  };

  if (loading) {
    return (
      <Container>
        <FloatingShape size="200px" top="20%" right="-60px" duration="25s" />
        <FloatingShape size="120px" bottom="15%" left="-40px" duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
        <Sidebar user={user} navItems={navItems} />
        <MainContent>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
            Chargement...
          </div>
        </MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <FloatingShape size="200px" top="20%" right="-60px" duration="25s" />
      <FloatingShape size="120px" bottom="15%" left="-40px" duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
      
      <Sidebar user={user} navItems={navItems} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Universités</h1>
            <p>Découvrez les établissements partenaires</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar><Search size={15} /><span>Rechercher...</span></SearchBar>
            <NotifBtn><Bell size={18} /></NotifBtn>
            <SettingsBtn><Settings size={18} /></SettingsBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <WelcomeCard>
          <WelcomeText>
            <h2><GraduationCap size={20} color="#FBB724" /> Votre avenir académique</h2>
            <p>Découvrez les universités et écoles qui recrutent dans votre domaine</p>
          </WelcomeText>
          <WelcomeBadge>
            <GraduationCap size={16} className="grad-icon" color="#34D399" />
            <span>{stats.total} établissements partenaires</span>
          </WelcomeBadge>
        </WelcomeCard>

        <StatsGrid>
          <StatCard $delay="0.05s">
            <StatIcon $bg="rgba(155,89,230,0.1)" $color="#9B59E6"><School size={22} /></StatIcon>
            <StatInfo><div className="value">{stats.total}</div><div className="label">Établissements</div><StatTrend><TrendingUp size={10} />+12 ce mois</StatTrend></StatInfo>
          </StatCard>
          <StatCard $delay="0.1s">
            <StatIcon $bg="rgba(52,211,153,0.1)" $color="#34D399"><Users size={22} /></StatIcon>
            <StatInfo><div className="value">{stats.partenaires}</div><div className="label">Partenaires</div><StatTrend><ArrowUpRight size={10} />+8%</StatTrend></StatInfo>
          </StatCard>
          <StatCard $delay="0.15s">
            <StatIcon $bg="rgba(251,191,36,0.1)" $color="#FBB724"><BookOpen size={22} /></StatIcon>
            <StatInfo><div className="value">{stats.formations}</div><div className="label">Formations</div><StatTrend><Sparkles size={10} />Nouveautés</StatTrend></StatInfo>
          </StatCard>
        </StatsGrid>

        <FilterBar>
          <FilterGroup>
            <label><MapPin size={12} style={{ marginRight: 4 }} /> Ville</label>
            <Select
              options={villeOptions}
              styles={customSelectStyles}
              value={selectedVille}
              onChange={(option) => setFilters({...filters, ville: option?.value || ''})}
              placeholder="Toutes les villes"
              isClearable
            />
          </FilterGroup>
          <FilterGroup>
            <label><Building2 size={12} style={{ marginRight: 4 }} /> Type</label>
            <Select
              options={typeOptions}
              styles={customSelectStyles}
              value={selectedType}
              onChange={(option) => setFilters({...filters, type: option?.value || ''})}
              placeholder="Tous les types"
              isClearable
            />
          </FilterGroup>
          <FilterButton variant="outline"><Filter size={16} /> Filtrer</FilterButton>
        </FilterBar>

        <UniversitiesGrid>
          {universities.map((uni, idx) => (
<UniversityCard 
  key={uni.id} 
  $delay={`${0.1 + idx * 0.05}s`}
  onClick={() => handleViewUniversity(uni.id)}
>              <UniversityLogo>
                <GradIcon size={32} color="#fff" />
              </UniversityLogo>
              <UniversityName>{uni.nom}</UniversityName>
              <UniversityType>{uni.type === 'universite' ? 'Université' : uni.type === 'ecole_ingenieurs' ? "École d'ingénieurs" : uni.type === 'ecole_commerce' ? 'École de commerce' : 'Lycée'}</UniversityType>
              <UniversityInfo>
                <InfoRow><MapPin size={14} /> {uni.ville}</InfoRow>
                <InfoRow><Globe size={14} /> {uni.site_web || 'www.site.com'}</InfoRow>
                <InfoRow><Users size={14} /> {uni.nombre_etudiants || '5 000'} étudiants</InfoRow>
              </UniversityInfo>
              <TagsContainer>
                {uni.filieres?.split(',').slice(0, 3).map((filiere, i) => (
                  <Tag key={i}>{filiere.trim()}</Tag>
                ))}
              </TagsContainer>
              <FollowBtn onClick={() => handleFollow(uni.id)}>
                <Heart size={14} style={{ marginRight: 6 }} /> S'abonner
              </FollowBtn>
            </UniversityCard>
          ))}
        </UniversitiesGrid>
      </MainContent>
    </Container>
  );
}

export default EtudiantUniversites;