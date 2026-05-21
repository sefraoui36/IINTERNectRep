// src/pages/dashboard/association/AssociationEvenements.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Calendar, MapPin, Clock, Users, Plus, Edit, Trash2, Eye,
  Search, X, ChevronLeft, ChevronRight, TrendingUp,
  Video, MoreVertical, Filter, Bell, FileText, Briefcase, PlusCircle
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

const NewEventBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: linear-gradient(135deg, #FFC107, #F9D423);
  color: #0A0A0F;
  font-weight: 700;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(255, 193, 7, 0.3);
  }
`;

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
  margin-bottom: 32px;
`;

const KPICard = styled.div`
  grid-column: span 4;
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
`;

const HeroCard = styled.div`
  grid-column: span 4;
  position: relative;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  overflow: hidden;
  min-height: 280px;
  
  .hero-bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(155,89,230,0.2), rgba(89,130,230,0.1));
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .hero-content {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 20px;
    background: linear-gradient(to top, ${p => p.theme.background}, transparent);
    
    .badge {
      background: rgba(255,193,7,0.2);
      color: #FFC107;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      display: inline-block;
      margin-bottom: 12px;
    }
    
    h4 {
      font-size: 20px;
      font-weight: 700;
      color: ${p => p.theme.text.primary};
      margin-bottom: 4px;
    }
    
    p {
      font-size: 12px;
      color: ${p => p.theme.text.secondary};
    }
  }
`;

const CalendarCard = styled.div`
  grid-column: span 8;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
`;

const CalendarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  
  h4 {
    font-size: 18px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
  }
  
  .nav-buttons {
    display: flex;
    gap: 8px;
    background: ${p => p.theme.surface};
    padding: 4px;
    border-radius: 12px;
    border: 1px solid ${p => p.theme.border};
    
    button {
      padding: 8px;
      border-radius: 8px;
      border: none;
      background: transparent;
      cursor: pointer;
      color: ${p => p.theme.text.secondary};
      
      &:hover {
        color: #FFC107;
      }
    }
  }
`;

const WeekDays = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
  margin-bottom: 8px;
  
  div {
    text-align: center;
    font-size: 12px;
    font-weight: 600;
    color: ${p => p.theme.text.secondary};
    padding: 8px;
  }
`;

