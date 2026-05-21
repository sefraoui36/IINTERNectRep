// src/pages/dashboard/association/AssociationProfil.jsx
import { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  User, Mail, Phone, MapPin, Globe, Camera, Save, Edit2,
  Building2, Heart, Users, Calendar, Award, Target, ExternalLink,
  CheckCircle, XCircle, Upload, Image as ImageIcon
} from 'lucide-react';
import { SidebarAssociation } from '../../../components/Layout/SidebarAssociation';
import Button from '../../../components/UI/Button';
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
  max-width: 1200px;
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

const CoverImage = styled.div`
  height: 100px;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  border-radius: 16px;
  margin-bottom: -40px;
  position: relative;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Avatar = styled.div`
  width: 100px;
  height: 100px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FFC107, #F9D423);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: 700;
  color: #0A0A0F;
  position: relative;
  cursor: pointer;
  border: 3px solid ${p => p.theme.surface};
  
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
  
  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
`;

const AssociationName = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;
`;

const AssociationType = styled.p`
  font-size: 13px;
  color: #9B59E6;
  margin-bottom: 16px;
`;

const StatsRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 24px;
  margin: 20px 0;
  padding: 16px 0;
  border-top: 1px solid ${p => p.theme.border};
  border-bottom: 1px solid ${p => p.theme.border};
  
  .stat {
    text-align: center;
    
    .value {
      font-size: 20px;
      font-weight: 700;
      color: ${p => p.theme.text.primary};
    }
    .label {
      font-size: 11px;
      color: ${p => p.theme.text.secondary};
    }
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

const StyledTextArea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
  resize: vertical;
  min-height: 120px;
  font-family: inherit;

  &:focus {
    border-color: #9B59E6;
  }
  
  &::placeholder {
    color: ${p => p.theme.text.secondary};
  }
`;

const TagGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
`;

const Tag = styled.span`
  padding: 6px 14px;
  background: rgba(155,89,230,0.1);
  border: 1px solid rgba(155,89,230,0.2);
  border-radius: 30px;
  font-size: 13px;
  color: #9B59E6;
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

function AssociationProfil() {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [formData, setFormData] = useState({
    nom_etablissement: '',
    email: '',
    telephone: '',
    site_web: '',
    adresse: '',
    description: '',
    type_association: '',
    domaines_action: [],
    nombre_membres: '',
    annee_creation: ''
  });
  const [newDomaine, setNewDomaine] = useState('');
  
  const fileInputRef = useRef(null);

  const associationUser = { name: authUser?.nom_etablissement || authUser?.username || 'Association' };

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await API.get('/users/profile/');
      const data = response.data;
      
      setFormData({
        nom_etablissement: data.nom_etablissement || '',
        email: data.email || '',
        telephone: data.phone || '',
        site_web: data.site_web || '',
        adresse: data.adresse || '',
        description: data.description_etablissement || '',
        type_association: data.type_association || 'culturelle',
        domaines_action: data.domaines_action ? data.domaines_action.split(',').filter(d => d.trim()) : [],
        nombre_membres: data.nombre_membres || '',
        annee_creation: data.annee_creation || ''
      });
      
      if (data.logo) {
        setAvatarPreview(data.logo);
      }
    } catch (error) {
      console.error('Erreur chargement profil:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await API.put('/users/update-profile/', {
        nom_etablissement: formData.nom_etablissement,
        email: formData.email,
        phone: formData.telephone,
        site_web: formData.site_web,
        adresse: formData.adresse,
        description_etablissement: formData.description,
        type_association: formData.type_association,
        domaines_action: formData.domaines_action.join(','),
        nombre_membres: formData.nombre_membres,
        annee_creation: formData.annee_creation
      });
      
      if (avatarFile) {
        const formDataUpload = new FormData();
        formDataUpload.append('logo', avatarFile);
        await API.put('/users/profile/logo/', formDataUpload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      fetchProfile();
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      alert('Veuillez sélectionner une image');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      alert('L\'image ne doit pas dépasser 5MB');
      return;
    }
    
    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview(previewUrl);
    setAvatarFile(file);
  };

  const handleAddDomaine = () => {
    if (newDomaine.trim() && !formData.domaines_action.includes(newDomaine.trim())) {
      setFormData({
        ...formData,
        domaines_action: [...formData.domaines_action, newDomaine.trim()]
      });
      setNewDomaine('');
    }
  };

  const handleRemoveDomaine = (domaine) => {
    setFormData({
      ...formData,
      domaines_action: formData.domaines_action.filter(d => d !== domaine)
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (loading) {
    return (
      <Container>
        <SidebarAssociation user={associationUser} />
        <MainContent><div style={{ padding: 32 }}>Chargement...</div></MainContent>
      </Container>
    );
  }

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
            <Title>Profil de l'association</Title>
            <Subtitle>Gérez les informations publiques de votre organisation</Subtitle>
          </HeaderSection>

          <ProfileGrid>
            <div>
              <ProfileCard>
                <CoverImage>
                  <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800" alt="Cover" />
                </CoverImage>
                <Avatar onClick={handleAvatarClick}>
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Logo" />
                  ) : (
                    formData.nom_etablissement?.charAt(0) || 'A'
                  )}
                  <div className="overlay">
                    <Camera size={20} color="white" />
                  </div>
                </Avatar>
                <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/*" onChange={handleAvatarUpload} />
                
                <AssociationName>{formData.nom_etablissement || 'Nom de l\'association'}</AssociationName>
                <AssociationType>
                  {formData.type_association === 'culturelle' && '🏛️ Association Culturelle'}
                  {formData.type_association === 'sportive' && '⚽ Association Sportive'}
                  {formData.type_association === 'caritative' && '🤝 Association Caritative'}
                  {formData.type_association === 'environnementale' && '🌱 Association Environnementale'}
                  {formData.type_association === 'educative' && '📚 Association Éducative'}
                </AssociationType>
                
                <StatsRow>
                  <div className="stat">
                    <div className="value">{formData.nombre_membres || '0'}</div>
                    <div className="label">Membres</div>
                  </div>
                  <div className="stat">
                    <div className="value">{formData.annee_creation || '-'}</div>
                    <div className="label">Création</div>
                  </div>
                  <div className="stat">
                    <div className="value">{formData.domaines_action.length}</div>
                    <div className="label">Domaines</div>
                  </div>
                </StatsRow>
              </ProfileCard>
            </div>

            <div>
              <InfoCard>
                <InfoTitle><Building2 size={16} /> Informations générales</InfoTitle>
                <FormGrid>
                  <div>
                    <InputLabel>Nom de l'association</InputLabel>
                    <Input 
                      name="nom_etablissement"
                      value={formData.nom_etablissement}
                      onChange={handleInputChange}
                      placeholder="Nom de l'association"
                    />
                  </div>
                  <div>
                    <InputLabel>Année de création</InputLabel>
                    <Input 
                      name="annee_creation"
                      value={formData.annee_creation}
                      onChange={handleInputChange}
                      placeholder="Ex: 2010"
                    />
                  </div>
                  <div>
                    <InputLabel>Type d'association</InputLabel>
                    <select 
                      name="type_association"
                      value={formData.type_association}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '12px',
                        background: '#1A1A2E',
                        border: '1px solid #2A2A3E',
                        borderRadius: '12px',
                        color: '#E4E1E9',
                        fontSize: '14px'
                      }}
                    >
                      <option value="culturelle">🏛️ Culturelle</option>
                      <option value="sportive">⚽ Sportive</option>
                      <option value="caritative">🤝 Caritative</option>
                      <option value="environnementale">🌱 Environnementale</option>
                      <option value="educative">📚 Éducative</option>
                    </select>
                  </div>
                  <div>
                    <InputLabel>Nombre de membres</InputLabel>
                    <Input 
                      name="nombre_membres"
                      value={formData.nombre_membres}
                      onChange={handleInputChange}
                      placeholder="Ex: 150"
                    />
                  </div>
                  <FullWidth>
                    <InputLabel>Description</InputLabel>
                    <StyledTextArea 
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Décrivez la mission et les activités de votre association..."
                    />
                  </FullWidth>
                </FormGrid>
              </InfoCard>

              <InfoCard>
                <InfoTitle><Globe size={16} /> Coordonnées</InfoTitle>
                <FormGrid>
                  <div>
                    <InputLabel>Email</InputLabel>
                    <Input 
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="contact@association.ma"
                    />
                  </div>
                  <div>
                    <InputLabel>Téléphone</InputLabel>
                    <Input 
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleInputChange}
                      placeholder="+212 5 22 33 44 55"
                    />
                  </div>
                  <div>
                    <InputLabel>Site web</InputLabel>
                    <Input 
                      name="site_web"
                      value={formData.site_web}
                      onChange={handleInputChange}
                      placeholder="https://www.association.ma"
                    />
                  </div>
                  <FullWidth>
                    <InputLabel>Adresse</InputLabel>
                    <Input 
                      name="adresse"
                      value={formData.adresse}
                      onChange={handleInputChange}
                      placeholder="Adresse complète"
                    />
                  </FullWidth>
                </FormGrid>
              </InfoCard>

              <InfoCard>
                <InfoTitle><Target size={16} /> Domaines d'action</InfoTitle>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                  <Input 
                    value={newDomaine}
                    onChange={(e) => setNewDomaine(e.target.value)}
                    placeholder="Nouveau domaine"
                    style={{ flex: 1 }}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddDomaine()}
                  />
                  <Button onClick={handleAddDomaine}>Ajouter</Button>
                </div>
                <TagGroup>
                  {formData.domaines_action.map((domaine, index) => (
                    <Tag key={index}>
                      {domaine}
                      <XCircle 
                        size={14} 
                        style={{ marginLeft: 8, cursor: 'pointer', display: 'inline' }}
                        onClick={() => handleRemoveDomaine(domaine)}
                      />
                    </Tag>
                  ))}
                  {formData.domaines_action.length === 0 && (
                    <span style={{ color: '#A1A1AA', fontSize: 13 }}>Aucun domaine ajouté</span>
                  )}
                </TagGroup>
              </InfoCard>

              <ActionButtons>
                <Button variant="outline">Annuler</Button>
                <Button variant="primary" onClick={handleSave} disabled={saving}>
                  <Save size={16} /> {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
                </Button>
              </ActionButtons>
            </div>
          </ProfileGrid>
        </Section>

        {showToast && (
          <Toast>
            <CheckCircle size={16} /> Profil mis à jour avec succès
          </Toast>
        )}
      </MainContent>
    </Container>
  );
}

export default AssociationProfil;