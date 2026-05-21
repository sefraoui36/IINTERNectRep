// src/pages/dashboard/admin/AdminParametres.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Globe, Bell, Shield, Database, Mail, Smartphone, 
  Moon, Sun, Save, CheckCircle, AlertCircle, RefreshCw
} from 'lucide-react';
import { SidebarAdmin } from '../../../components/Layout/SidebarAdmin';
import { Button } from '../../../components/UI/Button';
import { Input, InputLabel } from '../../../components/UI/Input';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';  // ← CORRECTION : import depuis ThemeContext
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
  padding: 28px 36px 48px;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  animation: ${fadeUp} 0.4s ease both;
`;

const PageTitle = styled.div`
  h1 {
    font-size: 26px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
  }
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-top: 4px;
  }
`;

const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const SettingsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const SettingsCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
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
  background: ${p => p.theme.surface};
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
  margin-top: 32px;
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

function AdminParametres() {
  const { user: authUser } = useAuth();
  const { isDark, toggleTheme } = useTheme();  // ← CORRECTION : utilisation correcte
  const [saving, setSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [settings, setSettings] = useState({
    language: 'fr',
    notifications: {
      email: true,
      push: true,
      sms: false,
      offers: true,
      events: true,
      security: true
    },
    security: {
      twoFactor: false,
      sessionTimeout: 30
    }
  });

  const adminUser = { name: authUser?.username || 'Admin System' };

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
      <SidebarAdmin user={adminUser} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Paramètres</h1>
            <p>Configurez vos préférences et options système</p>
          </PageTitle>
          <TopBarActions>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <SettingsGrid>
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
                <div className="description">Alertes en temps réel</div>
              </div>
              <Toggle $active={settings.notifications.push} onClick={() => toggleNotification('push')} />
            </ToggleRow>
            <ToggleRow>
              <div>
                <div className="label">Offres et stages</div>
                <div className="description">Nouvelles offres correspondant à votre profil</div>
              </div>
              <Toggle $active={settings.notifications.offers} onClick={() => toggleNotification('offers')} />
            </ToggleRow>
            <ToggleRow>
              <div>
                <div className="label">Événements</div>
                <div className="description">Nouveaux événements et rappels</div>
              </div>
              <Toggle $active={settings.notifications.events} onClick={() => toggleNotification('events')} />
            </ToggleRow>
          </SettingsCard>

          <SettingsCard>
            <CardTitle><Shield size={20} /> Sécurité</CardTitle>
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
          </SettingsCard>

          <SettingsCard>
            <CardTitle><Database size={20} /> Système</CardTitle>
            <ToggleRow>
              <div>
                <div className="label">Mode maintenance</div>
                <div className="description">Désactiver l'accès public temporairement</div>
              </div>
              <Toggle $active={false} />
            </ToggleRow>
            <Button variant="outline" style={{ marginTop: 16, width: '100%' }}>
              <RefreshCw size={16} /> Vider le cache
            </Button>
          </SettingsCard>
        </SettingsGrid>

        <ActionButtons>
          <Button variant="outline">Annuler</Button>
          <Button variant="primary" onClick={handleSave} disabled={saving}>
            <Save size={16} /> {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
          </Button>
        </ActionButtons>

        {showToast && (
          <Toast>
            <CheckCircle size={16} /> Paramètres mis à jour avec succès
          </Toast>
        )}
      </MainContent>
    </Container>
  );
}

export default AdminParametres;