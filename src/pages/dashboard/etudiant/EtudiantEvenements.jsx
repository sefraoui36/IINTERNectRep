// src/pages/dashboard/etudiant/EtudiantEvenements.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import Select from 'react-select';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, Filter, MapPin, 
  Users, Search, Bell, ChevronRight, TrendingUp, Sparkles, ArrowUpRight, 
  Star, Award, Eye, Clock, Flame, Gift, Target, Zap, Heart, Settings, GraduationCap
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
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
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
  50% { transform: translateY(-8px); }
`;

const glowPulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(155, 89, 230, 0.4); }
  50% { box-shadow: 0 0 0 15px rgba(155, 89, 230, 0); }
`;

// ─── Layout ─────────────────────────────────────────────────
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
    background: radial-gradient(circle, rgba(155, 89, 230, 0.08) 0%, transparent 65%);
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
    background: radial-gradient(circle, rgba(89, 168, 230, 0.06) 0%, transparent 65%);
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
    margin-top: 12px;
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
  transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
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
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.2);
  border-radius: 40px;
  animation: ${glowPulse} 2s infinite;
  
  .flame-icon {
    animation: ${pulse} 1s infinite;
  }
  
  span {
    font-size: 14px;
    font-weight: 600;
    color: #FBB724;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 32px;
  
  @media (max-width: 1200px) {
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
    transform: translateY(-3px) scale(1.02);
  }
`;

const StatIcon = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.12)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color || '#9B59E6'};
  transition: all 0.3s;

  ${StatCard}:hover & {
    transform: scale(1.05);
  }
`;

const StatInfo = styled.div`
  flex: 1;
  
  .value {
    font-size: 28px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    line-height: 1;
    margin-bottom: 4px;
  }
  
  .label {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
    font-weight: 500;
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

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  animation: ${slideIn} 0.4s ease both;
`;

const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${p => p.$dotColor || '#9B59E6'};
    animation: ${pulse} 2s infinite;
  }
`;

const SeeAllBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: ${p => p.theme.text.secondary};
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover {
    color: #9B59E6;
    background: rgba(155,89,230,0.1);
    transform: translateX(3px);
  }
`;

const FiltersContainer = styled(GlassCard)`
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

// Styles personnalisés pour react-select - VERSION DYNAMIQUE (clair/sombre)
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
  transition: all 0.2s;
  
  &:hover {
    transform: translateY(-1px);
  }
`;

// Options pour les selects
const typeOptions = [
  { value: '', label: 'Tous les types' },
  { value: 'forum', label: 'Forum / Salon' },
  { value: 'atelier', label: 'Atelier / Workshop' },
  { value: 'networking', label: 'Networking / Afterwork' },
];
const dateOptions = [
  { value: '', label: 'Toutes les dates' },
  { value: 'today', label: "Aujourd'hui" },
  { value: 'tomorrow', label: 'Demain' },
  { value: 'week', label: 'Cette semaine' },
  { value: 'weekend', label: 'Ce weekend' },
  { value: 'month', label: 'Ce mois' },
];
const villeOptions = [
  { value: '', label: 'Toutes les villes' },
  { value: 'casablanca', label: 'Casablanca' },
  { value: 'rabat', label: 'Rabat' },
  { value: 'tanger', label: 'Tanger' },
];

