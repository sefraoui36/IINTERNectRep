import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, CheckCircle, 
  Clock, XCircle, Eye, TrendingUp, Sparkles, Star, Award, 
  ChevronRight, Filter, Search, Bell, MapPin, DollarSign, Settings, GraduationCap,
  Rocket as RocketLaunch, Lightbulb as TipsAndUpdates, Download, ChevronLeft
} from 'lucide-react';
import { Sidebar } from '../../../components/Layout/Sidebar.jsx';
import { GlassCard } from '../../../components/UI/Card.jsx';
import { Button } from '../../../components/UI/Button.jsx';
import { useAuth } from '../../../context/AuthContext';
import API from '../../../services/api';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';

// ─── Animations ───────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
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

const glowPulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(155, 89, 230, 0.4); }
  50% { box-shadow: 0 0 0 12px rgba(155, 89, 230, 0); }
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
  margin-bottom: 24px;
  animation: ${fadeUp} 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
`;

const PageTitle = styled.div`
  h1 {
    font-size: 32px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }
  p {
    font-size: 14px;
    color: ${p => p.theme.text.secondary};
  }
`;

const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  border: 1px solid ${p => p.theme.border};
  border-radius: 9999px;
  padding: 8px 20px;
  width: 280px;
  transition: all 0.3s;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'};
    border-color: #59A8E6;
  }

  span {
    font-size: 14px;
    color: ${p => p.theme.text.secondary};
  }

  svg { color: ${p => p.theme.text.secondary}; }
`;

const NotifBtn = styled.button`
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.3s;

  &:hover {
    color: ${p => p.theme.text.primary};
  }

  &::after {
    content: '';
    position: absolute;
    top: 8px;
    right: 8px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #FFC107;
  }
`;

const SettingsBtn = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.3s;

  &:hover {
    color: ${p => p.theme.text.primary};
  }
`;

// ─── Breadcrumb ────────────────────────────────────────────────
const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
  font-size: 12px;
  color: ${p => p.theme.text.secondary};
  
  span:last-child {
    color: ${p => p.theme.yellow.primary};
    font-weight: 600;
  }
`;

const BreadcrumbIcon = styled(ChevronRight)`
  width: 14px;
  height: 14px;
  opacity: 0.6;
`;

// ─── Stats Grid ───────────────────────────────────────────────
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
  text-align: center;
  transition: all 0.3s;
  animation: ${fadeUp} 0.5s ${p => p.$delay} both;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.surfaceHover};
    transform: translateY(-2px);
  }

  .value {
    font-size: 32px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
  }
  
  .label {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }
`;

// ─── Tabs ─────────────────────────────────────────────────────
const TabsContainer = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 28px;
  flex-wrap: wrap;
  overflow-x: auto;
  padding-bottom: 4px;
`;

const Tab = styled.button`
  background: ${p => p.$active ? 'linear-gradient(135deg, #FFC107, #F9D423)' : p.theme.surface};
  border: 1px solid ${p => p.$active ? 'transparent' : p.theme.border};
  border-radius: 12px;
  padding: 10px 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  color: ${p => p.$active ? '#0A0A0F' : p.theme.text.secondary};
  transition: all 0.3s;
  white-space: nowrap;
  
  &:hover {
    background: ${p => p.$active ? 'linear-gradient(135deg, #FFC107, #F9D423)' : p.theme.surfaceHover};
    transform: translateY(-1px);
  }
`;

// ─── Candidature Card ─────────────────────────────────────────
const CandidatureCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;
  transition: all 0.3s;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  position: relative;
  border-left: 4px solid ${p => {
    if (p.$status === 'accepted') return '#34D399';
    if (p.$status === 'rejected') return '#FF4444';
    if (p.$status === 'review') return '#59A8E6';
    return '#FFC107';
  }};

  &:hover {
    transform: translateY(-2px);
    background: ${p => p.theme.surfaceHover};
    border-color: ${p => p.theme.purple.primary};
  }
`;

const CardLeft = styled.div`
  display: flex;
  gap: 16px;
  align-items: flex-start;
  flex: 1;
`;

const CardIcon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color || '#9B59E6'};
`;

const CardInfo = styled.div`
  flex: 1;
  
  h3 {
    font-size: 18px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
    transition: color 0.2s;
    
    ${CandidatureCard}:hover & {
      color: #FFC107;
    }
  }
  
  .company {
    font-size: 14px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  
  .date {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
    display: flex;
    align-items: center;
    gap: 4px;
  }
`;

const CardRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
`;

const StatusBadge = styled.span`
  padding: 6px 16px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  background: ${p => {
    if (p.$status === 'accepted') return 'rgba(52,211,153,0.1)';
    if (p.$status === 'rejected') return 'rgba(255,68,68,0.1)';
    if (p.$status === 'review') return 'rgba(89,168,230,0.1)';
    return 'rgba(255,193,7,0.1)';
  }};
  color: ${p => {
    if (p.$status === 'accepted') return '#34D399';
    if (p.$status === 'rejected') return '#FF4444';
    if (p.$status === 'review') return '#59A8E6';
    return '#FFC107';
  }};
  border: 1px solid ${p => {
    if (p.$status === 'accepted') return 'rgba(52,211,153,0.2)';
    if (p.$status === 'rejected') return 'rgba(255,68,68,0.2)';
    if (p.$status === 'review') return 'rgba(89,168,230,0.2)';
    return 'rgba(255,193,7,0.2)';
  }};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 12px;
`;

const ActionBtn = styled(Button)`
  padding: 6px 16px;
  font-size: 13px;
`;

// ─── Chart Sidebar ────────────────────────────────────────────
const SidebarChart = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 24px;
`;

const ChartTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
  color: ${p => p.theme.text.primary};
`;

const DonutWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
`;

const DonutChart = styled.div`
  width: 160px;
  height: 160px;
  border-radius: 50%;
  position: relative;
  background: conic-gradient(
    #FFC107 0deg ${p => (p.$pending / p.$total) * 360}deg,
    #59A8E6 ${p => (p.$pending / p.$total) * 360}deg ${p => ((p.$pending + p.$review) / p.$total) * 360}deg,
    #34D399 ${p => ((p.$pending + p.$review) / p.$total) * 360}deg ${p => ((p.$pending + p.$review + p.$accepted) / p.$total) * 360}deg,
    #FF4444 ${p => ((p.$pending + p.$review + p.$accepted) / p.$total) * 360}deg 360deg
  );
  display: flex;
  align-items: center;
  justify-content: center;
  
  &::before {
    content: '';
    position: absolute;
    width: 100px;
    height: 100px;
    background: ${p => p.theme.surface};
    border-radius: 50%;
  }
  
  .center-text {
    position: relative;
    z-index: 1;
    text-align: center;
    
    .total {
      font-size: 28px;
      font-weight: 700;
      color: ${p => p.theme.text.primary};
    }
    
    .label {
      font-size: 11px;
      color: ${p => p.theme.text.secondary};
    }
  }
`;

const StatRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid ${p => p.theme.border};
  
  &:last-child {
    border-bottom: none;
  }
  
  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${p => p.$color};
    margin-right: 10px;
  }
  
  .label {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${p => p.theme.text.secondary};
  }
  
  .count {
    font-weight: 600;
    color: ${p => p.theme.text.primary};
  }
`;

const HelpCard = styled.div`
  background: linear-gradient(135deg, ${p => p.theme.surface}, ${p => p.theme.purple.primary}15);
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 24px;
  margin-top: 20px;
  text-align: left;
  
  h4 {
    font-size: 18px;
    font-weight: 600;
    margin: 12px 0 8px;
    color: ${p => p.theme.text.primary};
  }
  
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 16px;
  }
  
  a {
    color: #FFC107;
    font-weight: 600;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: gap 0.2s;
    
    &:hover {
      gap: 10px;
    }
  }
