// src/pages/dashboard/entreprise/EntrepriseDashboard.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, GraduationCap, FileText, TrendingUp, 
  Bell, Search, ArrowUpRight, Users, Eye, Calendar, Star,
  Settings, UserPlus, Target, Award, Globe, BarChart3, Activity,
  Sparkles, Zap, CheckCircle, Clock
} from 'lucide-react';
import { SidebarEntreprise } from '../../../components/Layout/SidebarEntreprise';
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

const pulse = keyframes`
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.05); }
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
  
  .trend {
    font-size: 12px;
    color: #34D399;
    display: flex;
    align-items: center;
    gap: 4px;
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

const BarChart = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 200px;
  margin-top: 20px;
`;

const Bar = styled.div`
  flex: 1;
  background: linear-gradient(180deg, #9B59E6, #7B3FCA);
  border-radius: 8px 8px 0 0;
  height: ${p => p.$height}%;
  transition: height 0.5s ease;
  position: relative;
  
  &:hover .tooltip {
    opacity: 1;
    transform: translateY(-20px);
  }
  
  .tooltip {
    position: absolute;
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%) translateY(-10px);
    background: ${p => p.theme.surface};
    border: 1px solid ${p => p.theme.border};
    border-radius: 8px;
    padding: 4px 8px;
    font-size: 11px;
    white-space: nowrap;
    opacity: 0;
    transition: all 0.3s;
  }
`;

