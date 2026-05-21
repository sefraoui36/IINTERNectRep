// src/pages/dashboard/admin/AdminOffresJobs.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Search, Filter, Eye, Edit, Trash2, CheckCircle, XCircle,
  Briefcase, MapPin, Clock, Building2, AlertCircle, Plus, Download, Users,
  GraduationCap, Heart, RefreshCw, DollarSign, X, Save
} from 'lucide-react';
import { SidebarAdmin } from '../../../components/Layout/SidebarAdmin';
import Button from '../../../components/UI/Button';
import { useAuth } from '../../../context/AuthContext';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';
import API from '../../../services/api';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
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
  flex-wrap: wrap;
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

const RefreshButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background: rgba(155, 89, 230, 0.12);
    border-color: rgba(155, 89, 230, 0.4);
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .value {
    font-size: 28px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
  }
  .label {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
  .icon {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${p => p.$color || '#9B59E6'};
  }
`;

const FiltersBar = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`;

const FilterSelect = styled.select`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 10px;
  padding: 8px 16px;
  color: ${p => p.theme.text.primary};
  font-size: 13px;
  cursor: pointer;
`;

const JobsTable = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow-x: auto;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.2fr 1fr 0.8fr;
  padding: 16px 20px;
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'};
  border-bottom: 1px solid ${p => p.theme.border};
  font-size: 12px;
  font-weight: 600;
  color: ${p => p.theme.text.secondary};
  text-transform: uppercase;
  gap: 8px;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.2fr 1fr 0.8fr;
  padding: 16px 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  align-items: center;
  transition: all 0.2s;
  gap: 8px;
  
  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'};
  }
`;

const JobInfo = styled.div`
  .title {
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
  }
  .company {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
    display: flex;
    align-items: center;
    gap: 4px;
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
  width: fit-content;
`;

const OrganizerBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 600;
  background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
  color: ${p => p.$color || '#9B59E6'};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
  
  button {
    padding: 6px;
    border-radius: 8px;
    border: none;
    background: transparent;
    cursor: pointer;
    color: ${p => p.theme.text.secondary};
    transition: all 0.2s;
    
    &:hover {
      background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'};
      color: ${p => p.theme.text.primary};
    }
    
    &.delete:hover { color: #EF4444; }
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  padding: 16px 0;
  
  .pages {
    display: flex;
    gap: 8px;
  }
  
  .page-btn {
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid ${p => p.theme.border};
    background: transparent;
    color: ${p => p.theme.text.secondary};
    cursor: pointer;
    
    &.active {
      background: #FFC107;
      border-color: #FFC107;
      color: #0A0A0F;
    }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px;
  color: ${p => p.theme.text.secondary};
  
  svg {
    opacity: 0.3;
    margin-bottom: 16px;
  }
`;

// ========== MODAL STYLES ==========
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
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
  max-width: 550px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  
  h2 {
    font-size: 20px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
  }
  
  button {
    background: none;
    border: none;
    cursor: pointer;
    color: ${p => p.theme.text.secondary};
  }
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
  
  label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 8px;
    color: ${p => p.theme.text.primary};
  }
`;

const StyledInput = styled.input`
  width: 100%;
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
  
  &:focus {
    outline: none;
    border-color: #9B59E6;
  }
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

