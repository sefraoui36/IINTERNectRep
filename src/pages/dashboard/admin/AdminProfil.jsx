// src/pages/dashboard/admin/AdminProfil.jsx
import { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  User, Mail, Phone, MapPin, Camera, Save, Edit2, 
  Shield, Clock, CheckCircle, Globe, Lock, Bell
} from 'lucide-react';
import { SidebarAdmin } from '../../../components/Layout/SidebarAdmin';
import { Button } from '../../../components/UI/Button';
import { Input, InputLabel } from '../../../components/UI/Input';
import { useAuth } from '../../../context/AuthContext';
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
const ProfileGrid = styled.div`
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProfileCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  text-align: center;
`;

const Avatar = styled.div`
  width: 120px;
  height: 120px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FFC107, #F9D423);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  color: #0A0A0F;
  position: relative;
  cursor: pointer;
  
  &:hover .overlay {
    opacity: 1;
  }
  
  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.6);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s;
  }
`;

const InfoCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 24px;
`;

const InfoTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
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
  animation: ${fadeUp} 0.3s ease;
  z-index: 1000;
`;

function AdminProfil() {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    fullName: ''
  });

  const adminUser = { name: authUser?.username || 'Admin System' };
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await API.get('/users/profile/');
      setFormData({
        username: response.data.username || '',
        email: response.data.email || '',
        phone: response.data.phone || '',
        fullName: `${response.data.first_name || ''} ${response.data.last_name || ''}`.trim()
      });
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await API.put('/users/update-profile/', formData);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Container>
      <SidebarAdmin user={adminUser} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Mon profil</h1>
            <p>Gérez vos informations personnelles</p>
          </PageTitle>
          <TopBarActions>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <ProfileGrid>
          <div>
            <ProfileCard>
              <Avatar onClick={handleAvatarClick}>
                A
                <div className="overlay">
                  <Camera size={24} color="white" />
                </div>
              </Avatar>
              <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/*" />
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{formData.username || 'Admin System'}</h3>
              <p style={{ fontSize: 13, color: '#A1A1AA', marginBottom: 16 }}>Super Administrateur</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ padding: '4px 10px', background: 'rgba(52,211,153,0.1)', borderRadius: 20, fontSize: 11, color: '#34D399' }}><Shield size={12} /> Super Admin</span>
                <span style={{ padding: '4px 10px', background: 'rgba(155,89,230,0.1)', borderRadius: 20, fontSize: 11, color: '#9B59E6' }}><CheckCircle size={12} /> Vérifié</span>
              </div>
            </ProfileCard>

            <InfoCard>
              <InfoTitle><Clock size={16} /> Informations</InfoTitle>
              <div style={{ spaceY: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${p => p.theme.border}` }}>
                  <span style={{ color: '#A1A1AA' }}>Membre depuis</span>
                  <span style={{ color: '#E4E1E9' }}>Janvier 2024</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${p => p.theme.border}` }}>
                  <span style={{ color: '#A1A1AA' }}>Dernière connexion</span>
                  <span style={{ color: '#E4E1E9' }}>Aujourd'hui à 14:30</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                  <span style={{ color: '#A1A1AA' }}>Rôle</span>
                  <span style={{ color: '#FFC107' }}>Administrateur</span>
                </div>
              </div>
            </InfoCard>
          </div>

          <div>
            <InfoCard>
              <InfoTitle><User size={16} /> Informations personnelles</InfoTitle>
              <FormGrid>
                <div>
                  <InputLabel>Nom d'utilisateur</InputLabel>
                  <Input 
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    placeholder="username"
                  />
                </div>
                <div>
                  <InputLabel>Nom complet</InputLabel>
                  <Input 
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    placeholder="Nom complet"
                  />
                </div>
                <div>
                  <InputLabel>Email</InputLabel>
                  <Input 
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <InputLabel>Téléphone</InputLabel>
                  <Input 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+212 XXX XXX XXX"
                  />
                </div>
              </FormGrid>
              <ActionButtons>
                <Button variant="outline">Annuler</Button>
                <Button variant="primary" onClick={handleSave} disabled={saving}>
                  <Save size={16} /> {saving ? 'Enregistrement...' : 'Enregistrer'}
                </Button>
              </ActionButtons>
            </InfoCard>

            <InfoCard>
              <InfoTitle><Lock size={16} /> Sécurité</InfoTitle>
              <Button variant="outline">Changer le mot de passe</Button>
            </InfoCard>
          </div>
        </ProfileGrid>

        {showToast && (
          <Toast>
            <CheckCircle size={16} /> Profil mis à jour avec succès
          </Toast>
        )}
      </MainContent>
    </Container>
  );
}

export default AdminProfil;