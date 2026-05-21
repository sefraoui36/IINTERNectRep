// src/pages/dashboard/admin/AdminDashboard.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { 
  Users, Briefcase, Calendar, TrendingUp, 
  Bell, Search, CheckCircle, XCircle,
  Clock, Building2, GraduationCap, AlertCircle,
  RefreshCw
} from 'lucide-react';
import { SidebarAdmin } from '../../../components/Layout/SidebarAdmin';
import { Button } from '../../../components/UI/Button';
import { useAuth } from '../../../context/AuthContext';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';
import API from '../../../services/api';

// Définir toutes les animations en dehors des composants
const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
`;

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

// Composants stylés sans interpolation directe de keyframes dans les props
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
  animation: ${fadeUp} 0.4s ease both;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 16px;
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
  width: 260px;
  transition: all 0.3s;

  input {
    background: transparent;
    border: none;
    outline: none;
    color: ${p => p.theme.text.primary};
    width: 100%;
    font-size: 13px;
    
    &::placeholder {
      color: ${p => p.theme.text.secondary};
    }
  }
  svg { 
    color: ${p => p.theme.text.secondary}; 
  }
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
  transition: all 0.3s;

  &:hover {
    background: rgba(155, 89, 230, 0.12);
    border-color: rgba(155, 89, 230, 0.4);
  }

  &::after {
    content: '';
    position: absolute;
    top: 10px;
    right: 10px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #FFC107;
    animation: ${pulse} 2s infinite;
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
  
  svg {
    ${p => p.$spinning && css`
      animation: ${spin} 0.5s linear infinite;
    `}
  }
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

const StatsCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-2px);
    border-color: rgba(155, 89, 230, 0.3);
  }
`;

const StatsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  
  .icon {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: ${p => p.$bg || 'rgba(155, 89, 230, 0.1)'};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${p => p.$color || '#9B59E6'};
  }
`;

const StatsValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;
`;

const StatsLabel = styled.div`
  font-size: 13px;
  color: ${p => p.theme.text.secondary};
`;

const Section = styled.div`
  margin-bottom: 32px;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  
  h2 {
    font-size: 18px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
  }
  
  span {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
`;

const VerificationsList = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
`;

const VerificationItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  
  &:last-child { border-bottom: none; }
  
  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'};
  }
`;

const VerificationInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  
  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: ${p => p.$bg || 'rgba(155, 89, 230, 0.1)'};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 600;
    color: ${p => p.$color || '#9B59E6'};
  }
  
  h4 {
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
  }
  
  p {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
  
  button {
    padding: 8px;
    border-radius: 10px;
    border: 1px solid ${p => p.theme.border};
    background: transparent;
    cursor: pointer;
    transition: all 0.2s;
    
    &:hover {
      transform: scale(1.05);
    }
    
    &.approve:hover {
      background: #34D399;
      border-color: #34D399;
      color: white;
    }
    
    &.reject:hover {
      background: #EF4444;
      border-color: #EF4444;
      color: white;
    }
  }
`;

const ActivityList = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${p => p.theme.border};
  
  &:last-child { border-bottom: none; }
  
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${p => p.$color || '#9B59E6'};
    margin-top: 6px;
  }
  
  .content {
    flex: 1;
    
    p { 
      font-size: 13px; 
      color: ${p => p.theme.text.primary}; 
    }
    span { 
      font-size: 11px; 
      color: ${p => p.theme.text.secondary}; 
    }
  }
`;

const TwoColumnGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 32px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 48px 20px;
  color: ${p => p.theme.text.secondary};
  
  svg {
    opacity: 0.3;
    margin-bottom: 16px;
  }
  
  p {
    font-size: 14px;
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
  color: ${p => p.theme.text.secondary};
  
  svg {
    animation: ${spin} 1s linear infinite;
  }
`;

function AdminDashboard() {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState({
    total_users: 0,
    total_etudiants: 0,
    total_entreprises: 0,
    total_universites: 0,
    total_associations: 0,
    total_admins: 0,
    active_users: 0,
    inactive_users: 0,
    pending_verifications: 0
  });
  const [pendingVerifications, setPendingVerifications] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);

  const user = { name: authUser?.username || 'Admin System' };

  useEffect(() => {
    fetchAllData();
  }, []);

  // src/pages/dashboard/admin/AdminDashboard.jsx
// Modifiez la partie stats pour s'adapter aux données réelles

const fetchAllData = async () => {
  setRefreshing(true);
  try {
    const [statsRes, verifRes, activityRes] = await Promise.all([
      API.get('/users/admin/stats/'),        // ← AJOUTER "users/"
      API.get('/users/admin/verifications/'), // ← AJOUTER "users/"
      API.get('/users/admin/activity/')       // ← AJOUTER "users/"
    ]);
    
    console.log('📊 Stats API Response:', statsRes.data);
    console.log('✅ Verifications API Response:', verifRes.data);
    console.log('📝 Activity API Response:', activityRes.data);
    
    setStats({
      total_users: statsRes.data.total_users || 0,
      total_etudiants: statsRes.data.total_etudiants || 0,
      total_entreprises: statsRes.data.total_entreprises || 0,
      total_universites: statsRes.data.total_universites || 0,
      total_associations: statsRes.data.total_associations || 0,
      total_admins: statsRes.data.total_admins || 0,
      active_users: statsRes.data.active_users || 0,
      inactive_users: statsRes.data.inactive_users || 0,
      pending_verifications: statsRes.data.pending_verifications || 0
    });
    
    setPendingVerifications(verifRes.data);
    setRecentActivity(activityRes.data);
    
  } catch (error) {
    console.error('Erreur chargement dashboard:', error);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
};
  const handleRefresh = () => {
    fetchAllData();
  };

  const handleApprove = async (userId) => {
  try {
    await API.post(`/users/admin/verifications/${userId}/approve/`);
    await fetchAllData();
  } catch (error) {
    console.error('Erreur approbation:', error);
    alert('Erreur lors de l\'approbation');
  }
};

  const handleReject = async (userId) => {
  if (window.confirm('Êtes-vous sûr de vouloir rejeter cet utilisateur ?')) {
    try {
      await API.post(`/users/admin/verifications/${userId}/reject/`);
      await fetchAllData();
    } catch (error) {
      console.error('Erreur rejet:', error);
      alert('Erreur lors du rejet');
    }
  }
};

  const getTypeIcon = (type) => {
    const icons = {
      'entreprise': '🏢',
      'universite': '🎓',
      'association': '🤝',
      'etudiant': '👨‍🎓',
      'stagiaire': '💼',
      'diplome': '📜',
      'admin': '👑'
    };
    return icons[type] || '👤';
  };

  const getTypeColor = (type) => {
    const colors = {
      'entreprise': '#9B59E6',
      'universite': '#3498DB',
      'association': '#2ECC71',
      'etudiant': '#FFC107',
      'stagiaire': '#E67E22',
      'diplome': '#1ABC9C',
      'admin': '#E74C3C'
    };
    return colors[type] || '#9B59E6';
  };

  const getTypeLabel = (type) => {
    const labels = {
      'entreprise': 'Entreprise',
      'universite': 'Université',
      'association': 'Association',
      'etudiant': 'Étudiant',
      'stagiaire': 'Stagiaire',
      'diplome': 'Diplômé',
      'admin': 'Administrateur'
    };
    return labels[type] || type;
  };

  // Fonction pour convertir une couleur hex en rgba
  const hexToRgba = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const filteredVerifications = pendingVerifications.filter(v => 
    v.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.user_type?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Container>
        <SidebarAdmin user={user} />
        <MainContent>
          <LoadingSpinner>
            <div style={{ textAlign: 'center' }}>
              <RefreshCw size={32} />
              <p style={{ marginTop: 16 }}>Chargement du tableau de bord...</p>
            </div>
          </LoadingSpinner>
        </MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarAdmin user={user} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Tableau de bord Administrateur</h1>
            <p>Surveillance globale de l'écosystème INTERNect</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={15} />
              <input 
                type="text" 
                placeholder="Rechercher une vérification..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <RefreshButton onClick={handleRefresh} $spinning={refreshing}>
              <RefreshCw size={18} />
            </RefreshButton>
            <NotifBtn><Bell size={18} /></NotifBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <StatsGrid>
          <StatsCard>
            <StatsHeader $bg="rgba(155,89,230,0.1)" $color="#9B59E6">
              <div className="icon"><Users size={24} /></div>
            </StatsHeader>
            <StatsValue>{stats.total_users?.toLocaleString() || 0}</StatsValue>
            <StatsLabel>Utilisateurs totaux</StatsLabel>
          </StatsCard>
          
          <StatsCard>
            <StatsHeader $bg="rgba(52,152,219,0.1)" $color="#3498DB">
              <div className="icon"><GraduationCap size={24} /></div>
            </StatsHeader>
            <StatsValue>{stats.total_etudiants?.toLocaleString() || 0}</StatsValue>
            <StatsLabel>Étudiants</StatsLabel>
          </StatsCard>
          
          <StatsCard>
            <StatsHeader $bg="rgba(46,204,113,0.1)" $color="#2ECC71">
              <div className="icon"><Building2 size={24} /></div>
            </StatsHeader>
            <StatsValue>{stats.total_entreprises?.toLocaleString() || 0}</StatsValue>
            <StatsLabel>Entreprises</StatsLabel>
          </StatsCard>
          
          <StatsCard>
            <StatsHeader $bg="rgba(241,196,15,0.1)" $color="#F1C40F">
              <div className="icon"><Clock size={24} /></div>
            </StatsHeader>
            <StatsValue>{stats.pending_verifications || 0}</StatsValue>
            <StatsLabel>En attente de vérification</StatsLabel>
          </StatsCard>
        </StatsGrid>

        <TwoColumnGrid>
          <Section>
            <SectionHeader>
              <h2>Vérifications en attente</h2>
              <span>{filteredVerifications.length} en attente</span>
            </SectionHeader>
            <VerificationsList>
              {filteredVerifications.length > 0 ? (
                filteredVerifications.map((item) => (
                  <VerificationItem key={item.id}>
                    <VerificationInfo 
                      $bg={hexToRgba(getTypeColor(item.user_type), 0.1)}
                      $color={getTypeColor(item.user_type)}
                    >
                      <div className="avatar">{getTypeIcon(item.user_type)}</div>
                      <div>
                        <h4>{item.name}</h4>
                        <p>{getTypeLabel(item.user_type)} • {item.ville || 'Non spécifié'} • {item.date_joined}</p>
                      </div>
                    </VerificationInfo>
                    <ActionButtons>
                      <button className="approve" onClick={() => handleApprove(item.id)}>
                        <CheckCircle size={18} />
                      </button>
                      <button className="reject" onClick={() => handleReject(item.id)}>
                        <XCircle size={18} />
                      </button>
                    </ActionButtons>
                  </VerificationItem>
                ))
              ) : (
                <EmptyState>
                  <CheckCircle size={48} />
                  <p>Aucune vérification en attente</p>
                </EmptyState>
              )}
            </VerificationsList>
          </Section>

          <Section>
            <SectionHeader>
              <h2>Activité récente</h2>
              <span>Dernières 24h</span>
            </SectionHeader>
            <ActivityList>
              {recentActivity.length > 0 ? (
                recentActivity.map((activity, idx) => (
                  <ActivityItem key={idx} $color={activity.color || '#9B59E6'}>
                    <div className="dot" />
                    <div className="content">
                      <p>{activity.text}</p>
                      <span>{activity.time}</span>
                    </div>
                  </ActivityItem>
                ))
              ) : (
                <EmptyState>
                  <Bell size={48} />
                  <p>Aucune activité récente</p>
                </EmptyState>
              )}
            </ActivityList>
          </Section>
        </TwoColumnGrid>

        <Section>
          <SectionHeader>
            <h2>Répartition des utilisateurs</h2>
            <span>Par type de compte</span>
          </SectionHeader>
          <StatsGrid style={{ marginBottom: 0 }}>
            <StatsCard>
              <StatsValue>{stats.total_universites || 0}</StatsValue>
              <StatsLabel>Universités</StatsLabel>
            </StatsCard>
            <StatsCard>
              <StatsValue>{stats.total_associations || 0}</StatsValue>
              <StatsLabel>Associations</StatsLabel>
            </StatsCard>
            <StatsCard>
              <StatsValue>{stats.active_users || 0}</StatsValue>
              <StatsLabel>Comptes actifs</StatsLabel>
            </StatsCard>
            <StatsCard>
              <StatsValue>{stats.total_admins || 0}</StatsValue>
              <StatsLabel>Administrateurs</StatsLabel>
            </StatsCard>
          </StatsGrid>
        </Section>
      </MainContent>
    </Container>
  );
}

export default AdminDashboard;