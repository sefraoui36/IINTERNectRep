// src/pages/dashboard/admin/AdminNotifications.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Bell, CheckCircle, XCircle, AlertCircle, Info, 
  Mail, MessageSquare, UserPlus, Briefcase, Calendar,
  Trash2, CheckCheck, Filter, Search
} from 'lucide-react';
import { SidebarAdmin } from '../../../components/Layout/SidebarAdmin';
import { Button } from '../../../components/UI/Button';
import { useAuth } from '../../../context/AuthContext';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';
import API from '../../../services/api';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
`;

const Container = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.background};
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 28px 36px 48px;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 16px;
  animation: ${fadeUp} 0.4s ease both;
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
  
  input {
    background: transparent;
    border: none;
    outline: none;
    color: ${p => p.theme.text.primary};
    width: 100%;
  }
`;

const NotifHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  .tabs {
    display: flex;
    gap: 8px;
  }
  
  .actions {
    display: flex;
    gap: 12px;
  }
`;

const Tab = styled.button`
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 13px;
  font-weight: 600;
  background: ${p => p.$active ? '#FFC107' : 'transparent'};
  color: ${p => p.$active ? '#0A0A0F' : p => p.theme.text.secondary};
  border: 1px solid ${p => p.$active ? '#FFC107' : p => p.theme.border};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${p => p.$active ? '#FFC107' : p => p.theme.surfaceHover};
  }
`;

const NotificationsList = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
`;

const NotificationItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  transition: all 0.2s;
  background: ${p => p.$read ? 'transparent' : 'rgba(155,89,230,0.05)'};
  
  &:hover {
    background: ${p => p.theme.surfaceHover};
  }
  
  &:last-child {
    border-bottom: none;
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
  
  .title {
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  
  .message {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 8px;
    line-height: 1.5;
  }
  
  .time {
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
    opacity: 0.7;
  }
`;

const UnreadDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #FFC107;
  animation: ${pulse} 2s infinite;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
  
  button {
    padding: 6px;
    border-radius: 8px;
    border: none;
    background: transparent;
    cursor: pointer;
    color: ${p => p.theme.text.secondary};
    transition: all 0.2s;
    
    &:hover {
      background: ${p => p.theme.surfaceHover};
      color: ${p => p.theme.text.primary};
    }
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
  
  .page-btn {
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid ${p => p.theme.border};
    background: transparent;
    color: ${p => p.theme.text.secondary};
    cursor: pointer;
    
    &.active {
      background: #FFC107;
      border-color: #FFC107;
      color: #0A0A0F;
    }
  }
`;

function AdminNotifications() {
  const { user: authUser } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const adminUser = { name: authUser?.username || 'Admin System' };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await API.get('/admin/notifications/');
      setNotifications(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setNotifications([
        { id: 1, title: 'Nouvel utilisateur inscrit', message: 'Ahmed Benani s\'est inscrit en tant qu\'étudiant', time: 'Il y a 10 min', read: false, type: 'user', icon: 'UserPlus' },
        { id: 2, title: 'Offre signalée', message: 'L\'offre "Stage Développeur" a été signalée comme inappropriée', time: 'Il y a 25 min', read: false, type: 'alert', icon: 'AlertCircle' },
        { id: 3, title: 'Entreprise vérifiée', message: 'OCP Group a été vérifié par l\'équipe', time: 'Il y a 1h', read: true, type: 'success', icon: 'CheckCircle' },
        { id: 4, title: 'Nouvelle offre publiée', message: 'TechNova a publié une offre "DevOps Engineer"', time: 'Il y a 2h', read: true, type: 'info', icon: 'Briefcase' },
        { id: 5, title: 'Événement à venir', message: 'Forum de l\'Emploi commence dans 3 jours', time: 'Il y a 5h', read: true, type: 'event', icon: 'Calendar' },
        { id: 6, title: 'Mise à jour système', message: 'La version v2.4.8 a été déployée avec succès', time: 'Hier', read: true, type: 'info', icon: 'Info' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getIconConfig = (type) => {
    const configs = {
      UserPlus: { icon: <UserPlus size={20} />, bg: 'rgba(52,211,153,0.1)', color: '#34D399' },
      AlertCircle: { icon: <AlertCircle size={20} />, bg: 'rgba(239,68,68,0.1)', color: '#EF4444' },
      CheckCircle: { icon: <CheckCircle size={20} />, bg: 'rgba(52,211,153,0.1)', color: '#34D399' },
      Briefcase: { icon: <Briefcase size={20} />, bg: 'rgba(155,89,230,0.1)', color: '#9B59E6' },
      Calendar: { icon: <Calendar size={20} />, bg: 'rgba(89,168,230,0.1)', color: '#59A8E6' },
      Info: { icon: <Info size={20} />, bg: 'rgba(255,193,7,0.1)', color: '#FFC107' },
    };
    return configs[type] || { icon: <Bell size={20} />, bg: 'rgba(155,89,230,0.1)', color: '#9B59E6' };
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const filteredNotifications = notifications.filter(notif => {
    const matchesSearch = notif.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          notif.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' ? true : 
                       activeTab === 'unread' ? !notif.read :
                       activeTab === 'read' ? notif.read : true;
    return matchesSearch && matchesTab;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  if (loading) {
    return (
      <Container>
        <SidebarAdmin user={adminUser} />
        <MainContent>Chargement...</MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarAdmin user={adminUser} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Notifications</h1>
            <p>Centre de notifications administrateur</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <NotifHeader>
          <div className="tabs">
            <Tab $active={activeTab === 'all'} onClick={() => setActiveTab('all')}>
              Toutes <span style={{ marginLeft: 4, opacity: 0.7 }}>({notifications.length})</span>
            </Tab>
            <Tab $active={activeTab === 'unread'} onClick={() => setActiveTab('unread')}>
              Non lues <span style={{ marginLeft: 4, opacity: 0.7 }}>({unreadCount})</span>
            </Tab>
            <Tab $active={activeTab === 'read'} onClick={() => setActiveTab('read')}>
              Lues
            </Tab>
          </div>
          <div className="actions">
            <Button variant="outline" onClick={markAllAsRead}>
              <CheckCheck size={16} /> Tout marquer comme lu
            </Button>
          </div>
        </NotifHeader>

        <NotificationsList>
          {filteredNotifications.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#A1A1AA' }}>
              <Bell size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
              <p>Aucune notification</p>
            </div>
          ) : (
            filteredNotifications.map((notif) => {
              const iconConfig = getIconConfig(notif.icon);
              return (
                <NotificationItem key={notif.id} $read={notif.read}>
                  <NotificationIcon $bg={iconConfig.bg} $color={iconConfig.color}>
                    {iconConfig.icon}
                  </NotificationIcon>
                  <NotificationContent>
                    <div className="title">
                      {notif.title}
                      {!notif.read && <UnreadDot />}
                    </div>
                    <div className="message">{notif.message}</div>
                    <div className="time">{notif.time}</div>
                  </NotificationContent>
                  <ActionButtons>
                    {!notif.read && (
                      <button onClick={() => markAsRead(notif.id)} title="Marquer comme lu">
                        <CheckCircle size={16} />
                      </button>
                    )}
                    <button onClick={() => deleteNotification(notif.id)} title="Supprimer" style={{ color: '#EF4444' }}>
                      <Trash2 size={16} />
                    </button>
                  </ActionButtons>
                </NotificationItem>
              );
            })
          )}
        </NotificationsList>

        {filteredNotifications.length > 0 && (
          <Pagination>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
          </Pagination>
        )}
      </MainContent>
    </Container>
  );
}

export default AdminNotifications;