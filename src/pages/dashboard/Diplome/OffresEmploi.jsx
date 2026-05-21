// src/pages/dashboard/diplome/OffresEmploi.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import {
  Briefcase, MapPin, Calendar, Search, Filter, ChevronLeft, ChevronRight,
  Eye, Send, Building, Clock, TrendingUp, Users, X, Bookmark,
  DollarSign, FileText, Sparkles, Bell, Heart, User, Settings, LogOut,
  LayoutDashboard, Award, Globe, CheckCircle
} from 'lucide-react';
import SidebarDiplome from '../../../components/Layout/SidebarDiplome';
import { useAuth } from "../../../context/AuthContext";
import API from "../../../services/api";
import { ThemeToggle } from "../../../components/UI/ThemeToggle";

// ─── Animations ───────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.02); }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

// ─── Layout ───────────────────────────────────────────────────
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
  }
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 28px 36px 48px;
  position: relative;
  z-index: 1;
  min-height: 100vh;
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
  border-radius: 40px;
  padding: 8px 20px;
  width: 320px;
  transition: all 0.2s;

  &:focus-within {
    border-color: ${p => p.theme.purple.primary};
    box-shadow: 0 0 0 3px ${p => p.theme.purple.glow};
  }

  input {
    background: none;
    border: none;
    flex: 1;
    color: ${p => p.theme.text.primary};
    font-size: 14px;
    outline: none;

    &::placeholder {
      color: ${p => p.theme.text.disabled};
    }
  }

  svg {
    color: ${p => p.theme.text.secondary};
  }
`;

const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  padding: 8px;
  border-radius: 10px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &:hover {
    background: ${p => p.theme.purple.light};
    color: ${p => p.theme.purple.secondary};
  }
`;

const NotificationBadge = styled.span`
  position: absolute;
  top: 4px;
  right: 4px;
  width: 8px;
  height: 8px;
  background: ${p => p.theme.yellow.primary};
  border-radius: 50%;
  border: 2px solid ${p => p.theme.background};
`;

// ─── Header Section ──────────────────────────────────────────
const HeaderSection = styled.div`
  margin-bottom: 32px;
  animation: ${fadeUp} 0.4s 0.05s ease both;
`;

const HeaderTitle = styled.h1`
  font-size: 36px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 12px;
`;

const HeaderSubtitle = styled.p`
  font-size: 16px;
  color: ${p => p.theme.text.secondary};
  max-width: 600px;
`;

// ─── Filters Section ─────────────────────────────────────────
const FiltersCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.4s 0.1s ease both;
`;

const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const FilterField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FilterLabel = styled.label`
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: ${p => p.theme.text.secondary};
  margin-left: 4px;
`;

const FilterSelect = styled.select`
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 10px;
  padding: 10px 14px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: ${p => p.theme.purple.primary};
  }

  option {
    background: ${p => p.theme.surface};
  }
`;

// ─── Jobs Grid ───────────────────────────────────────────────
const JobsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 48px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const JobCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-4px);
    border-color: ${p => p.theme.purple.primary}40;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
  }
`;

const JobHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
`;

const CompanyInfo = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;

const CompanyLogo = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
  overflow: hidden;
`;

const JobTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;
  transition: color 0.2s;

  ${JobCard}:hover & {
    color: ${p => p.theme.purple.secondary};
  }
`;

const CompanyName = styled.p`
  font-size: 13px;
  color: ${p => p.theme.text.secondary};
`;

const NewBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 700;
  background: ${p => p.theme.yellow.primary}15;
  color: ${p => p.theme.yellow.primary};
  border: 1px solid ${p => p.theme.yellow.primary}30;
  animation: ${pulse} 2s infinite;
`;

const JobDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;
`;

const JobDetail = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${p => p.theme.text.secondary};

  svg {
    width: 16px;
    height: 16px;
    color: ${p => p.theme.purple.secondary};
  }
`;

const JobFooter = styled.div`
  display: flex;
  gap: 12px;
  margin-top: auto;
`;

const DetailButton = styled.button`
  flex: 1;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${p => p.theme.border};
  background: transparent;
  color: ${p => p.theme.text.primary};
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: ${p => p.theme.purple.primary};
    background: ${p => p.theme.purple.light};
  }
`;

