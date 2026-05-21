// src/pages/dashboard/association/AssociationParametres.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Globe, Bell, Shield, Database, Mail, Smartphone, 
  Moon, Sun, Save, CheckCircle, AlertCircle, RefreshCw,
  Lock, Eye, EyeOff, User, BellRing
} from 'lucide-react';
import { SidebarAssociation } from '../../../components/Layout/SidebarAssociation';
import Button from '../../../components/UI/Button';
import { Input, InputLabel } from '../../../components/UI/Input';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';
import API from '../../../services/api';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.background};
`;

const MainContent = styled.main`
  margin-left: 260px;
  min-height: 100vh;
`;

const TopAppBar = styled.header`
  position: sticky;
  top: 0;
  right: 0;
  height: 72px;
  width: 100%;
  z-index: 40;
  background: ${p => p.theme.isDark ? 'rgba(19, 19, 24, 0.85)' : 'rgba(245, 245, 249, 0.85)'};
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${p => p.theme.border};
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 32px;
`;

const Section = styled.section`
  padding: 32px;
  max-width: 900px;
  margin: 0 auto;
`;

const HeaderSection = styled.div`
  margin-bottom: 32px;
`;

const Title = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  letter-spacing: -0.5px;
`;

const Subtitle = styled.p`
  color: ${p => p.theme.text.secondary};
  margin-top: 8px;
  font-size: 14px;
`;

const SettingsCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 24px;
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const ToggleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid ${p => p.theme.border};
  
  &:last-child { border-bottom: none; }
  
  .label {
    font-size: 14px;
    color: ${p => p.theme.text.primary};
  }
  
  .description {
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
    margin-top: 2px;
  }
`;

const Toggle = styled.button`
  width: 44px;
  height: 24px;
  border-radius: 24px;
  background: ${p => p.$active ? '#FFC107' : p => p.theme.border};
  border: none;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: white;
    top: 2px;
    left: ${p => p.$active ? '22px' : '2px'};
    transition: left 0.3s;
  }
`;

const Select = styled.select`
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 10px;
  padding: 10px 16px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  width: 100%;
  cursor: pointer;
`;

const ActionButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid ${p => p.theme.border};
`;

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
  animation: ${fadeUp} 0.3s ease;
  z-index: 1000;
`;

const PasswordForm = styled.div`
  margin-top: 16px;
  padding: 16px;
  background: ${p => p.theme.background};
  border-radius: 16px;
  display: ${p => p.$show ? 'block' : 'none'};
