// src/pages/dashboard/universite/UniversiteDashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, TrendingUp, 
  Sparkles, Bell, Search, ArrowUpRight, Users, Eye, Award,
  ChevronRight, Zap, Settings, GraduationCap, MapPin, Clock, BarChart3, Activity
} from 'lucide-react';
import { SidebarUniversite } from '../../../components/Layout/SidebarUniversite.jsx';
import { GlassCard } from '../../../components/UI/Card.jsx';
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
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.5; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-6px); }
`;

// ─── Layout ───────────────────────────────────────────────────
const Container = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.background};
  position: relative;
  overflow: hidden;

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
  }
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 28px 36px 48px;
  position: relative;
  z-index: 1;
`;

// ─── Top Bar ─────────────────────────────────────────────────
const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.4s ease both;
`;

const PageTitle = styled.div`
  h1 {
    font-size: 26px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    letter-spacing: -0.5px;
  }
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-top: 2px;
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
  border-radius: 10px;
  padding: 8px 14px;
  width: 220px;
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'};
    border-color: rgba(155, 89, 230, 0.3);
  }

  span {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }

  svg { color: ${p => p.theme.text.secondary}; }
`;

const NotifBtn = styled.button`
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.2s;

  &:hover {
    background: rgba(155, 89, 230, 0.12);
    border-color: rgba(155, 89, 230, 0.3);
    color: ${p => p.theme.text.primary};
  }

  &::after {
    content: '';
    position: absolute;
    top: 8px;
    right: 8px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #9B59E6;
    border: 2px solid ${p => p.theme.background};
  }
`;

const SettingsBtn = styled.button`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.2s;

  &:hover {
    background: rgba(155, 89, 230, 0.12);
    border-color: rgba(155, 89, 230, 0.3);
    color: ${p => p.theme.text.primary};
  }
`;

// ─── See All Button ──────────────────────────────────────────
const SeeAllBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #9B59E6;
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.15s;

  &:hover {
    background: rgba(155,89,230,0.08);
  }
`;

// ─── Hero Welcome Card ────────────────────────────────────────
const HeroCard = styled.div`
  background: linear-gradient(135deg, rgba(155, 89, 230, 0.15) 0%, rgba(89, 130, 230, 0.08) 50%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(155, 89, 230, 0.2);
  border-radius: 20px;
  padding: 28px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  animation: ${fadeUp} 0.4s 0.1s ease both;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(155,89,230,0.5), transparent);
  }
`;

const HeroText = styled.div`
  h2 {
    font-size: 24px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    letter-spacing: -0.3px;
    margin-bottom: 6px;
  }
  p {
    font-size: 14px;
    color: ${p => p.theme.text.secondary};
    max-width: 340px;
    line-height: 1.6;
  }
`;

const HeroActions = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-shrink: 0;
`;

const PrimaryBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 20px rgba(155, 89, 230, 0.3);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 24px rgba(155, 89, 230, 0.45);
  }
`;

// ─── KPI Grid ─────────────────────────────────────────────────
const KPIGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 32px;
`;

const KPIItem = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  transition: all 0.25s;
  animation: ${fadeUp} 0.4s ${p => p.$delay || '0.2s'} ease both;
  position: relative;
  overflow: hidden;
  cursor: default;

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(155, 89, 230, 0.2);
    transform: translateY(-2px);
  }

  &::before {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 2px;
    background: ${p => p.$color || 'rgba(155,89,230,0.5)'};
    border-radius: 0 0 16px 16px;
    opacity: 0;
    transition: opacity 0.25s;
  }

  &:hover::before { opacity: 1; }
`;

const KPIIcon = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.12)'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
  color: ${p => p.$color || '#9B59E6'};
`;

const KPIValue = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  letter-spacing: -0.5px;
  line-height: 1;
  margin-bottom: 4px;
`;

const KPILabel = styled.div`
  font-size: 12px;
  color: ${p => p.theme.text.secondary};
  font-weight: 500;
`;

const KPITrend = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
  font-size: 11px;
  color: #34D399;
  font-weight: 500;
`;

// ─── Charts Section ───────────────────────────────────────────
const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 32px;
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
  gap: 16px;
  height: 200px;
`;

const Bar = styled.div`
  flex: 1;
  background: linear-gradient(180deg, #9B59E6, #7B3FCA);
  border-radius: 8px 8px 0 0;
  height: ${p => p.$height}%;
  transition: height 0.5s ease;
  position: relative;
  cursor: pointer;
  
  &:hover {
    background: linear-gradient(180deg, #FBB724, #F59E0B);
    
    .tooltip {
      opacity: 1;
      transform: translateY(-20px);
    }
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
    pointer-events: none;
    color: ${p => p.theme.text.primary};
  }
`;

