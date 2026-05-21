// src/pages/dashboard/entreprise/EntrepriseOffresStage.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Search, Eye, Edit, Trash2, Plus, Download,
  Briefcase, MapPin, Clock, Building2, Users, X, Upload,
  Calendar, DollarSign, Tag, CheckCircle, AlertCircle
} from 'lucide-react';
import { SidebarEntreprise } from '../../../components/Layout/SidebarEntreprise';
import Button from '../../../components/UI/Button';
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
  flex-wrap: wrap;
  gap: 16px;
  animation: ${fadeUp} 0.4s ease both;
`;

const PageTitle = styled.div`
  h1 { font-size: 26px; font-weight: 700; color: ${p => p.theme.text.primary}; }
  p { font-size: 13px; color: ${p => p.theme.text.secondary}; margin-top: 4px; }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  .value { font-size: 28px; font-weight: 700; color: ${p => p.theme.text.primary}; }
  .label { font-size: 12px; color: ${p => p.theme.text.secondary}; }
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  padding: 8px 16px;
  width: 280px;
  
  input {
    background: transparent;
    border: none;
    outline: none;
    color: ${p => p.theme.text.primary};
    width: 100%;
  }
`;

const OffresGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  
  @media (max-width: 1200px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const OffreCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-4px);
    border-color: rgba(155, 89, 230, 0.3);
    box-shadow: 0 20px 40px rgba(0,0,0,0.2);
  }
`;

const OffreHeader = styled.div`
  padding: 20px;
  background: linear-gradient(135deg, rgba(155,89,230,0.1), rgba(89,130,230,0.05));
  border-bottom: 1px solid ${p => p.theme.border};
  
  h3 {
    font-size: 16px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }
`;

const OffreBody = styled.div`
  padding: 20px;
`;

const OffreMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
  
  .meta-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  background: ${p => p.$bg || 'rgba(52,211,153,0.1)'};
  color: ${p => p.$color || '#34D399'};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid ${p => p.theme.border};
  
  button {
    flex: 1;
    padding: 8px;
    border-radius: 8px;
    border: 1px solid ${p => p.theme.border};
    background: transparent;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 12px;
    
    &:hover {
      background: rgba(155, 89, 230, 0.1);
      border-color: #9B59E6;
    }
    
    &.delete:hover { border-color: #EF4444; color: #EF4444; }
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.8);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
  label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px; color: ${p => p.theme.text.primary}; }
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 12px;
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  &:focus { border-color: #9B59E6; outline: none; }
`;

const StyledTextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  resize: vertical;
  min-height: 100px;
  &:focus { border-color: #9B59E6; outline: none; }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px;
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
`;

function EntrepriseOffresStage() {
  const { user: authUser } = useAuth();
  const [offres, setOffres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedOffre, setSelectedOffre] = useState(null);
  const [formData, setFormData] = useState({
    titre: '', description: '', lieu: '', salaire: '', duree: '3-4', domaine: 'informatique', date_limite: ''
  });

  const entrepriseUser = { name: authUser?.nom_entreprise || authUser?.username || 'Entreprise' };

  useEffect(() => {
    fetchOffres();
  }, []);

  const fetchOffres = async () => {
    try {
      const response = await API.get('/entreprise/stages/');
      setOffres(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setOffres([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      if (selectedOffre) {
        await API.put(`/entreprise/stages/${selectedOffre.id}/`, formData);
      } else {
        await API.post('/entreprise/stages/', formData);
      }
      fetchOffres();
      setModalOpen(false);
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la sauvegarde');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cette offre ?')) {
      await API.delete(`/entreprise/stages/${id}/`);
      fetchOffres();
    }
  };

  const filteredOffres = offres.filter(offre =>
    offre.titre?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: offres.length,
    actives: offres.filter(o => o.actif).length,
    candidatures: offres.reduce((sum, o) => sum + (o.candidatures || 0), 0)
  };

  if (loading) {
    return (
      <Container>
        <SidebarEntreprise user={entrepriseUser} />
        <MainContent>Chargement...</MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarEntreprise user={entrepriseUser} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Offres de stage</h1>
            <p>Publiez et gérez vos offres de stage</p>
          </PageTitle>
          <div style={{ display: 'flex', gap: 12 }}>
            <SearchBar>
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Rechercher une offre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <Button variant="outline"><Download size={16} /> Exporter</Button>
            <Button variant="primary" onClick={() => { setSelectedOffre(null); setFormData({ titre: '', description: '', lieu: '', salaire: '', duree: '3-4', domaine: 'informatique', date_limite: '' }); setModalOpen(true); }}>
              <Plus size={16} /> Nouvelle offre
            </Button>
            <ThemeToggle />
          </div>
        </TopBar>

        <StatsGrid>
          <StatCard><div className="value">{stats.total}</div><div className="label">Total offres</div></StatCard>
          <StatCard><div className="value">{stats.actives}</div><div className="label">Actives</div></StatCard>
          <StatCard><div className="value">{stats.candidatures}</div><div className="label">Candidatures reçues</div></StatCard>
        </StatsGrid>

        <OffresGrid>
          {filteredOffres.map((offre) => (
            <OffreCard key={offre.id}>
              <OffreHeader>
                <h3>{offre.titre}</h3>
                <StatusBadge $bg={offre.actif ? 'rgba(52,211,153,0.1)' : 'rgba(239,68,68,0.1)'} $color={offre.actif ? '#34D399' : '#EF4444'}>
                  {offre.actif ? <CheckCircle size={10} /> : <AlertCircle size={10} />}
                  {offre.actif ? 'Actif' : 'Fermé'}
                </StatusBadge>
              </OffreHeader>
              <OffreBody>
                <OffreMeta>
                  <div className="meta-item"><MapPin size={12} /> {offre.lieu}</div>
                  <div className="meta-item"><Clock size={12} /> {offre.duree}</div>
                  {offre.salaire && <div className="meta-item"><DollarSign size={12} /> {offre.salaire}</div>}
                </OffreMeta>
                <p style={{ fontSize: 13, color: '#A1A1AA', lineHeight: 1.5 }}>{offre.description?.substring(0, 100)}...</p>
                <ActionButtons>
                  <button onClick={() => { setSelectedOffre(offre); setFormData(offre); setModalOpen(true); }}><Edit size={14} /> Modifier</button>
                  <button className="delete" onClick={() => handleDelete(offre.id)}><Trash2 size={14} /> Supprimer</button>
                </ActionButtons>
              </OffreBody>
            </OffreCard>
          ))}
          {filteredOffres.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: '#A1A1AA' }}>
              <Briefcase size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
              <p>Aucune offre de stage trouvée</p>
              <Button variant="primary" style={{ marginTop: 16 }} onClick={() => setModalOpen(true)}>Créer votre première offre</Button>
            </div>
          )}
        </OffresGrid>
      </MainContent>

      {modalOpen && (
        <ModalOverlay onClick={() => setModalOpen(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: 20, fontSize: 20, fontWeight: 700 }}>{selectedOffre ? 'Modifier' : 'Créer'} une offre de stage</h2>
            <FormGroup><label>Titre *</label><StyledInput value={formData.titre} onChange={e => setFormData({...formData, titre: e.target.value})} placeholder="Ex: Développeur Full Stack" /></FormGroup>
            <FormGroup><label>Description *</label><StyledTextArea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Description détaillée du stage..." /></FormGroup>
            <FormGroup><label>Lieu</label><StyledInput value={formData.lieu} onChange={e => setFormData({...formData, lieu: e.target.value})} placeholder="Casablanca, Rabat..." /></FormGroup>
            <FormGroup><label>Salaire / Indemnité</label><StyledInput value={formData.salaire} onChange={e => setFormData({...formData, salaire: e.target.value})} placeholder="Ex: 3000 DH" /></FormGroup>
            <FormGroup><label>Durée</label><Select value={formData.duree} onChange={e => setFormData({...formData, duree: e.target.value})}><option value="1-2">1 à 2 mois</option><option value="3-4">3 à 4 mois</option><option value="5-6">5 à 6 mois</option><option value="6+">Plus de 6 mois</option></Select></FormGroup>
            <FormGroup><label>Domaine</label><Select value={formData.domaine} onChange={e => setFormData({...formData, domaine: e.target.value})}><option value="informatique">Informatique / Tech</option><option value="marketing">Marketing / Communication</option><option value="finance">Finance / Comptabilité</option><option value="rh">Ressources Humaines</option><option value="commercial">Commercial / Vente</option><option value="logistique">Logistique / Transport</option></Select></FormGroup>
            <FormGroup><label>Date limite</label><StyledInput type="date" value={formData.date_limite} onChange={e => setFormData({...formData, date_limite: e.target.value})} /></FormGroup>
            <ButtonGroup><Button variant="outline" onClick={() => setModalOpen(false)}>Annuler</Button><Button variant="primary" onClick={handleSubmit}>Enregistrer</Button></ButtonGroup>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
}

export default EntrepriseOffresStage;