const EventsGrid = styled.div`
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

const EventCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  padding: 20px;
  transition: all 0.4s;
  cursor: pointer;
  display: flex;
  gap: 16px;
  animation: ${fadeUp} 0.5s ${p => p.$delay} both;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, #59A8E6, #9B59E6);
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

const EventDateBox = styled.div`
  min-width: 70px;
  text-align: center;
  padding: 12px 8px;
  background: rgba(89, 168, 230, 0.08);
  border: 1px solid rgba(89, 168, 230, 0.15);
  border-radius: 16px;
  transition: all 0.3s;
  
  ${EventCard}:hover & {
    background: rgba(89, 168, 230, 0.15);
    border-color: rgba(89, 168, 230, 0.4);
    transform: scale(1.05);
  }
  
  .day {
    font-size: 28px;
    font-weight: 800;
    color: ${p => p.theme.text.primary};
    line-height: 1;
  }
  
  .month {
    font-size: 11px;
    font-weight: 700;
    color: #59A8E6;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;

const EventInfo = styled.div`
  flex: 1;
  
  h3 {
    font-size: 16px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
    line-height: 1.3;
    transition: color 0.2s;
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
    
    ${EventCard}:hover & {
      color: #59A8E6;
    }
  }
  
  .location {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 12px;
  }
`;

const ParticipantsBar = styled.div`
  margin-bottom: 14px;
  
  .row {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 6px;
  }
  
  .bar {
    height: 4px;
    background: ${p => p.theme.border};
    border-radius: 4px;
    overflow: hidden;
    
    div {
      height: 100%;
      border-radius: 4px;
      background: linear-gradient(90deg, #59A8E6, #9B59E6);
      width: ${p => p.$pct}%;
      transition: width 0.8s;
      position: relative;
      overflow: hidden;
      
      &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        animation: ${shimmer} 2s infinite;
      }
    }
  }
`;

const EventFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 14px;
`;

const RegisterBtn = styled.button`
  padding: 8px 18px;
  border-radius: 30px;
  border: 1px solid rgba(89, 168, 230, 0.4);
  background: rgba(89, 168, 230, 0.08);
  color: #59A8E6;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(89, 168, 230, 0.3);
    transform: translate(-50%, -50%);
    transition: width 0.4s, height 0.4s;
  }

  &:hover {
    background: rgba(89, 168, 230, 0.2);
    border-color: rgba(89, 168, 230, 0.7);
    transform: translateY(-2px);
    
    &::before {
      width: 200px;
      height: 200px;
    }
  }
`;

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 32px;
  animation: ${fadeUp} 0.4s ease both;
`;

const PageButton = styled.button`
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${p => p.$active ? '#FBB724' : p.theme.surface};
  color: ${p => p.$active ? '#0A0A0F' : p.theme.text.secondary};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 600;
  
  &:hover {
    background: ${p => p.$active ? '#FBB724' : 'rgba(89, 168, 230, 0.2)'};
    border-color: rgba(89, 168, 230, 0.4);
    transform: translateY(-2px);
  }
  
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    transform: none;
  }
`;