const BarLabel = styled.div`
  text-align: center;
  font-size: 11px;
  color: ${p => p.theme.text.secondary};
  margin-top: 8px;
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

function EntrepriseDashboard() {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    offresStage: 0,
    offresEmploi: 0,
    candidatures: 0,
    vues: 0
  });
  const [monthlyData, setMonthlyData] = useState([
    { month: 'Jan', offres: 0, candidatures: 0 },
    { month: 'Fév', offres: 0, candidatures: 0 },
    { month: 'Mar', offres: 0, candidatures: 0 },
    { month: 'Avr', offres: 0, candidatures: 0 },
    { month: 'Mai', offres: 0, candidatures: 0 },
    { month: 'Juin', offres: 0, candidatures: 0 }
  ]);
  const [recentActivity, setRecentActivity] = useState([]);

  const entrepriseUser = { 
    name: authUser?.nom_entreprise || authUser?.username || 'Entreprise', 
    role: 'Recruteur'
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await API.get('/entreprise/stats/');
      setStats({
        offresStage: response.data.offresStage || 0,
        offresEmploi: response.data.offresEmploi || 0,
        candidatures: response.data.candidatures || 0,
        vues: response.data.vues || 0
      });
      if (response.data.monthly) setMonthlyData(response.data.monthly);
      
      const activityRes = await API.get('/entreprise/activity/');
      setRecentActivity(activityRes.data);
    } catch (error) {
      console.error('Erreur chargement dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const maxValue = Math.max(...monthlyData.map(d => Math.max(d.offres, d.candidatures)), 1);

  if (loading) {
    return (
      <Container>
        <SidebarEntreprise user={entrepriseUser} />
        <MainContent>Chargement...</MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <FloatingShape size="200px" $top="20%" $right="-60px" $duration="25s" />
      <FloatingShape size="120px" $bottom="15%" $left="-40px" $duration="18s" />
      
      <SidebarEntreprise user={entrepriseUser} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Tableau de bord Entreprise</h1>
            <p>Gérez vos recrutements et trouvez les meilleurs talents</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={15} />
              <span>Rechercher...</span>
            </SearchBar>
            <NotifBtn><Bell size={18} /></NotifBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <HeroCard>
          <HeroText>
            <h2><Sparkles size={22} color="#FBB724" /> Bienvenue, {entrepriseUser.name} !</h2>
            <p>Découvrez les talents qui correspondent à vos besoins et gérez vos recrutements efficacement.</p>
          </HeroText>
          <HeroButton>
            <UserPlus size={18} /> Publier une offre
          </HeroButton>
        </HeroCard>

        <StatsGrid>
          <StatCard>
            <StatsHeader $bg="rgba(155,89,230,0.1)" $color="#9B59E6">
              <div className="icon"><Briefcase size={24} /></div>
              <div className="trend"><TrendingUp size={12} /> +12%</div>
            </StatsHeader>
            <StatsValue>{stats.offresStage}</StatsValue>
            <StatsLabel>Offres de stage</StatsLabel>
          </StatCard>
          
          <StatCard>
            <StatsHeader $bg="rgba(52,211,153,0.1)" $color="#34D399">
              <div className="icon"><GraduationCap size={24} /></div>
              <div className="trend"><TrendingUp size={12} /> +8%</div>
            </StatsHeader>
            <StatsValue>{stats.offresEmploi}</StatsValue>
            <StatsLabel>Offres d'emploi</StatsLabel>
          </StatCard>
          
          <StatCard>
            <StatsHeader $bg="rgba(255,193,7,0.1)" $color="#FFC107">
              <div className="icon"><FileText size={24} /></div>
              <div className="trend"><TrendingUp size={12} /> +23%</div>
            </StatsHeader>
            <StatsValue>{stats.candidatures}</StatsValue>
            <StatsLabel>Candidatures reçues</StatsLabel>
          </StatCard>
          
          <StatCard>
            <StatsHeader $bg="rgba(89,168,230,0.1)" $color="#59A8E6">
              <div className="icon"><Eye size={24} /></div>
              <div className="trend"><TrendingUp size={12} /> +5%</div>
            </StatsHeader>
            <StatsValue>{stats.vues}</StatsValue>
            <StatsLabel>Vues totales</StatsLabel>
          </StatCard>
        </StatsGrid>

        <ChartGrid>
          <ChartCard>
            <ChartHeader>
              <h3><BarChart3 size={16} /> Évolution des recrutements</h3>
              <Button variant="text">Voir détail</Button>
            </ChartHeader>
            <BarChart>
              {monthlyData.map((data, idx) => {
                const offresHeight = maxValue > 0 ? (data.offres / maxValue) * 100 : 0;
                const candidaturesHeight = maxValue > 0 ? (data.candidatures / maxValue) * 100 : 0;
                return (
                  <div key={idx} style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: 4, height: 160, alignItems: 'flex-end' }}>
                      <div style={{ flex: 1, background: '#9B59E6', borderRadius: '8px 8px 0 0', height: `${offresHeight}%` }}>
                        <div className="tooltip" style={{ position: 'relative', bottom: '100%', left: '50%', transform: 'translateX(-50%)' }}>{data.offres}</div>
                      </div>
                      <div style={{ flex: 1, background: '#FFC107', borderRadius: '8px 8px 0 0', height: `${candidaturesHeight}%` }}>
                        <div className="tooltip" style={{ position: 'relative', bottom: '100%', left: '50%', transform: 'translateX(-50%)' }}>{data.candidatures}</div>
                      </div>
                    </div>
                    <BarLabel>{data.month}</BarLabel>
                  </div>
                );
              })}
            </BarChart>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: 16 }}>
              <span style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 10, height: 10, background: '#9B59E6', borderRadius: 2 }} /> Offres</span>
              <span style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 10, height: 10, background: '#FFC107', borderRadius: 2 }} /> Candidatures</span>
            </div>
          </ChartCard>

          <ChartCard>
            <ChartHeader>
              <h3><Activity size={16} /> Activité récente</h3>
              <Button variant="text">Voir tout</Button>
            </ChartHeader>
            <ActivityList>
              {recentActivity.length > 0 ? (
                recentActivity.map((activity, idx) => (
                  <ActivityItem key={idx} $color={activity.color}>
                    <div className="dot" />
                    <div className="content">
                      <p>{activity.text}</p>
                      <span>{activity.time}</span>
                    </div>
                  </ActivityItem>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 0', color: '#A1A1AA' }}>
                  <Activity size={32} style={{ marginBottom: 12, opacity: 0.3 }} />
                  <p>Aucune activité récente</p>
                </div>
              )}
            </ActivityList>
          </ChartCard>
        </ChartGrid>
      </MainContent>
    </Container>
  );
}

export default EntrepriseDashboard;