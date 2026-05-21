// src/pages/dashboard/association/AssociationDashboard.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, Users, TrendingUp, 
  Bell, Search, ArrowUpRight, Heart, Sparkles, Eye, 
  Settings, UserPlus, Target, Award, Globe, FileText  // ← AJOUTE FileText
} from 'lucide-react';
import { SidebarAssociation } from '../../../components/Layout/SidebarAssociation';
import { GlassCard } from '../../../components/UI/Card';
import { Button } from '../../../components/UI/Button';
import { useAuth } from '../../../context/AuthContext';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';
import API from '../../../services/api';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
`;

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

const FloatingShape = styled.div`
  position: fixed;
  width: ${p => p.size || '100px'};
  height: ${p => p.size || '100px'};
  background: ${p => p.$bg || 'rgba(155, 89, 230, 0.03)'};
  border-radius: ${p => p.radius || '50%'};
  top: ${p => p.$top || 'auto'};
  bottom: ${p => p.$bottom || 'auto'};
  left: ${p => p.$left || 'auto'};
  right: ${p => p.$right || 'auto'};
  z-index: 0;
  pointer-events: none;
  animation: ${float} ${p => p.$duration || '15s'} ease-in-out infinite;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  animation: ${fadeUp} 0.4s ease both;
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
  
  span { font-size: 13px; color: ${p => p.theme.text.secondary}; }
  svg { color: ${p => p.theme.text.secondary}; }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
  
  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
`;

const StatCard = styled.div`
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
    background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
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

const HeroCard = styled.div`
  background: linear-gradient(135deg, rgba(155, 89, 230, 0.15) 0%, rgba(89, 130, 230, 0.08) 50%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(155, 89, 230, 0.2);
  border-radius: 20px;
  padding: 28px 32px;
  margin-bottom: 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
`;

const HeroText = styled.div`
  h2 {
    font-size: 24px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }
  p {
    font-size: 14px;
    color: ${p => p.theme.text.secondary};
    max-width: 500px;
  }
`;

const HeroButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 12px;
  background: linear-gradient(135deg, #FFC107, #F9D423);
  color: #0A0A0F;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(255, 193, 7, 0.3);
  }
`;

const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 32px;
  
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const ChartCard = styled(GlassCard)`
  padding: 24px;
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  
  h3 {
    font-size: 16px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${p => p.theme.text.primary};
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
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${p => p.theme.border};
  
  &:last-child { border-bottom: none; }
  
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${p => p.$color || '#9B59E6'};
  }
  
  .content {
    flex: 1;
    p { font-size: 13px; color: ${p => p.theme.text.primary}; }
    span { font-size: 11px; color: ${p => p.theme.text.secondary}; }
  }
`;

function AssociationDashboard() {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    evenements: 0,
    membres: 0,
    inscriptions: 0,
    evenementsAPvenir: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);

  const associationUser = { 
    name: authUser?.nom_etablissement || authUser?.username || 'Association', 
    role: 'Association'
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, activityRes] = await Promise.all([
        API.get('/association/stats/'),
        API.get('/association/activity/')
      ]);
      setStats(statsRes.data);
      setRecentActivity(activityRes.data);
    } catch (error) {
      console.error('Erreur chargement dashboard:', error);
      // Données mock
      setStats({ evenements: 12, membres: 128, inscriptions: 456, evenementsAPvenir: 8 });
      setRecentActivity([
        { text: 'Nouvel événement créé: Forum de l\'Emploi', time: 'Il y a 2h', color: '#9B59E6' },
        { text: '5 nouveaux membres ont rejoint', time: 'Il y a 5h', color: '#34D399' },
        { text: 'Nouvelle inscription à l\'atelier Data Science', time: 'Hier', color: '#FFC107' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <SidebarAssociation user={associationUser} />
        <MainContent>Chargement...</MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <FloatingShape size="200px" $top="20%" $right="-60px" $duration="25s" />
      <FloatingShape size="120px" $bottom="15%" $left="-40px" $duration="18s" />
      
      <SidebarAssociation user={associationUser} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Tableau de bord Association</h1>
            <p>Gérez vos événements et membres</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={15} />
              <span>Rechercher...</span>
            </SearchBar>
            <Button variant="outline"><Bell size={18} /></Button>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <HeroCard>
          <HeroText>
            <h2><Sparkles size={22} color="#FBB724" /> Bienvenue, {associationUser.name} !</h2>
            <p>Votre association fait la différence. Continuez à créer un impact positif dans la communauté.</p>
          </HeroText>
          <HeroButton>
            <UserPlus size={18} /> Nouvelle initiative
          </HeroButton>
        </HeroCard>

        <StatsGrid>
          <StatCard>
            <StatsHeader $bg="rgba(155,89,230,0.1)" $color="#9B59E6">
              <div className="icon"><Calendar size={24} /></div>
            </StatsHeader>
            <StatsValue>{stats.evenements}</StatsValue>
            <StatsLabel>Événements</StatsLabel>
          </StatCard>
          
          <StatCard>
            <StatsHeader $bg="rgba(52,211,153,0.1)" $color="#34D399">
              <div className="icon"><Users size={24} /></div>
            </StatsHeader>
            <StatsValue>{stats.membres}</StatsValue>
            <StatsLabel>Membres actifs</StatsLabel>
          </StatCard>
          
          <StatCard>
            <StatsHeader $bg="rgba(255,193,7,0.1)" $color="#FFC107">
              <div className="icon"><FileText size={24} /></div>
            </StatsHeader>
            <StatsValue>{stats.inscriptions}</StatsValue>
            <StatsLabel>Inscriptions</StatsLabel>
          </StatCard>
          
          <StatCard>
            <StatsHeader $bg="rgba(89,168,230,0.1)" $color="#59A8E6">
              <div className="icon"><Calendar size={24} /></div>
            </StatsHeader>
            <StatsValue>{stats.evenementsAPvenir}</StatsValue>
            <StatsLabel>Événements à venir</StatsLabel>
          </StatCard>
        </StatsGrid>

        <ChartGrid>
          <ChartCard>
            <ChartHeader>
              <h3><TrendingUp size={16} /> Activité récente</h3>
              <Button variant="text">Voir tout</Button>
            </ChartHeader>
            <ActivityList>
              {recentActivity.map((activity, idx) => (
                <ActivityItem key={idx} $color={activity.color}>
                  <div className="dot" />
                  <div className="content">
                    <p>{activity.text}</p>
                    <span>{activity.time}</span>
                  </div>
                </ActivityItem>
              ))}
            </ActivityList>
          </ChartCard>

          <ChartCard>
            <ChartHeader>
              <h3><Target size={16} /> Impact social</h3>
            </ChartHeader>
            <div style={{ textAlign: 'center', padding: '30px' }}>
              <Award size={48} color="#FFC107" />
              <p style={{ marginTop: 16, fontSize: 14, color: '#A1A1AA' }}>
                Votre association a aidé <strong>{stats.inscriptions}+ personnes</strong> cette année
              </p>
              <Button variant="primary" style={{ marginTop: 20 }}>Voir le rapport</Button>
            </div>
          </ChartCard>
        </ChartGrid>
      </MainContent>
    </Container>
  );
}

export default AssociationDashboard;