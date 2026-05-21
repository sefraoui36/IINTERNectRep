// src/pages/dashboard/association/AssociationNotifications.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Bell, CheckCircle, XCircle, AlertCircle, Info, 
  Calendar, Users, Briefcase, Trash2, CheckCheck, Filter
} from 'lucide-react';
import { SidebarAssociation } from '../../../components/Layout/SidebarAssociation';
import Button from '../../../components/UI/Button';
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

const Section = styled.section`
  padding: 32px;
  max-width: 900px;
  margin: 0 auto;
`;

const HeaderSection = styled.div`
  margin-bottom: 32px;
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

const NotifHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  .tabs {
    display: flex;
    gap: 8px;
  }
`;

const Tab = styled.button`
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 13px;
  font-weight: 600;
  background: ${p => p.$active ? '#FFC107' : 'transparent'};
  color: ${p => p.$active ? '#0A0A0F' : p.theme.text.secondary};
  border: 1px solid ${p => p.$active ? '#FFC107' : p.theme.border};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    border-color: #FFC107;
    color: #FFC107;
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
      color: #9B59E6;
    }
  }
`;

function AssociationNotifications() {
  const { user: authUser } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);

  const associationUser = { name: authUser?.nom_etablissement || authUser?.username || 'Association' };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await API.get('/association/notifications/');
      setNotifications(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setNotifications([
        { id: 1, title: 'Nouvel événement créé', message: 'Le forum "Carrières Tech" a été programmé pour le 15 juin', time: 'Il y a 10 min', read: false, type: 'event', icon: 'Calendar' },
        { id: 2, title: 'Nouvelle inscription', message: 'Ahmed Benani s\'est inscrit à "Atelier Soft Skills"', time: 'Il y a 25 min', read: false, type: 'user', icon: 'Users' },
        { id: 3, title: 'Candidature reçue', message: 'Sara Mansouri a postulé pour le poste de bénévole', time: 'Il y a 1h', read: true, type: 'candidature', icon: 'Briefcase' },
        { id: 4, title: 'Rappel événement', message: 'Le webinaire "IA pour tous" commence dans 2 jours', time: 'Il y a 3h', read: true, type: 'event', icon: 'AlertCircle' },
        { id: 5, title: 'Nouveau membre', message: 'Karim Tazi a rejoint votre association', time: 'Hier', read: true, type: 'user', icon: 'Users' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getIconConfig = (type) => {
    const configs = {
      Calendar: { icon: <Calendar size={20} />, bg: 'rgba(52,211,153,0.1)', color: '#34D399' },
      Users: { icon: <Users size={20} />, bg: 'rgba(89,168,230,0.1)', color: '#59A8E6' },
      Briefcase: { icon: <Briefcase size={20} />, bg: 'rgba(155,89,230,0.1)', color: '#9B59E6' },
      AlertCircle: { icon: <AlertCircle size={20} />, bg: 'rgba(255,193,7,0.1)', color: '#FFC107' },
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
    if (activeTab === 'unread') return !notif.read;
    if (activeTab === 'read') return notif.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  if (loading) {
    return (
      <Container>
        <SidebarAssociation user={associationUser} />
        <MainContent><div style={{ padding: 32 }}>Chargement...</div></MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarAssociation user={associationUser} />
      <MainContent>
        <TopAppBar>
          <div style={{ width: 400 }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ThemeToggle />
          </div>
        </TopAppBar>

        <Section>
          <HeaderSection>
            <Title>Notifications</Title>
            <Subtitle>Centre de notifications de votre association</Subtitle>
          </HeaderSection>

          <NotifHeader>
            <div className="tabs">
              <Tab $active={activeTab === 'all'} onClick={() => setActiveTab('all')}>
                Toutes ({notifications.length})
              </Tab>
              <Tab $active={activeTab === 'unread'} onClick={() => setActiveTab('unread')}>
                Non lues ({unreadCount})
              </Tab>
              <Tab $active={activeTab === 'read'} onClick={() => setActiveTab('read')}>
                Lues
              </Tab>
            </div>
            <Button variant="outline" onClick={markAllAsRead}>
              <CheckCheck size={16} /> Tout marquer comme lu
            </Button>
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
        </Section>
      </MainContent>
    </Container>
  );
}

export default AssociationNotifications;