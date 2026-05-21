// src/pages/dashboard/admin/AdminEvenements.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Search, Filter, Eye, Edit, Trash2, CheckCircle, XCircle,
  MapPin, Clock, Building2, AlertCircle, Download, Users,
  Calendar, Briefcase, GraduationCap, Heart
} from 'lucide-react';
import { SidebarAdmin } from '../../../components/Layout/SidebarAdmin';
import { Button } from '../../../components/UI/Button';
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

const EventsTable = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 0.8fr 0.5fr;
  padding: 16px 20px;
  background: ${p => p.theme.surfaceHover};
  border-bottom: 1px solid ${p => p.theme.border};
  font-size: 12px;
  font-weight: 600;
  color: ${p => p.theme.text.secondary};
  text-transform: uppercase;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 0.8fr 0.5fr;
  padding: 16px 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  align-items: center;
  transition: all 0.2s;
  
  &:hover {
    background: ${p => p.theme.surfaceHover};
  }
`;

const EventInfo = styled.div`
  .title {
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
  }
  .organizer {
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
`;

const OrganizerBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 20px;
  font-size: 10px;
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
      background: ${p => p.theme.surfaceHover};
      color: ${p => p.theme.text.primary};
    }
    
    &.delete:hover { color: #EF4444; }
    &.approve:hover { color: #34D399; }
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

function AdminEvenements() {
  const { user: authUser } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [organizerFilter, setOrganizerFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const adminUser = { name: authUser?.username || 'Admin System' };

  useEffect(() => {
    fetchEvents();
  }, []);

 const fetchEvents = async () => {
  try {
    setLoading(true);
    // Change de '/admin/evenements/' à '/users/admin/evenements/'
    const response = await API.get('/users/admin/evenements/');
    setEvents(response.data);
  } catch (error) {
    console.error('Erreur chargement événements:', error);
    setEvents([]);
  } finally {
    setLoading(false);
  }
};


  const handleDelete = async (id) => {
  if (window.confirm('Supprimer cet événement ?')) {
    try {
      await API.delete(`/users/admin/evenements/${id}/delete/`);
      fetchEvents();
    } catch (error) {
      console.error('Erreur suppression:', error);
      alert('Erreur lors de la suppression');
    }
  }
};

  const handleApprove = async (id) => {
    try {
      await API.put(`/admin/evenements/${id}/approve/`);
      fetchEvents();
    } catch (error) {
      console.error('Erreur approbation:', error);
      alert('Erreur lors de l\'approbation');
    }
  };

  const getTypeConfig = (type) => {
    const configs = {
      forum: { bg: 'rgba(155,89,230,0.1)', color: '#9B59E6', label: 'Forum' },
      atelier: { bg: 'rgba(89,168,230,0.1)', color: '#59A8E6', label: 'Atelier' },
      conference: { bg: 'rgba(255,193,7,0.1)', color: '#FFC107', label: 'Conférence' },
      webinar: { bg: 'rgba(52,211,153,0.1)', color: '#34D399', label: 'Webinar' },
      job_fair: { bg: 'rgba(239,68,68,0.1)', color: '#EF4444', label: 'Job Fair' },
    };
    return configs[type] || configs.forum;
  };

  const getStatusConfig = (status) => {
    const configs = {
      active: { bg: 'rgba(52,211,153,0.1)', color: '#34D399', label: 'Actif' },
      pending: { bg: 'rgba(255,193,7,0.1)', color: '#FFC107', label: 'En attente' },
      cancelled: { bg: 'rgba(239,68,68,0.1)', color: '#EF4444', label: 'Annulé' },
    };
    return configs[status] || configs.active;
  };

  const getOrganizerIcon = (type) => {
    const icons = {
      entreprise: <Briefcase size={12} />,
      universite: <GraduationCap size={12} />,
      association: <Heart size={12} />
    };
    return icons[type] || <Building2 size={12} />;
  };

  const getOrganizerColor = (type) => {
    const colors = {
      entreprise: '#34D399',
      universite: '#9B59E6',
      association: '#FFC107'
    };
    return colors[type] || '#59A8E6';
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.createur_nom?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || event.type === typeFilter;
    const matchesOrganizer = organizerFilter === 'all' || event.createur_type === organizerFilter;
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter;
    return matchesSearch && matchesType && matchesOrganizer && matchesStatus;
  });

  const stats = {
    total: events.length,
    actifs: events.filter(e => e.status === 'active').length,
    participants: events.reduce((sum, e) => sum + (e.participants || 0), 0),
    tauxRemplissage: events.length > 0 ? Math.round(events.reduce((sum, e) => sum + ((e.participants || 0) / (e.capacite_max || 100) * 100), 0) / events.length) : 0
  };

  if (loading) {
    return (
      <Container>
        <SidebarAdmin user={adminUser} />
        <MainContent>Chargement...</MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarAdmin user={adminUser} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Événements</h1>
            <p>Modérez tous les événements créés par les entreprises, universités et associations</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Rechercher un événement..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <Button variant="outline"><Download size={16} /> Exporter</Button>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <StatsGrid>
          <StatCard $bg="rgba(52,211,153,0.1)" $color="#34D399">
            <div><div className="value">{stats.total}</div><div className="label">Total événements</div></div>
            <div className="icon"><Calendar size={24} /></div>
          </StatCard>
          <StatCard $bg="rgba(89,168,230,0.1)" $color="#59A8E6">
            <div><div className="value">{stats.actifs}</div><div className="label">Événements actifs</div></div>
            <div className="icon"><Clock size={24} /></div>
          </StatCard>
          <StatCard $bg="rgba(155,89,230,0.1)" $color="#9B59E6">
            <div><div className="value">{stats.participants}</div><div className="label">Participants totaux</div></div>
            <div className="icon"><Users size={24} /></div>
          </StatCard>
          <StatCard $bg="rgba(255,193,7,0.1)" $color="#FFC107">
            <div><div className="value">{stats.tauxRemplissage}%</div><div className="label">Taux de remplissage</div></div>
            <div className="icon"><Calendar size={24} /></div>
          </StatCard>
        </StatsGrid>

        <FiltersBar>
          <FilterSelect value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="all">Tous les types</option>
            <option value="forum">Forum</option>
            <option value="atelier">Atelier</option>
            <option value="conference">Conférence</option>
            <option value="webinar">Webinar</option>
            <option value="job_fair">Job Fair</option>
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
            <option value="pending">En attente</option>
            <option value="cancelled">Annulé</option>
          </FilterSelect>
        </FiltersBar>

        <EventsTable>
          <TableHeader>
            <span>Événement</span>
            <span>Type</span>
            <span>Organisateur</span>
            <span>Lieu / Date</span>
            <span>Participants</span>
            <span>Statut</span>
            <span>Actions</span>
          </TableHeader>
          
          {filteredEvents.map((event) => {
            const typeConfig = getTypeConfig(event.type);
            const statusConfig = getStatusConfig(event.status);
            const organizerColor = getOrganizerColor(event.createur_type);
            const participationRate = event.capacite_max ? Math.round(((event.participants || 0) / event.capacite_max) * 100) : 0;
            
            return (
              <TableRow key={event.id}>
                <EventInfo>
                  <div className="title">{event.titre}</div>
                  <div className="organizer">{event.description?.substring(0, 50)}...</div>
                </EventInfo>
                <td><StatusBadge $bg={typeConfig.bg} $color={typeConfig.color}>{typeConfig.label}</StatusBadge></td>
                <td>
                  <OrganizerBadge $bg={`${organizerColor}20`} $color={organizerColor}>
                    {getOrganizerIcon(event.createur_type)} {event.createur_nom || event.createur_type}
                  </OrganizerBadge>
                </td>
                <td style={{ fontSize: 12, color: '#A1A1AA' }}>
                  <div><MapPin size={12} style={{ display: 'inline', marginRight: 4 }} /> {event.lieu}</div>
                  <div><Calendar size={12} style={{ display: 'inline', marginRight: 4 }} /> {new Date(event.date).toLocaleDateString('fr-FR')}</div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#9B59E6' }}>{event.participants || 0}/{event.capacite_max || '∞'}</span>
                    <div style={{ width: 50, height: 4, background: '#2A2A3E', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ width: `${participationRate}%`, height: '100%', background: '#9B59E6', borderRadius: 2 }} />
                    </div>
                  </div>
                </td>
                <td><StatusBadge $bg={statusConfig.bg} $color={statusConfig.color}>{statusConfig.label}</StatusBadge></td>
                <td>
                  <ActionButtons>
                    {event.status === 'pending' && (
                      <button className="approve" onClick={() => handleApprove(event.id)} title="Approuver">
                        <CheckCircle size={16} />
                      </button>
                    )}
                    <button title="Voir"><Eye size={16} /></button>
                    <button className="delete" onClick={() => handleDelete(event.id)} title="Supprimer">
                      <Trash2 size={16} />
                    </button>
                  </ActionButtons>
                </td>
              </TableRow>
            );
          })}
        </EventsTable>

        <Pagination>
          <span style={{ fontSize: 13, color: '#A1A1AA' }}>Affichage de 1 à {filteredEvents.length} sur {events.length} événements</span>
          <div className="pages">
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
          </div>
        </Pagination>
      </MainContent>
    </Container>
  );
}

export default AdminEvenements;