// src/pages/dashboard/entreprise/EntrepriseNotifications.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { Bell, CheckCircle, XCircle, AlertCircle, Info, Calendar, Users, Briefcase, Trash2, CheckCheck } from 'lucide-react';
import { SidebarEntreprise } from '../../../components/Layout/SidebarEntreprise';
import Button from '../../../components/UI/Button';
import { useAuth } from '../../../context/AuthContext';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';
import API from '../../../services/api';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.background};
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 32px;
`;

const Title = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  color: ${p => p.theme.text.secondary};
  margin-bottom: 24px;
`;

const NotifHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  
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
  background: ${p => p.$read ? 'transparent' : 'rgba(155,89,230,0.05)'};
  
  &:hover { background: ${p => p.theme.surfaceHover}; }
  &:last-child { border-bottom: none; }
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
`;

const NotificationContent = styled.div`
  flex: 1;
  .title { font-weight: 600; color: ${p => p.theme.text.primary}; margin-bottom: 4px; }
  .message { font-size: 13px; color: ${p => p.theme.text.secondary}; margin-bottom: 8px; }
  .time { font-size: 11px; color: ${p => p.theme.text.secondary}; opacity: 0.7; }
`;

const UnreadDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #FFC107;
  animation: pulse 2s infinite;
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
    
    &:hover { color: #9B59E6; }
  }
`;

function EntrepriseNotifications() {
  const { user: authUser } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);

  const entrepriseUser = { name: authUser?.nom_entreprise || authUser?.username || 'Entreprise' };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await API.get('/entreprise/notifications/');
      setNotifications(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setNotifications([
        { id: 1, title: 'Nouveau talent correspondant', message: 'Ahmed Benani correspond à votre offre Développeur', time: 'Il y a 10 min', read: false, type: 'talent' },
        { id: 2, title: 'Candidature reçue', message: 'Nouvelle candidature pour le poste de Data Scientist', time: 'Il y a 1h', read: false, type: 'candidature' },
        { id: 3, title: 'Offre expirée', message: 'Votre offre "Développeur Senior" expire dans 3 jours', time: 'Il y a 2h', read: true, type: 'offre' },
        { id: 4, title: 'Profil consulté', message: 'Votre profil a été consulté par 15 candidats cette semaine', time: 'Hier', read: true, type: 'profile' },
      ]);
    } finally {
      setLoading(false);
    }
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

  const getIconConfig = (type) => {
    const configs = {
      talent: { icon: <Users size={20} />, bg: 'rgba(52,211,153,0.1)', color: '#34D399' },
      candidature: { icon: <Briefcase size={20} />, bg: 'rgba(155,89,230,0.1)', color: '#9B59E6' },
      offre: { icon: <Calendar size={20} />, bg: 'rgba(255,193,7,0.1)', color: '#FFC107' },
      profile: { icon: <Users size={20} />, bg: 'rgba(89,168,230,0.1)', color: '#59A8E6' },
    };
    return configs[type] || { icon: <Bell size={20} />, bg: 'rgba(155,89,230,0.1)', color: '#9B59E6' };
  };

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
      <SidebarEntreprise user={entrepriseUser} />
      <MainContent>
        <Title>Notifications</Title>
        <Subtitle>Centre de notifications de votre entreprise</Subtitle>

        <NotifHeader>
          <div className="tabs">
            <Tab $active={activeTab === 'all'} onClick={() => setActiveTab('all')}>Toutes ({notifications.length})</Tab>
            <Tab $active={activeTab === 'unread'} onClick={() => setActiveTab('unread')}>Non lues ({unreadCount})</Tab>
            <Tab $active={activeTab === 'read'} onClick={() => setActiveTab('read')}>Lues</Tab>
          </div>
          <Button variant="outline" onClick={markAllAsRead}><CheckCheck size={16} /> Tout marquer comme lu</Button>
        </NotifHeader>

        <NotificationsList>
          {filteredNotifications.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#A1A1AA' }}>
              <Bell size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
              <p>Aucune notification</p>
            </div>
          ) : (
            filteredNotifications.map((notif) => {
              const iconConfig = getIconConfig(notif.type);
              return (
                <NotificationItem key={notif.id} $read={notif.read}>
                  <NotificationIcon $bg={iconConfig.bg} $color={iconConfig.color}>
                    {iconConfig.icon}
                  </NotificationIcon>
                  <NotificationContent>
                    <div className="title">
                      {notif.title}
                      {!notif.read && <UnreadDot style={{ display: 'inline-block', marginLeft: 8 }} />}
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
      </MainContent>
    </Container>
  );
}

export default EntrepriseNotifications;  // ← ASSURE-TOI QUE CETTE LIGNE EXISTE