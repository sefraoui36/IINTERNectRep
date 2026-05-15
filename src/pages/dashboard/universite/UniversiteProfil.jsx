// src/pages/dashboard/universite/UniversiteProfil.jsx
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, TrendingUp, 
  Sparkles, Bell, Search, ArrowUpRight, Users, Eye, Award,
  ChevronRight, Zap, Settings, GraduationCap, MapPin, Clock,
  Edit, Save, X, Camera, Mail, Phone, Globe, Building2, Plus, Trash2,  // ← Supprimé Facebook
  CheckCircle, AlertCircle, BookOpen, Heart, Target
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
`;

const AvatarSection = styled.div`
  position: relative;
  cursor: pointer;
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
`;

const CameraOverlay = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  background: #9B59E6;
  border-radius: 50%;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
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
  
  .stats {
    display: flex;
    gap: 24px;
    margin-top: 16px;
    
    .stat {
      .value {
        font-size: 20px;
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

// ─── Projets ──────────────────────────────────────────────────
const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 16px;
`;

const ProjectCard = styled.div`
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  transition: all 0.3s;
  
  &:hover {
    border-color: #9B59E6;
    transform: translateY(-2px);
  }
  
  h4 {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
    color: ${p => p.theme.text.primary};
  }
  
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 12px;
  }
  
  .status {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    padding: 4px 10px;
    border-radius: 20px;
    background: rgba(52,211,153,0.1);
    color: #34D399;
  }
`;

// ─── Contacts ─────────────────────────────────────────────────
const ContactsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  transition: all 0.3s;
  
  &:hover {
    border-color: #9B59E6;
  }
  
  .icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: rgba(155,89,230,0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #9B59E6;
  }
  
  .info {
    flex: 1;
    
    h4 {
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 2px;
      color: ${p => p.theme.text.primary};
    }
    
    p {
      font-size: 12px;
      color: ${p => p.theme.text.secondary};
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
  const [projets, setProjets] = useState([
    { id: 1, titre: 'Forum International 2024', description: 'Le plus grand forum de recrutement tech au Maroc', status: 'En cours' },
    { id: 2, titre: 'Programme d\'innovation étudiante', description: 'Incubation de startups étudiantes', status: 'Terminé' }
  ]);
  const [contacts, setContacts] = useState([
    { id: 1, nom: 'Dr. Karim Alami', poste: 'Directeur des relations entreprises', email: 'k.alami@universite.ma', phone: '+212 5 22 33 44 55' },
    { id: 2, nom: 'Pr. Nadia Benjelloun', poste: 'Responsable carrière et employabilité', email: 'n.benjelloun@universite.ma', phone: '+212 5 22 33 44 56' }
  ]);
  
  const fileInputRef = useRef(null);

  const user = { 
    name: authUser?.nom_etablissement || authUser?.username || 'Université Hassan II', 
    role: 'Établissement certifié' 
  };

  useEffect(() => {
    fetchProfile();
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
        description: response.data.description || '',
        filieres: response.data.filieres || [],
        nbr_etudiants: response.data.nbr_etudiants || '',
        annee_creation: response.data.annee_creation || ''
      });
    } catch (error) {
      console.error('Erreur chargement profil:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await API.put('/users/update-profile/', formData);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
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
            <Avatar>{formData.nom?.charAt(0) || 'U'}</Avatar>
            <CameraOverlay>
              <Camera size={16} color="white" />
            </CameraOverlay>
            <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/*" />
          </AvatarSection>
          <ProfileInfo>
            <h2>{formData.nom || 'Nom de l\'université'}</h2>
            <div className="badge">
              <GraduationCap size={12} /> Établissement d'enseignement supérieur
            </div>
            <div className="stats">
              <div className="stat">
                <div className="value">{formData.nbr_etudiants || '5 000'}</div>
                <div className="label">Étudiants</div>
              </div>
              <div className="stat">
                <div className="value">{formData.filieres?.length || 0}</div>
                <div className="label">Filières</div>
              </div>
              <div className="stat">
                <div className="value">{formData.annee_creation || '2005'}</div>
                <div className="label">Année création</div>
              </div>
            </div>
          </ProfileInfo>
        </ProfileHeader>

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
              <InputLabel>Adresse</InputLabel>
              <Input 
                value={formData.adresse}
                onChange={(e) => setFormData({...formData, adresse: e.target.value})}
                placeholder="Adresse complète"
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
            <FullWidth>
              <InputLabel>Description</InputLabel>
              <textarea 
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: '#0A0A0F',
                  border: '1px solid #2A2A3E',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '14px',
                  resize: 'vertical',
                  minHeight: '100px'
                }}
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

        {/* Projets */}
        <Section>
          <SectionTitle>
            <Target className="icon" size={20} />
            Projets et initiatives
          </SectionTitle>
          <ProjectsGrid>
            {projets.map((projet) => (
              <ProjectCard key={projet.id}>
                <h4>{projet.titre}</h4>
                <p>{projet.description}</p>
                <span className="status">{projet.status}</span>
              </ProjectCard>
            ))}
            <ProjectCard style={{ border: '1px dashed #2A2A3E', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <Plus size={24} color="#9B59E6" />
              <span style={{ marginLeft: 8, color: '#9B59E6' }}>Ajouter un projet</span>
            </ProjectCard>
          </ProjectsGrid>
        </Section>

        {/* Contacts */}
        <Section>
          <SectionTitle>
            <Users className="icon" size={20} />
            Contacts clés
          </SectionTitle>
          <ContactsList>
            {contacts.map((contact) => (
              <ContactItem key={contact.id}>
                <div className="icon">
                  <User size={20} />
                </div>
                <div className="info">
                  <h4>{contact.nom}</h4>
                  <p>{contact.poste}</p>
                  <div style={{ display: 'flex', gap: '16px', marginTop: '4px' }}>
                    <span style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Mail size={10} /> {contact.email}
                    </span>
                    <span style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Phone size={10} /> {contact.phone}
                    </span>
                  </div>
                </div>
                <Trash2 size={16} style={{ cursor: 'pointer', color: '#A1A1AA' }} />
              </ContactItem>
            ))}
            <ContactItem style={{ border: '1px dashed #2A2A3E', cursor: 'pointer', justifyContent: 'center' }}>
              <Plus size={16} color="#9B59E6" />
              <span style={{ color: '#9B59E6' }}>Ajouter un contact</span>
            </ContactItem>
          </ContactsList>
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