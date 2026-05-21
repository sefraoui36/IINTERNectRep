// src/pages/dashboard/admin/AdminStats.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  TrendingUp, TrendingDown, Users, Briefcase, Calendar, Eye,
  Download, Calendar as CalendarIcon, Filter, BarChart3, PieChart,
  Activity, UserCheck, UserX, Clock, DollarSign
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

const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  
  .header {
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
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: ${p => p.$trend === 'up' ? '#34D399' : '#EF4444'};
    }
  }
  
  .value {
    font-size: 32px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 4px;
  }
  
  .label {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }
`;

const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 32px;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ChartCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  
  .title {
    font-size: 16px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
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

const Legend = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 20px;
  
  .item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    
    .color {
      width: 12px;
      height: 12px;
      border-radius: 3px;
    }
  }
`;

const TopList = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
`;

const ListItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  
  &:last-child { border-bottom: none; }
  
  .rank {
    font-size: 18px;
    font-weight: 700;
    color: ${p => p.theme.text.secondary};
    width: 40px;
  }
  
  .name {
    flex: 1;
    font-weight: 500;
    color: ${p => p.theme.text.primary};
  }
  
  .value {
    font-weight: 600;
    color: #9B59E6;
  }
`;

function AdminStats() {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(false);
  
  // Données mock statiques
  const statsData = {
    totalUsers: 24582,
    totalOffres: 1240,
    totalEvents: 48,
    tauxCroissance: 12.5
  };
  
  const monthlyData = [
    { month: 'Jan', users: 120, offres: 45, candidatures: 89 },
    { month: 'Fév', users: 145, offres: 52, candidatures: 112 },
    { month: 'Mar', users: 178, offres: 68, candidatures: 145 },
    { month: 'Avr', users: 210, offres: 82, candidatures: 178 },
    { month: 'Mai', users: 245, offres: 95, candidatures: 210 },
    { month: 'Juin', users: 290, offres: 110, candidatures: 256 }
  ];
  
  const topCompanies = [
    { name: 'OCP Group', value: 245 },
    { name: 'TechNova', value: 189 },
    { name: 'Université Hassan II', value: 156 },
    { name: 'Maroc Telecom', value: 134 },
    { name: 'Attijariwafa Bank', value: 112 }
  ];

  const adminUser = { name: authUser?.username || 'Admin System' };
  const maxUsers = Math.max(...monthlyData.map(d => d.users));
  const maxOffres = Math.max(...monthlyData.map(d => d.offres));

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
            <h1>Statistiques globales</h1>
            <p>Analyse détaillée de la plateforme</p>
          </PageTitle>
          <TopBarActions>
            <Button variant="outline"><Download size={16} /> Exporter PDF</Button>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <StatsGrid>
          <StatCard $bg="rgba(155,89,230,0.1)" $color="#9B59E6" $trend="up">
            <div className="header">
              <div className="icon"><Users size={24} /></div>
              <div className="trend"><TrendingUp size={14} /> +12.5%</div>
            </div>
            <div className="value">{statsData.totalUsers.toLocaleString()}</div>
            <div className="label">Utilisateurs totaux</div>
          </StatCard>
          
          <StatCard $bg="rgba(52,211,153,0.1)" $color="#34D399" $trend="up">
            <div className="header">
              <div className="icon"><Briefcase size={24} /></div>
              <div className="trend"><TrendingUp size={14} /> +8.2%</div>
            </div>
            <div className="value">{statsData.totalOffres}</div>
            <div className="label">Offres publiées</div>
          </StatCard>
          
          <StatCard $bg="rgba(89,168,230,0.1)" $color="#59A8E6" $trend="up">
            <div className="header">
              <div className="icon"><Calendar size={24} /></div>
              <div className="trend"><TrendingUp size={14} /> +15.3%</div>
            </div>
            <div className="value">{statsData.totalEvents}</div>
            <div className="label">Événements</div>
          </StatCard>
          
          <StatCard $bg="rgba(239,68,68,0.1)" $color="#EF4444" $trend="down">
            <div className="header">
              <div className="icon"><Clock size={24} /></div>
              <div className="trend"><TrendingDown size={14} /> -2.1%</div>
            </div>
            <div className="value">12%</div>
            <div className="label">Taux d'abandon</div>
          </StatCard>
        </StatsGrid>

        <ChartGrid>
          <ChartCard>
            <div className="title"><BarChart3 size={18} /> Évolution des inscriptions</div>
            <BarChart>
              {monthlyData.map((data, idx) => {
                const height = (data.users / maxUsers) * 100;
                return (
                  <div key={idx} style={{ flex: 1, textAlign: 'center' }}>
                    <Bar $height={height}>
                      <div className="tooltip">{data.users}</div>
                    </Bar>
                    <BarLabel>{data.month}</BarLabel>
                  </div>
                );
              })}
            </BarChart>
          </ChartCard>

          <ChartCard>
            <div className="title"><BarChart3 size={18} /> Offres vs Candidatures</div>
            <div style={{ display: 'flex', gap: 20, height: 200, alignItems: 'flex-end' }}>
              {monthlyData.map((data, idx) => (
                <div key={idx} style={{ flex: 1, display: 'flex', gap: 4, alignItems: 'flex-end' }}>
                  <div style={{ flex: 1, background: '#9B59E6', borderRadius: '8px 8px 0 0', height: `${(data.offres / maxOffres) * 100}%`, position: 'relative' }}>
                    <div className="tooltip" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', background: '#9B59E6', color: 'white', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', whiteSpace: 'nowrap' }}>{data.offres}</div>
                  </div>
                  <div style={{ flex: 1, background: '#FFC107', borderRadius: '8px 8px 0 0', height: `${(data.candidatures / maxOffres) * 100}%`, position: 'relative' }}>
                    <div className="tooltip" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', background: '#FFC107', color: '#0A0A0F', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', whiteSpace: 'nowrap' }}>{data.candidatures}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: 16 }}>
              <span style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 10, height: 10, background: '#9B59E6', borderRadius: 2 }} /> Offres</span>
              <span style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 10, height: 10, background: '#FFC107', borderRadius: 2 }} /> Candidatures</span>
            </div>
          </ChartCard>
        </ChartGrid>

        <ChartGrid>
          <ChartCard>
            <div className="title"><PieChart size={18} /> Répartition des utilisateurs</div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
              <svg width="200" height="200" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="80" fill="none" stroke="#9B59E6" strokeWidth="40" strokeDasharray="502" strokeDashoffset="0" />
                <circle cx="100" cy="100" r="80" fill="none" stroke="#59A8E6" strokeWidth="40" strokeDasharray="502" strokeDashoffset="100" />
                <circle cx="100" cy="100" r="80" fill="none" stroke="#FFC107" strokeWidth="40" strokeDasharray="502" strokeDashoffset="200" />
                <circle cx="100" cy="100" r="80" fill="none" stroke="#34D399" strokeWidth="40" strokeDasharray="502" strokeDashoffset="350" />
                <text x="100" y="95" textAnchor="middle" fill="#E4E1E9" fontSize="28" fontWeight="bold">24K</text>
                <text x="100" y="115" textAnchor="middle" fill="#A1A1AA" fontSize="10">utilisateurs</text>
              </svg>
            </div>
            <Legend>
              <div className="item"><div className="color" style={{ background: '#9B59E6' }} /> Étudiants (58%)</div>
              <div className="item"><div className="color" style={{ background: '#59A8E6' }} /> Entreprises (22%)</div>
              <div className="item"><div className="color" style={{ background: '#FFC107' }} /> Universités (12%)</div>
              <div className="item"><div className="color" style={{ background: '#34D399' }} /> Associations (8%)</div>
            </Legend>
          </ChartCard>

          <ChartCard>
            <div className="title"><Activity size={18} /> Top entreprises recruteuses</div>
            <TopList>
              {topCompanies.map((company, idx) => (
                <ListItem key={idx}>
                  <div className="rank">#{idx + 1}</div>
                  <div className="name">{company.name}</div>
                  <div className="value">{company.value} offres</div>
                </ListItem>
              ))}
            </TopList>
          </ChartCard>
        </ChartGrid>
      </MainContent>
    </Container>
  );
}

export default AdminStats;