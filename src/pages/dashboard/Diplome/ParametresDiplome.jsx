// src/pages/dashboard/diplome/ParametresDiplome.jsx
import { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { Bell, Mail, Smartphone, Globe, Save, Briefcase, Settings } from 'lucide-react';
import SidebarDiplome from '../../../components/Layout/SidebarDiplome';
import { useAuth } from "../../../context/AuthContext";
import API from "../../../services/api";
import { ThemeToggle } from "../../../components/UI/ThemeToggle";
import { useTheme } from "../../../context/ThemeContext";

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

const SettingsCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  padding: 32px;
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
  
  h3 {
    font-size: 18px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
`;

const ToggleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  
  .info {
    .label {
      font-weight: 600;
      color: ${p => p.theme.text.primary};
      margin-bottom: 4px;
    }
    .description {
      font-size: 12px;
      color: ${p => p.theme.text.secondary};
    }
  }
  
  .toggle {
    width: 48px;
    height: 24px;
    background: ${p => p.$active ? '#FBB724' : p.theme.border};
    border-radius: 12px;
    cursor: pointer;
    position: relative;
    transition: all 0.2s;
    
    &::after {
      content: '';
      position: absolute;
      width: 20px;
      height: 20px;
      background: white;
      border-radius: 50%;
      top: 2px;
      left: ${p => p.$active ? '26px' : '2px'};
      transition: all 0.2s;
    }
  }
`;

const ButtonSave = styled.button`
  margin-top: 32px;
  padding: 14px 32px;
  background: linear-gradient(135deg, #FBB724, #F9D423);
  border: none;
  border-radius: 12px;
  color: #1a1a2e;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 15px rgba(251, 183, 36, 0.3);
  }
`;

function ParametresDiplome() {
  const { user: authUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    jobAlerts: true,
    eventAlerts: true
  });

  const user = {
    name: authUser?.first_name + ' ' + authUser?.last_name || 'Diplômé',
    role: 'Diplômé',
    avatar: (authUser?.first_name?.charAt(0) || 'D') + (authUser?.last_name?.charAt(0) || 'P')
  };

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    alert('Paramètres sauvegardés');
  };

  return (
    <Container>
      <SidebarDiplome user={user} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Paramètres</h1>
            <p>Personnalisez votre expérience</p>
          </PageTitle>
          <ThemeToggle />
        </TopBar>

        <SettingsCard>
          <SettingsSection>
            <h3><Bell size={20} /> Notifications</h3>
            <ToggleRow $active={settings.emailNotifications}>
              <div className="info">
                <div className="label">Notifications par email</div>
                <div className="description">Recevez des alertes par email</div>
              </div>
              <div className="toggle" onClick={() => handleToggle('emailNotifications')} />
            </ToggleRow>
            <ToggleRow $active={settings.pushNotifications}>
              <div className="info">
                <div className="label">Notifications push</div>
                <div className="description">Recevez des notifications sur votre navigateur</div>
              </div>
              <div className="toggle" onClick={() => handleToggle('pushNotifications')} />
            </ToggleRow>
            <ToggleRow $active={settings.smsNotifications}>
              <div className="info">
                <div className="label">Notifications SMS</div>
                <div className="description">Recevez des alertes par SMS</div>
              </div>
              <div className="toggle" onClick={() => handleToggle('smsNotifications')} />
            </ToggleRow>
          </SettingsSection>

          <SettingsSection>
            <h3><Briefcase size={20} /> Alertes emploi</h3>
            <ToggleRow $active={settings.jobAlerts}>
              <div className="info">
                <div className="label">Alertes offres d'emploi</div>
                <div className="description">Recevez des offres correspondant à votre profil</div>
              </div>
              <div className="toggle" onClick={() => handleToggle('jobAlerts')} />
            </ToggleRow>
            <ToggleRow $active={settings.eventAlerts}>
              <div className="info">
                <div className="label">Alertes événements</div>
                <div className="description">Soyez informé des événements à venir</div>
              </div>
              <div className="toggle" onClick={() => handleToggle('eventAlerts')} />
            </ToggleRow>
          </SettingsSection>

          <SettingsSection>
            <h3><Globe size={20} /> Apparence</h3>
            <ToggleRow $active={theme === 'dark'}>
              <div className="info">
                <div className="label">Mode sombre</div>
                <div className="description">Passer en mode sombre</div>
              </div>
              <div className="toggle" onClick={toggleTheme} />
            </ToggleRow>
          </SettingsSection>

          <ButtonSave onClick={handleSave}>
            <Save size={18} /> Sauvegarder les paramètres
          </ButtonSave>
        </SettingsCard>
      </MainContent>
    </Container>
  );
}

export default ParametresDiplome;