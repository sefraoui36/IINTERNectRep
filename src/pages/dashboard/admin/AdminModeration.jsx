// src/pages/dashboard/admin/AdminModeration.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
// En haut du fichier, assure-toi que l'import contient Users
import { 
  Flag, CheckCircle, XCircle, AlertTriangle, FileText, 
  Building2, User, MessageSquare, Eye, Shield, Bell, Search, Users
} from 'lucide-react';
import { SidebarAdmin } from '../../../components/Layout/SidebarAdmin';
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

const TopBarActions = styled.div`  // ← AJOUTÉ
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
  width: 280px;
  
  input {
    background: transparent;
    border: none;
    outline: none;
    color: ${p => p.theme.text.primary};
    width: 100%;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .value {
    font-size: 28px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
  }
  .label {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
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

const TwoColumnGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 32px;
`;

const ReportSection = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  
  h2 {
    font-size: 16px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
  }
`;

const ReportItem = styled.div`
  padding: 16px 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  transition: all 0.2s;
  
  &:hover {
    background: ${p => p.theme.surfaceHover};
  }
  
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }
  
  .type {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 20px;
    background: ${p => p.$typeBg || 'rgba(239,68,68,0.1)'};
    color: ${p => p.$typeColor || '#EF4444'};
  }
  
  .time {
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
  }
  
  .title {
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }
  
  .content {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 12px;
    line-height: 1.5;
  }
  
  .actions {
    display: flex;
    gap: 12px;
    
    button {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 8px;
      border: none;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      
      &.approve {
        background: rgba(52,211,153,0.1);
        color: #34D399;
        &:hover { background: #34D399; color: white; }
      }
      
      &.reject {
        background: rgba(239,68,68,0.1);
        color: #EF4444;
        &:hover { background: #EF4444; color: white; }
      }
    }
  }
`;

function AdminModeration() {
  const { user: authUser } = useAuth();
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({ pending: 0, resolved: 0, flagged: 0, moderators: 0 });
  const [loading, setLoading] = useState(true);

  const adminUser = { name: authUser?.username || 'Admin System' };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, reportsRes] = await Promise.all([
        API.get('/admin/moderation/stats/'),
        API.get('/admin/moderation/reports/')
      ]);
      setStats(statsRes.data);
      setReports(reportsRes.data);
    } catch (error) {
      console.error('Erreur:', error);
      setStats({ pending: 24, resolved: 156, flagged: 8, moderators: 12 });
      setReports([
        { id: 1, type: 'offre', title: 'Stage Développeur Junior', content: 'Publication suspecte...', reportedBy: 'yasmine_dev', time: 'Il y a 2 min', severity: 'high' },
        { id: 2, type: 'commentaire', title: 'Commentaire inapproprié', content: 'Commentaire signalé...', reportedBy: 'karim_tech', time: 'Il y a 15 min', severity: 'medium' },
        { id: 3, type: 'utilisateur', title: 'Profil suspect', content: 'Compte potentiellement frauduleux...', reportedBy: 'admin_bot', time: 'Il y a 1h', severity: 'high' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getTypeConfig = (type) => {
    const configs = {
      offre: { label: 'Offre signalée', bg: 'rgba(255,193,7,0.1)', color: '#FFC107', icon: <FileText size={14} /> },
      commentaire: { label: 'Commentaire signalé', bg: 'rgba(155,89,230,0.1)', color: '#9B59E6', icon: <MessageSquare size={14} /> },
      utilisateur: { label: 'Utilisateur signalé', bg: 'rgba(239,68,68,0.1)', color: '#EF4444', icon: <User size={14} /> },
    };
    return configs[type] || configs.offre;
  };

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
            <h1>Modération</h1>
            <p>Gérez les signalements et le contenu inapproprié</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={16} />
              <input type="text" placeholder="Rechercher un signalement..." />
            </SearchBar>
            <Button variant="outline"><Shield size={16} /> Guidelines</Button>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <StatsGrid>
          <StatCard $bg="rgba(239,68,68,0.1)" $color="#EF4444">
            <div>
              <div className="value">{stats.pending}</div>
              <div className="label">Signalements en attente</div>
            </div>
            <div className="icon"><Flag size={24} /></div>
          </StatCard>
          
          <StatCard $bg="rgba(52,211,153,0.1)" $color="#34D399">
            <div>
              <div className="value">{stats.resolved}</div>
              <div className="label">Résolus aujourd'hui</div>
            </div>
            <div className="icon"><CheckCircle size={24} /></div>
          </StatCard>
          
          <StatCard $bg="rgba(255,193,7,0.1)" $color="#FFC107">
            <div>
              <div className="value">{stats.flagged}</div>
              <div className="label">Contenu flaggé</div>
            </div>
            <div className="icon"><AlertTriangle size={24} /></div>
          </StatCard>
          
          <StatCard $bg="rgba(155,89,230,0.1)" $color="#9B59E6">
            <div>
              <div className="value">{stats.moderators}</div>
              <div className="label">Modérateurs actifs</div>
            </div>
            <div className="icon"><Users size={24} /></div>
          </StatCard>
        </StatsGrid>

        <TwoColumnGrid>
          <ReportSection>
            <SectionHeader>
              <h2>Signalements en attente</h2>
              <Button variant="text">Voir tout</Button>
            </SectionHeader>
            {reports.map((report) => {
              const typeConfig = getTypeConfig(report.type);
              return (
                <ReportItem key={report.id} $typeBg={typeConfig.bg} $typeColor={typeConfig.color}>
                  <div className="header">
                    <div className="type">
                      {typeConfig.icon} {typeConfig.label}
                    </div>
                    <div className="time">{report.time}</div>
                  </div>
                  <div className="title">{report.title}</div>
                  <div className="content">{report.content}</div>
                  <div className="actions">
                    <button className="approve"><CheckCircle size={14} /> Approuver</button>
                    <button className="reject"><XCircle size={14} /> Rejeter</button>
                    <button><Eye size={14} /> Détails</button>
                  </div>
                </ReportItem>
              );
            })}
          </ReportSection>

          <ReportSection>
            <SectionHeader>
              <h2>Rapports récents</h2>
              <Button variant="text">Exporter</Button>
            </SectionHeader>
            <div style={{ padding: '40px', textAlign: 'center', color: '#A1A1AA' }}>
              <Flag size={32} style={{ marginBottom: 12, opacity: 0.5 }} />
              <p>Aucun nouveau rapport</p>
            </div>
          </ReportSection>
        </TwoColumnGrid>
      </MainContent>
    </Container>
  );
}

export default AdminModeration;