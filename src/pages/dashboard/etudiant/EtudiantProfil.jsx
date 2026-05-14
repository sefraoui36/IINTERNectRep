// src/pages/dashboard/etudiant/EtudiantProfil.jsx
import { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, Mail, Phone, MapPin, 
  Save, Camera, Award, BookOpen, GraduationCap, TrendingUp, Check, 
  X, Globe, Code, Heart, BarChart3, Activity,
  ChevronRight, Sparkles, Star, Zap, Briefcase as JobIcon, Calendar as EventIcon,
  Monitor, Palette, Rocket, Gamepad, Bell, Settings, Search  // ← AJOUTE Search
} from 'lucide-react';
import { Sidebar } from '../../../components/Layout/Sidebar.jsx';
import { GlassCard } from '../../../components/UI/Card.jsx';
import { Input, InputLabel } from '../../../components/UI/Input.jsx';
import { Button } from '../../../components/UI/Button.jsx';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import API from '../../../services/api';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';

// ─── Animations ───────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-20px); }
  to   { opacity: 1; transform: translateX(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.03); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
`;

const glowPulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(155, 89, 230, 0.4); }
  50% { box-shadow: 0 0 0 10px rgba(155, 89, 230, 0); }
`;

const progressFill = (width) => keyframes`
  from { width: 0; }
  to { width: ${width}%; }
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

// ─── Floating Elements ─────────────────────────────────────────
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
    margin-top: 8px;
  }
`;

const SaveStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(52, 211, 153, 0.1);
  border: 1px solid rgba(52, 211, 153, 0.2);
  border-radius: 12px;
  font-size: 13px;
  color: #34D399;
  animation: ${fadeUp} 0.3s ease;
`;

// ─── Profile Hero ─────────────────────────────────────────────
const ProfileHero = styled.div`
  background: linear-gradient(135deg, rgba(155, 89, 230, 0.12) 0%, rgba(89, 130, 230, 0.06) 50%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(155, 89, 230, 0.2);
  border-radius: 24px;
  padding: 32px;
  margin-bottom: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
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

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const HeroLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const AvatarWrapper = styled.div`
  position: relative;
  cursor: pointer;
`;

const Avatar = styled.div`
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  font-weight: 600;
  border: 3px solid rgba(255,255,255,0.1);
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: scale(1.02);
    border-color: rgba(255,255,255,0.2);
  }

  .camera-icon {
    position: absolute;
    bottom: 0;
    right: 0;
    background: linear-gradient(135deg, #FFC107, #F9D423);
    border-radius: 50%;
    padding: 8px;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #0A0A0F;
    transform: translate(4px, 4px);
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      transform: translate(4px, 4px) scale(1.05);
    }
  }
`;

const ProfileInfo = styled.div`
  h2 {
    font-size: 24px;
    font-weight: 700;
    margin-bottom: 6px;
    color: ${p => p.theme.text.primary};
  }
  
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    background: rgba(155, 89, 230, 0.12);
    border: 1px solid rgba(155, 89, 230, 0.2);
    border-radius: 30px;
    font-size: 12px;
    color: #9B59E6;
    margin-bottom: 12px;
    animation: ${glowPulse} 2s infinite;
  }
  
  .stats {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    
    .stat {
      display: flex;
      align-items: center;
      gap: 8px;
      
      .value {
        font-size: 18px;
        font-weight: 700;
        color: ${p => p.theme.text.primary};
      }
      
      .label {
        font-size: 11px;
        color: ${p => p.theme.text.secondary};
      }
    }
  }
`;

const HeroRight = styled.div`
  .completion {
    text-align: right;
    
    .percentage {
      font-size: 32px;
      font-weight: 700;
      color: #34D399;
    }
    
    .label {
      font-size: 12px;
      color: ${p => p.theme.text.secondary};
    }
    
    @media (max-width: 768px) {
      text-align: center;
    }
  }
`;

// ─── Stats Cards Grid ─────────────────────────────────────────
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 28px;
  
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
  transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
  animation: ${fadeUp} 0.5s ${p => p.$delay} cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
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
  transition: all 0.3s;

  ${StatCard}:hover & {
    transform: scale(1.05);
  }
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
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
    font-weight: 500;
  }
`;

const StatTrend = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  color: #34D399;
  margin-top: 6px;
`;

// ─── Charts Section ───────────────────────────────────────────
const ChartsSection = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 28px;
  
  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
`;

const ChartCard = styled(GlassCard)`
  padding: 24px;
  animation: ${fadeUp} 0.5s ${p => p.$delay} cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
`;

const ChartHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  
  h3 {
    font-size: 16px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${p => p.theme.text.primary};
  }
`;

const ProgressBarContainer = styled.div`
  margin-bottom: 16px;
`;

const ProgressLabel = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 6px;
  color: ${p => p.theme.text.secondary};
  
  span:first-child {
    color: ${p => p.theme.text.primary};
  }
`;

const ProgressBarTrack = styled.div`
  height: 8px;
  background: ${p => p.theme.border};
  border-radius: 4px;
  overflow: hidden;
`;

const ProgressBarFill = styled.div`
  height: 100%;
  border-radius: 4px;
  background: linear-gradient(90deg, ${p => p.$color || '#9B59E6'}, ${p => p.$color2 || '#7B3FCA'});
  width: 0;
  animation: ${p => progressFill(p.$width)} 1s ease-out forwards;
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid ${p => p.theme.border};
  
  &:last-child {
    border-bottom: none;
  }
`;

const ActivityDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${p => p.$color || '#9B59E6'};
`;

const ActivityText = styled.div`
  flex: 1;
  
  p {
    font-size: 13px;
    color: ${p => p.theme.text.primary};
    margin-bottom: 2px;
  }
  
  span {
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
  }
`;

// ─── Recent Items Grid ────────────────────────────────────────
const RecentSection = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 28px;
  
  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
`;

const RecentCard = styled(GlassCard)`
  padding: 24px;
  animation: ${fadeUp} 0.5s ${p => p.$delay} cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
`;

const RecentItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${p => p.theme.border};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${p => p.theme.surfaceHover};
    transform: translateX(4px);
  }
  
  &:last-child {
    border-bottom: none;
  }
  
  .icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: rgba(155,89,230,0.1);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .content {
    flex: 1;
    
    h4 {
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 4px;
      color: ${p => p.theme.text.primary};
    }
    
    p {
      font-size: 12px;
      color: ${p => p.theme.text.secondary};
    }
  }
  
  .status {
    font-size: 11px;
    padding: 4px 8px;
    border-radius: 20px;
    background: rgba(52,211,153,0.1);
    color: #34D399;
  }
`;

// ─── Form Styles ──────────────────────────────────────────────
const FormContainer = styled(GlassCard)`
  padding: 32px;
  animation: ${fadeUp} 0.5s 0.1s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
  position: relative;
  overflow: hidden;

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

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FullWidth = styled.div`
  grid-column: span 2;
  
  @media (max-width: 768px) {
    grid-column: span 1;
  }
`;

const AvatarSection = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid ${p => p.theme.border};
`;

const FormAvatar = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 600;
  color: white;
`;

const Section = styled.div`
  margin-bottom: 28px;
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${p => p.theme.text.primary};
`;

const ActionButtons = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid ${p => p.theme.border};
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
`;

const SkillTag = styled.span`
  padding: 6px 14px;
  background: rgba(155,89,230,0.1);
  border: 1px solid rgba(155,89,230,0.2);
  border-radius: 30px;
  font-size: 12px;
  color: #9B59E6;
  transition: all 0.2s;
  
  &:hover {
    background: rgba(155,89,230,0.2);
    transform: translateY(-1px);
  }
`;

// ─── DONNÉES DYNAMIQUES POUR ACTIVITÉS ─────────────────────────
const fetchRecentActivities = async () => {
  try {
    const response = await API.get('/dashboard/activity/');
    return response.data;
  } catch (error) {
    console.error('Erreur chargement activités:', error);
    return [];
  }
};

const fetchSkillsProgress = async () => {
  try {
    const response = await API.get('/skills/');
    return response.data;
  } catch (error) {
    console.error('Erreur chargement compétences:', error);
    // Données adaptées à un étudiant (lycée/college)
    return [
      { name: 'Informations personnelles', percentage: 0 },
      { name: 'Document d\'identité', percentage: 0 },
      { name: 'Relevés de notes', percentage: 0 },
      { name: 'Certificat de scolarité', percentage: 0 },
    ];
  }
};

// ─── Component ───────────────────────────────────────────────
function EtudiantProfil() {
  const { user: authUser, updateUser } = useAuth();
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    ville: '',
    niveau: '',
    filiere: '',
    bio: '',
  });
  const [stats, setStats] = useState({
    candidatures: 0,
    evenements: 0,
    certifications: 0,
    profilCompletion: 0
  });
  const [skills, setSkills] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef(null);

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
    fetchProfile();
    fetchStats();
    loadSkills();
    loadActivities();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await API.get('/users/profile/');
      setFormData({
        first_name: response.data.first_name || '',
        last_name: response.data.last_name || '',
        email: response.data.email || '',
        phone: response.data.phone || '',
        ville: response.data.ville || '',
        niveau: response.data.niveau || '',
        filiere: response.data.filiere || '',
        bio: response.data.bio || '',
      });
    } catch (error) {
      console.error('Erreur chargement profil:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await API.get('/dashboard/stats/');
      setStats({
        candidatures: response.data.candidatures || 0,
        evenements: response.data.evenements || 0,
        certifications: response.data.certifications || 0,
        profilCompletion: response.data.profilScore || 0
      });
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    }
  };

  const loadSkills = async () => {
    const skillsData = await fetchSkillsProgress();
    setSkills(skillsData);
  };

  const loadActivities = async () => {
    const activities = await fetchRecentActivities();
    setRecentActivity(activities);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setIsEditing(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const response = await API.put('/users/profile/update/', formData);
      updateUser(response.data);
      setShowSaveSuccess(true);
      setIsEditing(false);
      setTimeout(() => setShowSaveSuccess(false), 3000);
    } catch (error) {
      alert('Erreur lors de la mise à jour du profil');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    fetchProfile();
    setIsEditing(false);
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const formDataUpload = new FormData();
    formDataUpload.append('avatar', file);
    
    try {
      await API.put('/users/profile/avatar/', formDataUpload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Photo de profil mise à jour avec succès');
    } catch (error) {
      alert('Erreur lors du téléchargement');
    }
  };

  const profileCompletion = stats.profilCompletion;

  // Récupérer les dernières candidatures de l'API
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentEvents, setRecentEvents] = useState([]);

  useEffect(() => {
    fetchRecentJobs();
    fetchRecentEvents();
  }, []);

  const fetchRecentJobs = async () => {
    try {
      const response = await API.get('/candidatures/recent/');
      setRecentJobs(response.data);
    } catch (error) {
      console.error('Erreur chargement candidatures récentes:', error);
    }
  };

  const fetchRecentEvents = async () => {
    try {
      const response = await API.get('/evenements/upcoming/');
      setRecentEvents(response.data.slice(0, 2));
    } catch (error) {
      console.error('Erreur chargement événements récents:', error);
    }
  };

  if (loading) {
    return (
      <Container>
        <FloatingShape size="200px" top="20%" right="-60px" duration="25s" />
        <FloatingShape size="120px" bottom="15%" left="-40px" duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
        <FloatingShape size="80px" top="40%" left="15%" duration="20s" bg="rgba(89, 168, 230, 0.04)" radius="40% 60% 60% 40% / 40% 40% 60% 60%" />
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
      <FloatingShape size="80px" top="40%" left="15%" duration="20s" bg="rgba(89, 168, 230, 0.04)" radius="40% 60% 60% 40% / 40% 40% 60% 60%" />

      <Sidebar user={user} navItems={navItems} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Mon profil</h1>
            <p>Gérez vos informations et suivez votre progression</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar><Search size={15} /><span>Rechercher...</span></SearchBar>
            <NotifBtn><Bell size={18} /></NotifBtn>
            <SettingsBtn><Settings size={18} /></SettingsBtn>
            <ThemeToggle />
          </TopBarActions>
          {showSaveSuccess && (
            <SaveStatus>
              <Check size={16} /> Profil mis à jour avec succès
            </SaveStatus>
          )}
        </TopBar>

        <ProfileHero>
          <HeroLeft>
            <AvatarWrapper onClick={handleAvatarClick}>
              <Avatar>
                {formData.first_name?.charAt(0) || '👤'}
                <div className="camera-icon"><Camera size={14} /></div>
              </Avatar>
              <input 
                type="file" 
                ref={fileInputRef} 
                style={{ display: 'none' }} 
                accept="image/*"
                onChange={handleAvatarUpload}
              />
            </AvatarWrapper>
            <ProfileInfo>
              <h2>{formData.first_name} {formData.last_name}</h2>
              <div className="badge"><GraduationCap size={12} /> {user.role}</div>
              <div className="stats">
                <div className="stat"><span className="value">{stats.candidatures}</span><span className="label">Candidatures</span></div>
                <div className="stat"><span className="value">{stats.evenements}</span><span className="label">Événements</span></div>
                <div className="stat"><span className="value">{stats.certifications}</span><span className="label">Certifications</span></div>
              </div>
            </ProfileInfo>
          </HeroLeft>
          <HeroRight>
            <div className="completion">
              <div className="percentage">{profileCompletion}%</div>
              <div className="label">Profil complété</div>
            </div>
          </HeroRight>
        </ProfileHero>

        <StatsGrid>
          <StatCard $delay="0.05s">
            <StatIcon $bg="rgba(155,89,230,0.1)" $color="#9B59E6"><Award size={20} /></StatIcon>
            <StatInfo><div className="value">Top 15%</div><div className="label">des candidats</div><StatTrend><TrendingUp size={10} />+12% ce mois</StatTrend></StatInfo>
          </StatCard>
          <StatCard $delay="0.1s">
            <StatIcon $bg="rgba(89,168,230,0.1)" $color="#59A8E6"><BookOpen size={20} /></StatIcon>
            <StatInfo><div className="value">{stats.certifications}</div><div className="label">Certifications</div><StatTrend>+1 nouvelle</StatTrend></StatInfo>
          </StatCard>
          <StatCard $delay="0.15s">
            <StatIcon $bg="rgba(52,211,153,0.1)" $color="#34D399"><Star size={20} /></StatIcon>
            <StatInfo><div className="value">4.8</div><div className="label">Note moyenne</div><StatTrend><Sparkles size={10} />Excellent</StatTrend></StatInfo>
          </StatCard>
          <StatCard $delay="0.2s">
            <StatIcon $bg="rgba(251,191,36,0.1)" $color="#FBB724"><Zap size={20} /></StatIcon>
            <StatInfo><div className="value">92%</div><div className="label">Taux de réponse</div><StatTrend><TrendingUp size={10} />+5%</StatTrend></StatInfo>
          </StatCard>
        </StatsGrid>

        <ChartsSection>
  <ChartCard $delay="0.25s">
    <ChartHeader>
      <h3><BarChart3 size={16} /> Complétion du profil</h3>
    </ChartHeader>
    {skills.length > 0 ? (
      skills.slice(0, 4).map((skill, idx) => (
        <ProgressBarContainer key={idx}>
          <ProgressLabel>
            <span>{skill.name}</span>
            <span>{skill.percentage}%</span>
          </ProgressLabel>
          <ProgressBarTrack>
            <ProgressBarFill $width={skill.percentage} $color="#9B59E6" />
          </ProgressBarTrack>
        </ProgressBarContainer>
      ))
    ) : (
      <>
        <ProgressBarContainer>
          <ProgressLabel><span>Informations personnelles</span><span>0%</span></ProgressLabel>
          <ProgressBarTrack><ProgressBarFill $width={0} $color="#9B59E6" /></ProgressBarTrack>
        </ProgressBarContainer>
        <ProgressBarContainer>
          <ProgressLabel><span>Document d'identité</span><span>0%</span></ProgressLabel>
          <ProgressBarTrack><ProgressBarFill $width={0} $color="#59A8E6" /></ProgressBarTrack>
        </ProgressBarContainer>
        <ProgressBarContainer>
          <ProgressLabel><span>Relevés de notes</span><span>0%</span></ProgressLabel>
          <ProgressBarTrack><ProgressBarFill $width={0} $color="#FBB724" /></ProgressBarTrack>
        </ProgressBarContainer>
        <ProgressBarContainer>
          <ProgressLabel><span>Certificat de scolarité</span><span>0%</span></ProgressLabel>
          <ProgressBarTrack><ProgressBarFill $width={0} $color="#34D399" /></ProgressBarTrack>
        </ProgressBarContainer>
      </>
    )}
  </ChartCard>
  
  <ChartCard $delay="0.3s">
    <ChartHeader>
      <h3><Activity size={16} /> Activité récente</h3>
    </ChartHeader>
    <ActivityList>
      {recentActivity.length > 0 ? (
        recentActivity.slice(0, 4).map((activity, idx) => (
          <ActivityItem key={idx}>
            <ActivityDot $color={activity.color || '#9B59E6'} />
            <ActivityText>
              <p>{activity.text}</p>
              <span>{activity.time}</span>
            </ActivityText>
          </ActivityItem>
        ))
      ) : (
        <p style={{ color: '#A1A1AA', textAlign: 'center' }}>Aucune activité récente</p>
      )}
    </ActivityList>
  </ChartCard>
</ChartsSection>

        <RecentSection>
          <RecentCard $delay="0.35s">
            <ChartHeader><h3><JobIcon size={16} /> Dernières candidatures</h3><ChevronRight size={14} /></ChartHeader>
            {recentJobs.length > 0 ? (
              recentJobs.map((job, i) => (
                <RecentItem key={i}>
                  <div className="icon"><Briefcase size={18} /></div>
                  <div className="content">
                    <h4>{job.title}</h4>
                    <p>{job.company} • {job.date}</p>
                  </div>
                  <div className="status">{job.status}</div>
                </RecentItem>
              ))
            ) : (
              <p style={{ color: '#A1A1AA', textAlign: 'center', padding: '20px 0' }}>
                Aucune candidature récente
              </p>
            )}
          </RecentCard>
          
          <RecentCard $delay="0.4s">
            <ChartHeader><h3><EventIcon size={16} /> Événements à venir</h3><ChevronRight size={14} /></ChartHeader>
            {recentEvents.length > 0 ? (
              recentEvents.map((event, i) => (
                <RecentItem key={i}>
                  <div className="icon"><Calendar size={18} /></div>
                  <div className="content">
                    <h4>{event.title}</h4>
                    <p>{event.date}</p>
                  </div>
                  <div className="status">{event.status || 'À venir'}</div>
                </RecentItem>
              ))
            ) : (
              <p style={{ color: '#A1A1AA', textAlign: 'center', padding: '20px 0' }}>
                Aucun événement à venir
              </p>
            )}
          </RecentCard>
        </RecentSection>

        <FormContainer>
          <AvatarSection>
            <FormAvatar>{formData.first_name?.charAt(0) || '👤'}</FormAvatar>
            <div>
              <Button variant="outline" size="small" onClick={handleAvatarClick} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Camera size={14} /> Changer la photo
              </Button>
              <p style={{ fontSize: 11, color: '#A1A1AA', marginTop: 6 }}>Formats acceptés: JPG, PNG. Max 2MB</p>
            </div>
          </AvatarSection>
          
          <form onSubmit={handleSubmit}>
            <Section>
              <SectionTitle><User size={14} /> Informations personnelles</SectionTitle>
              <FormGrid>
                <div><InputLabel>Nom</InputLabel><Input name="last_name" value={formData.last_name} onChange={handleChange} placeholder="Votre nom" /></div>
                <div><InputLabel>Prénom</InputLabel><Input name="first_name" value={formData.first_name} onChange={handleChange} placeholder="Votre prénom" /></div>
                <div><InputLabel><Mail size={12} style={{ marginRight: 4 }} /> Email</InputLabel><Input name="email" type="email" value={formData.email} onChange={handleChange} /></div>
                <div><InputLabel><Phone size={12} style={{ marginRight: 4 }} /> Téléphone</InputLabel><Input name="phone" value={formData.phone} onChange={handleChange} /></div>
                <div><InputLabel><MapPin size={12} style={{ marginRight: 4 }} /> Ville</InputLabel><Input name="ville" value={formData.ville} onChange={handleChange} /></div>
                <div><InputLabel><GraduationCap size={12} style={{ marginRight: 4 }} /> Niveau d'études</InputLabel><Input name="niveau" value={formData.niveau} onChange={handleChange} /></div>
                <div><InputLabel><BookOpen size={12} style={{ marginRight: 4 }} /> Filière</InputLabel><Input name="filiere" value={formData.filiere} onChange={handleChange} /></div>
                <FullWidth><InputLabel>Bio</InputLabel><Input name="bio" value={formData.bio} onChange={handleChange} placeholder="Parlez de vous..." /></FullWidth>
              </FormGrid>
            </Section>

            <Section>
  <SectionTitle><Award size={14} /> Matières scolaires favorites</SectionTitle>
  <SkillsContainer>
    <SkillTag>Mathématiques</SkillTag>
    <SkillTag>Français</SkillTag>
    <SkillTag>Anglais</SkillTag>
    <SkillTag>Sciences</SkillTag>
    <SkillTag>Histoire-Géo</SkillTag>
    <SkillTag>Informatique</SkillTag>
    <SkillTag>Physique-Chimie</SkillTag>
    <SkillTag>Langues vivantes</SkillTag>
  </SkillsContainer>
</Section>

           <Section>
  <SectionTitle><Heart size={14} /> Centres d'intérêt</SectionTitle>
  <SkillsContainer>
    <SkillTag>Sports</SkillTag>
    <SkillTag>Musique</SkillTag>
    <SkillTag>Lecture</SkillTag>
    <SkillTag>Informatique</SkillTag>
    <SkillTag>Langues</SkillTag>
    <SkillTag>Voyages</SkillTag>
    <SkillTag>Bénévolat</SkillTag>
    <SkillTag>Art</SkillTag>
  </SkillsContainer>
</Section>
            
            <Section>
              <SectionTitle><Globe size={14} /> Liens sociaux</SectionTitle>
              <SkillsContainer>
                <SkillTag><Globe size={12} style={{ marginRight: 4 }} /> LinkedIn</SkillTag>
                <SkillTag><Code size={12} style={{ marginRight: 4 }} /> GitHub</SkillTag>
                <SkillTag><Globe size={12} style={{ marginRight: 4 }} /> Portfolio</SkillTag>
              </SkillsContainer>
            </Section>  

            <ActionButtons>
              <div style={{ display: 'flex', gap: 12 }}>
                <Button type="submit" variant="primary" disabled={saving}>
                  <Save size={16} /> {saving ? 'Enregistrement...' : 'Enregistrer'}
                </Button>
                {isEditing && <Button variant="outline" type="button" onClick={handleCancel}>Annuler</Button>}
              </div>
              <Button variant="outline" type="button" style={{ color: '#FF4444', borderColor: 'rgba(255,68,68,0.3)' }}>
                <X size={14} /> Désactiver
              </Button>
            </ActionButtons>
          </form>
        </FormContainer>
      </MainContent>
    </Container>
  );
}

export default EtudiantProfil;