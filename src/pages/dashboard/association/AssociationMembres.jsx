// src/pages/dashboard/association/AssociationMembres.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Users, UserPlus, Search, Filter, Mail, Phone, MapPin, 
  MoreVertical, Edit, Trash2, UserCheck, UserX, TrendingUp,
  Award, Calendar, Clock, Download, Plus, X
} from 'lucide-react';
import { SidebarAssociation } from '../../../components/Layout/SidebarAssociation';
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

const SearchWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 400px;
  
  svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: ${p => p.theme.text.secondary};
  }
  
  input {
    width: 100%;
    height: 40px;
    padding-left: 40px;
    padding-right: 16px;
    background: ${p => p.theme.surface};
    border: 1px solid ${p => p.theme.border};
    border-radius: 12px;
    color: ${p => p.theme.text.primary};
    font-size: 14px;
    
    &:focus {
      outline: none;
      border-color: #FFC107;
      box-shadow: 0 0 0 2px rgba(255, 193, 7, 0.2);
    }
  }
`;

const Section = styled.section`
  padding: 32px;
  max-width: 1400px;
  margin: 0 auto;
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 20px;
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

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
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
    font-size: 32px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
  }
  .label {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
  .trend {
    font-size: 12px;
    color: #34D399;
    display: flex;
    align-items: center;
    gap: 4px;
    margin-top: 8px;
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
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const FilterChip = styled.button`
  padding: 8px 16px;
  border-radius: 30px;
  font-size: 12px;
  font-weight: 600;
  background: ${p => p.$active ? '#FFC107' : p.theme.surface};
  color: ${p => p.$active ? '#0A0A0F' : p.theme.text.secondary};
  border: 1px solid ${p => p.$active ? '#FFC107' : p => p.theme.border};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    border-color: #FFC107;
    color: #FFC107;
  }
`;

const MembersTable = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  text-align: left;
  
  th {
    padding: 16px 20px;
    font-size: 12px;
    font-weight: 600;
    color: ${p => p.theme.text.secondary};
    background: ${p => p.theme.surfaceHover};
    border-bottom: 1px solid ${p => p.theme.border};
  }
  
  td {
    padding: 16px 20px;
    border-bottom: 1px solid ${p => p.theme.border};
    vertical-align: middle;
  }
  
  tr:hover {
    background: ${p => p.theme.surfaceHover};
  }
`;

const MemberAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${p => p.$bg || 'linear-gradient(135deg, #9B59E6, #7B3FCA)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: white;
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
  
  button {
    padding: 6px;
    border-radius: 8px;
    border: none;
    background: transparent;
    cursor: pointer;
    color: ${p => p.theme.text.secondary};
    transition: all 0.2s;
    
    &:hover {
      color: #9B59E6;
    }
    
    &.delete:hover { color: #EF4444; }
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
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
  max-width: 500px;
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

function AssociationMembres() {
  const { user: authUser } = useAuth();
  const [membres, setMembres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMembre, setSelectedMembre] = useState(null);
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    ville: '',
    role: 'membre',
    status: 'actif'
  });

  const associationUser = { name: authUser?.nom_etablissement || authUser?.username || 'Association' };

  useEffect(() => {
    fetchMembres();
  }, []);

  const fetchMembres = async () => {
    try {
      const response = await API.get('/association/membres/');
      setMembres(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setMembres([
        { id: 1, nom: 'Ahmed Benani', email: 'ahmed@example.com', telephone: '+212 6 12 34 56 78', ville: 'Casablanca', role: 'admin', status: 'actif', date_inscription: '2024-01-15' },
        { id: 2, nom: 'Sara Mansouri', email: 'sara@example.com', telephone: '+212 6 23 45 67 89', ville: 'Rabat', role: 'membre', status: 'actif', date_inscription: '2024-02-20' },
        { id: 3, nom: 'Karim Tazi', email: 'karim@example.com', telephone: '+212 6 34 56 78 90', ville: 'Casablanca', role: 'benevole', status: 'actif', date_inscription: '2024-01-10' },
        { id: 4, nom: 'Leila Benjelloun', email: 'leila@example.com', telephone: '+212 6 45 67 89 01', ville: 'Marrakech', role: 'membre', status: 'inactif', date_inscription: '2023-12-05' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      if (selectedMembre) {
        await API.put(`/association/membres/${selectedMembre.id}/`, formData);
      } else {
        await API.post('/association/membres/', formData);
      }
      fetchMembres();
      setModalOpen(false);
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la sauvegarde');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ce membre ?')) {
      await API.delete(`/association/membres/${id}/`);
      fetchMembres();
    }
  };

  const getRoleBadge = (role) => {
    const configs = {
      admin: { bg: 'rgba(155,89,230,0.1)', color: '#9B59E6', label: 'Admin' },
      membre: { bg: 'rgba(52,211,153,0.1)', color: '#34D399', label: 'Membre' },
      benevole: { bg: 'rgba(255,193,7,0.1)', color: '#FFC107', label: 'Bénévole' },
    };
    return configs[role] || configs.membre;
  };

  const getStatusBadge = (status) => {
    const configs = {
      actif: { bg: 'rgba(52,211,153,0.1)', color: '#34D399', label: 'Actif' },
      inactif: { bg: 'rgba(239,68,68,0.1)', color: '#EF4444', label: 'Inactif' },
    };
    return configs[status] || configs.actif;
  };

  const filteredMembres = membres.filter(membre => {
    const matchesSearch = membre.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          membre.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || membre.role === filterRole;
    const matchesStatus = filterStatus === 'all' || membre.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const stats = {
    total: membres.length,
    actifs: membres.filter(m => m.status === 'actif').length,
    benevoles: membres.filter(m => m.role === 'benevole').length,
    nouveaux: membres.filter(m => new Date(m.date_inscription) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length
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
          <SearchWrapper>
            <Search size={16} />
            <input 
              type="text" 
              placeholder="Rechercher un membre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchWrapper>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Button variant="outline"><Download size={16} /> Exporter</Button>
            <Button variant="primary" onClick={() => { setSelectedMembre(null); setFormData({ nom: '', email: '', telephone: '', ville: '', role: 'membre', status: 'actif' }); setModalOpen(true); }}>
              <UserPlus size={16} /> Ajouter un membre
            </Button>
            <ThemeToggle />
          </div>
        </TopAppBar>

        <Section>
          <HeaderSection>
            <div>
              <Title>Membres de l'association</Title>
              <Subtitle>Gérez les adhérents et bénévoles de votre organisation</Subtitle>
            </div>
          </HeaderSection>

          <StatsGrid>
            <StatCard $bg="rgba(155,89,230,0.1)" $color="#9B59E6">
              <div>
                <div className="value">{stats.total}</div>
                <div className="label">Total membres</div>
                <div className="trend"><TrendingUp size={12} /> +12% ce mois</div>
              </div>
              <div className="icon"><Users size={24} /></div>
            </StatCard>
            
            <StatCard $bg="rgba(52,211,153,0.1)" $color="#34D399">
              <div>
                <div className="value">{stats.actifs}</div>
                <div className="label">Membres actifs</div>
                <div className="trend"><UserCheck size={12} /> {Math.round((stats.actifs / stats.total) * 100)}% du total</div>
              </div>
              <div className="icon"><UserCheck size={24} /></div>
            </StatCard>
            
            <StatCard $bg="rgba(255,193,7,0.1)" $color="#FFC107">
              <div>
                <div className="value">{stats.benevoles}</div>
                <div className="label">Bénévoles</div>
                <div className="trend"><Award size={12} /> Engagés</div>
              </div>
              <div className="icon"><Award size={24} /></div>
            </StatCard>
            
            <StatCard $bg="rgba(89,168,230,0.1)" $color="#59A8E6">
              <div>
                <div className="value">{stats.nouveaux}</div>
                <div className="label">Nouveaux ce mois</div>
                <div className="trend"><Calendar size={12} /> Derniers 30 jours</div>
              </div>
              <div className="icon"><UserPlus size={24} /></div>
            </StatCard>
          </StatsGrid>

          <FiltersBar>
            <FilterGroup>
              <FilterChip $active={filterRole === 'all'} onClick={() => setFilterRole('all')}>Tous</FilterChip>
              <FilterChip $active={filterRole === 'admin'} onClick={() => setFilterRole('admin')}>Administrateurs</FilterChip>
              <FilterChip $active={filterRole === 'membre'} onClick={() => setFilterRole('membre')}>Membres</FilterChip>
              <FilterChip $active={filterRole === 'benevole'} onClick={() => setFilterRole('benevole')}>Bénévoles</FilterChip>
            </FilterGroup>
            
            <FilterGroup>
              <FilterChip $active={filterStatus === 'all'} onClick={() => setFilterStatus('all')}>Tous statuts</FilterChip>
              <FilterChip $active={filterStatus === 'actif'} onClick={() => setFilterStatus('actif')}>Actifs</FilterChip>
              <FilterChip $active={filterStatus === 'inactif'} onClick={() => setFilterStatus('inactif')}>Inactifs</FilterChip>
            </FilterGroup>
          </FiltersBar>

          <MembersTable>
            <Table>
              <thead>
                <tr>
                  <th>Membre</th>
                  <th>Contact</th>
                  <th>Ville</th>
                  <th>Rôle</th>
                  <th>Statut</th>
                  <th>Date inscription</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembres.map((membre) => {
                  const roleConfig = getRoleBadge(membre.role);
                  const statusConfig = getStatusBadge(membre.status);
                  return (
                    <tr key={membre.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <MemberAvatar>{membre.nom?.charAt(0)}</MemberAvatar>
                          <div>
                            <div style={{ fontWeight: 600 }}>{membre.nom}</div>
                            <div style={{ fontSize: 11, color: '#A1A1AA' }}>ID: {membre.id}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div><Mail size={12} style={{ display: 'inline', marginRight: 6 }} /> {membre.email}</div>
                        <div style={{ fontSize: 12, color: '#A1A1AA', marginTop: 4 }}><Phone size={12} style={{ display: 'inline', marginRight: 6 }} /> {membre.telephone}</div>
                      </td>
                      <td><MapPin size={12} style={{ display: 'inline', marginRight: 6 }} /> {membre.ville}</td>
                      <td><StatusBadge $bg={roleConfig.bg} $color={roleConfig.color}>{roleConfig.label}</StatusBadge></td>
                      <td><StatusBadge $bg={statusConfig.bg} $color={statusConfig.color}>{statusConfig.label}</StatusBadge></td>
                      <td style={{ fontSize: 13 }}>{new Date(membre.date_inscription).toLocaleDateString('fr-FR')}</td>
                      <td>
                        <ActionButtons>
                          <button onClick={() => { setSelectedMembre(membre); setFormData(membre); setModalOpen(true); }} title="Modifier"><Edit size={16} /></button>
                          <button className="delete" onClick={() => handleDelete(membre.id)} title="Supprimer"><Trash2 size={16} /></button>
                        </ActionButtons>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </MembersTable>
        </Section>
      </MainContent>

      {modalOpen && (
        <ModalOverlay onClick={() => setModalOpen(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: 20, fontSize: 20, fontWeight: 700 }}>{selectedMembre ? 'Modifier' : 'Ajouter'} un membre</h2>
            
            <FormGroup><label>Nom complet *</label><StyledInput value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} placeholder="Nom et prénom" /></FormGroup>
            <FormGroup><label>Email</label><StyledInput type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="email@example.com" /></FormGroup>
            <FormGroup><label>Téléphone</label><StyledInput value={formData.telephone} onChange={e => setFormData({...formData, telephone: e.target.value})} placeholder="+212 6 XX XX XX XX" /></FormGroup>
            <FormGroup><label>Ville</label><StyledInput value={formData.ville} onChange={e => setFormData({...formData, ville: e.target.value})} placeholder="Casablanca, Rabat..." /></FormGroup>
            
            <FormGroup><label>Rôle</label>
              <Select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                <option value="admin">Administrateur</option>
                <option value="membre">Membre</option>
                <option value="benevole">Bénévole</option>
              </Select>
            </FormGroup>
            
            <FormGroup><label>Statut</label>
              <Select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="actif">Actif</option>
                <option value="inactif">Inactif</option>
              </Select>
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

export default AssociationMembres;