// src/pages/dashboard/universite/UniversiteInscriptions.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, TrendingUp, 
  Sparkles, Bell, Search, ArrowUpRight, Users, Eye, Award,
  ChevronRight, Zap, Settings, GraduationCap, MapPin, Clock,
  Download, Filter, CheckCircle, XCircle, Mail, Phone
} from 'lucide-react';
import { SidebarUniversite } from '../../../components/Layout/SidebarUniversite.jsx';
import { Button } from '../../../components/UI/Button.jsx';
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
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 28px 36px 48px;
  position: relative;
  z-index: 1;
`;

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
  grid-template-columns: repeat(4, 1fr);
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

  &:hover {
    background: ${p => p.theme.surfaceHover};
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

const FilterSelect = styled.select`
  padding: 8px 16px;
  border-radius: 30px;
  font-size: 13px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  color: ${p => p.theme.text.primary};
  cursor: pointer;
`;

const ExportButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 20px;
  border-radius: 30px;
  background: rgba(155,89,230,0.1);
  border: 1px solid rgba(155,89,230,0.3);
  color: #9B59E6;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(155,89,230,0.2);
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

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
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
  padding: 4px 12px;
  border-radius: 30px;
  font-size: 11px;
  font-weight: 600;
  background: ${p => p.$confirmed ? 'rgba(52,211,153,0.1)' : 'rgba(251,191,36,0.1)'};
  color: ${p => p.$confirmed ? '#34D399' : '#FBB724'};
  border: 1px solid ${p => p.$confirmed ? 'rgba(52,211,153,0.2)' : 'rgba(251,191,36,0.2)'};
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.2s;
  padding: 8px;

  &:hover {
    color: ${p => p.$color || '#9B59E6'};
  }
`;

// ─── Component ────────────────────────────────────────────────
function UniversiteInscriptions() {
  const { user: authUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [inscriptions, setInscriptions] = useState([]);
  const [filterEvent, setFilterEvent] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [events, setEvents] = useState([]);

  const user = { 
    name: authUser?.nom_etablissement || authUser?.username || 'Université Hassan II', 
    role: 'Établissement certifié' 
  };

  useEffect(() => {
    fetchInscriptions();
    fetchEvents();
  }, []);

  const fetchInscriptions = async () => {
    try {
      setLoading(true);
      const response = await API.get('/universite/inscriptions/');
      setInscriptions(response.data);
    } catch (error) {
      console.error('Erreur chargement inscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await API.get('/universite/evenements/');
      setEvents(response.data);
    } catch (error) {
      console.error('Erreur chargement événements:', error);
    }
  };

  const handleConfirmPresence = async (id) => {
    try {
      await API.put(`/universite/inscriptions/${id}/confirm/`);
      fetchInscriptions();
    } catch (error) {
      console.error('Erreur confirmation:', error);
    }
  };

  const filteredInscriptions = inscriptions.filter(ins => {
    if (filterEvent !== 'all' && ins.event_id !== parseInt(filterEvent)) return false;
    if (searchTerm && !ins.etudiant_nom?.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: inscriptions.length,
    confirmed: inscriptions.filter(i => i.confirme).length,
    pending: inscriptions.filter(i => !i.confirme).length,
    events: events.length
  };

  if (loading) {
    return (
      <Container>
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
      <SidebarUniversite user={user} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Suivi des inscriptions</h1>
            <p>Gérez les inscriptions aux événements de votre établissement</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={15} />
              <span>Rechercher un étudiant...</span>
            </SearchBar>
            <NotifBtn><Bell size={18} /></NotifBtn>
            <SettingsBtn><Settings size={18} /></SettingsBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <StatsGrid>
          <StatCard $delay="0.05s">
            <div className="value">{stats.total}</div>
            <div className="label">Total inscriptions</div>
          </StatCard>
          <StatCard $delay="0.1s">
            <div className="value">{stats.confirmed}</div>
            <div className="label">Présence confirmée</div>
          </StatCard>
          <StatCard $delay="0.15s">
            <div className="value">{stats.pending}</div>
            <div className="label">En attente</div>
          </StatCard>
          <StatCard $delay="0.2s">
            <div className="value">{stats.events}</div>
            <div className="label">Événements</div>
          </StatCard>
        </StatsGrid>

        <FilterBar>
          <FilterGroup>
            <FilterSelect value={filterEvent} onChange={(e) => setFilterEvent(e.target.value)}>
              <option value="all">Tous les événements</option>
              {events.map(event => (
                <option key={event.id} value={event.id}>{event.titre}</option>
              ))}
            </FilterSelect>
          </FilterGroup>
          <ExportButton onClick={() => alert('Export CSV en développement')}>
            <Download size={16} /> Exporter CSV
          </ExportButton>
        </FilterBar>

        <TableContainer>
          <Table>
            <thead>
              <tr>
                <Th>Étudiant</Th>
                <Th>Événement</Th>
                <Th>Date inscription</Th>
                <Th>Statut</Th>
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {filteredInscriptions.map((inscription) => (
                <tr key={inscription.id}>
                  <Td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Avatar>{inscription.etudiant_nom?.charAt(0) || 'E'}</Avatar>
                      <div>
                        <div style={{ fontWeight: 600 }}>{inscription.etudiant_nom}</div>
                        <div style={{ fontSize: 12, color: '#A1A1AA' }}>{inscription.etudiant_email}</div>
                      </div>
                    </div>
                  </Td>
                  <Td>{inscription.event_titre}</Td>
                  <Td>{new Date(inscription.date).toLocaleDateString('fr-FR')}</Td>
                  <Td>
                    <StatusBadge $confirmed={inscription.confirme}>
                      {inscription.confirme ? <CheckCircle size={12} /> : <Clock size={12} />}
                      {inscription.confirme ? 'Confirmé' : 'En attente'}
                    </StatusBadge>
                  </Td>
                  <Td>
                    {!inscription.confirme && (
                      <ActionButton onClick={() => handleConfirmPresence(inscription.id)} $color="#34D399">
                        <CheckCircle size={18} />
                      </ActionButton>
                    )}
                    <ActionButton $color="#FF4444">
                      <XCircle size={18} />
                    </ActionButton>
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </TableContainer>

        {filteredInscriptions.length === 0 && (
          <div style={{ textAlign: 'center', padding: 60, color: '#A1A1AA' }}>
            <Users size={48} opacity={0.3} />
            <p style={{ marginTop: 16 }}>Aucune inscription trouvée</p>
          </div>
        )}
      </MainContent>
    </Container>
  );
}

export default UniversiteInscriptions;