`;

function AssociationParametres() {
  const { user: authUser } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [saving, setSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
  });
  const [settings, setSettings] = useState({
    language: 'fr',
    notifications: {
      email: true,
      push: true,
      sms: false,
      events: true,
      inscriptions: true,
      marketing: false
    },
    security: {
      twoFactor: false,
      sessionTimeout: 30
    }
  });

  const associationUser = { name: authUser?.nom_etablissement || authUser?.username || 'Association' };

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await API.get('/users/settings/');
      setSettings(prev => ({ ...prev, ...response.data }));
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await API.put('/users/settings/', settings);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async () => {
    if (passwordData.new_password !== passwordData.confirm_password) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    try {
      await API.post('/users/change-password/', {
        current_password: passwordData.current_password,
        new_password: passwordData.new_password
      });
      setShowPasswordForm(false);
      setPasswordData({ current_password: '', new_password: '', confirm_password: '' });
      alert('Mot de passe modifié avec succès');
    } catch (error) {
      alert('Erreur lors du changement de mot de passe');
    }
  };

  const toggleNotification = (key) => {
    setSettings({
      ...settings,
      notifications: {
        ...settings.notifications,
        [key]: !settings.notifications[key]
      }
    });
  };

  return (
    <Container>
      <SidebarAssociation user={associationUser} />
      <MainContent>
        <TopAppBar>
          <div style={{ width: 400 }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ThemeToggle />
          </div>
        </TopAppBar>

        <Section>
          <HeaderSection>
            <Title>Paramètres</Title>
            <Subtitle>Configurez les préférences de votre association</Subtitle>
          </HeaderSection>

          <SettingsCard>
            <CardTitle><Globe size={20} /> Préférences générales</CardTitle>
            <div style={{ marginBottom: 20 }}>
              <InputLabel>Langue</InputLabel>
              <Select value={settings.language} onChange={(e) => setSettings({...settings, language: e.target.value})}>
                <option value="fr">Français</option>
                <option value="en">English</option>
                <option value="ar">العربية</option>
              </Select>
            </div>
            <div>
              <InputLabel>Thème</InputLabel>
              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <Button variant={!isDark ? 'primary' : 'outline'} onClick={toggleTheme} style={{ flex: 1 }}>
                  <Sun size={16} /> Clair
                </Button>
                <Button variant={isDark ? 'primary' : 'outline'} onClick={toggleTheme} style={{ flex: 1 }}>
                  <Moon size={16} /> Sombre
                </Button>
              </div>
            </div>
          </SettingsCard>

          <SettingsCard>
            <CardTitle><Bell size={20} /> Notifications</CardTitle>
            <ToggleRow>
              <div>
                <div className="label">Notifications par email</div>
                <div className="description">Recevoir les alertes par email</div>
              </div>
              <Toggle $active={settings.notifications.email} onClick={() => toggleNotification('email')} />
            </ToggleRow>
            <ToggleRow>
              <div>
                <div className="label">Notifications push</div>
                <div className="description">Alertes en temps réel sur le navigateur</div>
              </div>
              <Toggle $active={settings.notifications.push} onClick={() => toggleNotification('push')} />
            </ToggleRow>
            <ToggleRow>
              <div>
                <div className="label">Nouveaux événements</div>
                <div className="description">Alertes pour les événements programmés</div>
              </div>
              <Toggle $active={settings.notifications.events} onClick={() => toggleNotification('events')} />
            </ToggleRow>
            <ToggleRow>
              <div>
                <div className="label">Nouvelles inscriptions</div>
                <div className="description">Alertes pour les inscriptions aux événements</div>
              </div>
              <Toggle $active={settings.notifications.inscriptions} onClick={() => toggleNotification('inscriptions')} />
            </ToggleRow>
          </SettingsCard>

          <SettingsCard>
            <CardTitle><Lock size={20} /> Sécurité</CardTitle>
            <ToggleRow>
              <div>
                <div className="label">Authentification à deux facteurs</div>
                <div className="description">Sécurisez votre compte avec 2FA</div>
              </div>
              <Toggle $active={settings.security.twoFactor} onClick={() => setSettings({...settings, security: {...settings.security, twoFactor: !settings.security.twoFactor}})} />
            </ToggleRow>
            <div style={{ marginTop: 16 }}>
              <InputLabel>Délai d'inactivité (minutes)</InputLabel>
              <Select value={settings.security.sessionTimeout} onChange={(e) => setSettings({...settings, security: {...settings.security, sessionTimeout: parseInt(e.target.value)}})}>
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">60 minutes</option>
                <option value="120">120 minutes</option>
              </Select>
            </div>
            <div style={{ marginTop: 20 }}>
              <Button variant="outline" onClick={() => setShowPasswordForm(!showPasswordForm)}>
                <Lock size={16} /> Changer le mot de passe
              </Button>
              <PasswordForm $show={showPasswordForm}>
                <div style={{ marginBottom: 16 }}>
                  <InputLabel>Mot de passe actuel</InputLabel>
                  <Input 
                    type="password"
                    value={passwordData.current_password}
                    onChange={(e) => setPasswordData({...passwordData, current_password: e.target.value})}
                  />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <InputLabel>Nouveau mot de passe</InputLabel>
                  <Input 
                    type="password"
                    value={passwordData.new_password}
                    onChange={(e) => setPasswordData({...passwordData, new_password: e.target.value})}
                  />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <InputLabel>Confirmer le mot de passe</InputLabel>
                  <Input 
                    type="password"
                    value={passwordData.confirm_password}
                    onChange={(e) => setPasswordData({...passwordData, confirm_password: e.target.value})}
                  />
                </div>
                <Button variant="primary" onClick={handlePasswordChange}>Changer le mot de passe</Button>
              </PasswordForm>
            </div>
          </SettingsCard>

          <SettingsCard>
            <CardTitle><Database size={20} /> Système</CardTitle>
            <Button variant="outline" style={{ width: '100%' }}>
              <RefreshCw size={16} /> Vider le cache
            </Button>
          </SettingsCard>

          <ActionButtons>
            <Button variant="outline">Annuler</Button>
            <Button variant="primary" onClick={handleSave} disabled={saving}>
              <Save size={16} /> {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </Button>
          </ActionButtons>
        </Section>

        {showToast && (
          <Toast>
            <CheckCircle size={16} /> Paramètres mis à jour avec succès
          </Toast>
        )}
      </MainContent>
    </Container>
  );
}

export default AssociationParametres;