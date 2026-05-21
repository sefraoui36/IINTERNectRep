// src/pages/dashboard/universite/UniversiteProfil.jsx
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, TrendingUp, 
  Sparkles, Bell, Search, ArrowUpRight, Users, Eye, Award,
  ChevronRight, Zap, Settings, GraduationCap, MapPin, Clock,
  Edit, Save, X, Camera, Mail, Phone, Globe, Building2, Plus, Trash2,
  CheckCircle, AlertCircle, BookOpen, Heart, Target, BarChart3, Activity,
  Upload, Eye as EyeIcon ,Star
} from 'lucide-react';
import { SidebarUniversite } from '../../../components/Layout/SidebarUniversite.jsx';
import { GlassCard } from '../../../components/UI/Card.jsx';
import { Button } from '../../../components/UI/Button.jsx';
import { Input, InputLabel } from '../../../components/UI/Input.jsx';
import { useAuth } from '../../../context/AuthContext';
import API from '../../../services/api';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';

// ─── Animations ───────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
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
  margin-bottom: 28px;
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
  width: 260px;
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

// ─── Profile Header ───────────────────────────────────────────
const ProfileHeader = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  padding: 32px;
  margin-bottom: 32px;
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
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
  }
`;

const AvatarSection = styled.div`
  position: relative;
  cursor: pointer;
  
  &:hover .overlay {
    opacity: 1;
  }
`;

const Avatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  color: white;
  position: relative;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const AvatarOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  opacity: 0;
  transition: opacity 0.3s;
  cursor: pointer;
`;

const ProfileInfo = styled.div`
  flex: 1;
  
  h2 {
    font-size: 28px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }
  
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    background: rgba(89, 168, 230, 0.1);
    border-radius: 30px;
    font-size: 12px;
    color: #59A8E6;
    margin-bottom: 16px;
  }
  
  .location {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 16px;
  }
  
  .stats {
    display: flex;
    gap: 32px;
    margin-top: 16px;
    
    .stat {
      .value {
        font-size: 24px;
        font-weight: 700;
        color: ${p => p.theme.text.primary};
      }
      .label {
        font-size: 12px;
        color: ${p => p.theme.text.secondary};
      }
    }
  }
`;

// ─── Stats Cards ──────────────────────────────────────────────
const StatsCardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
`;

const StatsCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-2px);
    border-color: #9B59E6;
  }
  
  .icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: rgba(155,89,230,0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #9B59E6;
  }
  
  .info {
    flex: 1;
    
    .value {
      font-size: 24px;
      font-weight: 700;
      color: ${p => p.theme.text.primary};
    }
    
    .label {
      font-size: 12px;
      color: ${p => p.theme.text.secondary};
    }
    
    .trend {
      font-size: 11px;
      color: #34D399;
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 4px;
    }
  }
`;

// ─── Charts Section ───────────────────────────────────────────
const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 24px;
`;

const ChartCard = styled(GlassCard)`
  padding: 24px;
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  
  h3 {
    font-size: 16px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${p => p.theme.text.primary};
  }
  
  select {
    background: ${p => p.theme.surface};
    border: 1px solid ${p => p.theme.border};
    border-radius: 8px;
    padding: 6px 12px;
    font-size: 12px;
    color: ${p => p.theme.text.primary};
    cursor: pointer;
  }
`;

const ChartContainer = styled.div`
  height: 200px;
  position: relative;
`;

const BarChart = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 16px;
  height: 160px;
  margin-top: 20px;
`;

