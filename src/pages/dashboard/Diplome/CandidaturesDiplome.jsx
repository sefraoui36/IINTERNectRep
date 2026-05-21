// src/pages/dashboard/diplome/CandidaturesDiplome.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { Briefcase, Calendar, MapPin, Clock, CheckCircle, XCircle, AlertCircle, Eye, FileText, RefreshCw } from 'lucide-react';
import SidebarDiplome from '../../../components/Layout/SidebarDiplome';
import { ThemeToggle } from "../../../components/UI/ThemeToggle";
import { useAuth } from "../../../context/AuthContext";
import API from "../../../services/api";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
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
  border-radius: 40px;
  padding: 8px 20px;
  width: 280px;
  
  input {
    background: none;
    border: none;
    flex: 1;
    color: ${p => p.theme.text.primary};
    font-size: 14px;
    outline: none;
  }
`;

const RefreshButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  padding: 8px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    animation: ${p => p.$spinning ? spin : 'none'} 0.5s linear infinite;
  }
`;

const CandidaturesTable = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 1.5fr 1fr 1fr 0.8fr;
  padding: 16px 20px;
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'};
  border-bottom: 1px solid ${p => p.theme.border};
  font-size: 12px;
  font-weight: 600;
  color: ${p => p.theme.text.secondary};
  text-transform: uppercase;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1.5fr 1fr 1fr 0.8fr;
  padding: 16px 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  align-items: center;
  
  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'};
  }
`;

const JobTitle = styled.div`
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;
`;

const CompanyName = styled.div`
  font-size: 12px;
  color: ${p => p.theme.text.secondary};
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
  color: ${p => p.$color || '#9B59E6'};
  width: fit-content;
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

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
  svg {
    animation: ${spin} 1s linear infinite;
  }
`;

function CandidaturesDiplome() {
  const { user: authUser } = useAuth();
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const user = {
    name: authUser?.first_name + ' ' + authUser?.last_name || authUser?.username || 'Diplômé',
    role: 'Diplômé',
    avatar: (authUser?.first_name?.charAt(0) || 'D') + (authUser?.last_name?.charAt(0) || 'P')
  };

  useEffect(() => {
    fetchCandidatures();
  }, []);

  const fetchCandidatures = async () => {
    setRefreshing(true);
    try {
      const response = await API.get('/users/diplome/candidatures/');
      console.log('📊 Candidatures API:', response.data);
      setCandidatures(response.data);
    } catch (error) {
      console.error('Erreur chargement candidatures:', error);
      setCandidatures([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const getStatusConfig = (statut) => {
    const configs = {
      en_attente: { label: 'En attente', bg: 'rgba(251,183,36,0.1)', color: '#FBB724' },
      en_revue: { label: 'En revue', bg: 'rgba(155,89,230,0.1)', color: '#9B59E6' },
      entretien: { label: 'Entretien', bg: 'rgba(52,152,219,0.1)', color: '#3498DB' },
      acceptee: { label: 'Acceptée', bg: 'rgba(52,211,153,0.1)', color: '#34D399' },
      refusee: { label: 'Refusée', bg: 'rgba(239,68,68,0.1)', color: '#EF4444' },
    };
    return configs[statut] || configs.en_attente;
  };

  const filteredCandidatures = candidatures.filter(c =>
    c.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.entreprise?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Container>
        <SidebarDiplome user={user} />
        <MainContent>
          <LoadingSpinner>
            <RefreshCw size={40} />
          </LoadingSpinner>
        </MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarDiplome user={user} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Mes candidatures</h1>
            <p>Suivez l'état de vos candidatures</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <input 
                type="text" 
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <RefreshButton onClick={fetchCandidatures} $spinning={refreshing}>
              <RefreshCw size={18} />
            </RefreshButton>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <CandidaturesTable>
          <TableHeader>
            <span>Offre</span>
            <span>Entreprise</span>
            <span>Date</span>
            <span>Statut</span>
            <span>Actions</span>
          </TableHeader>
          
          {filteredCandidatures.length > 0 ? (
            filteredCandidatures.map((cand) => {
              const statusConfig = getStatusConfig(cand.statut);
              return (
                <TableRow key={cand.id}>
                  <div>
                    <JobTitle>{cand.titre}</JobTitle>
                  </div>
                  <CompanyName>{cand.entreprise}</CompanyName>
                  <div style={{ fontSize: 13, color: '#A1A1AA' }}>
                    {new Date(cand.date).toLocaleDateString('fr-FR')}
                  </div>
                  <StatusBadge $bg={statusConfig.bg} $color={statusConfig.color}>
                    {statusConfig.label}
                  </StatusBadge>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9B59E6' }}>
                    <Eye size={18} />
                  </button>
                </TableRow>
              );
            })
          ) : (
            <EmptyState>
              <FileText size={48} />
              <p>Aucune candidature trouvée</p>
            </EmptyState>
          )}
        </CandidaturesTable>
      </MainContent>
    </Container>
  );
}

export default CandidaturesDiplome;