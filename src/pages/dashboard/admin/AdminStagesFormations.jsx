// src/pages/dashboard/admin/AdminStagesFormations.jsx

import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Plus, Edit, Trash2, Eye, Search, Filter, 
  Calendar, MapPin, Building2, Briefcase, 
  X, CheckCircle, AlertCircle, RefreshCw,
  DollarSign, Clock, Users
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
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  
  .value { font-size: 28px; font-weight: 700; color: ${p => p.theme.text.primary}; }
  .label { font-size: 12px; color: ${p => p.theme.text.secondary}; margin-top: 4px; }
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

const FilterSelect = styled.select`
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  padding: 8px 16px;
  color: ${p => p.theme.text.primary};
  cursor: pointer;
`;

const TableContainer = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 16px 20px;
    text-align: left;
    border-bottom: 1px solid ${p => p.theme.border};
  }
  
  th {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: ${p => p.theme.text.secondary};
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'};
  }
  
  td {
    font-size: 14px;
    color: ${p => p.theme.text.primary};
  }
  
  tr:hover td {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'};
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

const ActionButton = styled.button`
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid ${p => p.theme.border};
  background: transparent;
  cursor: pointer;
  margin: 0 4px;
  transition: all 0.2s;
  
  &:hover {
    background: rgba(155, 89, 230, 0.1);
    border-color: #9B59E6;
  }
  
  &.delete:hover {
    border-color: #EF4444;
    color: #EF4444;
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

function AdminStagesFormations() {
  const { user } = useAuth();
  const [stages, setStages] = useState([]);
  const [entreprises, setEntreprises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDomaine, setFilterDomaine] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStage, setSelectedStage] = useState(null);
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    entreprise_id: '',
    lieu: '',
    salaire: '',
    duree: '3-4',
    domaine: 'informatique',
    date_limite: '',
    actif: true
  });

  useEffect(() => {
    fetchStages();
    fetchEntreprises();
  }, []);

  const fetchStages = async () => {
    try {
      const response = await API.get('/users/admin/stages/');
      setStages(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setStages([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchEntreprises = async () => {
    try {
      const response = await API.get('/users/admin/entreprises/');
      setEntreprises(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setEntreprises([]);
    }
  };

  const handleSubmit = async () => {
    try {
      if (selectedStage) {
        await API.put(`/users/admin/stages/${selectedStage.id}/update/`, formData);
      } else {
        await API.post('/users/admin/stages/create/', formData);
      }
      fetchStages();
      setModalOpen(false);
      resetForm();
    } catch (error) {
      console.error('Erreur:', error);
      alert(error.response?.data?.error || 'Erreur lors de la sauvegarde');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ce stage ?')) {
      try {
        await API.delete(`/users/admin/stages/${id}/delete/`);
        fetchStages();
      } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const resetForm = () => {
    setSelectedStage(null);
    setFormData({
      titre: '',
      description: '',
      entreprise_id: '',
      lieu: '',
      salaire: '',
      duree: '3-4',
      domaine: 'informatique',
      date_limite: '',
      actif: true
    });
  };

  const handleEdit = (stage) => {
    setSelectedStage(stage);
    setFormData({
      titre: stage.titre,
      description: stage.description,
      entreprise_id: stage.entreprise_id,
      lieu: stage.lieu,
      salaire: stage.salaire === 'Non spécifié' ? '' : stage.salaire,
      duree: stage.duree === '3 à 4 mois' ? '3-4' : 
             stage.duree === '1 à 2 mois' ? '1-2' :
             stage.duree === '5 à 6 mois' ? '5-6' : '3-4',
      domaine: stage.domaine?.toLowerCase().includes('informatique') ? 'informatique' :
               stage.domaine?.toLowerCase().includes('marketing') ? 'marketing' :
               stage.domaine?.toLowerCase().includes('finance') ? 'finance' :
               stage.domaine?.toLowerCase().includes('rh') ? 'rh' :
               stage.domaine?.toLowerCase().includes('commercial') ? 'commercial' : 'informatique',
      date_limite: stage.date_limite !== 'Non définie' ? stage.date_limite.split('/').reverse().join('-') : '',
      actif: stage.actif
    });
    setModalOpen(true);
  };

  const filteredStages = stages.filter(stage => {
    const matchesSearch = stage.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          stage.entreprise.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomaine = filterDomaine === 'all' || 
                          stage.domaine?.toLowerCase().includes(filterDomaine.toLowerCase());
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && stage.actif) ||
                         (filterStatus === 'inactive' && !stage.actif);
    return matchesSearch && matchesDomaine && matchesStatus;
  });

  const stats = {
    total: stages.length,
    actifs: stages.filter(s => s.actif).length,
    entreprises: new Set(stages.map(s => s.entreprise)).size,
    candidatures: stages.reduce((sum, s) => sum + (s.nombre_candidatures || 0), 0)
  };

  if (loading) {
    return (
      <Container>
        <SidebarAdmin user={user} />
        <MainContent>Chargement...</MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarAdmin user={user} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Stages & Formations</h1>
            <p>Gérez tous les stages publiés sur la plateforme</p>
          </PageTitle>
          <div style={{ display: 'flex', gap: 12 }}>
            <SearchBar>
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <FilterSelect value={filterDomaine} onChange={(e) => setFilterDomaine(e.target.value)}>
              <option value="all">Tous les domaines</option>
              <option value="informatique">Informatique</option>
              <option value="marketing">Marketing</option>
              <option value="finance">Finance</option>
              <option value="rh">RH</option>
              <option value="commercial">Commercial</option>
            </FilterSelect>
            <FilterSelect value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="all">Tous les statuts</option>
              <option value="active">Actifs</option>
              <option value="inactive">Inactifs</option>
            </FilterSelect>
            <Button variant="primary" onClick={() => { resetForm(); setModalOpen(true); }}>
              <Plus size={16} /> Nouveau stage
            </Button>
            <ThemeToggle />
          </div>
        </TopBar>

        <StatsGrid>
          <StatCard>
            <div className="value">{stats.total}</div>
            <div className="label">Total stages</div>
          </StatCard>
          <StatCard>
            <div className="value">{stats.actifs}</div>
            <div className="label">Stages actifs</div>
          </StatCard>
          <StatCard>
            <div className="value">{stats.entreprises}</div>
            <div className="label">Entreprises</div>
          </StatCard>
          <StatCard>
            <div className="value">{stats.candidatures}</div>
            <div className="label">Candidatures</div>
          </StatCard>
        </StatsGrid>

        <TableContainer>
          <Table>
            <thead>
              <tr>
                <th>Titre</th>
                <th>Entreprise</th>
                <th>Domaine</th>
                <th>Lieu</th>
                <th>Salaire</th>
                <th>Statut</th>
                <th>Candidatures</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStages.map((stage) => (
                <tr key={stage.id}>
                  <td><strong>{stage.titre}</strong></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Building2 size={14} />
                      {stage.entreprise}
                    </div>
                  </td>
                  <td>
                    <span style={{ 
                      background: 'rgba(155,89,230,0.1)', 
                      padding: '4px 8px', 
                      borderRadius: 6,
                      fontSize: 11
                    }}>
                      {stage.domaine}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={14} />
                      {stage.lieu}
                    </div>
                  </td>
                  <td>
                    {stage.salaire !== 'Non spécifié' ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <DollarSign size={14} />
                        {stage.salaire}
                      </div>
                    ) : '—'}
                  </td>
                  <td>
                    <StatusBadge $bg={stage.actif ? 'rgba(52,211,153,0.1)' : 'rgba(239,68,68,0.1)'} $color={stage.actif ? '#34D399' : '#EF4444'}>
                      {stage.actif ? <CheckCircle size={10} /> : <AlertCircle size={10} />}
                      {stage.actif ? 'Actif' : 'Inactif'}
                    </StatusBadge>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Users size={14} />
                      {stage.nombre_candidatures}
                    </div>
                  </td>
                  <td>
                    <ActionButton onClick={() => handleEdit(stage)}>
                      <Edit size={14} />
                    </ActionButton>
                    <ActionButton className="delete" onClick={() => handleDelete(stage.id)}>
                      <Trash2 size={14} />
                    </ActionButton>
                  </td>
                </tr>
              ))}
              {filteredStages.length === 0 && (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '60px', color: '#A1A1AA' }}>
                    <Briefcase size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
                    <p>Aucun stage trouvé</p>
                    <Button variant="primary" style={{ marginTop: 16 }} onClick={() => { resetForm(); setModalOpen(true); }}>
                      Créer un stage
                    </Button>
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </TableContainer>
      </MainContent>

      {modalOpen && (
        <ModalOverlay onClick={() => setModalOpen(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: 20, fontSize: 20, fontWeight: 700 }}>
              {selectedStage ? 'Modifier' : 'Créer'} un stage
            </h2>
            
            <FormGroup>
              <label>Titre *</label>
              <StyledInput 
                value={formData.titre} 
                onChange={e => setFormData({...formData, titre: e.target.value})} 
                placeholder="Ex: Développeur Full Stack"
              />
            </FormGroup>
            
            <FormGroup>
              <label>Description *</label>
              <StyledTextArea 
                value={formData.description} 
                onChange={e => setFormData({...formData, description: e.target.value})} 
                placeholder="Description détaillée du stage..."
              />
            </FormGroup>
            
            <FormGroup>
              <label>Entreprise *</label>
              <Select 
                value={formData.entreprise_id} 
                onChange={e => setFormData({...formData, entreprise_id: e.target.value})}
              >
                <option value="">Sélectionner une entreprise</option>
                {entreprises.map(ent => (
                  <option key={ent.id} value={ent.id}>{ent.nom}</option>
                ))}
              </Select>
            </FormGroup>
            
            <FormGroup>
              <label>Lieu</label>
              <StyledInput 
                value={formData.lieu} 
                onChange={e => setFormData({...formData, lieu: e.target.value})} 
                placeholder="Casablanca, Rabat..."
              />
            </FormGroup>
            
            <FormGroup>
              <label>Salaire / Indemnité</label>
              <StyledInput 
                value={formData.salaire} 
                onChange={e => setFormData({...formData, salaire: e.target.value})} 
                placeholder="Ex: 3000 DH"
              />
            </FormGroup>
            
            <FormGroup>
              <label>Durée</label>
              <Select value={formData.duree} onChange={e => setFormData({...formData, duree: e.target.value})}>
                <option value="1-2">1 à 2 mois</option>
                <option value="3-4">3 à 4 mois</option>
                <option value="5-6">5 à 6 mois</option>
                <option value="6+">Plus de 6 mois</option>
              </Select>
            </FormGroup>
            
            <FormGroup>
              <label>Domaine</label>
              <Select value={formData.domaine} onChange={e => setFormData({...formData, domaine: e.target.value})}>
                <option value="informatique">Informatique / Tech</option>
                <option value="marketing">Marketing / Communication</option>
                <option value="finance">Finance / Comptabilité</option>
                <option value="rh">Ressources Humaines</option>
                <option value="commercial">Commercial / Vente</option>
                <option value="logistique">Logistique / Transport</option>
              </Select>
            </FormGroup>
            
            <FormGroup>
              <label>Date limite</label>
              <StyledInput 
                type="date" 
                value={formData.date_limite} 
                onChange={e => setFormData({...formData, date_limite: e.target.value})}
              />
            </FormGroup>
            
            <FormGroup>
              <label>
                <input 
                  type="checkbox" 
                  checked={formData.actif} 
                  onChange={e => setFormData({...formData, actif: e.target.checked})}
                  style={{ marginRight: 8 }}
                />
                Actif (visible par les étudiants)
              </label>
            </FormGroup>
            
            <ButtonGroup>
              <Button variant="outline" onClick={() => setModalOpen(false)}>Annuler</Button>
              <Button variant="primary" onClick={handleSubmit}>Enregistrer</Button>
            </ButtonGroup>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
}

export default AdminStagesFormations;