const Bar = styled.div`
  flex: 1;
  background: linear-gradient(180deg, #9B59E6, #7B3FCA);
  border-radius: 8px 8px 0 0;
  height: ${p => p.$height}%;
  transition: height 0.5s ease;
  position: relative;
  cursor: pointer;
  
  &:hover {
    background: linear-gradient(180deg, #FBB724, #F59E0B);
    
    .tooltip {
      opacity: 1;
      transform: translateY(-20px);
    }
  }
  
  .tooltip {
    position: absolute;
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%) translateY(-10px);
    background: ${p => p.theme.surface};
    border: 1px solid ${p => p.theme.border};
    border-radius: 8px;
    padding: 4px 8px;
    font-size: 11px;
    white-space: nowrap;
    opacity: 0;
    transition: all 0.3s;
    pointer-events: none;
    color: ${p => p.theme.text.primary};
  }
`;

const BarLabel = styled.div`
  text-align: center;
  font-size: 11px;
  color: ${p => p.theme.text.secondary};
  margin-top: 8px;
`;

// ─── Section Container ────────────────────────────────────────
const Section = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 24px;
`;

const SectionTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 20px;
  
  .icon {
    color: #9B59E6;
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

const StyledTextArea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
  resize: vertical;
  min-height: 100px;

  &:focus {
    border-color: #9B59E6;
  }
`;

// ─── Preview Card ─────────────────────────────────────────────
const PreviewCard = styled.div`
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  margin-top: 20px;
  
  h4 {
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
    color: #59A8E6;
  }
`;

const PreviewUniversityCard = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px;
  background: ${p => p.theme.surface};
  border-radius: 12px;
  
  .logo {
    width: 60px;
    height: 60px;
    border-radius: 12px;
    background: linear-gradient(135deg, #9B59E6, #7B3FCA);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    font-weight: 700;
    color: white;
  }
  
  .info {
    flex: 1;
    
    h5 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 4px;
    }
    
    .location {
      font-size: 12px;
      color: ${p => p.theme.text.secondary};
      display: flex;
      align-items: center;
      gap: 4px;
      margin-bottom: 8px;
    }
    
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      
      span {
        font-size: 10px;
        padding: 2px 8px;
        background: rgba(155,89,230,0.1);
        border-radius: 20px;
        color: #9B59E6;
      }
    }
  }
`;

// ─── Action Buttons ───────────────────────────────────────────
const ActionButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid ${p => p.theme.border};
`;

// ─── Toast Message ────────────────────────────────────────────
const Toast = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #34D399;
  color: #0A0A0F;
  padding: 12px 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  animation: ${fadeUp} 0.3s ease;
  z-index: 1000;
