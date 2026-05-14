import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, CheckCircle, 
  Clock, XCircle, Eye, TrendingUp, Sparkles, Star, Award, 
  ChevronRight, Filter, Search, Bell, MapPin, DollarSign, Settings, GraduationCap 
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
  margin-bottom: 32px;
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
  width: 240px;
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

// ─── Welcome Card ─────────────────────────────────────────────
const WelcomeCard = styled.div`
  background: linear-gradient(135deg, rgba(155, 89, 230, 0.12) 0%, rgba(89, 130, 230, 0.06) 50%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(155, 89, 230, 0.2);
  border-radius: 24px;
  padding: 24px 32px;
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  animation: ${fadeUp} 0.5s 0.05s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
    animation: ${shimmer} 3s infinite;
  }
`;

const WelcomeText = styled.div`
  h2 {
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${p => p.theme.text.primary};
  }
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }
`;

const WelcomeBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 20px;
  background: rgba(52, 211, 153, 0.1);
  border: 1px solid rgba(52, 211, 153, 0.2);
  border-radius: 40px;
  animation: ${glowPulse} 2s infinite;
  
  .sparkle-icon {
    animation: ${pulse} 1s infinite;
  }
  
  span {
    font-size: 14px;
    font-weight: 600;
    color: #34D399;
  }
`;

// ─── Stat Card ────────────────────────────────────────────────
const StatCard = styled(GlassCard)`
  text-align: center;
  padding: 24px;
  transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
  animation: ${fadeUp} 0.5s ${p => p.$delay} cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
  cursor: pointer;

  &:hover {
    transform: translateY(-3px) scale(1.02);
    border-color: rgba(155, 89, 230, 0.3);
    
    .icon {
      transform: scale(1.1);
    }
  }
  
  .icon {
    margin-bottom: 12px;
    transition: transform 0.2s;
  }
  
  .value {
    font-size: 32px;
    font-weight: 700;
    margin-bottom: 8px;
    color: ${p => p.theme.text.primary};
  }
  
  .label {
    color: ${p => p.theme.text.secondary};
    font-size: 13px;
    font-weight: 500;
  }
`;

// ─── Stats Grid ───────────────────────────────────────────────
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 32px;
  
  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

// ─── Tabs ─────────────────────────────────────────────────────
const TabsContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 28px;
  flex-wrap: wrap;
  animation: ${fadeUp} 0.5s 0.1s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
`;

const Tab = styled.button`
  background: ${p => p.$active ? 'rgba(155,89,230,0.12)' : 'transparent'};
  border: 1px solid ${p => p.$active ? 'rgba(155,89,230,0.3)' : p.theme.border};
  border-radius: 40px;
  padding: 8px 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  color: ${p => p.$active ? '#9B59E6' : p.theme.text.secondary};
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    color: ${p => p.$active ? '#9B59E6' : p.theme.text.primary};
    border-color: rgba(155,89,230,0.3);
    transform: translateY(-1px);
  }
`;

