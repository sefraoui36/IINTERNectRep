// src/pages/dashboard/etudiant/EtudiantParametres.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, Bell, Settings,
  Moon, Sun, Globe, Lock, Eye, EyeOff, Save, X, Shield, 
  Smartphone, Mail, BellRing, Volume2, VolumeX, Palette, Monitor,
  Sparkles, ChevronRight, Check, AlertCircle, Search, LogOut, GraduationCap 
} from 'lucide-react';
import { Sidebar } from '../../../components/Layout/Sidebar.jsx';
import { GlassCard } from '../../../components/UI/Card.jsx';
import { Button } from '../../../components/UI/Button.jsx';
import { Input, InputLabel } from '../../../components/UI/Input.jsx';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import API from '../../../services/api';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';

// ─── Animations ───────────────────────────────────────────────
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

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-20px); }
  to   { opacity: 1; transform: translateX(0); }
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
  
  .settings-icon {
    animation: ${pulse} 1s infinite;
  }
  
  span {
    font-size: 14px;
    font-weight: 600;
    color: #34D399;
  }
`;

// ─── Settings Sections ────────────────────────────────────────
const SettingsContainer = styled(GlassCard)`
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

const SettingsSection = styled.div`
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid ${p => p.theme.border};
  
  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }
`;

const SettingsTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 20px;
  color: ${p => p.theme.text.primary};

  .icon-wrap {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: ${p => p.$iconBg || 'rgba(155,89,230,0.1)'};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${p => p.$iconColor || '#9B59E6'};
  }
`;

const SettingsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SettingItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  
  .info {
    h4 {
      font-size: 15px;
      font-weight: 600;
      margin-bottom: 4px;
      color: ${p => p.theme.text.primary};
    }
    p {
      font-size: 12px;
      color: ${p => p.theme.text.secondary};
    }
  }
`;

const ToggleSwitch = styled.label`
  position: relative;
  display: inline-block;
  width: 50px;
  height: 26px;
  
  input {
    opacity: 0;
    width: 0;
    height: 0;
  }
  
  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${p => p.theme.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.2)'};
    transition: 0.3s;
    border-radius: 34px;
    
    &:before {
      position: absolute;
      content: "";
      height: 20px;
      width: 20px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: 0.3s;
      border-radius: 50%;
    }
  }
  
  input:checked + .slider {
    background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  }
  
  input:checked + .slider:before {
    transform: translateX(24px);
  }
`;

const LanguageSelect = styled.select`
  padding: 8px 16px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 10px;
  color: ${p => p.theme.text.primary};
  font-size: 13px;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: rgba(155,89,230,0.4);
  }
`;

const ThemeButtons = styled.div`
  display: flex;
  gap: 12px;
`;

const ThemeBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: ${p => p.$active ? 'rgba(155,89,230,0.15)' : p.theme.surface};
  border: 1px solid ${p => p.$active ? 'rgba(155,89,230,0.4)' : p.theme.border};
  border-radius: 10px;
  color: ${p => p.$active ? '#9B59E6' : p.theme.text.secondary};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: rgba(155,89,230,0.1);
    border-color: rgba(155,89,230,0.3);
  }
`;

const ActionButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid ${p => p.theme.border};
`;

// ─── Composant pour changer le mot de passe ─────────────────────
const PasswordModal = styled.div`
  margin-top: 16px;
  padding: 16px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PasswordInputWrapper = styled.div`
  position: relative;
  
  .eye-icon {
    position: absolute;
    right: 12px;
    top: 32px;
    background: none;
    border: none;
    color: ${p => p.theme.text.secondary};
    cursor: pointer;
    
    &:hover {
      color: ${p => p.theme.text.primary};
    }
  }