const BarLabel = styled.div`
  text-align: center;
  font-size: 11px;
  color: ${p => p.theme.text.secondary};
  margin-top: 8px;
`;

// ─── Section ──────────────────────────────────────────────────
const Section = styled.section`
  margin-bottom: 36px;
  animation: ${fadeUp} 0.4s ${p => p.$delay || '0.3s'} ease both;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
`;

const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  letter-spacing: -0.3px;

  .icon-wrap {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: ${p => p.$iconBg || 'rgba(155,89,230,0.12)'};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${p => p.$iconColor || '#9B59E6'};
  }
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
`;

// ─── Activity Card ────────────────────────────────────────────
const ActivityCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${p => p.theme.border};

  &:last-child { border-bottom: none; }
`;

const ActivityDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${p => p.$color || '#9B59E6'};
  flex-shrink: 0;
`;

const ActivityText = styled.div`
  flex: 1;
  p { font-size: 13px; color: ${p => p.theme.text.primary}; }
  span { font-size: 11px; color: ${p => p.theme.text.secondary}; }
`;

// ─── Component ────────────────────────────────────────────────
function UniversiteDashboard() {
  const { user: authUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    offres: 0,
    evenements: 0,
    inscriptions: 0,
    candidatures: 0,
    vues: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [popularJobs, setPopularJobs] = useState([]);
  const [monthlyData, setMonthlyData] = useState([
    { month: 'Jan', offres: 4, candidatures: 12 },
    { month: 'Fév', offres: 6, candidatures: 18 },
    { month: 'Mar', offres: 8, candidatures: 24 },
    { month: 'Avr', offres: 12, candidatures: 35 },
    { month: 'Mai', offres: 15, candidatures: 42 },
    { month: 'Juin', offres: 18, candidatures: 56 }
  ]);

  const user = { 
    name: authUser?.nom_etablissement || authUser?.username || 'Université Hassan II', 
    role: 'Établissement certifié' 
  };

  useEffect(() => {
    fetchStats();
    fetchActivity();
    fetchPopularJobs();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await API.get('/universite/stats/');
      setStats(response.data);
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    }
  };

  const fetchActivity = async () => {
    try {
      const response = await API.get('/universite/activity/');
      setRecentActivity(response.data);
    } catch (error) {
      console.error('Erreur chargement activité:', error);
    }
  };

  const fetchPopularJobs = async () => {
    try {
      const response = await API.get('/universite/popular-jobs/');
      setPopularJobs(response.data);
    } catch (error) {
      console.error('Erreur chargement jobs populaires:', error);
    } finally {
      setLoading(false);
    }
  };

  const maxOffres = Math.max(...monthlyData.map(d => d.offres));
  const maxCandidatures = Math.max(...monthlyData.map(d => d.candidatures));

  if (loading) {
    return (
      <Container>
        <SidebarUniversite user={user} />
        <MainContent>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px', color: '#A1A1AA' }}>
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

        {/* Top Bar */}
        <TopBar>
          <PageTitle>
            <h1>Tableau de bord</h1>
            <p>{new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={14} />
              <span>Rechercher…</span>
            </SearchBar>
            <NotifBtn><Bell size={16} /></NotifBtn>
            <SettingsBtn><Settings size={16} /></SettingsBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        {/* Hero Welcome */}
        <HeroCard>
          <HeroText>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              Bienvenue, {user.name.split(' ')[0]} <Sparkles size={24} color="#FBB724" />
            </h2>
            <p>Votre plateforme de gestion des opportunités pour vos étudiants.</p>
          </HeroText>
          <HeroActions>
            <PrimaryBtn onClick={() => navigate('/dashboard/universite/profil')}>
              <Zap size={15} />
              Modifier le profil
            </PrimaryBtn>
          </HeroActions>
        </HeroCard>

        {/* KPIs */}
        <KPIGrid>
          {[
            { icon: <Briefcase size={18} />, val: stats.offres || 0, label: 'Offres actives', trend: '+3 cette semaine', bg: 'rgba(155,89,230,0.1)', color: '#9B59E6', accent: 'rgba(155,89,230,0.6)', delay: '0.15s' },
            { icon: <Calendar size={18} />, val: stats.evenements || 0, label: 'Événements', trend: '+5 ce mois', bg: 'rgba(89,168,230,0.1)', color: '#59A8E6', accent: 'rgba(89,168,230,0.6)', delay: '0.2s' },
            { icon: <Users size={18} />, val: stats.inscriptions || 0, label: 'Inscriptions', trend: '+42 cette semaine', bg: 'rgba(52,211,153,0.1)', color: '#34D399', accent: 'rgba(52,211,153,0.6)', delay: '0.25s' },
            { icon: <Eye size={18} />, val: stats.vues || 0, label: 'Vues totales', trend: '+18%', bg: 'rgba(251,191,36,0.1)', color: '#FBB724', accent: 'rgba(251,191,36,0.6)', delay: '0.3s' },
          ].map((k, i) => (
            <KPIItem key={i} $delay={k.delay} $color={k.accent}>
              <KPIIcon $bg={k.bg} $color={k.color}>{k.icon}</KPIIcon>
              <KPIValue>{k.val}</KPIValue>
              <KPILabel>{k.label}</KPILabel>
              <KPITrend><ArrowUpRight size={12} />{k.trend}</KPITrend>
            </KPIItem>
          ))}
        </KPIGrid>

        {/* Charts */}
        <ChartsGrid>
          <ChartCard>
            <ChartHeader>
              <h3><BarChart3 size={16} /> Évolution des offres</h3>
            </ChartHeader>
            <BarChart>
              {monthlyData.map((data, idx) => {
                const height = (data.offres / maxOffres) * 100;
                return (
                  <div key={idx} style={{ flex: 1, textAlign: 'center' }}>
                    <Bar $height={height}>
                      <div className="tooltip">{data.offres}</div>
                    </Bar>
                    <BarLabel>{data.month}</BarLabel>
                  </div>
                );
              })}
            </BarChart>
          </ChartCard>

          <ChartCard>
            <ChartHeader>
              <h3><Activity size={16} /> Évolution des candidatures</h3>
            </ChartHeader>
            <BarChart>
              {monthlyData.map((data, idx) => {
                const height = (data.candidatures / maxCandidatures) * 100;
                return (
                  <div key={idx} style={{ flex: 1, textAlign: 'center' }}>
                    <Bar $height={height}>
                      <div className="tooltip">{data.candidatures}</div>
                    </Bar>
                    <BarLabel>{data.month}</BarLabel>
                  </div>
                );
              })}
            </BarChart>
          </ChartCard>
        </ChartsGrid>

        {/* Two Column Layout */}
        <CardsGrid>
          {/* Recent Activity */}
          <ActivityCard>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <SectionTitle style={{ marginBottom: 0, fontSize: 15 }}>
                <div className="icon-wrap"><TrendingUp size={16} /></div>
                Activité récente
              </SectionTitle>
              <SeeAllBtn onClick={() => navigate('/dashboard/universite/notifications')}>
                Voir tout <ChevronRight size={14} />
              </SeeAllBtn>
            </div>
            <ActivityList>
              {recentActivity.length > 0 ? (
                recentActivity.slice(0, 5).map((activity, i) => (
                  <ActivityItem key={i}>
                    <ActivityDot $color={activity.color || '#9B59E6'} />
                    <ActivityText>
                      <p>{activity.text}</p>
                      <span>{activity.time}</span>
                    </ActivityText>
                  </ActivityItem>
                ))
              ) : (
                <p style={{ color: '#A1A1AA', textAlign: 'center', padding: '20px 0' }}>
                  Aucune activité récente
                </p>
              )}
            </ActivityList>
          </ActivityCard>

          {/* Popular Jobs */}
          <ActivityCard>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <SectionTitle style={{ marginBottom: 0, fontSize: 15 }}>
                <div className="icon-wrap"><Briefcase size={16} /></div>
                Offres les plus consultées
              </SectionTitle>
              <SeeAllBtn onClick={() => navigate('/dashboard/universite/offres')}>
                Voir tout <ChevronRight size={14} />
              </SeeAllBtn>
            </div>
            <ActivityList>
              {popularJobs.length > 0 ? (
                popularJobs.slice(0, 5).map((job, i) => (
                  <ActivityItem key={i}>
                    <ActivityDot $color="#FBB724" />
                    <ActivityText>
                      <p>{job.title}</p>
                      <span>{job.vues} vues • {job.candidatures} candidatures</span>
                    </ActivityText>
                  </ActivityItem>
                ))
              ) : (
                <p style={{ color: '#A1A1AA', textAlign: 'center', padding: '20px 0' }}>
                  Aucune offre disponible
                </p>
              )}
            </ActivityList>
          </ActivityCard>
        </CardsGrid>

      </MainContent>
    </Container>
  );
}

export default UniversiteDashboard;