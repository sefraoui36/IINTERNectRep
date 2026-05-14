// src/pages/dashboard/etudiant/EtudiantNotifications.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, Bell, Settings,
  CheckCircle, Clock, XCircle, Eye, TrendingUp, Sparkles, Star, Award, 
  ChevronRight, Filter, Search, MapPin, DollarSign, Trash2, Mail, 
  MessageCircle, Users, Globe, Lock, Volume2, VolumeX, Monitor, Sun, Moon, GraduationCap 
} from 'lucide-react';
import { Sidebar } from '../../../components/Layout/Sidebar.jsx';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import API from '../../../services/api';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';

// ─── Animations ─────────────────────────────────────────────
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

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-20px); }
  to   { opacity: 1; transform: translateX(0); }
`;

const glowPulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(155, 89, 230, 0.4); }
  50% { box-shadow: 0 0 0 12px rgba(155, 89, 230, 0); }
`;

// ─── Layout ─────────────────────────────────────────────────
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

const MarkAllRead = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: ${p => p.theme.isDark ? 'rgba(155,89,230,0.1)' : 'rgba(155,89,230,0.08)'};
  border: 1px solid rgba(155,89,230,0.2);
  border-radius: 40px;
  font-size: 13px;
  color: #9B59E6;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(155,89,230,0.2);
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
  
  .bell-icon {
    animation: ${pulse} 1s infinite;
  }
  
  span {
    font-size: 14px;
    font-weight: 600;
    color: #34D399;
  }
`;

// ─── Stats Grid ─────────────────────────────────────────────
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
  
  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s;
  animation: ${fadeUp} 0.5s ${p => p.$delay} both;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(155, 89, 230, 0.3);
    transform: translateY(-3px);
  }
`;

const StatIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.12)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color || '#9B59E6'};
`;

const StatInfo = styled.div`
  flex: 1;
  
  .value {
    font-size: 24px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    line-height: 1;
    margin-bottom: 4px;
  }
  
  .label {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
`;

const StatTrend = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #34D399;
  margin-top: 6px;
`;

// ─── Tabs ─────────────────────────────────────────────────────
const TabsContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 28px;
  flex-wrap: wrap;
  animation: ${fadeUp} 0.5s 0.1s both;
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

// ─── Notifications List ───────────────────────────────────────
const NotificationsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const NotificationCard = styled.div`
  background: ${p => p.$read ? p.theme.surface : 'rgba(155,89,230,0.05)'};
  border: 1px solid ${p => p.$read ? p.theme.border : 'rgba(155,89,230,0.2)'};
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  transition: all 0.3s;
  animation: ${fadeUp} 0.5s ${p => p.$delay} both;
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, #9B59E6, #7B3FCA);
    transform: translateX(-100%);
    transition: transform 0.4s ease;
  }

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(155,89,230,0.3);
    transform: translateX(3px);
    
    &::before {
      transform: translateX(0);
    }
  }
`;

const NotificationIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color || '#9B59E6'};
  flex-shrink: 0;
`;

const NotificationContent = styled.div`
  flex: 1;
  
  h4 {
    font-size: 15px;
    font-weight: 600;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    color: ${p => p.theme.text.primary};
  }
  
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 8px;
  }
  
  .time {
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
    display: flex;
    align-items: center;
    gap: 4px;
    opacity: 0.6;
  }
`;

const UnreadDot = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #9B59E6;
  animation: ${pulse} 2s infinite;
  flex-shrink: 0;
`;

const DeleteBtn = styled.button`
  background: none;
  border: none;
  color: ${p => p.theme.text.secondary};
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.2s;
  opacity: 0;
  transition: opacity 0.2s;

  ${NotificationCard}:hover & {
    opacity: 1;
  }

  &:hover {
    background: rgba(255,68,68,0.1);
    color: #FF4444;
  }
`;