`;

// ─── Component ───────────────────────────────────────────────
function EtudiantParametres() {
  const { user: authUser } = useAuth();
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    offers: true,
    events: true,
    newsletter: false,
  });
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('fr');
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [passwordError, setPasswordError] = useState('');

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
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await API.get('/users/settings/');
      setNotifications(response.data.notifications || notifications);
      setTheme(response.data.theme || 'dark');
      setLanguage(response.data.language || 'fr');
    } catch (error) {
      console.error('Erreur chargement paramètres:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await API.put('/users/settings/', {
        notifications,
        theme,
        language
      });
      setShowSaveSuccess(true);
      setTimeout(() => setShowSaveSuccess(false), 3000);
    } catch (error) {
      alert('Erreur lors de l\'enregistrement des paramètres');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.new !== passwordData.confirm) {
      setPasswordError('Les nouveaux mots de passe ne correspondent pas');
      return;
    }
    
    if (passwordData.new.length < 6) {
      setPasswordError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }
    
    setPasswordError('');
    
    try {
      await API.post('/users/change-password/', {
        current_password: passwordData.current,
        new_password: passwordData.new
      });
      alert('Mot de passe modifié avec succès !');
      setShowPasswordModal(false);
      setPasswordData({ current: '', new: '', confirm: '' });
    } catch (error) {
      setPasswordError(error.response?.data?.error || 'Erreur lors du changement de mot de passe');
    }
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
            <h1>Paramètres</h1>
            <p>Personnalisez votre expérience sur INTERNect</p>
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
            <h2><Settings size={20} color="#FBB724" /> Préférences</h2>
            <p>Configurez vos notifications, thème et langue</p>
          </WelcomeText>
          <WelcomeBadge>
            <Sparkles size={16} className="settings-icon" color="#34D399" />
            <span>Paramètres personnalisés</span>
          </WelcomeBadge>
        </WelcomeCard>

        <SettingsContainer>
          <SettingsSection>
            <SettingsTitle $iconBg="rgba(155,89,230,0.1)" $iconColor="#9B59E6">
              <div className="icon-wrap"><Bell size={16} /></div>
              Notifications
            </SettingsTitle>
            <SettingsGrid>
              <SettingItem>
                <div className="info"><h4>Notifications par email</h4><p>Recevez les alertes par email</p></div>
                <ToggleSwitch><input type="checkbox" checked={notifications.email} onChange={() => handleToggle('email')} /><span className="slider" /></ToggleSwitch>
              </SettingItem>
              <SettingItem>
                <div className="info"><h4>Notifications push</h4><p>Alertes en temps réel</p></div>
                <ToggleSwitch><input type="checkbox" checked={notifications.push} onChange={() => handleToggle('push')} /><span className="slider" /></ToggleSwitch>
              </SettingItem>
              <SettingItem>
                <div className="info"><h4>Notifications SMS</h4><p>Recevez des SMS importants</p></div>
                <ToggleSwitch><input type="checkbox" checked={notifications.sms} onChange={() => handleToggle('sms')} /><span className="slider" /></ToggleSwitch>
              </SettingItem>
              <SettingItem>
                <div className="info"><h4>Nouvelles offres</h4><p>Alertes correspondant à votre profil</p></div>
                <ToggleSwitch><input type="checkbox" checked={notifications.offers} onChange={() => handleToggle('offers')} /><span className="slider" /></ToggleSwitch>
              </SettingItem>
            </SettingsGrid>
          </SettingsSection>

          <SettingsSection>
            <SettingsTitle $iconBg="rgba(89,168,230,0.1)" $iconColor="#59A8E6">
              <div className="icon-wrap"><Globe size={16} /></div>
              Apparence et langue
            </SettingsTitle>
            <SettingsGrid>
              <SettingItem>
                <div className="info"><h4>Thème</h4><p>Choisissez votre thème préféré</p></div>
                <ThemeButtons>
                  <ThemeBtn $active={theme === 'light'} onClick={() => setTheme('light')}><Sun size={14} /> Clair</ThemeBtn>
                  <ThemeBtn $active={theme === 'dark'} onClick={() => setTheme('dark')}><Moon size={14} /> Sombre</ThemeBtn>
                  <ThemeBtn $active={theme === 'system'} onClick={() => setTheme('system')}><Monitor size={14} /> Système</ThemeBtn>
                </ThemeButtons>
              </SettingItem>
              <SettingItem>
                <div className="info"><h4>Langue</h4><p>Choisissez votre langue</p></div>
                <LanguageSelect value={language} onChange={(e) => setLanguage(e.target.value)}>
                  <option value="fr">Français</option>
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </LanguageSelect>
              </SettingItem>
            </SettingsGrid>
          </SettingsSection>

          <SettingsSection>
            <SettingsTitle $iconBg="rgba(52,211,153,0.1)" $iconColor="#34D399">
              <div className="icon-wrap"><Lock size={16} /></div>
              Sécurité
            </SettingsTitle>
            <SettingsGrid>
              <SettingItem>
                <div className="info"><h4>Authentification à deux facteurs</h4><p>Renforcez la sécurité de votre compte</p></div>
                <ToggleSwitch><input type="checkbox" onChange={() => {}} /><span className="slider" /></ToggleSwitch>
              </SettingItem>
              <SettingItem>
                <div className="info"><h4>Notifications de connexion</h4><p>Alertes lors de nouvelles connexions</p></div>
                <ToggleSwitch><input type="checkbox" defaultChecked onChange={() => {}} /><span className="slider" /></ToggleSwitch>
              </SettingItem>
              <SettingItem>
                <div className="info"><h4>Changer le mot de passe</h4><p>Mettez à jour votre mot de passe</p></div>
                <Button variant="outline" size="small" onClick={() => setShowPasswordModal(!showPasswordModal)}>
                  <Lock size={14} /> Modifier
                </Button>
              </SettingItem>
            </SettingsGrid>
            
            {showPasswordModal && (
              <PasswordModal>
                <PasswordInputWrapper>
                  <InputLabel>Mot de passe actuel</InputLabel>
                  <Input 
                    type={showCurrentPassword ? 'text' : 'password'} 
                    placeholder="Entrez votre mot de passe actuel"
                    value={passwordData.current}
                    onChange={(e) => setPasswordData({...passwordData, current: e.target.value})}
                  />
                  <button type="button" className="eye-icon" onClick={() => setShowCurrentPassword(!showCurrentPassword)}>
                    {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </PasswordInputWrapper>
                
                <PasswordInputWrapper>
                  <InputLabel>Nouveau mot de passe</InputLabel>
                  <Input 
                    type={showNewPassword ? 'text' : 'password'} 
                    placeholder="Nouveau mot de passe (min. 6 caractères)"
                    value={passwordData.new}
                    onChange={(e) => setPasswordData({...passwordData, new: e.target.value})}
                  />
                  <button type="button" className="eye-icon" onClick={() => setShowNewPassword(!showNewPassword)}>
                    {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </PasswordInputWrapper>
                
                <PasswordInputWrapper>
                  <InputLabel>Confirmer le nouveau mot de passe</InputLabel>
                  <Input 
                    type={showConfirmPassword ? 'text' : 'password'} 
                    placeholder="Confirmez votre nouveau mot de passe"
                    value={passwordData.confirm}
                    onChange={(e) => setPasswordData({...passwordData, confirm: e.target.value})}
                  />
                  <button type="button" className="eye-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </PasswordInputWrapper>
                
                {passwordError && (
                  <div style={{ color: '#FF4444', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <AlertCircle size={14} /> {passwordError}
                  </div>
                )}
                
                <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
                  <Button variant="outline" size="small" onClick={() => setShowPasswordModal(false)}>Annuler</Button>
                  <Button size="small" onClick={handleChangePassword}>Mettre à jour</Button>
                </div>
              </PasswordModal>
            )}
          </SettingsSection>

          <ActionButtons>
            <Button variant="primary" onClick={handleSave} disabled={saving}>
              <Save size={16} /> {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </Button>
            <Button variant="outline"><X size={16} /> Annuler</Button>
          </ActionButtons>

          {showSaveSuccess && (
            <div style={{ position: 'fixed', bottom: 20, right: 20, background: '#34D399', color: '#0A0A0F', padding: '12px 24px', borderRadius: 12, animation: `${fadeUp} 0.3s ease` }}>
              <Check size={16} style={{ marginRight: 8 }} /> Paramètres enregistrés avec succès
            </div>
          )}
        </SettingsContainer>
      </MainContent>
    </Container>
  );
}

export default EtudiantParametres;