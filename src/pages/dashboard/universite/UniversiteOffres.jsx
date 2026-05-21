// src/pages/dashboard/universite/UniversiteOffres.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, TrendingUp, 
  Sparkles, Bell, Search, ArrowUpRight, Users, Eye, Award,
  ChevronRight, Zap, Settings, GraduationCap, MapPin, Clock,
  Plus, Edit, Trash2, Filter, Download, MoreVertical, X, CheckCircle,
  AlertCircle, Clock as ClockIcon, DollarSign, Building2, Globe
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

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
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

// ─── Stats Cards ──────────────────────────────────────────────
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  transition: all 0.3s;
  animation: ${fadeUp} 0.5s ${p => p.$delay} both;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(155, 89, 230, 0.3);
    transform: translateY(-3px);
  }

  .value {
    font-size: 28px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    line-height: 1;
    margin-bottom: 4px;
  }
  
  .label {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }
  
  .trend {
    font-size: 11px;
    color: #34D399;
    margin-top: 6px;
    display: flex;
    align-items: center;
    gap: 4px;
  }
`;

// ─── Filter Bar ───────────────────────────────────────────────
const FilterBar = styled.div`
  margin-bottom: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const FilterChip = styled.button`
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  background: ${p => p.$active ? 'rgba(155,89,230,0.15)' : 'transparent'};
  border: 1px solid ${p => p.$active ? 'rgba(155,89,230,0.4)' : p.theme.border};
  color: ${p => p.$active ? '#9B59E6' : p.theme.text.secondary};

  &:hover {
    background: rgba(155,89,230,0.1);
    border-color: rgba(155,89,230,0.3);
  }
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 24px;
  border-radius: 30px;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  color: white;
  font-size: 13px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 15px rgba(155,89,230,0.3);
  }
`;

// ─── Table ────────────────────────────────────────────────────
const TableContainer = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  text-align: left;
  padding: 16px 20px;
  font-size: 12px;
  font-weight: 600;
  color: ${p => p.theme.text.secondary};
  border-bottom: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.surfaceHover};
`;

const Td = styled.td`
  padding: 16px 20px;
  font-size: 13px;
  color: ${p => p.theme.text.primary};
  border-bottom: 1px solid ${p => p.theme.border};
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 30px;
  font-size: 11px;
  font-weight: 600;
  background: ${p => p.$active ? 'rgba(52,211,153,0.1)' : 'rgba(107,114,128,0.1)'};
  color: ${p => p.$active ? '#34D399' : '#A1A1AA'};
  border: 1px solid ${p => p.$active ? 'rgba(52,211,153,0.2)' : 'rgba(107,114,128,0.2)'};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionIcon = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.2s;
  padding: 4px;

  &:hover {
    color: ${p => p.$color || '#9B59E6'};
  }
`;

// ─── Modal ────────────────────────────────────────────────────
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${fadeUp} 0.2s ease;
`;

const ModalContainer = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${fadeUp} 0.3s ease;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid ${p => p.theme.border};
  
  h2 {
    font-size: 20px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
  }
`;

const ModalBody = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid ${p => p.theme.border};
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
`;

const Select = styled.select`
  width: 100%;
  padding: 12px 16px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  outline: none;
  transition: all 0.2s;

  &:focus {
    border-color: #9B59E6;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  outline: none;
  resize: vertical;
  min-height: 100px;

  &:focus {
    border-color: #9B59E6;
  }
`;