const ApplyButton = styled.button`
  flex: 1;
  padding: 10px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #FBB724, #F9D423);
  color: ${p => p.theme.text.dark || '#1a1a2e'};
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 15px rgba(251, 183, 36, 0.3);
  }
`;

// ─── Pagination ──────────────────────────────────────────────
const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
  padding: 20px 0;
`;

const PageButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.active ? 'linear-gradient(135deg, #FBB724, #F9D423)' : p.theme.surface};
  color: ${p => p.active ? p.theme.text.dark : p.theme.text.secondary};
  font-size: 14px;
  font-weight: ${p => p.active ? '700' : '500'};
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(:active) {
    border-color: ${p => p.theme.purple.primary};
    color: ${p => p.theme.purple.secondary};
  }
`;

const PaginationArrow = styled(PageButton)`
  display: flex;
  align-items: center;
  justify-content: center;
`;

// ─── Loading & Empty States ──────────────────────────────────
const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  text-align: center;

  .spinner {
    width: 50px;
    height: 50px;
    border: 3px solid ${p => p.theme.border};
    border-top-color: ${p => p.theme.purple.primary};
    border-radius: 50%;
    animation: ${spin} 1s linear infinite;
  }

  p {
    margin-top: 20px;
    color: ${p => p.theme.text.secondary};
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;

  svg {
    width: 64px;
    height: 64px;
    color: ${p => p.theme.text.disabled};
    margin-bottom: 16px;
  }

  h3 {
    font-size: 20px;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }

  p {
    color: ${p => p.theme.text.secondary};
  }
`;

// ─── FAB Button ──────────────────────────────────────────────
const FAB = styled.button`
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 56px;
  height: 56px;
  border-radius: 28px;
  background: linear-gradient(135deg, #FBB724, #F9D423);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(251, 183, 36, 0.4);
  transition: all 0.2s;
  z-index: 90;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 25px rgba(251, 183, 36, 0.5);
  }

  svg {
    color: ${p => p.theme.text.dark || '#1a1a2e'};
  }
`;

// ─── Toast ───────────────────────────────────────────────────
const Toast = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #10B981;
  color: white;
  padding: 12px 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 1100;
  animation: ${fadeUp} 0.3s ease;
`;

// ─── Fonctions utilitaires pour le logo automatique ──────────
const getCompanyColor = (companyName) => {
  const colors = [
    '#9B59E6', '#3498DB', '#2ECC71', '#FBB724', '#E74C3C', 
    '#1ABC9C', '#E67E22', '#FF6B6B', '#4ECDC4', '#45B7D1',
    '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7C6C6'
  ];
  
  let hash = 0;
  for (let i = 0; i < companyName.length; i++) {
    hash = ((hash << 5) - hash) + companyName.charCodeAt(i);
    hash = hash & hash;
  }
  const index = Math.abs(hash) % colors.length;
  return colors[index];
};

const getInitials = (companyName) => {
  if (!companyName) return '?';
  const words = companyName.split(' ');
  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  }
  return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
};

const isNewOffre = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
  return diffDays <= 3;
};

