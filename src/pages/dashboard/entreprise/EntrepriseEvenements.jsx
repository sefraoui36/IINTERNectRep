// src/pages/dashboard/entreprise/EntrepriseEvenements.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Calendar, MapPin, Clock, Users, Plus, Edit, Trash2, Eye,
  Search, ChevronLeft, ChevronRight, TrendingUp, Briefcase,
  Video, MoreVertical, Filter, Bell, FileText, X, Save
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
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  
  .value { font-size: 28px; font-weight: 700; color: ${p => p.theme.text.primary}; }
  .label { font-size: 12px; color: ${p => p.theme.text.secondary}; }
`;

const EventsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  
  @media (max-width: 1200px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const EventCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-4px);
    border-color: rgba(155, 89, 230, 0.3);
  }
`;

const EventImage = styled.div`
  height: 120px;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const EventContent = styled.div`
  padding: 20px;
  
  h3 {
    font-size: 16px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }
`;

const EventMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 12px 0;
  
  .meta-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 12px;
  
  button {
    flex: 1;
    padding: 8px;
    border-radius: 8px;
    border: 1px solid ${p => p.theme.border};
    background: transparent;
    cursor: pointer;
    transition: all 0.2s;
    
    &:hover {
      background: rgba(155, 89, 230, 0.1);
      border-color: #9B59E6;
    }
    
    &.delete:hover { border-color: #EF4444; color: #EF4444; }
  }
`;

// ========== MODAL STYLES ==========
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

function EntrepriseEvenements() {
  const { user: authUser } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    type: 'forum',
    lieu: '',
    date: '',
    capacite_max: 100
  });

  const entrepriseUser = { name: authUser?.nom_entreprise || authUser?.username || 'Entreprise' };

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await API.get('/entreprise/evenements/');
      setEvents(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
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

    setModalLoading(true);
    try {
      const dataToSend = {
        titre: formData.titre,
        description: formData.description,
        type: formData.type,
        lieu: formData.lieu,
        date: formData.date,
        capacite_max: parseInt(formData.capacite_max) || 100
      };

      if (selectedEvent) {
        await API.put(`/entreprise/evenements/${selectedEvent.id}/`, dataToSend);
      } else {
        await API.post('/entreprise/evenements/', dataToSend);
      }
      
      fetchEvents();
      setModalOpen(false);
      resetForm();
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cet événement ?')) {
      try {
        await API.delete(`/entreprise/evenements/${id}/`);
        fetchEvents();
      } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const handleEdit = (event) => {
    setSelectedEvent(event);
    setFormData({
      titre: event.titre || '',
      description: event.description || '',
      type: event.type || 'forum',
      lieu: event.lieu || '',
      date: event.date ? event.date.split('T')[0] : '',
      capacite_max: event.capacite_max || 100
    });
    setModalOpen(true);
  };

  const resetForm = () => {
    setSelectedEvent(null);
    setFormData({
      titre: '',
      description: '',
      type: 'forum',
      lieu: '',
      date: '',
      capacite_max: 100
    });
  };

  const filteredEvents = events.filter(event =>
    event.titre?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Container>
        <SidebarEntreprise user={entrepriseUser} />
        <MainContent><div style={{ padding: 32 }}>Chargement...</div></MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarEntreprise user={entrepriseUser} />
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
            <Button variant="primary" onClick={() => { resetForm(); setModalOpen(true); }}>
              <Plus size={16} /> Créer un événement
            </Button>
            <ThemeToggle />
          </div>
        </TopAppBar>

        <Section>
          <HeaderSection>
            <div>
              <Title>Événements</Title>
              <Subtitle>Organisez des événements pour attirer les meilleurs talents</Subtitle>
            </div>
          </HeaderSection>

          <StatsGrid>
            <StatCard><div className="value">{events.length}</div><div className="label">Total événements</div></StatCard>
            <StatCard><div className="value">{events.filter(e => new Date(e.date) > new Date()).length}</div><div className="label">À venir</div></StatCard>
            <StatCard><div className="value">{events.reduce((sum, e) => sum + (e.participants || 0), 0)}</div><div className="label">Participants</div></StatCard>
            <StatCard><div className="value">84%</div><div className="label">Taux de présence</div></StatCard>
          </StatsGrid>

          <EventsGrid>
            {filteredEvents.map((event) => (
              <EventCard key={event.id}>
                <EventImage><Calendar size={40} color="rgba(255,255,255,0.5)" /></EventImage>
                <EventContent>
                  <h3>{event.titre}</h3>
                  <EventMeta>
                    <div className="meta-item"><MapPin size={14} /> {event.lieu}</div>
                    <div className="meta-item"><Clock size={14} /> {new Date(event.date).toLocaleDateString('fr-FR')}</div>
                    <div className="meta-item"><Users size={14} /> {event.participants || 0} participants</div>
                  </EventMeta>
                  <ActionButtons>
                    <button onClick={() => handleEdit(event)}><Edit size={14} /> Modifier</button>
                    <button className="delete" onClick={() => handleDelete(event.id)}><Trash2 size={14} /> Supprimer</button>
                  </ActionButtons>
                </EventContent>
              </EventCard>
            ))}
            {filteredEvents.length === 0 && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: '#A1A1AA' }}>
                <Calendar size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
                <p>Aucun événement trouvé</p>
                <Button variant="primary" style={{ marginTop: 16 }} onClick={() => { resetForm(); setModalOpen(true); }}>
                  Créer votre premier événement
                </Button>
              </div>
            )}
          </EventsGrid>
        </Section>
      </MainContent>

      {/* Modal Ajouter/Modifier Événement */}
      {modalOpen && (
        <ModalOverlay onClick={() => setModalOpen(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h2>{selectedEvent ? 'Modifier l\'événement' : 'Créer un événement'}</h2>
              <button onClick={() => setModalOpen(false)}><X size={20} /></button>
            </ModalHeader>

            <FormGroup>
              <label>Titre *</label>
              <StyledInput 
                value={formData.titre}
                onChange={(e) => setFormData({...formData, titre: e.target.value})}
                placeholder="Ex: Forum de l'Emploi 2024"
              />
            </FormGroup>

            <FormGroup>
              <label>Description *</label>
              <StyledTextArea 
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Description détaillée de l'événement..."
              />
            </FormGroup>

            <FormGroup>
              <label>Type d'événement</label>
              <Select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option value="forum">Forum</option>
                <option value="atelier">Atelier</option>
                <option value="conference">Conférence</option>
                <option value="webinar">Webinar</option>
                <option value="job_fair">Job Fair</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <label>Lieu *</label>
              <StyledInput 
                value={formData.lieu}
                onChange={(e) => setFormData({...formData, lieu: e.target.value})}
                placeholder="Ex: Casablanca, En ligne..."
              />
            </FormGroup>

            <FormGroup>
              <label>Date et heure *</label>
              <StyledInput 
                type="datetime-local"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </FormGroup>

            <FormGroup>
              <label>Capacité maximale</label>
              <StyledInput 
                type="number"
                value={formData.capacite_max}
                onChange={(e) => setFormData({...formData, capacite_max: e.target.value})}
                placeholder="100"
              />
            </FormGroup>

            <ButtonGroup>
              <Button variant="outline" onClick={() => setModalOpen(false)}>Annuler</Button>
              <Button variant="primary" onClick={handleSubmit} disabled={modalLoading}>
                <Save size={16} /> {modalLoading ? 'Enregistrement...' : (selectedEvent ? 'Modifier' : 'Créer')}
              </Button>
            </ButtonGroup>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
}

export default EntrepriseEvenements;