const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
`;

const CalendarDay = styled.div`
  min-height: 100px;
  background: ${p => p.$isCurrentMonth ? p.theme.surface : 'rgba(255,255,255,0.02)'};
  border: 1px solid ${p => p.$hasEvent ? 'rgba(255,193,7,0.3)' : p.theme.border};
  border-radius: 12px;
  padding: 8px;
  position: relative;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    border-color: #9B59E6;
    transform: translateY(-2px);
  }
  
  .day-number {
    font-size: 12px;
    font-weight: 600;
    color: ${p => p.$isCurrentMonth ? p.theme.text.primary : p.theme.text.secondary};
    margin-bottom: 4px;
  }
  
  .event-dot {
    position: absolute;
    bottom: 8px;
    left: 8px;
    right: 8px;
    background: ${p => p.$eventColor || '#9B59E6'};
    border-radius: 4px;
    padding: 2px 4px;
    font-size: 8px;
    color: white;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const EventsTable = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  overflow: hidden;
  margin-top: 32px;
`;

const TableHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  
  h4 {
    font-size: 18px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
  }
  
  .filters {
    display: flex;
    gap: 12px;
    
    button {
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      background: transparent;
      border: 1px solid ${p => p.theme.border};
      color: ${p => p.theme.text.secondary};
      cursor: pointer;
      
      &.active {
        background: ${p => p.theme.surfaceHover};
        border-color: #FFC107;
        color: #FFC107;
      }
    }
  }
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

const EventIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color || '#9B59E6'};
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 6px;
  background: ${p => p.theme.border};
  border-radius: 3px;
  overflow: hidden;
  margin-top: 6px;
  
  .fill {
    height: 100%;
    border-radius: 3px;
    background: ${p => p.$color || '#FFC107'};
    width: ${p => p.$width}%;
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

function AssociationEvenements() {
  const { user: authUser } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    type: 'forum',
    lieu: '',
    date: '',
    capacite_max: 100,
    prix: 0,
    est_gratuit: true
  });

  const associationUser = { name: authUser?.nom_etablissement || authUser?.username || 'Association' };

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await API.get('/association/evenements/');
      setEvents(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

const handleSubmit = async () => {
  try {
    // Validation
    if (!formData.titre.trim()) {
      alert('Le titre est requis');
      return;
    }
    if (!formData.description.trim()) {
      alert('La description est requise');
      return;
    }
    if (!formData.lieu.trim()) {
      alert('Le lieu est requis');
      return;
    }
    if (!formData.date) {
      alert('La date est requise');
      return;
    }

    const dataToSend = {
      titre: formData.titre,
      description: formData.description,
      type: formData.type,
      lieu: formData.lieu,
      date: formData.date,
      capacite_max: parseInt(formData.capacite_max) || 100
    };

    if (selectedEvent) {
      // PUT pour modifier - utilise l'endpoint update
      await API.put(`/association/evenements/${selectedEvent.id}/update/`, dataToSend);
    } else {
      // POST pour créer - utilise l'endpoint create (ou directement evenements/)
      await API.post('/association/evenements/create/', dataToSend);
    }
    fetchEvents();
    setModalOpen(false);
    // Réinitialiser le formulaire
    setFormData({
      titre: '',
      description: '',
      type: 'forum',
      lieu: '',
      date: '',
      capacite_max: 100,
      prix: 0,
      est_gratuit: true
    });
    setSelectedEvent(null);
  } catch (error) {
    console.error('Erreur:', error);
    alert(error.response?.data?.error || 'Erreur lors de la sauvegarde');
  }
};

  const handleDelete = async (id) => {
  if (window.confirm('Supprimer cet événement ?')) {
    // DELETE pour supprimer
    await API.delete(`/association/evenements/${id}/delete/`);
    fetchEvents();
  }
};

  const getTypeIcon = (type) => {
  const icons = { 
    forum: <Calendar size={20} />, 
    atelier: <Users size={20} />, 
    conference: <Users size={20} />, 
    webinar: <Video size={20} />,
    job_fair: <Briefcase size={20} />
  };
  return icons[type] || <Calendar size={20} />;
};

  const getTypeColor = (type) => {
    const colors = {
      forum: '#9B59E6',
      atelier: '#59A8E6',
      conference: '#FFC107',
      webinar: '#34D399',
      job_fair: '#EF4444'
    };
    return colors[type] || '#9B59E6';
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.lieu?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || event.type === filterType;
    return matchesSearch && matchesType;
  });

  const totalInscriptions = events.reduce((sum, e) => sum + (e.participants || 0), 0);
  const upcomingEvents = events.filter(e => new Date(e.date) > new Date()).length;
  const tauxPresence = events.length > 0 ? Math.round((totalInscriptions / (events.length * 100)) * 100) : 0;

  // Génération du calendrier
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startOffset = firstDay.getDay();
    return { daysInMonth, startOffset };
  };

  const getEventsForDay = (day) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date?.startsWith(dateStr));
  };

  const { daysInMonth, startOffset } = getDaysInMonth(currentMonth);
  const calendarDays = [];
  for (let i = 0; i < startOffset; i++) calendarDays.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i);

  const changeMonth = (delta) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + delta, 1));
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
              placeholder="Rechercher un événement..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchWrapper>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Button variant="outline">FR</Button>
            <Button variant="outline"><Bell size={18} /></Button>
            <ThemeToggle />
          </div>
        </TopAppBar>

        <Section>
          <HeaderSection>
            <div>
              <Title>Gestion des Événements</Title>
              <Subtitle>Planifiez et analysez vos initiatives sociales pour un impact maximal.</Subtitle>
            </div>
            <NewEventBtn onClick={() => { setSelectedEvent(null); setFormData({ titre: '', description: '', type: 'forum', lieu: '', date: '', capacite_max: 100, prix: 0, est_gratuit: true }); setModalOpen(true); }}>
              <PlusCircle size={20} />
              <span>Nouvel Événement</span>
            </NewEventBtn>
          </HeaderSection>

          <BentoGrid>
            <KPICard>
              <div>
                <div className="value">{tauxPresence}%</div>
                <div className="label">Taux de présence moyen</div>
                <div className="trend"><TrendingUp size={12} /> +5.4% ce mois</div>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary flex items-center justify-center">
                <span className="text-xs font-bold">KPI</span>
              </div>
            </KPICard>

            <KPICard>
              <div>
                <div className="value">{totalInscriptions}</div>
                <div className="label">Inscriptions Total</div>
                <div className="trend"><TrendingUp size={12} /> +12%</div>
              </div>
              <Users size={40} color="#9B59E6" opacity={0.5} />
            </KPICard>

            <HeroCard>
              <div className="hero-bg">
                <Calendar size={80} color="rgba(255,255,255,0.1)" />
              </div>
              <div className="hero-content">
                <div className="badge">Prochain Événement</div>
                <h4>{upcomingEvents > 0 ? events.filter(e => new Date(e.date) > new Date())[0]?.titre || 'À venir' : 'Aucun événement'}</h4>
                <p>Prévu pour le {upcomingEvents > 0 && events.filter(e => new Date(e.date) > new Date())[0] ? new Date(events.filter(e => new Date(e.date) > new Date())[0].date).toLocaleDateString('fr-FR') : '-'}</p>
              </div>
            </HeroCard>

            <CalendarCard>
              <CalendarHeader>
                <h4>Calendrier - {currentMonth.toLocaleString('fr-FR', { month: 'long', year: 'numeric' })}</h4>
                <div className="nav-buttons">
                  <button onClick={() => changeMonth(-1)}><ChevronLeft size={18} /></button>
                  <button onClick={() => setCurrentMonth(new Date())}><span className="font-ui-semi px-2">Aujourd'hui</span></button>
                  <button onClick={() => changeMonth(1)}><ChevronRight size={18} /></button>
                </div>
              </CalendarHeader>
              <WeekDays>
                {['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM', 'DIM'].map(day => <div key={day}>{day}</div>)}
              </WeekDays>
              <CalendarGrid>
                {calendarDays.map((day, idx) => {
                  const dayEvents = day ? getEventsForDay(day) : [];
                  const hasEvent = dayEvents.length > 0;
                  return (
                    <CalendarDay key={idx} $isCurrentMonth={!!day} $hasEvent={hasEvent} $eventColor={hasEvent ? getTypeColor(dayEvents[0].type) : null}>
                      {day && <div className="day-number">{day}</div>}
                      {hasEvent && dayEvents[0] && <div className="event-dot">{dayEvents[0].titre?.slice(0, 15)}</div>}
                    </CalendarDay>
                  );
                })}
              </CalendarGrid>
            </CalendarCard>
          </BentoGrid>

          <EventsTable>
            <TableHeader>
              <h4>Prochains Événements</h4>
              <div className="filters">
                <button className={filterType === 'all' ? 'active' : ''} onClick={() => setFilterType('all')}>Tous</button>
                <button className={filterType === 'forum' ? 'active' : ''} onClick={() => setFilterType('forum')}>Forums</button>
                <button className={filterType === 'atelier' ? 'active' : ''} onClick={() => setFilterType('atelier')}>Ateliers</button>
                <button className={filterType === 'conference' ? 'active' : ''} onClick={() => setFilterType('conference')}>Conférences</button>
                <button className={filterType === 'webinar' ? 'active' : ''} onClick={() => setFilterType('webinar')}>Webinars</button>
              </div>
            </TableHeader>
            
            <Table>
              <thead>
                <tr>
                  <th>Événement</th>
                  <th>Date & Lieu</th>
                  <th>Inscrits</th>
                  <th>Taux de Remplissage</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((event) => {
                  const fillRate = Math.round(((event.participants || 0) / (event.capacite_max || 100)) * 100);
                  return (
                    <tr key={event.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <EventIcon $bg={`${getTypeColor(event.type)}20`} $color={getTypeColor(event.type)}>
                            {getTypeIcon(event.type)}
                          </EventIcon>
                          <div>
                            <div style={{ fontWeight: 600 }}>{event.titre}</div>
                            <div style={{ fontSize: 11, color: '#A1A1AA' }}>{event.type}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div>{new Date(event.date).toLocaleDateString('fr-FR')}</div>
                        <div style={{ fontSize: 12, color: '#A1A1AA' }}>{event.lieu}</div>
                      </td>
                      <td>{event.participants || 0} / {event.capacite_max || 100}</td>
                      <td style={{ width: 150 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10 }}>
                          <span>{fillRate}%</span>
                        </div>
                        <ProgressBar $color={fillRate > 70 ? '#34D399' : fillRate > 30 ? '#FFC107' : '#EF4444'} $width={fillRate}>
                          <div className="fill" />
                        </ProgressBar>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button onClick={() => { setSelectedEvent(event); setFormData(event); setModalOpen(true); }} style={{ padding: 6, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer' }}>
                            <Edit size={16} />
                          </button>
                          <button onClick={() => handleDelete(event.id)} style={{ padding: 6, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', color: '#EF4444' }}>
                            <Trash2 size={16} />
                          </button>
                          <button style={{ padding: 6, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer' }}>
                            <MoreVertical size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </EventsTable>
        </Section>
      </MainContent>

      {modalOpen && (
        <ModalOverlay onClick={() => setModalOpen(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: 20, fontSize: 20, fontWeight: 700 }}>{selectedEvent ? 'Modifier' : 'Créer'} un événement</h2>
            
            <FormGroup><label>Titre *</label><StyledInput value={formData.titre} onChange={e => setFormData({...formData, titre: e.target.value})} placeholder="Titre de l'événement" /></FormGroup>
            <FormGroup><label>Description</label><StyledTextArea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Description..." /></FormGroup>
            
            <FormGroup><label>Type</label>
              <Select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                <option value="forum">Forum</option><option value="atelier">Atelier</option><option value="conference">Conférence</option><option value="webinar">Webinar</option><option value="job_fair">Job Fair</option>
              </Select>
            </FormGroup>
            
            <FormGroup><label>Lieu</label><StyledInput value={formData.lieu} onChange={e => setFormData({...formData, lieu: e.target.value})} placeholder="Lieu" /></FormGroup>
            <FormGroup><label>Date</label><StyledInput type="datetime-local" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} /></FormGroup>
            <FormGroup><label>Capacité maximale</label><StyledInput type="number" value={formData.capacite_max} onChange={e => setFormData({...formData, capacite_max: e.target.value})} /></FormGroup>
            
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

export default AssociationEvenements;