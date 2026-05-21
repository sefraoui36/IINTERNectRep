// src/pages/dashboard/entreprise/EntrepriseParametres.jsx
import { useState } from 'react';
import styled from 'styled-components';
import { Globe, Bell, Shield, Save, CheckCircle, Moon, Sun, Lock } from 'lucide-react';
import { SidebarEntreprise } from '../../../components/Layout/SidebarEntreprise';
import Button from '../../../components/UI/Button';
import { Input, InputLabel } from '../../../components/UI/Input';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';
import API from '../../../services/api';

const Container = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.background};
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 32px;
  max-width: 800px;
`;

const Title = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 8px;
`;

const SettingsCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  margin-top: 24px;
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
  
  .label { font-size: 14px; color: ${p => p.theme.text.primary}; }
  .description { font-size: 11px; color: ${p => p.theme.text.secondary}; margin-top: 2px; }
`;

const Toggle = styled.button`
  width: 44px;
  height: 24px;
  border-radius: 24px;
  background: ${p => p.$active ? '#FFC107' : p => p.theme.border};
  border: none;
  cursor: pointer;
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
  width: 100%;
`;

const ActionButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 24px;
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
  z-index: 1000;
`;

function EntrepriseParametres() {
  const { user: authUser } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [saving, setSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [settings, setSettings] = useState({
    language: 'fr',
    notifications: { email: true, push: true, sms: false }
  });

  const entrepriseUser = { name: authUser?.nom_entreprise || authUser?.username || 'Entreprise' };

  const handleSave = async () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1000);
  };

  return (
    <Container>
      <SidebarEntreprise user={entrepriseUser} />
      <MainContent>
        <Title>Paramètres</Title>
        <p style={{ color: '#A1A1AA' }}>Configurez les préférences de votre entreprise</p>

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
              <Button variant={!isDark ? 'primary' : 'outline'} onClick={toggleTheme} style={{ flex: 1 }}><Sun size={16} /> Clair</Button>
              <Button variant={isDark ? 'primary' : 'outline'} onClick={toggleTheme} style={{ flex: 1 }}><Moon size={16} /> Sombre</Button>
            </div>
          </div>
        </SettingsCard>

        <SettingsCard>
          <CardTitle><Bell size={20} /> Notifications</CardTitle>
          <ToggleRow><div><div className="label">Notifications par email</div><div className="description">Recevoir les alertes par email</div></div><Toggle $active={settings.notifications.email} onClick={() => setSettings({...settings, notifications: {...settings.notifications, email: !settings.notifications.email}})} /></ToggleRow>
          <ToggleRow><div><div className="label">Notifications push</div><div className="description">Alertes en temps réel</div></div><Toggle $active={settings.notifications.push} onClick={() => setSettings({...settings, notifications: {...settings.notifications, push: !settings.notifications.push}})} /></ToggleRow>
        </SettingsCard>

        <SettingsCard>
          <CardTitle><Lock size={20} /> Sécurité</CardTitle>
          <Button variant="outline">Changer le mot de passe</Button>
        </SettingsCard>

        <ActionButtons>
          <Button variant="outline">Annuler</Button>
          <Button variant="primary" onClick={handleSave} disabled={saving}><Save size={16} /> {saving ? 'Enregistrement...' : 'Enregistrer'}</Button>
        </ActionButtons>

        {showToast && <Toast><CheckCircle size={16} /> Paramètres mis à jour</Toast>}
      </MainContent>
    </Container>
  );
}

export default EntrepriseParametres;