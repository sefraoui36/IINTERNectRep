// src/pages/dashboard/universite/UniversiteEvenements.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, TrendingUp, 
  Sparkles, Bell, Search, ArrowUpRight, Users, Eye, Award,
  ChevronRight, Zap, Settings, GraduationCap, MapPin, Clock,
  Plus, Edit, Trash2, Filter, Download, MoreVertical, X, CheckCircle,
  AlertCircle, Clock as ClockIcon, DollarSign, Building2, Globe,
  Calendar as CalendarIcon, Ticket, UserPlus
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

// ─── Events Grid ──────────────────────────────────────────────
const EventsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 32px;
`;

const EventCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  transition: all 0.3s;
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(89, 168, 230, 0.3);
    transform: translateY(-3px);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #59A8E6, #9B59E6);
  }
`;

const EventDate = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  text-align: center;
  background: rgba(89, 168, 230, 0.1);
  border-radius: 12px;
  padding: 6px 12px;
  
  .day {
    font-size: 20px;
    font-weight: 700;
    color: #59A8E6;
    line-height: 1;
  }
  
  .month {
    font-size: 10px;
    color: #A1A1AA;
    text-transform: uppercase;
  }
`;

const EventTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  color: ${p => p.theme.text.primary};
  padding-right: 70px;
`;

const EventInfo = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 16px 0;
  font-size: 13px;
  color: ${p => p.theme.text.secondary};
  
  div {
    display: flex;
    align-items: center;
    gap: 6px;
  }