`;

// ─── Component ────────────────────────────────────────────────
function UniversiteProfil() {
  const { user: authUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [stats, setStats] = useState({
    totalEtudiants: 0,
    evolutionEtudiants: '+12%',
    offresPubliees: 0,
    evolutionOffres: '+8%',
    tauxRemplissage: 0,
    evolutionRemplissage: '+5%',
    satisfaction: 0,
    evolutionSatisfaction: '+3%'
  });
  const [monthlyData, setMonthlyData] = useState([
    { month: 'Jan', offres: 4, candidatures: 12 },
    { month: 'Fév', offres: 6, candidatures: 18 },
    { month: 'Mar', offres: 8, candidatures: 24 },
    { month: 'Avr', offres: 12, candidatures: 35 },
    { month: 'Mai', offres: 15, candidatures: 42 },
    { month: 'Juin', offres: 18, candidatures: 56 }
  ]);
  const [chartType, setChartType] = useState('offres');
  
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    phone: '',
    site_web: '',
    adresse: '',
    description: '',
    filieres: [],
    nbr_etudiants: '',
    annee_creation: ''
  });
  const [newFiliere, setNewFiliere] = useState('');
  
  const fileInputRef = useRef(null);

  const user = { 
    name: authUser?.nom_etablissement || authUser?.username || 'Université Hassan II', 
    role: 'Établissement certifié' 
  };

  useEffect(() => {
    fetchProfile();
    fetchStatsData();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await API.get('/users/profile/');
      setFormData({
        nom: response.data.nom_etablissement || '',
        email: response.data.email || '',
        phone: response.data.phone || '',
        site_web: response.data.site_web || '',
        adresse: response.data.adresse || '',
        description: response.data.description_etablissement || '',
        filieres: response.data.filieres_proposees ? response.data.filieres_proposees.split(',') : [],
        nbr_etudiants: response.data.nombre_etudiants || '',
        annee_creation: response.data.annee_creation || ''
      });
    } catch (error) {
      console.error('Erreur chargement profil:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStatsData = async () => {
    try {
      const response = await API.get('/universite/stats/');
      setStats({
        totalEtudiants: response.data.nombre_etudiants || 5420,
        evolutionEtudiants: '+12%',
        offresPubliees: response.data.offres || 24,
        evolutionOffres: '+8%',
        tauxRemplissage: response.data.taux_remplissage || 78,
        evolutionRemplissage: '+5%',
        satisfaction: response.data.satisfaction || 4.8,
        evolutionSatisfaction: '+3%'
      });
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await API.put('/users/update-profile/', {
        nom_etablissement: formData.nom,
        email: formData.email,
        phone: formData.phone,
        site_web: formData.site_web,
        adresse: formData.adresse,
        description_etablissement: formData.description,
        filieres_proposees: formData.filieres.join(','),
        nombre_etudiants: formData.nbr_etudiants,
        annee_creation: formData.annee_creation
      });
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  const handleAddFiliere = () => {
    if (newFiliere && !formData.filieres.includes(newFiliere)) {
      setFormData({
        ...formData,
        filieres: [...formData.filieres, newFiliere]
      });
      setNewFiliere('');
    }
  };

  const handleRemoveFiliere = (filiere) => {
    setFormData({
      ...formData,
      filieres: formData.filieres.filter(f => f !== filiere)
    });
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview(previewUrl);
    
    const formDataUpload = new FormData();
    formDataUpload.append('avatar', file);
    
    try {
      await API.put('/users/profile/avatar/', formDataUpload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      console.error('Erreur upload avatar:', error);
    }
  };

  const maxHeight = Math.max(...monthlyData.map(d => chartType === 'offres' ? d.offres : d.candidatures));

  if (loading) {
    return (
      <Container>
        <FloatingShape size="200px" top="20%" right="-60px" duration="25s" />
        <SidebarUniversite user={user} />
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
      
      <SidebarUniversite user={user} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Profil de l'établissement</h1>
            <p>Gérez les informations publiques de votre université</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={15} />
              <span>Rechercher...</span>
            </SearchBar>
            <NotifBtn><Bell size={18} /></NotifBtn>
            <SettingsBtn><Settings size={18} /></SettingsBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        {/* Profile Header */}
        <ProfileHeader>
          <AvatarSection onClick={handleAvatarClick}>
            <Avatar>
              {avatarPreview ? (
                <img src={avatarPreview} alt="Avatar" />
              ) : (
                formData.nom?.charAt(0) || 'U'
              )}
            </Avatar>
            <AvatarOverlay className="overlay">
              <Camera size={24} color="white" />
            </AvatarOverlay>
            <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/*" onChange={handleAvatarUpload} />
          </AvatarSection>
          <ProfileInfo>
            <h2>{formData.nom || 'Nom de l\'université'}</h2>
            <div className="badge">
              <GraduationCap size={12} /> Établissement d'enseignement supérieur certifié
            </div>
            <div className="location">
              <MapPin size={14} /> {formData.adresse || 'Adresse non renseignée'}
            </div>
            <div className="stats">
              <div className="stat">
                <div className="value">{formData.nbr_etudiants || '0'}</div>
                <div className="label">Étudiants</div>
              </div>
              <div className="stat">
                <div className="value">{formData.filieres?.length || 0}</div>
                <div className="label">Filières</div>
              </div>
              <div className="stat">
                <div className="value">{formData.annee_creation || '-'}</div>
                <div className="label">Année création</div>
              </div>
            </div>
          </ProfileInfo>
        </ProfileHeader>

        {/* Stats Cards */}
        <StatsCardsGrid>
          <StatsCard>
            <div className="icon"><Users size={24} /></div>
            <div className="info">
              <div className="value">{stats.totalEtudiants}</div>
              <div className="label">Total étudiants</div>
              <div className="trend"><TrendingUp size={12} /> {stats.evolutionEtudiants}</div>
            </div>
          </StatsCard>
          <StatsCard>
            <div className="icon"><Briefcase size={24} /></div>
            <div className="info">
              <div className="value">{stats.offresPubliees}</div>
              <div className="label">Offres publiées</div>
              <div className="trend"><TrendingUp size={12} /> {stats.evolutionOffres}</div>
            </div>
          </StatsCard>
          <StatsCard>
            <div className="icon"><Target size={24} /></div>
            <div className="info">
              <div className="value">{stats.tauxRemplissage}%</div>
              <div className="label">Taux de remplissage</div>
              <div className="trend"><TrendingUp size={12} /> {stats.evolutionRemplissage}</div>
            </div>
          </StatsCard>
          <StatsCard>
            <div className="icon"><Star size={24} /></div>
            <div className="info">
              <div className="value">{stats.satisfaction}/5</div>
              <div className="label">Satisfaction</div>
              <div className="trend"><TrendingUp size={12} /> {stats.evolutionSatisfaction}</div>
            </div>
          </StatsCard>
        </StatsCardsGrid>

        {/* Charts */}
        <ChartsGrid>
          <ChartCard>
            <ChartHeader>
              <h3><BarChart3 size={16} /> Évolution des activités</h3>
              <select value={chartType} onChange={(e) => setChartType(e.target.value)}>
                <option value="offres">Offres publiées</option>
                <option value="candidatures">Candidatures reçues</option>
              </select>
            </ChartHeader>
            <ChartContainer>
              <BarChart>
                {monthlyData.map((data, idx) => {
                  const value = chartType === 'offres' ? data.offres : data.candidatures;
                  const height = (value / maxHeight) * 100;
                  return (
                    <div key={idx} style={{ flex: 1, textAlign: 'center' }}>
                      <Bar $height={height}>
                        <div className="tooltip">{value}</div>
                      </Bar>
                      <BarLabel>{data.month}</BarLabel>
                    </div>
                  );
                })}
              </BarChart>
            </ChartContainer>
          </ChartCard>

          <ChartCard>
            <ChartHeader>
              <h3><Activity size={16} /> Activité récente</h3>
              <button style={{ background: 'none', border: 'none', color: '#9B59E6', cursor: 'pointer' }}>Voir tout</button>
            </ChartHeader>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#9B59E6' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13 }}>Nouvelle candidature pour "Stage Développeur"</p>
                  <span style={{ fontSize: 11, color: '#A1A1AA' }}>Il y a 2 heures</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#59A8E6' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13 }}>5 étudiants inscrits au "Forum des Métiers"</p>
                  <span style={{ fontSize: 11, color: '#A1A1AA' }}>Il y a 5 heures</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#FBB724' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13 }}>Nouvelle offre publiée "Assistant Administratif"</p>
                  <span style={{ fontSize: 11, color: '#A1A1AA' }}>Hier</span>
                </div>
              </div>
            </div>
          </ChartCard>
        </ChartsGrid>

        {/* Informations Générales */}
        <Section>
          <SectionTitle>
            <Building2 className="icon" size={20} />
            Informations générales
          </SectionTitle>
          <FormGrid>
            <div>
              <InputLabel>Nom de l'établissement</InputLabel>
              <Input 
                value={formData.nom}
                onChange={(e) => setFormData({...formData, nom: e.target.value})}
                placeholder="Nom de l'université"
              />
            </div>
            <div>
              <InputLabel>Année de création</InputLabel>
              <Input 
                value={formData.annee_creation}
                onChange={(e) => setFormData({...formData, annee_creation: e.target.value})}
                placeholder="Ex: 1992"
              />
            </div>
            <div>
              <InputLabel>Email</InputLabel>
              <Input 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="contact@universite.ma"
              />
            </div>
            <div>
              <InputLabel>Téléphone</InputLabel>
              <Input 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="+212 5 22 33 44 55"
              />
            </div>
            <div>
              <InputLabel>Site web</InputLabel>
              <Input 
                value={formData.site_web}
                onChange={(e) => setFormData({...formData, site_web: e.target.value})}
                placeholder="https://www.universite.ma"
              />
            </div>
            <div>
              <InputLabel>Nombre d'étudiants</InputLabel>
              <Input 
                value={formData.nbr_etudiants}
                onChange={(e) => setFormData({...formData, nbr_etudiants: e.target.value})}
                placeholder="Ex: 5000"
              />
            </div>
            <div>
              <InputLabel>Adresse</InputLabel>
              <Input 
                value={formData.adresse}
                onChange={(e) => setFormData({...formData, adresse: e.target.value})}
                placeholder="Adresse complète"
              />
            </div>
            <FullWidth>
              <InputLabel>Description</InputLabel>
              <StyledTextArea 
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Description de l'établissement..."
              />
            </FullWidth>
          </FormGrid>
        </Section>

        {/* Filières */}
        <Section>
          <SectionTitle>
            <BookOpen className="icon" size={20} />
            Filières proposées
          </SectionTitle>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
            <Input 
              value={newFiliere}
              onChange={(e) => setNewFiliere(e.target.value)}
              placeholder="Nouvelle filière"
              style={{ flex: 1 }}
              onKeyPress={(e) => e.key === 'Enter' && handleAddFiliere()}
            />
            <Button onClick={handleAddFiliere}>
              <Plus size={16} /> Ajouter
            </Button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {formData.filieres?.map((filiere, index) => (
              <span key={index} style={{
                padding: '6px 14px',
                background: 'rgba(155,89,230,0.1)',
                border: '1px solid rgba(155,89,230,0.2)',
                borderRadius: '30px',
                fontSize: '13px',
                color: '#9B59E6',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                {filiere}
                <X size={14} style={{ cursor: 'pointer' }} onClick={() => handleRemoveFiliere(filiere)} />
              </span>
            ))}
          </div>
        </Section>

        {/* Aperçu public */}
        <Section>
          <SectionTitle>
            <EyeIcon className="icon" size={20} />
            Aperçu public
          </SectionTitle>
          <PreviewCard>
            <h4><EyeIcon size={14} /> Ce que les étudiants verront</h4>
            <PreviewUniversityCard>
              <div className="logo">
                {formData.nom?.charAt(0) || 'U'}
              </div>
              <div className="info">
                <h5>{formData.nom || 'Nom de l\'université'}</h5>
                <div className="location">
                  <MapPin size={12} /> {formData.adresse || 'Adresse non renseignée'}
                </div>
                <div className="tags">
                  {formData.filieres?.slice(0, 3).map((filiere, idx) => (
                    <span key={idx}>{filiere}</span>
                  ))}
                  {formData.filieres?.length > 3 && <span>+{formData.filieres.length - 3}</span>}
                </div>
              </div>
            </PreviewUniversityCard>
            <p style={{ fontSize: 12, color: '#A1A1AA', marginTop: 12, textAlign: 'center' }}>
              Ces informations apparaîtront dans la section "Universités" pour les étudiants
            </p>
          </PreviewCard>
        </Section>

        {/* Action Buttons */}
        <ActionButtons>
          <Button variant="outline" onClick={() => navigate('/dashboard/universite')}>
            Annuler
          </Button>
          <Button variant="primary" onClick={handleSave} disabled={saving}>
            <Save size={16} /> {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
          </Button>
        </ActionButtons>

        {showToast && (
          <Toast>
            <CheckCircle size={16} /> Profil mis à jour avec succès
          </Toast>
        )}
      </MainContent>
    </Container>
  );
}

export default UniversiteProfil;