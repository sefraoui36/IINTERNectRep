// src/pages/diplome/ProfilDiplome.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { User, Mail, Phone, MapPin, Briefcase, GraduationCap, Save, Edit2 } from 'lucide-react';

import SidebarDiplome from '../../../components/Layout/SidebarDiplome';
import { ThemeToggle } from "../../../components/UI/ThemeToggle";
import { useAuth } from "../../../context/AuthContext";
import API from "../../../services/api";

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

const ProfileCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  padding: 32px;
`;

const AvatarSection = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid ${p => p.theme.border};
`;

const Avatar = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, #9B59E6, #FBB724);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: 700;
  color: white;
`;

const AvatarInfo = styled.div`
  h2 {
    font-size: 24px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
  }
  p {
    color: ${p => p.theme.text.secondary};
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  
  label {
    font-size: 13px;
    font-weight: 600;
    color: ${p => p.theme.text.secondary};
  }
  
  input, select {
    padding: 12px;
    background: ${p => p.theme.background};
    border: 1px solid ${p => p.theme.border};
    border-radius: 12px;
    color: ${p => p.theme.text.primary};
    font-size: 14px;
    
    &:focus {
      outline: none;
      border-color: #9B59E6;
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

function ProfilDiplome() {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    ville: '',
    niveau_etudes: '',
    filiere: '',
    experience: '',
    competences: ''
  });

  const user = {
    name: authUser?.first_name + ' ' + authUser?.last_name || 'Diplômé',
    role: 'Diplômé',
    avatar: authUser?.avatar || 'DP'
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await API.get('/users/profile/');
      const data = response.data;
      setFormData({
        first_name: data.first_name || '',
        last_name: data.last_name || '',
        email: data.email || '',
        phone: data.phone || '',
        ville: data.ville || '',
        niveau_etudes: data.niveau_etudes || '',
        filiere: data.filiere || '',
        experience: data.experience || '',
        competences: data.competences || ''
      });
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.put('/users/update-profile/', formData);
      alert('Profil mis à jour avec succès');
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la mise à jour');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Container>
      <SidebarDiplome user={user} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Mon profil</h1>
            <p>Gérez vos informations personnelles</p>
          </PageTitle>
          <ThemeToggle />
        </TopBar>

        <ProfileCard>
          <AvatarSection>
            <Avatar>{user.avatar}</Avatar>
            <AvatarInfo>
              <h2>{formData.first_name} {formData.last_name}</h2>
              <p>Diplômé • Recherche active</p>
            </AvatarInfo>
          </AvatarSection>

          <form onSubmit={handleSubmit}>
            <FormGrid>
              <FormGroup>
                <label>Prénom</label>
                <input name="first_name" value={formData.first_name} onChange={handleChange} />
              </FormGroup>
              <FormGroup>
                <label>Nom</label>
                <input name="last_name" value={formData.last_name} onChange={handleChange} />
              </FormGroup>
              <FormGroup>
                <label>Email</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange} />
              </FormGroup>
              <FormGroup>
                <label>Téléphone</label>
                <input name="phone" value={formData.phone} onChange={handleChange} />
              </FormGroup>
              <FormGroup>
                <label>Ville</label>
                <input name="ville" value={formData.ville} onChange={handleChange} />
              </FormGroup>
              <FormGroup>
                <label>Niveau d'études</label>
                <select name="niveau_etudes" value={formData.niveau_etudes} onChange={handleChange}>
                  <option value="">Sélectionner</option>
                  <option value="Bac+3">Bac+3 (Licence)</option>
                  <option value="Bac+5">Bac+5 (Master)</option>
                  <option value="Bac+8">Bac+8 (Doctorat)</option>
                </select>
              </FormGroup>
              <FormGroup>
                <label>Filière</label>
                <input name="filiere" value={formData.filiere} onChange={handleChange} />
              </FormGroup>
              <FormGroup>
                <label>Expérience (années)</label>
                <input name="experience" value={formData.experience} onChange={handleChange} />
              </FormGroup>
              <FormGroup>
                <label>Compétences</label>
                <input name="competences" value={formData.competences} onChange={handleChange} placeholder="React, Python, Management..." />
              </FormGroup>
            </FormGrid>

            <ButtonSave type="submit" disabled={loading}>
              <Save size={18} />
              {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </ButtonSave>
          </form>
        </ProfileCard>
      </MainContent>
    </Container>
  );
}

export default ProfilDiplome;