`;

const ProgressBar = styled.div`
  margin: 12px 0;
  
  .label {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 6px;
  }
  
  .bar {
    height: 6px;
    background: ${p => p.theme.border};
    border-radius: 3px;
    overflow: hidden;
    
    div {
      height: 100%;
      border-radius: 3px;
      background: linear-gradient(90deg, #59A8E6, #9B59E6);
      width: ${p => p.$percent}%;
    }
  }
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
  gap: 12px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid ${p => p.theme.border};
`;

const ActionIcon = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.2s;
  padding: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;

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
function UniversiteEvenements() {
  const { user: authUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    titre: '',
    type: 'Atelier',
    lieu: '',
    date: '',
    capacite_max: 50,
    description: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const user = { 
    name: authUser?.nom_etablissement || authUser?.username || 'Université Hassan II', 
    role: 'Établissement certifié' 
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
  try {
    setLoading(true);
    // L'URL correcte est '/users/universite/evenements/'
    const response = await API.get('/users/universite/evenements/');
    setEvents(response.data);
  } catch (error) {
    console.error('Erreur chargement événements:', error);
  } finally {
    setLoading(false);
  }
};

const handleSubmit = async () => {
  setSubmitting(true);
  try {
    if (editingEvent) {
      // PUT pour modifier
      await API.put(`/users/universite/evenements/${editingEvent.id}/`, formData);
    } else {
      // POST pour créer
      await API.post('/users/universite/evenements/', formData);
    }
    fetchEvents();
    handleCloseModal();
  } catch (error) {
    console.error('Erreur sauvegarde:', error);
    alert('Erreur lors de la sauvegarde');
  } finally {
    setSubmitting(false);
  }
};

const handleDelete = async (id) => {
  if (confirm('Supprimer cet événement ?')) {
    try {
      await API.delete(`/users/universite/evenements/${id}/`);
      fetchEvents();
    } catch (error) {
      console.error('Erreur suppression:', error);
    }
  }
};

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      titre: event.titre,
      type: event.type,
      lieu: event.lieu,
      date: event.date?.split('T')[0] || '',
      capacite_max: event.capacite_max || 50,
      description: event.description || ''
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingEvent(null);
    setFormData({
      titre: '',
      type: 'Atelier',
      lieu: '',
      date: '',
      capacite_max: 50,
      description: ''
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleString('fr', { month: 'short' }).toUpperCase()
    };
  };

  const filteredEvents = events.filter(event => {
    if (filter === 'upcoming' && new Date(event.date) < new Date()) return false;
    if (filter === 'past' && new Date(event.date) >= new Date()) return false;
    if (searchTerm && !event.titre?.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: events.length,
    upcoming: events.filter(e => new Date(e.date) >= new Date()).length,
    inscriptions: events.reduce((sum, e) => sum + (e.inscriptions || 0), 0)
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
            <h1>Gestion des événements</h1>
            <p>Organisez des forums, ateliers et conférences pour vos étudiants</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={15} />
              <span>Rechercher un événement...</span>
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
            <div className="label">Total événements</div>
            <div className="trend"><TrendingUp size={12} /> +5 cette année</div>
          </StatCard>
          <StatCard $delay="0.1s">
            <div className="value">{stats.upcoming}</div>
            <div className="label">À venir</div>
            <div className="trend"><CalendarIcon size={12} /> Prochainement</div>
          </StatCard>
          <StatCard $delay="0.15s">
            <div className="value">{stats.inscriptions}</div>
            <div className="label">Inscriptions totales</div>
            <div className="trend"><UserPlus size={12} /> +42 cette semaine</div>
          </StatCard>
        </StatsGrid>

        {/* Filter Bar */}
        <FilterBar>
          <FilterGroup>
            <FilterChip $active={filter === 'all'} onClick={() => setFilter('all')}>Tous</FilterChip>
            <FilterChip $active={filter === 'upcoming'} onClick={() => setFilter('upcoming')}>À venir</FilterChip>
            <FilterChip $active={filter === 'past'} onClick={() => setFilter('past')}>Passés</FilterChip>
          </FilterGroup>
          <AddButton onClick={() => setShowModal(true)}>
            <Plus size={16} /> Nouvel événement
          </AddButton>
        </FilterBar>

        {/* Events Grid */}
        <EventsGrid>
          {filteredEvents.map((event) => {
            const { day, month } = formatDate(event.date);
            const percent = Math.round((event.inscriptions / event.capacite_max) * 100);
            const isUpcoming = new Date(event.date) >= new Date();
            
            return (
              <EventCard key={event.id}>
                <EventDate>
                  <div className="day">{day}</div>
                  <div className="month">{month}</div>
                </EventDate>
                <EventTitle>{event.titre}</EventTitle>
                <EventInfo>
                  <div><CalendarIcon size={14} /> {new Date(event.date).toLocaleDateString('fr-FR')}</div>
                  <div><MapPin size={14} /> {event.lieu}</div>
                  <div><Users size={14} /> {event.type}</div>
                </EventInfo>
                <ProgressBar $percent={percent}>
                  <div className="label">
                    <span>Inscriptions</span>
                    <span>{event.inscriptions || 0} / {event.capacite_max}</span>
                  </div>
                  <div className="bar"><div /></div>
                </ProgressBar>
                <ActionButtons>
                  <ActionIcon onClick={() => handleEdit(event)} $color="#9B59E6">
                    <Edit size={16} /> Modifier
                  </ActionIcon>
                  <ActionIcon onClick={() => handleDelete(event.id)} $color="#FF4444">
                    <Trash2 size={16} /> Supprimer
                  </ActionIcon>
                  <ActionIcon onClick={() => navigate('/dashboard/universite/inscriptions')} $color="#59A8E6">
                    <Users size={16} /> Voir inscrits
                  </ActionIcon>
                </ActionButtons>
                <StatusBadge $active={isUpcoming} style={{ position: 'absolute', bottom: 20, right: 20 }}>
                  {isUpcoming ? <CheckCircle size={12} /> : <ClockIcon size={12} />}
                  {isUpcoming ? 'À venir' : 'Passé'}
                </StatusBadge>
              </EventCard>
            );
          })}
        </EventsGrid>

        {filteredEvents.length === 0 && (
          <div style={{ textAlign: 'center', padding: 60, color: '#A1A1AA' }}>
            <Calendar size={48} opacity={0.3} />
            <p style={{ marginTop: 16 }}>Aucun événement trouvé</p>
          </div>
        )}
      </MainContent>

      {/* Modal */}
      {showModal && (
        <ModalOverlay onClick={handleCloseModal}>
          <ModalContainer onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h2>{editingEvent ? 'Modifier l\'événement' : 'Nouvel événement'}</h2>
              <ActionIcon onClick={handleCloseModal}><X size={20} /></ActionIcon>
            </ModalHeader>
            <ModalBody>
              <FormRow>
                <div>
                  <InputLabel>Titre</InputLabel>
                  <Input 
                    value={formData.titre}
                    onChange={(e) => setFormData({...formData, titre: e.target.value})}
                    placeholder="Ex: Forum des Métiers"
                  />
                </div>
                <div>
                  <InputLabel>Type</InputLabel>
                  <Select 
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option>Atelier</option>
                    <option>Forum</option>
                    <option>Conférence</option>
                    <option>JPO</option>
                    <option>Networking</option>
                  </Select>
                </div>
              </FormRow>
              <FormRow>
                <div>
                  <InputLabel>Lieu</InputLabel>
                  <Input 
                    value={formData.lieu}
                    onChange={(e) => setFormData({...formData, lieu: e.target.value})}
                    placeholder="Ex: Grand Hall"
                  />
                </div>
                <div>
                  <InputLabel>Date</InputLabel>
                  <Input 
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
              </FormRow>
              <FormRow>
                <div>
                  <InputLabel>Capacité maximale</InputLabel>
                  <Input 
                    type="number"
                    value={formData.capacite_max}
                    onChange={(e) => setFormData({...formData, capacite_max: parseInt(e.target.value)})}
                  />
                </div>
              </FormRow>
              <div>
                <InputLabel>Description</InputLabel>
                <TextArea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Décrivez l'événement..."
                />
              </div>
            </ModalBody>
            <ModalFooter>
              <Button variant="outline" onClick={handleCloseModal}>Annuler</Button>
              <Button variant="primary" onClick={handleSubmit} disabled={submitting}>
                {submitting ? 'Enregistrement...' : (editingEvent ? 'Modifier' : 'Créer')}
              </Button>
            </ModalFooter>
          </ModalContainer>
        </ModalOverlay>
      )}
    </Container>
  );
}

export default UniversiteEvenements;