function AdminOffresJobs() {
  const { user: authUser } = useAuth();
  const [allOffres, setAllOffres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [organizerFilter, setOrganizerFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  
  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    type: 'job_etudiant',
    lieu: '',
    salaire: '',
    niveau_min: 'Bac',
    ville: '',
    date_limite: ''
  });

  const adminUser = { name: authUser?.username || 'Admin System' };

  useEffect(() => {
    fetchAllOffres();
  }, []);

  const fetchAllOffres = async () => {
    setRefreshing(true);
    try {
      const entrepriseResponse = await API.get('/users/admin/offres-emploi/');
      const autresResponse = await API.get('/users/admin/offres/');
      
      const formattedEntrepriseOffres = entrepriseResponse.data.map(offre => ({
        id: `emp_${offre.id}`,
        originalId: offre.id,
        titre: offre.titre,
        type: offre.type,
        createur_nom: offre.createur_nom,
        createur_type: 'entreprise',
        lieu: offre.lieu,
        salaire: offre.salaire_min && offre.salaire_max ? `${offre.salaire_min} - ${offre.salaire_max} DH` : null,
        niveau: offre.niveau_requis,
        actif: offre.actif,
        nombre_candidatures: offre.nombre_candidatures,
        source: 'entreprise'
      }));
      
      const formattedAutresOffres = autresResponse.data.map(offre => ({
        id: `autre_${offre.id}`,
        originalId: offre.id,
        titre: offre.titre,
        type: offre.type === 'stage' ? 'Stage' : offre.type === 'job_etudiant' ? 'Job Étudiant' : offre.type,
        createur_nom: offre.createur_nom,
        createur_type: offre.createur_type,
        lieu: offre.lieu || offre.ville,
        salaire: offre.salaire,
        niveau: offre.niveau_min,
        actif: offre.actif,
        nombre_candidatures: offre.nombre_candidatures,
        source: 'autre'
      }));
      
      const merged = [...formattedEntrepriseOffres, ...formattedAutresOffres];
      merged.sort((a, b) => (b.id.localeCompare(a.id)));
      
      setAllOffres(merged);
    } catch (error) {
      console.error('Erreur chargement offres:', error);
      setAllOffres([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleCreateOffre = async () => {
    if (!formData.titre.trim()) {
      alert('Le titre est requis');
      return;
    }
    if (!formData.description.trim()) {
      alert('La description est requise');
      return;
    }

    setModalLoading(true);
    try {
      const dataToSend = {
        titre: formData.titre,
        description: formData.description,
        type: formData.type,
        lieu: formData.lieu,
        salaire: formData.salaire,
        niveau_min: formData.niveau_min,
        ville: formData.ville,
        date_limite: formData.date_limite,
        actif: true
      };
      
      await API.post('/users/admin/offres/create/', dataToSend);
      fetchAllOffres();
      setModalOpen(false);
      resetForm();
    } catch (error) {
      console.error('Erreur création:', error);
      alert('Erreur lors de la création');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (offre) => {
    if (window.confirm(`Supprimer l'offre "${offre.titre}" ?`)) {
      try {
        if (offre.source === 'entreprise') {
          await API.delete(`/users/admin/offres-emploi/${offre.originalId}/delete/`);
        } else {
          await API.delete(`/users/admin/offres/${offre.originalId}/delete/`);
        }
        fetchAllOffres();
      } catch (error) {
        console.error('Erreur suppression:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      titre: '',
      description: '',
      type: 'job_etudiant',
      lieu: '',
      salaire: '',
      niveau_min: 'Bac',
      ville: '',
      date_limite: ''
    });
  };

  const getOrganizerConfig = (type) => {
    const configs = {
      entreprise: { label: 'Entreprise', icon: <Building2 size={12} />, color: '#34D399', bg: 'rgba(52,211,153,0.1)' },
      universite: { label: 'Université', icon: <GraduationCap size={12} />, color: '#9B59E6', bg: 'rgba(155,89,230,0.1)' },
      association: { label: 'Association', icon: <Heart size={12} />, color: '#FFC107', bg: 'rgba(255,193,7,0.1)' }
    };
    return configs[type] || { label: type, icon: <Building2 size={12} />, color: '#59A8E6', bg: 'rgba(89,168,230,0.1)' };
  };

  const getTypeLabel = (type) => {
    const labels = {
      'CDI': 'CDI',
      'CDD': 'CDD',
      'FREELANCE': 'Freelance',
      'ALTERNANCE': 'Alternance',
      'stage': 'Stage',
      'job_etudiant': 'Job Étudiant',
      'emploi': 'Emploi'
    };
    return labels[type] || type;
  };

  const filteredOffres = allOffres.filter(offre => {
    const matchesSearch = offre.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          offre.createur_nom?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || offre.type === typeFilter;
    const matchesOrganizer = organizerFilter === 'all' || offre.createur_type === organizerFilter;
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && offre.actif) ||
                         (statusFilter === 'inactive' && !offre.actif);
    return matchesSearch && matchesType && matchesOrganizer && matchesStatus;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredOffres.length / itemsPerPage);
  const paginatedOffres = filteredOffres.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    total: allOffres.length,
    actives: allOffres.filter(o => o.actif).length,
    entreprises: allOffres.filter(o => o.createur_type === 'entreprise').length,
    universites: allOffres.filter(o => o.createur_type === 'universite').length,
    associations: allOffres.filter(o => o.createur_type === 'association').length,
  };

  if (loading) {
    return (
      <Container>
        <SidebarAdmin user={adminUser} />
        <MainContent>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
            <RefreshCw size={32} style={{ animation: 'spin 1s linear infinite' }} />
          </div>
        </MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarAdmin user={adminUser} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Offres et Jobs</h1>
            <p>Gérez toutes les offres (entreprises, universités, associations)</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Rechercher une offre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <RefreshButton onClick={fetchAllOffres}>
              <RefreshCw size={18} style={{ animation: refreshing ? 'spin 0.5s linear infinite' : 'none' }} />
            </RefreshButton>
            <Button variant="primary" onClick={() => { resetForm(); setModalOpen(true); }}>
              <Plus size={16} /> Nouvelle offre
            </Button>
            <Button variant="outline"><Download size={16} /> Exporter</Button>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <StatsGrid>
          <StatCard $bg="rgba(52,211,153,0.1)" $color="#34D399">
            <div><div className="value">{stats.total}</div><div className="label">Total offres</div></div>
            <div className="icon"><Briefcase size={24} /></div>
          </StatCard>
          <StatCard $bg="rgba(155,89,230,0.1)" $color="#9B59E6">
            <div><div className="value">{stats.actives}</div><div className="label">Offres actives</div></div>
            <div className="icon"><CheckCircle size={24} /></div>
          </StatCard>
          <StatCard $bg="rgba(89,168,230,0.1)" $color="#59A8E6">
            <div><div className="value">{stats.entreprises}</div><div className="label">Entreprises</div></div>
            <div className="icon"><Building2 size={24} /></div>
          </StatCard>
          <StatCard $bg="rgba(255,193,7,0.1)" $color="#FFC107">
            <div><div className="value">{stats.universites + stats.associations}</div><div className="label">Univ. & Assoc.</div></div>
            <div className="icon"><GraduationCap size={24} /></div>
          </StatCard>
        </StatsGrid>

        <FiltersBar>
          <FilterSelect value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="all">Tous les types</option>
            <option value="CDI">CDI</option>
            <option value="CDD">CDD</option>
            <option value="FREELANCE">Freelance</option>
            <option value="ALTERNANCE">Alternance</option>
            <option value="Stage">Stage</option>
            <option value="Job Étudiant">Job Étudiant</option>
          </FilterSelect>
          
          <FilterSelect value={organizerFilter} onChange={(e) => setOrganizerFilter(e.target.value)}>
            <option value="all">Tous les organisateurs</option>
            <option value="entreprise">Entreprises</option>
            <option value="universite">Universités</option>
            <option value="association">Associations</option>
          </FilterSelect>
          
          <FilterSelect value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">Tous les statuts</option>
            <option value="active">Actif</option>
            <option value="inactive">Inactif</option>
          </FilterSelect>
        </FiltersBar>

        <JobsTable>
          <TableHeader>
            <span>Offre</span>
            <span>Type</span>
            <span>Salaire</span>
            <span>Organisateur</span>
            <span>Candidatures</span>
            <span>Statut</span>
            <span>Actions</span>
          </TableHeader>
          
          {paginatedOffres.length > 0 ? (
            paginatedOffres.map((offre) => {
              const organizerConfig = getOrganizerConfig(offre.createur_type);
              
              return (
                <TableRow key={offre.id}>
                  <JobInfo>
                    <div className="title">{offre.titre}</div>
                    <div className="company">
                      <MapPin size={12} /> {offre.lieu || 'Non spécifié'}
                    </div>
                  </JobInfo>
                  <td>
                    <StatusBadge $bg={`${organizerConfig.color}20`} $color={organizerConfig.color}>
                      {getTypeLabel(offre.type)}
                    </StatusBadge>
                  </td>
                  <td style={{ fontSize: 12, color: '#A1A1AA' }}>
                    {offre.salaire || 'Non spécifié'}
                   </td>
                  <td>
                    <OrganizerBadge $bg={organizerConfig.bg} $color={organizerConfig.color}>
                      {organizerConfig.icon} {organizerConfig.label}
                    </OrganizerBadge>
                    <div style={{ fontSize: 11, color: '#A1A1AA', marginTop: 4 }}>
                      {offre.createur_nom}
                    </div>
                   </td>
                  <td style={{ fontSize: 13, fontWeight: 600, color: '#9B59E6' }}>
                    {offre.nombre_candidatures || 0}
                  </td>
                  <td>
                    <StatusBadge 
                      $bg={offre.actif ? 'rgba(52,211,153,0.1)' : 'rgba(239,68,68,0.1)'} 
                      $color={offre.actif ? '#34D399' : '#EF4444'}
                    >
                      {offre.actif ? <CheckCircle size={10} /> : <XCircle size={10} />}
                      {offre.actif ? 'Actif' : 'Inactif'}
                    </StatusBadge>
                  </td>
                  <td>
                    <ActionButtons>
                      <button title="Voir détail"><Eye size={16} /></button>
                      <button 
                        className="delete" 
                        title="Supprimer"
                        onClick={() => handleDelete(offre)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </ActionButtons>
                  </td>
                </TableRow>
              );
            })
          ) : (
            <EmptyState>
              <Briefcase size={48} />
              <p>Aucune offre trouvée</p>
            </EmptyState>
          )}
        </JobsTable>

        {filteredOffres.length > 0 && (
          <Pagination>
            <span style={{ fontSize: 13, color: '#A1A1AA' }}>
              Affichage de {(currentPage - 1) * itemsPerPage + 1} à {Math.min(currentPage * itemsPerPage, filteredOffres.length)} sur {filteredOffres.length} offres
            </span>
            <div className="pages">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`page-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
            </div>
          </Pagination>
        )}
      </MainContent>

      {/* Modal Créer une offre */}
      {modalOpen && (
        <ModalOverlay onClick={() => setModalOpen(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h2>Créer une offre</h2>
              <button onClick={() => setModalOpen(false)}><X size={20} /></button>
            </ModalHeader>

            <FormGroup>
              <label>Titre *</label>
              <StyledInput 
                value={formData.titre}
                onChange={(e) => setFormData({...formData, titre: e.target.value})}
                placeholder="Ex: Job étudiant - Livreur"
              />
            </FormGroup>

            <FormGroup>
              <label>Description *</label>
              <StyledTextArea 
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Description détaillée..."
              />
            </FormGroup>

            <FormGroup>
              <label>Type d'offre</label>
              <Select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option value="job_etudiant">Job Étudiant</option>
                <option value="stage">Stage</option>
                <option value="emploi">Emploi</option>
                <option value="alternance">Alternance</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <label>Lieu</label>
              <StyledInput 
                value={formData.lieu}
                onChange={(e) => setFormData({...formData, lieu: e.target.value})}
                placeholder="Ex: Casablanca, Rabat..."
              />
            </FormGroup>

            <FormGroup>
              <label>Salaire / Rémunération</label>
              <StyledInput 
                value={formData.salaire}
                onChange={(e) => setFormData({...formData, salaire: e.target.value})}
                placeholder="Ex: 50 DH/heure"
              />
            </FormGroup>

            <FormGroup>
              <label>Niveau minimum requis</label>
              <Select 
                value={formData.niveau_min}
                onChange={(e) => setFormData({...formData, niveau_min: e.target.value})}
              >
                <option value="Bac">Bac</option>
                <option value="Bac+2">Bac+2</option>
                <option value="Bac+3">Bac+3</option>
                <option value="Bac+5">Bac+5</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <label>Ville</label>
              <StyledInput 
                value={formData.ville}
                onChange={(e) => setFormData({...formData, ville: e.target.value})}
                placeholder="Ex: Casablanca"
              />
            </FormGroup>

            <FormGroup>
              <label>Date limite</label>
              <StyledInput 
                type="date"
                value={formData.date_limite}
                onChange={(e) => setFormData({...formData, date_limite: e.target.value})}
              />
            </FormGroup>

            <ButtonGroup>
              <Button variant="outline" onClick={() => setModalOpen(false)}>Annuler</Button>
              <Button variant="primary" onClick={handleCreateOffre} disabled={modalLoading}>
                <Save size={16} /> {modalLoading ? 'Création...' : 'Créer'}
              </Button>
            </ButtonGroup>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
}

export default AdminOffresJobs;