// ─── Main Component ───────────────────────────────────────────
function OffresEmploi() {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sector, setSector] = useState('all');
  const [contractType, setContractType] = useState('all');
  const [location, setLocation] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [savedJobs, setSavedJobs] = useState(new Set());
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const itemsPerPage = 6;

  const user = {
    name: authUser?.first_name + ' ' + authUser?.last_name || authUser?.username || 'Diplômé',
    role: 'Diplômé • Recherche CDI/CDD',
    avatar: (authUser?.first_name?.charAt(0) || 'D') + (authUser?.last_name?.charAt(0) || 'P')
  };

  const sectors = [
    'all', 'Technologies de l\'information', 'Finance & Banque',
    'Ingénierie', 'Marketing Digital', 'Consulting', 'Industrie'
  ];

  const contractTypes = ['all', 'CDI', 'CDD'];
  const locations = ['all', 'Casablanca', 'Rabat', 'Tanger', 'Marrakech', 'Fès'];
  const dateFilters = ['all', 'today', 'week', 'month'];

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    filterJobs();
  }, [jobs, searchTerm, sector, contractType, location, dateFilter]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await API.get('/users/diplome/offres-emploi/');
      console.log('📊 Offres emploi API:', response.data);
      
      const formattedJobs = response.data.map(offre => ({
        id: offre.id,
        title: offre.titre,
        company: offre.entreprise,
        location: offre.lieu || 'Non spécifié',
        salary: offre.salaire_min && offre.salaire_max 
          ? `${offre.salaire_min} - ${offre.salaire_max} MAD` 
          : 'À négocier',
        contract: offre.type_contrat,
        sector: 'Technologies de l\'information',
        postedAt: offre.date_publication,
        isNew: isNewOffre(offre.date_publication),
        description: offre.description
      }));
      
      setJobs(formattedJobs);
    } catch (error) {
      console.error('Erreur chargement offres:', error);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const filterJobs = () => {
    let filtered = [...jobs];

    if (searchTerm) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sector !== 'all') {
      filtered = filtered.filter(job => job.sector === sector);
    }

    if (contractType !== 'all') {
      filtered = filtered.filter(job => job.contract === contractType);
    }

    if (location !== 'all') {
      filtered = filtered.filter(job => job.location.includes(location));
    }

    if (dateFilter !== 'all') {
      const now = new Date();
      filtered = filtered.filter(job => {
        const postedDate = new Date(job.postedAt);
        const diffDays = Math.floor((now - postedDate) / (1000 * 60 * 60 * 24));
        if (dateFilter === 'today') return diffDays === 0;
        if (dateFilter === 'week') return diffDays <= 7;
        if (dateFilter === 'month') return diffDays <= 30;
        return true;
      });
    }

    filtered.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
    setFilteredJobs(filtered);
    setCurrentPage(1);
  };

  const handleApply = (job) => {
    setToastMessage(`Candidature envoyée pour "${job.title}"`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSave = (jobId) => {
    setSavedJobs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
        setToastMessage('Offre retirée des favoris');
      } else {
        newSet.add(jobId);
        setToastMessage('Offre sauvegardée');
      }
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return newSet;
    });
  };

  const handleDetail = (jobId) => {
    navigate(`/dashboard/diplome/offres/${jobId}`);
  };

  const getTimeAgo = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60));
    if (diffHours < 24) return `Publié il y a ${diffHours}h`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'Publié hier';
    if (diffDays < 7) return `Publié il y a ${diffDays} jours`;
    return `Publié le ${date.toLocaleDateString('fr-FR')}`;
  };

  const getSectorLabel = (value) => {
    if (value === 'all') return 'Tous les secteurs';
    return value;
  };

  const getContractLabel = (value) => {
    if (value === 'all') return 'Tous les types';
    return value;
  };

  const getLocationLabel = (value) => {
    if (value === 'all') return 'Toutes les villes';
    return value;
  };

  const getDateLabel = (value) => {
    switch(value) {
      case 'all': return 'Toutes les dates';
      case 'today': return 'Dernières 24h';
      case 'week': return 'Dernière semaine';
      case 'month': return 'Dernier mois';
      default: return 'Toutes les dates';
    }
  };

  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
  const paginatedJobs = filteredJobs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (loading) {
    return (
      <Container>
        <SidebarDiplome user={user} />
        <MainContent>
          <TopBar>
            <PageTitle>
              <h1>Offres d'emploi</h1>
              <p>CDI / CDD</p>
            </PageTitle>
            <TopBarActions>
              <SearchBar>
                <Search size={18} />
                <input type="text" placeholder="Rechercher..." />
              </SearchBar>
              <IconButton><Heart size={20} /></IconButton>
              <IconButton><Bell size={20} /></IconButton>
              <ThemeToggle />
            </TopBarActions>
          </TopBar>
          <LoadingContainer>
            <div className="spinner" />
            <p>Chargement des offres d'emploi...</p>
          </LoadingContainer>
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
            <h1>Offres d'emploi</h1>
            <p>Trouvez le rôle parfait pour propulser votre carrière</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={18} />
              <input
                type="text"
                placeholder="Rechercher un poste, une entreprise..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <IconButton><Globe size={20} /></IconButton>
            <IconButton>
              <Bell size={20} />
              <NotificationBadge />
            </IconButton>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <HeaderSection>
          <HeaderTitle>Opportunités de Carrière</HeaderTitle>
          <HeaderSubtitle>
            Trouvez le rôle parfait pour propulser votre carrière de jeune diplômé.
          </HeaderSubtitle>
        </HeaderSection>

        <FiltersCard>
          <FiltersGrid>
            <FilterField>
              <FilterLabel>Secteur</FilterLabel>
              <FilterSelect value={sector} onChange={(e) => setSector(e.target.value)}>
                {sectors.map(s => (
                  <option key={s} value={s}>{getSectorLabel(s)}</option>
                ))}
              </FilterSelect>
            </FilterField>
            <FilterField>
              <FilterLabel>Type de contrat</FilterLabel>
              <FilterSelect value={contractType} onChange={(e) => setContractType(e.target.value)}>
                {contractTypes.map(c => (
                  <option key={c} value={c}>{getContractLabel(c)}</option>
                ))}
              </FilterSelect>
            </FilterField>
            <FilterField>
              <FilterLabel>Localisation</FilterLabel>
              <FilterSelect value={location} onChange={(e) => setLocation(e.target.value)}>
                {locations.map(l => (
                  <option key={l} value={l}>{getLocationLabel(l)}</option>
                ))}
              </FilterSelect>
            </FilterField>
            <FilterField>
              <FilterLabel>Date de publication</FilterLabel>
              <FilterSelect value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                {dateFilters.map(d => (
                  <option key={d} value={d}>{getDateLabel(d)}</option>
                ))}
              </FilterSelect>
            </FilterField>
          </FiltersGrid>
        </FiltersCard>

        {filteredJobs.length === 0 ? (
          <EmptyState>
            <Briefcase size={64} />
            <h3>Aucune offre trouvée</h3>
            <p>Essayez de modifier vos critères de recherche</p>
          </EmptyState>
        ) : (
          <>
            <JobsGrid>
              {paginatedJobs.map((job) => (
                <JobCard key={job.id}>
                  <JobHeader>
                    <CompanyInfo>
                      <CompanyLogo style={{ 
                        background: getCompanyColor(job.company), 
                        color: 'white'
                      }}>
                        {getInitials(job.company)}
                      </CompanyLogo>
                      <div>
                        <JobTitle>{job.title}</JobTitle>
                        <CompanyName>{job.company}</CompanyName>
                      </div>
                    </CompanyInfo>
                    {job.isNew && <NewBadge>Nouveau</NewBadge>}
                  </JobHeader>
                  <JobDetails>
                    <JobDetail>
                      <MapPin size={16} />
                      {job.location}
                    </JobDetail>
                    <JobDetail>
                      <DollarSign size={16} />
                      {job.salary}
                    </JobDetail>
                    <JobDetail>
                      <FileText size={16} />
                      {job.contract}
                    </JobDetail>
                    <JobDetail>
                      <Clock size={16} />
                      {getTimeAgo(job.postedAt)}
                    </JobDetail>
                  </JobDetails>
                  <JobFooter>
                    <DetailButton onClick={() => handleDetail(job.id)}>
                      Détails
                    </DetailButton>
                    <ApplyButton onClick={() => handleApply(job)}>
                      Postuler
                    </ApplyButton>
                  </JobFooter>
                </JobCard>
              ))}
            </JobsGrid>

            {totalPages > 1 && (
              <PaginationContainer>
                <PaginationArrow
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft size={18} />
                </PaginationArrow>
                {[...Array(Math.min(totalPages, 5))].map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <PageButton
                      key={pageNum}
                      active={currentPage === pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </PageButton>
                  );
                })}
                {totalPages > 5 && (
                  <>
                    <span style={{ color: '#A1A1AA', padding: '0 8px' }}>...</span>
                    <PageButton onClick={() => setCurrentPage(totalPages)}>
                      {totalPages}
                    </PageButton>
                  </>
                )}
                <PaginationArrow
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight size={18} />
                </PaginationArrow>
              </PaginationContainer>
            )}
          </>
        )}
      </MainContent>

      <FAB>
        <Bell size={24} />
      </FAB>

      {showToast && (
        <Toast>
          <CheckCircle size={18} />
          {toastMessage}
        </Toast>
      )}
    </Container>
  );
}

export default OffresEmploi;