// ─── Candidature Card ─────────────────────────────────────────
const CandidatureCard = styled(GlassCard)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding: 24px;
  transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
  animation: ${fadeUp} 0.5s ${p => p.$delay} cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: ${p => {
      if (p.$status === 'accepted') return 'linear-gradient(90deg, #34D399, #059669)';
      if (p.$status === 'rejected') return 'linear-gradient(90deg, #FF4444, #CC0000)';
      if (p.$status === 'review') return 'linear-gradient(90deg, #59A8E6, #9B59E6)';
      return 'linear-gradient(90deg, #FBB724, #FF9800)';
    }};
    transform: translateX(-100%);
    transition: transform 0.4s ease;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 16px 32px rgba(0,0,0,0.25);
    
    &::before {
      transform: translateX(0);
    }
  }
  
  .info {
    flex: 1;
    
    h3 {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 6px;
      color: ${p => p.theme.text.primary};
      transition: color 0.2s;
    }
    
    .company {
      color: ${p => p.theme.text.secondary};
      font-size: 13px;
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
  }
  
  .status {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
    
    .badge {
      padding: 6px 14px;
      border-radius: 30px;
      font-size: 12px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    
    .pending { background: rgba(251, 191, 36, 0.1); color: #FBB724; border: 1px solid rgba(251, 191, 36, 0.2); }
    .review { background: rgba(89, 168, 230, 0.1); color: #59A8E6; border: 1px solid rgba(89, 168, 230, 0.2); }
    .accepted { background: rgba(52, 211, 153, 0.1); color: #34D399; border: 1px solid rgba(52, 211, 153, 0.2); }
    .rejected { background: rgba(255, 68, 68, 0.1); color: #FF4444; border: 1px solid rgba(255, 68, 68, 0.2); }
  }
  
  .actions {
    display: flex;
    gap: 12px;
    margin-left: 24px;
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
  
  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <Clock size={14} />;
      case 'review': return <Eye size={14} />;
      case 'accepted': return <CheckCircle size={14} />;
      case 'rejected': return <XCircle size={14} />;
      default: return null;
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
        <FloatingShape size="80px" top="40%" left="15%" duration="20s" bg="rgba(89, 168, 230, 0.04)" radius="40% 60% 60% 40% / 40% 40% 60% 60%" />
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
      <FloatingShape size="80px" top="40%" left="15%" duration="20s" bg="rgba(89, 168, 230, 0.04)" radius="40% 60% 60% 40% / 40% 40% 60% 60%" />

      <Sidebar user={user} navItems={navItems} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Mes candidatures</h1>
            <p>Suivez l'état de vos demandes de stage et d'emploi en temps réel</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar><Search size={15} /><span>Rechercher...</span></SearchBar>
            <NotifBtn><Bell size={18} /></NotifBtn>
            <SettingsBtn><Settings size={18} /></SettingsBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <WelcomeCard>
          <WelcomeText>
            <h2><Sparkles size={20} color="#FBB724" /> Suivi de vos candidatures</h2>
            <p>Consultez l'état de vos demandes et recevez des notifications en temps réel</p>
          </WelcomeText>
          <WelcomeBadge>
            <Sparkles size={16} className="sparkle-icon" color="#34D399" />
            <span>{stats.total} candidatures envoyées</span>
          </WelcomeBadge>
        </WelcomeCard>

        <StatsGrid>
          <StatCard $delay="0.05s">
            <div className="icon"><FileText size={24} /></div>
            <div className="value">{stats.total}</div>
            <div className="label">Total candidatures</div>
          </StatCard>
          <StatCard $delay="0.1s">
            <div className="icon"><Clock size={24} /></div>
            <div className="value">{stats.pending}</div>
            <div className="label">En attente</div>
          </StatCard>
          <StatCard $delay="0.15s">
            <div className="icon"><Eye size={24} /></div>
            <div className="value">{stats.review}</div>
            <div className="label">En revue</div>
          </StatCard>
          <StatCard $delay="0.2s">
            <div className="icon"><CheckCircle size={24} /></div>
            <div className="value">{stats.accepted}</div>
            <div className="label">Acceptées</div>
          </StatCard>
        </StatsGrid>

        <TabsContainer>
          <Tab $active={activeTab === 'all'} onClick={() => setActiveTab('all')}><FileText size={14} /> Tous ({stats.total})</Tab>
          <Tab $active={activeTab === 'pending'} onClick={() => setActiveTab('pending')}><Clock size={14} /> Envoyées ({stats.pending})</Tab>
          <Tab $active={activeTab === 'review'} onClick={() => setActiveTab('review')}><Eye size={14} /> En revue ({stats.review})</Tab>
          <Tab $active={activeTab === 'accepted'} onClick={() => setActiveTab('accepted')}><CheckCircle size={14} /> Acceptées ({stats.accepted})</Tab>
          <Tab $active={activeTab === 'rejected'} onClick={() => setActiveTab('rejected')}><XCircle size={14} /> Refusées ({stats.rejected})</Tab>
        </TabsContainer>

        {filteredCandidatures.map((candidature, index) => (
          <CandidatureCard key={candidature.id} $status={candidature.status} $delay={`${0.15 + index * 0.05}s`}>
            <div className="info">
              <h3>{candidature.titre}</h3>
              <div className="company"><Briefcase size={12} /> {candidature.entreprise_nom}</div>
              <div className="date"><Calendar size={12} /> {new Date(candidature.date_candidature).toLocaleDateString('fr-FR')}</div>
            </div>
            <div className="status">
              <div className={`badge ${candidature.status}`}>
                {getStatusIcon(candidature.status)} {candidature.status_label}
              </div>
            </div>
            <div className="actions">
              <Button size="small" variant="outline" onClick={() => handleViewOffer(candidature.offre_id)}>Voir l'offre</Button>
              {candidature.status !== 'accepted' && candidature.status !== 'rejected' && (
                <Button size="small" variant="outline" onClick={() => handleCancel(candidature.id)}>Annuler</Button>
              )}
            </div>
          </CandidatureCard>
        ))}
      </MainContent>
    </Container>
  );
}

export default EtudiantMesCandidatures;