// ─── Component ────────────────────────────────────────────────
function EtudiantEvenements() {
  const { user: authUser } = useAuth();
  const { isDark } = useTheme(); // ✅ Hook appelé CORRECTEMENT à l'intérieur du composant
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    participants: 0,
    satisfaction: 0
  });
  const [filters, setFilters] = useState({ type: '', ville: '', date: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [hoveredCard, setHoveredCard] = useState(null);
  const itemsPerPage = 6;
  
  // ✅ Les styles sont définis APRÈS avoir isDark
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
    fetchEvents();
    fetchStats();
  }, [filters]);
  
  const fetchEvents = async () => {
    try {
      setLoading(true);
      let url = '/evenements/list/';
      const params = new URLSearchParams();
      if (filters.type) params.append('type', filters.type);
      if (filters.ville) params.append('ville', filters.ville);
      if (filters.date) params.append('date', filters.date);
      if (params.toString()) url += `?${params.toString()}`;
      
      const response = await API.get(url);
      setEvents(response.data);
    } catch (error) {
      console.error('Erreur chargement événements:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const fetchStats = async () => {
    try {
      const response = await API.get('/evenements/stats/');
      setStats(response.data);
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    }
  };
  
  const handleSinscrire = async (eventId, e) => {
    e.stopPropagation();
    try {
      await API.post(`/evenements/${eventId}/inscrire/`);
      alert('Inscription confirmée !');
      fetchEvents();
      fetchStats();
    } catch (error) {
      alert(error.response?.data?.error || 'Erreur lors de l\'inscription');
    }
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return { day: date.getDate(), month: date.toLocaleString('fr', { month: 'short' }).toUpperCase() };
  };
  
  const selectedType = typeOptions.find(opt => opt.value === filters.type);
  const selectedVille = villeOptions.find(opt => opt.value === filters.ville);
  
  const totalPages = Math.ceil(events.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedEvents = events.slice(startIndex, startIndex + itemsPerPage);
  
  if (loading) {
    return (
      <Container>
        <FloatingShape size="250px" top="20%" right="-80px" duration="25s" />
        <FloatingShape size="150px" bottom="15%" left="-50px" duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
        <FloatingShape size="100px" top="40%" left="20%" duration="20s" bg="rgba(89, 168, 230, 0.04)" radius="40% 60% 60% 40% / 40% 40% 60% 60%" />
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
      <FloatingShape size="250px" top="20%" right="-80px" duration="25s" />
      <FloatingShape size="150px" bottom="15%" left="-50px" duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
      <FloatingShape size="100px" top="40%" left="20%" duration="20s" bg="rgba(89, 168, 230, 0.04)" radius="40% 60% 60% 40% / 40% 40% 60% 60%" />
      
      <Sidebar user={user} navItems={navItems} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Événements</h1>
            <p>Découvrez les opportunités qui vous attendent</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar><Search size={15} /><span>Rechercher un événement...</span></SearchBar>
            <NotifBtn><Bell size={18} /></NotifBtn>
            <SettingsBtn><Settings size={18} /></SettingsBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>
        
        <WelcomeCard>
          <WelcomeText>
            <h2>
              <Sparkles size={20} color="#FBB724" />
              Nouveaux événements cette semaine !
            </h2>
            <p>{events.length} événements sont programmés. Ne manquez pas votre chance.</p>
          </WelcomeText>
          <WelcomeBadge>
            <Flame size={18} className="flame-icon" color="#FBB724" />
            <span>{events.length} événements à venir</span>
          </WelcomeBadge>
        </WelcomeCard>
        
        <StatsGrid>
          <StatCard $delay="0.05s">
            <StatIcon $bg="rgba(155,89,230,0.1)" $color="#9B59E6"><Calendar size={22} /></StatIcon>
            <StatInfo><div className="value">{stats.total || events.length}</div><div className="label">Événements</div><StatTrend><TrendingUp size={12} />+{stats.totalRecent || 4} ce mois</StatTrend></StatInfo>
          </StatCard>
          <StatCard $delay="0.1s">
            <StatIcon $bg="rgba(52,211,153,0.1)" $color="#34D399"><Users size={22} /></StatIcon>
            <StatInfo><div className="value">{stats.participants || '2.4k'}</div><div className="label">Participants</div><StatTrend><ArrowUpRight size={12} />+{stats.participantsGrowth || 12}%</StatTrend></StatInfo>
          </StatCard>
          <StatCard $delay="0.15s">
            <StatIcon $bg="rgba(251,191,36,0.1)" $color="#FBB724"><Star size={22} /></StatIcon>
            <StatInfo><div className="value">{stats.note || '4.8'}</div><div className="label">Note moyenne</div><StatTrend><Sparkles size={12} />Très apprécié</StatTrend></StatInfo>
          </StatCard>
          <StatCard $delay="0.2s">
            <StatIcon $bg="rgba(89,168,230,0.1)" $color="#59A8E6"><Award size={22} /></StatIcon>
            <StatInfo><div className="value">{stats.satisfaction || 92}%</div><div className="label">Satisfaction</div><StatTrend><ArrowUpRight size={12} />+{stats.satisfactionGrowth || 5}%</StatTrend></StatInfo>
          </StatCard>
        </StatsGrid>
        
        <FiltersContainer>
          <FilterGroup>
            <label><Target size={12} style={{ marginRight: 4 }} /> Type</label>
            <Select
              options={typeOptions}
              styles={customSelectStyles}
              value={selectedType}
              onChange={(option) => setFilters({...filters, type: option?.value || ''})}
              placeholder="Tous les types"
              isClearable
              className="react-select"
              classNamePrefix="react-select"
            />
          </FilterGroup>
          <FilterGroup>
            <label><MapPin size={12} style={{ marginRight: 4 }} /> Ville</label>
            <Select
              options={villeOptions}
              styles={customSelectStyles}
              value={selectedVille}
              onChange={(option) => setFilters({...filters, ville: option?.value || ''})}
              placeholder="Toutes les villes"
              isClearable
              className="react-select"
              classNamePrefix="react-select"
            />
          </FilterGroup>
          <FilterGroup>
            <label><Calendar size={12} style={{ marginRight: 4 }} /> Date</label>
            <Select
              options={dateOptions}
              styles={customSelectStyles}
              value={dateOptions.find(opt => opt.value === filters.date) || dateOptions[0]}
              onChange={(option) => setFilters({...filters, date: option?.value || ''})}
              placeholder="Toutes les dates"
              isClearable
              className="react-select"
              classNamePrefix="react-select"
            />
          </FilterGroup>
          <FilterButton variant="outline"><Filter size={16} /> Appliquer</FilterButton>
        </FiltersContainer>
        
        <SectionHeader>
          <SectionTitle $dotColor="#59A8E6"><div className="dot" /> Événements recommandés pour vous</SectionTitle>
          <SeeAllBtn>Voir tout <ChevronRight size={14} /></SeeAllBtn>
        </SectionHeader>
        
        <EventsGrid>
          {displayedEvents.map((event, idx) => {
            const { day, month } = formatDate(event.date);
            const percentage = Math.round((event.participants / event.maxParticipants) * 100);
            const isFull = event.participants >= event.maxParticipants;
            
            return (
              <EventCard 
                key={event.id} 
                $delay={`${0.1 + idx * 0.05}s`}
                onMouseEnter={() => setHoveredCard(event.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <EventDateBox>
                  <div className="day">{day}</div>
                  <div className="month">{month}</div>
                </EventDateBox>
                <EventInfo>
                  <h3>
                    {event.title}
                    {event.featured && <Sparkles size={14} color="#FBB724" />}
                  </h3>
                  <div className="location"><MapPin size={12} /> {event.location}</div>
                  <ParticipantsBar $pct={percentage}>
                    <div className="row"><span><Award size={12} /> Places disponibles</span><span>{event.maxParticipants - event.participants}</span></div>
                    <div className="bar"><div /></div>
                  </ParticipantsBar>
                  <EventFooter>
                    {!isFull ? 
                      <RegisterBtn onClick={(e) => handleSinscrire(event.id, e)}>
                        {hoveredCard === event.id ? <Sparkles size={12} style={{ marginRight: 4 }} /> : null}
                        {hoveredCard === event.id ? 'Réserver' : 'S\'inscrire'}
                      </RegisterBtn> : 
                      <span style={{ color: '#FF4444', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}><Eye size={14} /> Complet</span>
                    }
                    <div style={{ fontSize: 12, color: '#A1A1AA', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Users size={12} /> {event.participants}
                    </div>
                  </EventFooter>
                </EventInfo>
              </EventCard>
            );
          })}
        </EventsGrid>
        
        {totalPages > 1 && (
          <PaginationContainer>
            <PageButton onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} disabled={currentPage === 1}>←</PageButton>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <PageButton key={page} $active={currentPage === page} onClick={() => setCurrentPage(page)}>{page}</PageButton>
            ))}
            <PageButton onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}>→</PageButton>
          </PaginationContainer>
        )}
      </MainContent>
    </Container>
  );
}

export default EtudiantEvenements;