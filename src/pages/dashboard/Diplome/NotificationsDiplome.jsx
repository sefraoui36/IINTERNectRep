// src/pages/diplome/NotificationsDiplome.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { Bell, CheckCircle, Calendar, Briefcase, MessageCircle, Trash2 } from 'lucide-react';
import SidebarDiplome from '../../../components/Layout/SidebarDiplome';

import { ThemeToggle } from "../../../components/UI/ThemeToggle";
import { useAuth } from "../../../context/AuthContext";
import API from "../../../services/api";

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
  padding: 28px 36px 48px;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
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

const NotificationsList = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
`;

const NotificationItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  
  &:last-child { border-bottom: none; }
  
  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'};
  }
`;

const NotificationIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color || '#9B59E6'};
`;

const NotificationContent = styled.div`
  flex: 1;
  
  .title {
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
  }
  
  .message {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 4px;
  }
  
  .time {
    font-size: 11px;
    color: ${p => p.theme.text.disabled};
  }
`;

const DeleteButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  padding: 8px;
  border-radius: 8px;
  
  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'};
    color: #EF4444;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px;
  color: ${p => p.theme.text.secondary};
  
  svg {
    opacity: 0.3;
    margin-bottom: 16px;
  }
`;

function NotificationsDiplome() {
  const { user: authUser } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = {
    name: authUser?.first_name + ' ' + authUser?.last_name || 'Diplômé',
    role: 'Diplômé',
    avatar: authUser?.avatar || 'DP'
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      // TODO: Appel API réel
      // const response = await API.get('/notifications/');
      // setNotifications(response.data);
      
      setTimeout(() => {
        setNotifications([
          { id: 1, title: 'Nouvelle offre', message: 'Une nouvelle offre correspond à votre profil', time: 'Il y a 2h', type: 'offer', read: false },
          { id: 2, title: 'Entretien programmé', message: 'Votre entretien avec TechCorp est confirmé', time: 'Il y a 1 jour', type: 'interview', read: true },
          { id: 3, title: 'Candidature acceptée', message: 'Félicitations ! Votre candidature a été retenue', time: 'Il y a 2 jours', type: 'accepted', read: true },
        ]);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Erreur:', error);
      setLoading(false);
    }
  };

  const getIcon = (type) => {
    switch(type) {
      case 'offer': return <Briefcase size={22} />;
      case 'interview': return <Calendar size={22} />;
      case 'accepted': return <CheckCircle size={22} />;
      default: return <Bell size={22} />;
    }
  };

  const getColor = (type) => {
    switch(type) {
      case 'offer': return '#9B59E6';
      case 'interview': return '#FBB724';
      case 'accepted': return '#34D399';
      default: return '#9B59E6';
    }
  };

  if (loading) {
    return (
      <Container>
        <SidebarDiplome user={user} />
        <MainContent>Chargement...</MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarDiplome user={user} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Notifications</h1>
            <p>Restez informé des dernières actualités</p>
          </PageTitle>
          <ThemeToggle />
        </TopBar>

        <NotificationsList>
          {notifications.length > 0 ? (
            notifications.map((notif) => (
              <NotificationItem key={notif.id}>
                <NotificationIcon $bg={`${getColor(notif.type)}15`} $color={getColor(notif.type)}>
                  {getIcon(notif.type)}
                </NotificationIcon>
                <NotificationContent>
                  <div className="title">{notif.title}</div>
                  <div className="message">{notif.message}</div>
                  <div className="time">{notif.time}</div>
                </NotificationContent>
                <DeleteButton>
                  <Trash2 size={16} />
                </DeleteButton>
              </NotificationItem>
            ))
          ) : (
            <EmptyState>
              <Bell size={48} />
              <p>Aucune notification</p>
            </EmptyState>
          )}
        </NotificationsList>
      </MainContent>
    </Container>
  );
}

export default NotificationsDiplome;