`;

// ─── Component ───────────────────────────────────────────────
function EtudiantMesCandidatures() {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [candidatures, setCandidatures] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  
  const user = { 
    name: authUser?.first_name + ' ' + authUser?.last_name || 'Ahmed Alaoui', 
    role: 'Étudiant • Bac+3' 
  };
  
  const navItems = [
    { path: '/dashboard/etudiant', icon: LayoutDashboard, label: 'Tableau de bord' },
    { path: '/dashboard/etudiant/petits-jobs', icon: Briefcase, label: 'Petits jobs' },
    { path: '/dashboard/etudiant/evenements', icon: Calendar, label: 'Événements' },
    { path: '/dashboard/etudiant/universites', icon: GraduationCap, label: 'Universités' },
    { path: '/dashboard/etudiant/candidatures', icon: FileText, label: 'Mes candidatures' },
  ];

  useEffect(() => {
    fetchCandidatures();
  }, []);
  
  const fetchCandidatures = async () => {
    try {
      setLoading(true);
      const response = await API.get('/candidatures/mes-candidatures/');
      setCandidatures(response.data);
    } catch (error) {
      console.error('Erreur chargement candidatures:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const stats = {
    total: candidatures.length,
    pending: candidatures.filter(c => c.status === 'pending').length,
    review: candidatures.filter(c => c.status === 'review').length,
    accepted: candidatures.filter(c => c.status === 'accepted').length,
    rejected: candidatures.filter(c => c.status === 'rejected').length,
  };
  
  const filteredCandidatures = activeTab === 'all' 
    ? candidatures 
    : candidatures.filter(c => c.status === activeTab);
  
  const getStatusLabel = (status) => {
    switch(status) {
      case 'pending': return 'ENVOYÉE';
      case 'review': return 'EN REVUE';
      case 'accepted': return 'ACCEPTÉE';
      case 'rejected': return 'REFUSÉE';
      default: return status;
    }
  };
  
  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <Clock size={18} />;
      case 'review': return <Eye size={18} />;
      case 'accepted': return <CheckCircle size={18} />;
      case 'rejected': return <XCircle size={18} />;
      default: return null;
    }
  };
  
  const getCardIcon = (status) => {
    switch(status) {
      case 'accepted': return <CheckCircle size={28} />;
      case 'rejected': return <XCircle size={28} />;
      case 'review': return <Eye size={28} />;
      default: return <FileText size={28} />;
    }
  };
  
  const getCardIconColor = (status) => {
    switch(status) {
      case 'accepted': return '#34D399';
      case 'rejected': return '#FF4444';
      case 'review': return '#59A8E6';
      default: return '#FFC107';
    }
  };
  
  const handleViewOffer = (id) => {
    alert(`Voir l'offre #${id}`);
  };
  
  const handleCancel = async (id) => {
    if (confirm('Annuler cette candidature ?')) {
      try {
        await API.delete(`/candidatures/${id}/`);
        alert('Candidature annulée avec succès');
        fetchCandidatures();
      } catch (error) {
        alert(error.response?.data?.error || 'Erreur lors de l\'annulation');
      }
    }
  };
  
  if (loading) {
    return (
      <Container>
        <FloatingShape size="200px" top="20%" right="-60px" duration="25s" />
        <FloatingShape size="120px" bottom="15%" left="-40px" duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
        <Sidebar user={user} navItems={navItems} />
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
      <FloatingShape size="200px" top="20%" right="-60px" duration="25s" />
      <FloatingShape size="120px" bottom="15%" left="-40px" duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
      
      <Sidebar user={user} navItems={navItems} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Mes candidatures</h1>
            <p>Suivez l'état de vos demandes de stage et d'emploi en temps réel</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={16} />
              <span>Rechercher une candidature...</span>
            </SearchBar>
            <NotifBtn><Bell size={20} /></NotifBtn>
            <SettingsBtn><Settings size={20} /></SettingsBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>
        
        <Breadcrumb>
          <span>Accueil</span>
          <BreadcrumbIcon />
          <span>Mes candidatures</span>
        </Breadcrumb>
        
        <StatsGrid>
          <StatCard $delay="0.05s">
            <div className="value">{stats.total}</div>
            <div className="label">Total candidatures</div>
          </StatCard>
          <StatCard $delay="0.1s">
            <div className="value">{stats.pending}</div>
            <div className="label">Envoyées</div>
          </StatCard>
          <StatCard $delay="0.15s">
            <div className="value">{stats.review}</div>
            <div className="label">En revue</div>
          </StatCard>
          <StatCard $delay="0.2s">
            <div className="value">{stats.accepted}</div>
            <div className="label">Acceptées</div>
          </StatCard>
        </StatsGrid>
        
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          <div style={{ flex: '2', minWidth: '300px' }}>
            <TabsContainer>
              <Tab $active={activeTab === 'all'} onClick={() => setActiveTab('all')}>Tous ({stats.total})</Tab>
              <Tab $active={activeTab === 'pending'} onClick={() => setActiveTab('pending')}>Envoyées ({stats.pending})</Tab>
              <Tab $active={activeTab === 'review'} onClick={() => setActiveTab('review')}>En revue ({stats.review})</Tab>
              <Tab $active={activeTab === 'accepted'} onClick={() => setActiveTab('accepted')}>Acceptées ({stats.accepted})</Tab>
              <Tab $active={activeTab === 'rejected'} onClick={() => setActiveTab('rejected')}>Refusées ({stats.rejected})</Tab>
            </TabsContainer>
            
            {filteredCandidatures.map((candidature, index) => (
              <CandidatureCard key={candidature.id} $status={candidature.status}>
                <CardLeft>
                  <CardIcon $bg={`${getCardIconColor(candidature.status)}20`} $color={getCardIconColor(candidature.status)}>
                    {getCardIcon(candidature.status)}
                  </CardIcon>
                  <CardInfo>
                    <h3>{candidature.titre}</h3>
                    <div className="company">
                      <Briefcase size={12} /> {candidature.entreprise_nom} • {candidature.location || 'Casablanca'}
                    </div>
                    <div className="date">
                      <Calendar size={12} /> Envoyée le {new Date(candidature.date_candidature).toLocaleDateString('fr-FR')}
                    </div>
                  </CardInfo>
                </CardLeft>
                <CardRight>
                  <StatusBadge $status={candidature.status}>
                    {getStatusIcon(candidature.status)} {getStatusLabel(candidature.status)}
                  </StatusBadge>
                  <ActionButtons>
                    <ActionBtn size="small" variant="outline" onClick={() => handleViewOffer(candidature.offre_id)}>
                      Voir l'offre
                    </ActionBtn>
                    {candidature.status !== 'accepted' && candidature.status !== 'rejected' && (
                      <ActionBtn size="small" variant="outline" onClick={() => handleCancel(candidature.id)} style={{ color: '#FF4444', borderColor: '#FF444430' }}>
                        Annuler
                      </ActionBtn>
                    )}
                  </ActionButtons>
                </CardRight>
              </CandidatureCard>
            ))}
            
            {filteredCandidatures.length === 0 && (
              <div style={{ textAlign: 'center', padding: 60, color: '#A1A1AA' }}>
                <FileText size={48} opacity={0.3} />
                <p style={{ marginTop: 16 }}>Aucune candidature dans cette catégorie</p>
              </div>
            )}
          </div>
          
          <div style={{ flex: '1', minWidth: '280px' }}>
            <SidebarChart>
              <ChartTitle>Distribution des statuts</ChartTitle>
              <DonutWrapper>
                <DonutChart 
                  $total={stats.total || 1} 
                  $pending={stats.pending} 
                  $review={stats.review} 
                  $accepted={stats.accepted} 
                  $rejected={stats.rejected}
                >
                  <div className="center-text">
                    <div className="total">{stats.total}</div>
                    <div className="label">Total</div>
                  </div>
                </DonutChart>
              </DonutWrapper>
              <StatRow $color="#FFC107">
                <div className="label"><span className="dot" /> Envoyées</div>
                <div className="count">{stats.pending}</div>
              </StatRow>
              <StatRow $color="#59A8E6">
                <div className="label"><span className="dot" /> En revue</div>
                <div className="count">{stats.review}</div>
              </StatRow>
              <StatRow $color="#34D399">
                <div className="label"><span className="dot" /> Acceptées</div>
                <div className="count">{stats.accepted}</div>
              </StatRow>
              <StatRow $color="#FF4444">
                <div className="label"><span className="dot" /> Refusées</div>
                <div className="count">{stats.rejected}</div>
              </StatRow>
              <Button variant="secondary" style={{ width: '100%', marginTop: 20 }}>
                <Download size={16} style={{ marginRight: 8 }} /> Générer un rapport PDF
              </Button>
            </SidebarChart>
            
            <HelpCard>
              <TipsAndUpdates size={40} color="#9B59E6" />
              <h4>Besoin d'aide ?</h4>
              <p>Optimisez votre CV pour augmenter vos chances d'être retenu par les recruteurs de 40%.</p>
              <a href="#">
                Consulter nos guides <ChevronRight size={14} />
              </a>
            </HelpCard>
          </div>
        </div>
      </MainContent>
    </Container>
  );
}

export default EtudiantMesCandidatures;