// ─── Component ────────────────────────────────────────────────
function UniversiteOffres() {
  const { user: authUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [offres, setOffres] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingOffre, setEditingOffre] = useState(null);
  const [formData, setFormData] = useState({
    titre: '',
    type: 'Temps partiel',
    lieu: '',
    salaire: '',
    description: '',
    entreprise_nom: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const user = { 
    name: authUser?.nom_etablissement || authUser?.username || 'Université Hassan II', 
    role: 'Établissement certifié' 
  };

  useEffect(() => {
    fetchOffres();
  }, []);

  const fetchOffres = async () => {
  try {
    setLoading(true);
    // Change de '/universite/offres/' à '/users/universite/offres/'
    const response = await API.get('/users/universite/offres/');
    setOffres(response.data);
  } catch (error) {
    console.error('Erreur chargement offres:', error);
  } finally {
    setLoading(false);
  }
};

  const handleSubmit = async () => {
  setSubmitting(true);
  try {
    if (editingOffre) {
      await API.put(`/users/universite/offres/${editingOffre.id}/`, formData);
    } else {
      await API.post('/users/universite/offres/', formData);
    }
    fetchOffres();
    handleCloseModal();
  } catch (error) {
    console.error('Erreur sauvegarde:', error);
    alert('Erreur lors de la sauvegarde');
  } finally {
    setSubmitting(false);
  }
};


  const handleDelete = async (id) => {
  if (confirm('Supprimer cette offre ?')) {
    try {
      await API.delete(`/users/universite/offres/${id}/`);
      fetchOffres();
    } catch (error) {
      console.error('Erreur suppression:', error);
    }
  }
};

  const handleEdit = (offre) => {
    setEditingOffre(offre);
    setFormData({
      titre: offre.titre,
      type: offre.type,
      lieu: offre.lieu,
      salaire: offre.salaire,
      description: offre.description,
      entreprise_nom: offre.entreprise_nom
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingOffre(null);
    setFormData({
      titre: '',
      type: 'Temps partiel',
      lieu: '',
      salaire: '',
      description: '',
      entreprise_nom: ''
    });
  };

  const filteredOffres = offres.filter(offre => {
    if (filter === 'active' && offre.statut !== 'actif') return false;
    if (filter === 'expired' && offre.statut !== 'expire') return false;
    if (searchTerm && !offre.titre?.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: offres.length,
    active: offres.filter(o => o.statut === 'actif').length,
    vues: offres.reduce((sum, o) => sum + (o.vues || 0), 0)
  };

  if (loading) {
    return (
      <Container>
        <FloatingShape size="180px" $top="15%" $right="-60px" $duration="25s" />
        <FloatingShape size="120px" $bottom="20%" $left="-40px" $duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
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
      <FloatingShape size="180px" $top="15%" $right="-60px" $duration="25s" />
      <FloatingShape size="120px" $bottom="20%" $left="-40px" $duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
      
      <SidebarUniversite user={user} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Gestion des offres</h1>
            <p>Créez et gérez les offres de stages et petits jobs pour vos étudiants</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={15} />
              <span>Rechercher une offre...</span>
            </SearchBar>
            <NotifBtn><Bell size={18} /></NotifBtn>
            <SettingsBtn><Settings size={18} /></SettingsBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        {/* Stats */}
        <StatsGrid>
          <StatCard $delay="0.05s">
            <div className="value">{stats.total}</div>
            <div className="label">Total offres</div>
            <div className="trend"><TrendingUp size={12} /> +3 ce mois</div>
          </StatCard>
          <StatCard $delay="0.1s">
            <div className="value">{stats.active}</div>
            <div className="label">Offres actives</div>
            <div className="trend"><CheckCircle size={12} /> En ligne</div>
          </StatCard>
          <StatCard $delay="0.15s">
            <div className="value">{stats.vues}</div>
            <div className="label">Vues totales</div>
            <div className="trend"><Eye size={12} /> +18%</div>
          </StatCard>
        </StatsGrid>

        {/* Filter Bar */}
        <FilterBar>
          <FilterGroup>
            <FilterChip $active={filter === 'all'} onClick={() => setFilter('all')}>Toutes</FilterChip>
            <FilterChip $active={filter === 'active'} onClick={() => setFilter('active')}>Actives</FilterChip>
            <FilterChip $active={filter === 'expired'} onClick={() => setFilter('expired')}>Expirées</FilterChip>
          </FilterGroup>
          <AddButton onClick={() => setShowModal(true)}>
            <Plus size={16} /> Nouvelle offre
          </AddButton>
        </FilterBar>

        {/* Table */}
        <TableContainer>
          <Table>
            <thead>
              <tr>
                <Th>Titre</Th>
                <Th>Type</Th>
                <Th>Lieu</Th>
                <Th>Salaire</Th>
                <Th>Candidatures</Th>
                <Th>Vues</Th>
                <Th>Statut</Th>
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {filteredOffres.map((offre) => (
                <tr key={offre.id}>
                  <Td><strong>{offre.titre}</strong></Td>
                  <Td>{offre.type}</Td>
                  <Td><MapPin size={12} style={{ display: 'inline', marginRight: 4 }} /> {offre.lieu}</Td>
                  <Td><DollarSign size={12} style={{ display: 'inline', marginRight: 4 }} /> {offre.salaire}</Td>
                  <Td>{offre.candidatures || 0}</Td>
                  <Td>{offre.vues || 0}</Td>
                  <Td>
                    <StatusBadge $active={offre.statut === 'actif'}>
                      {offre.statut === 'actif' ? <CheckCircle size={12} /> : <ClockIcon size={12} />}
                      {offre.statut === 'actif' ? 'Actif' : 'Expiré'}
                    </StatusBadge>
                  </Td>
                  <Td>
                    <ActionButtons>
                      <ActionIcon onClick={() => handleEdit(offre)} $color="#9B59E6">
                        <Edit size={16} />
                      </ActionIcon>
                      <ActionIcon onClick={() => handleDelete(offre.id)} $color="#FF4444">
                        <Trash2 size={16} />
                      </ActionIcon>
                    </ActionButtons>
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </TableContainer>

        {filteredOffres.length === 0 && (
          <div style={{ textAlign: 'center', padding: 60, color: '#A1A1AA' }}>
            <Briefcase size={48} opacity={0.3} />
            <p style={{ marginTop: 16 }}>Aucune offre trouvée</p>
          </div>
        )}
      </MainContent>

      {/* Modal */}
      {showModal && (
        <ModalOverlay onClick={handleCloseModal}>
          <ModalContainer onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h2>{editingOffre ? 'Modifier l\'offre' : 'Nouvelle offre'}</h2>
              <ActionIcon onClick={handleCloseModal}><X size={20} /></ActionIcon>
            </ModalHeader>
            <ModalBody>
              <FormRow>
                <div>
                  <InputLabel>Titre de l'offre</InputLabel>
                  <Input 
                    value={formData.titre}
                    onChange={(e) => setFormData({...formData, titre: e.target.value})}
                    placeholder="Ex: Assistant Bibliothèque"
                  />
                </div>
                <div>
                  <InputLabel>Type</InputLabel>
                  <Select 
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option>Temps partiel</option>
                    <option>Weekend</option>
                    <option>Soirée</option>
                    <option>Flexible</option>
                  </Select>
                </div>
              </FormRow>
              <FormRow>
                <div>
                  <InputLabel>Lieu</InputLabel>
                  <Input 
                    value={formData.lieu}
                    onChange={(e) => setFormData({...formData, lieu: e.target.value})}
                    placeholder="Ex: Bibliothèque Centrale"
                  />
                </div>
                <div>
                  <InputLabel>Salaire</InputLabel>
                  <Input 
                    value={formData.salaire}
                    onChange={(e) => setFormData({...formData, salaire: e.target.value})}
                    placeholder="Ex: 2500 DH/mois"
                  />
                </div>
              </FormRow>
              <div>
                <InputLabel>Entreprise / Service</InputLabel>
                <Input 
                  value={formData.entreprise_nom}
                  onChange={(e) => setFormData({...formData, entreprise_nom: e.target.value})}
                  placeholder="Nom de l'entreprise ou du service"
                />
              </div>
              <div>
                <InputLabel>Description</InputLabel>
                <TextArea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Décrivez les missions, prérequis, etc."
                />
              </div>
            </ModalBody>
            <ModalFooter>
              <Button variant="outline" onClick={handleCloseModal}>Annuler</Button>
              <Button variant="primary" onClick={handleSubmit} disabled={submitting}>
                {submitting ? 'Enregistrement...' : (editingOffre ? 'Modifier' : 'Créer')}
              </Button>
            </ModalFooter>
          </ModalContainer>
        </ModalOverlay>
      )}
    </Container>
  );
}

export default UniversiteOffres;