// ─── Component ───────────────────────────────────────────────
function EtudiantNotifications() {
  const { user: authUser } = useAuth();
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [stats, setStats] = useState({ total: 0, unread: 0, today: 0 });
  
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
    fetchNotifications();
    fetchStats();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const response = await API.get('/notifications/');
      setNotifications(response.data);
    } catch (error) {
      console.error('Erreur chargement notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await API.get('/notifications/stats/');
      setStats(response.data);
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifications = activeTab === 'all' 
    ? notifications 
    : activeTab === 'unread' 
      ? notifications.filter(n => !n.read)
      : notifications;

  const handleMarkAsRead = async (id) => {
    try {
      await API.post(`/notifications/${id}/read/`);
      setNotifications(prev =>
        prev.map(notif =>
          notif.id === id ? { ...notif, read: true } : notif
        )
      );
      fetchStats();
    } catch (error) {
      console.error('Erreur marquage comme lu:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/notifications/${id}/`);
      setNotifications(prev => prev.filter(notif => notif.id !== id));
      fetchStats();
    } catch (error) {
      console.error('Erreur suppression notification:', error);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await API.post('/notifications/mark-all-read/');
      setNotifications(prev =>
        prev.map(notif => ({ ...notif, read: true }))
      );
      fetchStats();
    } catch (error) {
      console.error('Erreur marquage tout comme lu:', error);
    }
  };

  const getIconByType = (type) => {
    switch(type) {
      case 'candidature': return <CheckCircle size={22} />;
      case 'event': return <Calendar size={22} />;
      case 'offer': return <Briefcase size={22} />;
      case 'validation': return <Award size={22} />;
      default: return <Bell size={22} />;
    }
  };

  const getColorByType = (type) => {
    switch(type) {
      case 'candidature': return '#34D399';
      case 'event': return '#59A8E6';
      case 'offer': return '#FBB724';
      case 'validation': return '#34D399';
      default: return '#9B59E6';
    }
  };

  const getBgByType = (type) => {
    switch(type) {
      case 'candidature': return 'rgba(52,211,153,0.1)';
      case 'event': return 'rgba(89,168,230,0.1)';
      case 'offer': return 'rgba(251,191,36,0.1)';
      case 'validation': return 'rgba(52,211,153,0.1)';
      default: return 'rgba(155,89,230,0.1)';
    }
  };

  if (loading) {
    return (
      <Container>
        <FloatingShape size="180px" top="15%" right="-60px" duration="25s" />
        <FloatingShape size="120px" bottom="20%" left="-40px" duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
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
      <FloatingShape size="180px" top="15%" right="-60px" duration="25s" />
      <FloatingShape size="120px" bottom="20%" left="-40px" duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
      
      <Sidebar user={user} navItems={navItems} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Notifications</h1>
            <p>Restez informé de vos activités et opportunités</p>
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
            <h2><Sparkles size={20} color="#FBB724" /> Vos notifications</h2>
            <p>Vous avez {unreadCount} notification{unreadCount > 1 ? 's' : ''} non lue{unreadCount > 1 ? 's' : ''}</p>
          </WelcomeText>
          <WelcomeBadge>
            <Bell size={16} className="bell-icon" color="#34D399" />
            <span>{stats.total || notifications.length} notifications</span>
          </WelcomeBadge>
        </WelcomeCard>

        <StatsGrid>
          <StatCard $delay="0.05s">
            <StatIcon $bg="rgba(155,89,230,0.1)" $color="#9B59E6"><Bell size={22} /></StatIcon>
            <StatInfo><div className="value">{stats.total || notifications.length}</div><div className="label">Total notifications</div></StatInfo>
          </StatCard>
          <StatCard $delay="0.1s">
            <StatIcon $bg="rgba(52,211,153,0.1)" $color="#34D399"><Eye size={22} /></StatIcon>
            <StatInfo><div className="value">{stats.unread || unreadCount}</div><div className="label">Non lues</div><StatTrend><TrendingUp size={10} />+{stats.today || 2} aujourd'hui</StatTrend></StatInfo>
          </StatCard>
          <StatCard $delay="0.15s">
            <StatIcon $bg="rgba(251,191,36,0.1)" $color="#FBB724"><Star size={22} /></StatIcon>
            <StatInfo><div className="value">{stats.readRate || 92}%</div><div className="label">Taux de lecture</div><StatTrend><Sparkles size={10} />Excellent</StatTrend></StatInfo>
          </StatCard>
        </StatsGrid>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <TabsContainer>
            <Tab $active={activeTab === 'all'} onClick={() => setActiveTab('all')}><Bell size={14} /> Toutes ({notifications.length})</Tab>
            <Tab $active={activeTab === 'unread'} onClick={() => setActiveTab('unread')}><Eye size={14} /> Non lues ({unreadCount})</Tab>
          </TabsContainer>
          {unreadCount > 0 && (
            <MarkAllRead onClick={handleMarkAllRead}>
              <CheckCircle size={14} /> Tout marquer comme lu
            </MarkAllRead>
          )}
        </div>

        <NotificationsList>
          {filteredNotifications.map((notif, index) => (
            <NotificationCard 
              key={notif.id} 
              $read={notif.read} 
              $delay={`${0.1 + index * 0.05}s`}
              onClick={() => handleMarkAsRead(notif.id)}
            >
              <NotificationIcon $bg={getBgByType(notif.type)} $color={getColorByType(notif.type)}>
                {getIconByType(notif.type)}
              </NotificationIcon>
              <NotificationContent>
                <h4>
                  {notif.title}
                  {!notif.read && <UnreadDot />}
                </h4>
                <p>{notif.message}</p>
                <div className="time"><Clock size={12} /> {notif.time}</div>
              </NotificationContent>
              <DeleteBtn onClick={(e) => { e.stopPropagation(); handleDelete(notif.id); }}>
                <Trash2 size={16} />
              </DeleteBtn>
            </NotificationCard>
          ))}
        </NotificationsList>

        {filteredNotifications.length === 0 && (
          <div style={{ textAlign: 'center', padding: 60, color: '#A1A1AA' }}>
            <Bell size={48} opacity={0.3} />
            <p style={{ marginTop: 16 }}>Aucune notification pour le moment</p>
          </div>
        )}
      </MainContent>
    </Container>
  );
}

export default EtudiantNotifications;