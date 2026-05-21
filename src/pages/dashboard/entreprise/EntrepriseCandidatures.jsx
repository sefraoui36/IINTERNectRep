// src/pages/dashboard/entreprise/EntrepriseCandidatures.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  FileText, Users, Briefcase, CheckCircle, XCircle, Clock,
  Search, Filter, Download, Eye, MoreVertical, TrendingUp,
  UserCheck, Mail, Phone, MapPin, Award, GraduationCap
} from 'lucide-react';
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

const SearchWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 400px;
  
  svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: ${p => p.theme.text.secondary};
  }
  
  input {
    width: 100%;
    height: 40px;
    padding-left: 40px;
    padding-right: 16px;
    background: ${p => p.theme.surface};
    border: 1px solid ${p => p.theme.border};
    border-radius: 12px;
    color: ${p => p.theme.text.primary};
    font-size: 14px;
    
    &:focus {
      outline: none;
      border-color: #FFC107;
      box-shadow: 0 0 0 2px rgba(255, 193, 7, 0.2);
    }
  }
`;

const Section = styled.section`
  padding: 32px;
  max-width: 1400px;
  margin: 0 auto;
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 20px;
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

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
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
    font-size: 32px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
  }
  .label {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
  .trend {
    font-size: 12px;
    color: #34D399;
    display: flex;
    align-items: center;
    gap: 4px;
    margin-top: 8px;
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

const FiltersBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const FilterChip = styled.button`
  padding: 8px 16px;
  border-radius: 30px;
  font-size: 12px;
  font-weight: 600;
  background: ${p => p.$active ? '#FFC107' : p.theme.surface};
  color: ${p => p.$active ? '#0A0A0F' : p.theme.text.secondary};
  border: 1px solid ${p => p.$active ? '#FFC107' : p => p.theme.border};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    border-color: #FFC107;
    color: #FFC107;
  }
`;

const CandidaturesTable = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  text-align: left;
  
  th {
    padding: 16px 20px;
    font-size: 12px;
    font-weight: 600;
    color: ${p => p.theme.text.secondary};
    background: ${p => p.theme.surfaceHover};
    border-bottom: 1px solid ${p => p.theme.border};
  }
  
  td {
    padding: 16px 20px;
    border-bottom: 1px solid ${p => p.theme.border};
    vertical-align: middle;
  }
  
  tr:hover {
    background: ${p => p.theme.surfaceHover};
  }
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  background: ${p => p.$bg || 'rgba(52,211,153,0.1)'};
  color: ${p => p.$color || '#34D399'};
`;

const SelectStatus = styled.select`
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  color: ${p => p.theme.text.primary};
  cursor: pointer;
`;

const MemberAvatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${p => p.$bg || 'linear-gradient(135deg, #9B59E6, #7B3FCA)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 12px;
  color: white;
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
  
  button {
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
    
    &:hover:not(.active) {
      border-color: #9B59E6;
      color: #9B59E6;
    }
  }
`;

function EntrepriseCandidatures() {
  const { user: authUser } = useAuth();
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const entrepriseUser = { name: authUser?.nom_entreprise || authUser?.username || 'Entreprise' };

  useEffect(() => {
    fetchCandidatures();
  }, []);

  const fetchCandidatures = async () => {
    try {
      const response = await API.get('/entreprise/candidatures/');
      setCandidatures(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setCandidatures([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, type, newStatus) => {
    try {
      await API.put(`/entreprise/candidatures/${type}/${id}/`, { statut: newStatus });
      fetchCandidatures();
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la mise à jour');
    }
  };

  const getStatusConfig = (status) => {
    const configs = {
      en_attente: { bg: 'rgba(255,193,7,0.1)', color: '#FFC107', label: 'En attente' },
      en_revue: { bg: 'rgba(155,89,230,0.1)', color: '#9B59E6', label: 'En revue' },
      entretien: { bg: 'rgba(89,168,230,0.1)', color: '#59A8E6', label: 'Entretien' },
      acceptee: { bg: 'rgba(52,211,153,0.1)', color: '#34D399', label: 'Acceptée' },
      refusee: { bg: 'rgba(239,68,68,0.1)', color: '#EF4444', label: 'Refusée' },
    };
    return configs[status] || configs.en_attente;
  };

  const filteredCandidatures = candidatures.filter(c => {
    const matchesSearch = c.candidat_nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.offre_titre?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || c.type === filterType;
    const matchesStatus = filterStatus === 'all' || c.statut === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalPages = Math.ceil(filteredCandidatures.length / itemsPerPage);
  const paginatedCandidatures = filteredCandidatures.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const stats = {
    total: candidatures.length,
    en_attente: candidatures.filter(c => c.statut === 'en_attente').length,
    acceptees: candidatures.filter(c => c.statut === 'acceptee').length,
    taux_selection: Math.round((candidatures.filter(c => c.statut === 'acceptee' || c.statut === 'entretien').length / candidatures.length) * 100) || 0
  };

  if (loading) {
    return (
      <Container>
        <SidebarEntreprise user={entrepriseUser} />
        <MainContent><div style={{ padding: 32 }}>Chargement...</div></MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarEntreprise user={entrepriseUser} />
      <MainContent>
        <TopAppBar>
          <SearchWrapper>
            <Search size={16} />
            <input 
              type="text" 
              placeholder="Rechercher une candidature..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchWrapper>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Button variant="outline"><Download size={16} /> Exporter CSV</Button>
            <ThemeToggle />
          </div>
        </TopAppBar>

        <Section>
          <HeaderSection>
            <div>
              <Title>Candidatures reçues</Title>
              <Subtitle>Gérez les candidatures pour vos offres de stage et d'emploi</Subtitle>
            </div>
          </HeaderSection>

          <StatsGrid>
            <StatCard $bg="rgba(155,89,230,0.1)" $color="#9B59E6">
              <div>
                <div className="value">{stats.total}</div>
                <div className="label">Total candidatures</div>
                <div className="trend"><TrendingUp size={12} /> +23% ce mois</div>
              </div>
              <div className="icon"><FileText size={24} /></div>
            </StatCard>
            
            <StatCard $bg="rgba(255,193,7,0.1)" $color="#FFC107">
              <div>
                <div className="value">{stats.en_attente}</div>
                <div className="label">En attente</div>
                <div className="trend"><Clock size={12} /> À traiter</div>
              </div>
              <div className="icon"><Clock size={24} /></div>
            </StatCard>
            
            <StatCard $bg="rgba(52,211,153,0.1)" $color="#34D399">
              <div>
                <div className="value">{stats.acceptees}</div>
                <div className="label">Acceptées</div>
                <div className="trend"><CheckCircle size={12} /> Validées</div>
              </div>
              <div className="icon"><CheckCircle size={24} /></div>
            </StatCard>
            
            <StatCard $bg="rgba(89,168,230,0.1)" $color="#59A8E6">
              <div>
                <div className="value">{stats.taux_selection}%</div>
                <div className="label">Taux de sélection</div>
                <div className="trend"><TrendingUp size={12} /> +8%</div>
              </div>
              <div className="icon"><Award size={24} /></div>
            </StatCard>
          </StatsGrid>

          <FiltersBar>
            <FilterGroup>
              <FilterChip $active={filterType === 'all'} onClick={() => setFilterType('all')}>Tous</FilterChip>
              <FilterChip $active={filterType === 'stage'} onClick={() => setFilterType('stage')}>Stages</FilterChip>
              <FilterChip $active={filterType === 'emploi'} onClick={() => setFilterType('emploi')}>Emplois</FilterChip>
            </FilterGroup>
            
            <FilterGroup>
              <FilterChip $active={filterStatus === 'all'} onClick={() => setFilterStatus('all')}>Tous statuts</FilterChip>
              <FilterChip $active={filterStatus === 'en_attente'} onClick={() => setFilterStatus('en_attente')}>En attente</FilterChip>
              <FilterChip $active={filterStatus === 'en_revue'} onClick={() => setFilterStatus('en_revue')}>En revue</FilterChip>
              <FilterChip $active={filterStatus === 'entretien'} onClick={() => setFilterStatus('entretien')}>Entretien</FilterChip>
              <FilterChip $active={filterStatus === 'acceptee'} onClick={() => setFilterStatus('acceptee')}>Acceptées</FilterChip>
              <FilterChip $active={filterStatus === 'refusee'} onClick={() => setFilterStatus('refusee')}>Refusées</FilterChip>
            </FilterGroup>
          </FiltersBar>

          <CandidaturesTable>
            <Table>
              <thead>
                <tr>
                  <th>Candidat</th>
                  <th>Contact</th>
                  <th>Offre</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedCandidatures.map((c) => {
                  const statusConfig = getStatusConfig(c.statut);
                  return (
                    <tr key={c.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <MemberAvatar>{c.candidat_nom?.charAt(0)}</MemberAvatar>
                          <div>
                            <div style={{ fontWeight: 600 }}>{c.candidat_nom}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div><Mail size={12} style={{ display: 'inline', marginRight: 6 }} /> {c.candidat_email}</div>
                        <div style={{ fontSize: 12, color: '#A1A1AA', marginTop: 4 }}><Phone size={12} style={{ display: 'inline', marginRight: 6 }} /> {c.candidat_telephone || 'Non renseigné'}</div>
                      </td>
                      <td>{c.offre_titre}</td>
                      <td><StatusBadge $bg={c.type === 'stage' ? 'rgba(155,89,230,0.1)' : 'rgba(52,211,153,0.1)'} $color={c.type === 'stage' ? '#9B59E6' : '#34D399'}>{c.type === 'stage' ? 'Stage' : 'Emploi'}</StatusBadge></td>
                      <td style={{ fontSize: 13 }}>{new Date(c.date_candidature).toLocaleDateString('fr-FR')}</td>
                      <td>
                        <SelectStatus 
                          value={c.statut}
                          onChange={(e) => updateStatus(c.id, c.type, e.target.value)}
                          style={{ background: statusConfig.bg, color: statusConfig.color, borderColor: statusConfig.color }}
                        >
                          <option value="en_attente">En attente</option>
                          <option value="en_revue">En revue</option>
                          <option value="entretien">Entretien</option>
                          <option value="acceptee">Accepter</option>
                          <option value="refusee">Refuser</option>
                        </SelectStatus>
                      </td>
                      <td>
                        <button title="Voir CV" style={{ padding: 6, background: 'transparent', border: 'none', cursor: 'pointer' }}><Eye size={16} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </CandidaturesTable>

          {totalPages > 1 && (
            <Pagination>
              <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage === 1}>«</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} className={currentPage === p ? 'active' : ''} onClick={() => setCurrentPage(p)}>{p}</button>
              ))}
              <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage === totalPages}>»</button>
            </Pagination>
          )}
        </Section>
      </MainContent>
    </Container>
  );
}

export default EntrepriseCandidatures;