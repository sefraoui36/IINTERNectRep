// src/pages/dashboard/entreprise/EntrepriseTalents.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Star, Search, Filter, Download, Eye, Mail, Phone, MapPin,
  GraduationCap, Briefcase, Award, TrendingUp, Sparkles,
  UserCheck, Heart, Code, Palette, BarChart3, Calendar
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

const HeroCard = styled.div`
  background: linear-gradient(135deg, rgba(155, 89, 230, 0.15) 0%, rgba(89, 130, 230, 0.08) 50%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(155, 89, 230, 0.2);
  border-radius: 20px;
  padding: 28px 32px;
  margin-bottom: 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
`;

const HeroText = styled.div`
  h2 {
    font-size: 20px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }
  p {
    font-size: 14px;
    color: ${p => p.theme.text.secondary};
    max-width: 500px;
  }
`;

const HeroBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 20px;
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.2);
  border-radius: 40px;
  
  .zap-icon {
    animation: ${pulse} 1s infinite;
  }
  
  span {
    font-size: 14px;
    font-weight: 600;
    color: #FBB724;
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

const TalentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  
  @media (max-width: 1200px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const TalentCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s;
  position: relative;
  
  &:hover {
    transform: translateY(-4px);
    border-color: rgba(155, 89, 230, 0.3);
    box-shadow: 0 20px 40px rgba(0,0,0,0.2);
  }
`;

const TalentHeader = styled.div`
  padding: 20px;
  background: linear-gradient(135deg, rgba(155,89,230,0.1), rgba(89,130,230,0.05));
  text-align: center;
  position: relative;
`;

const TalentAvatar = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 12px;
  border-radius: 50%;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 700;
  color: white;
  border: 3px solid ${p => p.theme.surface};
`;

const MatchScore = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background: linear-gradient(135deg, #34D399, #059669);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  color: white;
`;

const TalentName = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;
`;

const TalentRole = styled.p`
  font-size: 13px;
  color: #9B59E6;
  margin-bottom: 12px;
`;

const TalentBody = styled.div`
  padding: 20px;
`;

const TalentSkills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

const SkillBadge = styled.span`
  padding: 4px 10px;
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'};
  border-radius: 20px;
  font-size: 11px;
  color: ${p => p.theme.text.secondary};
`;

const TalentStats = styled.div`
  display: flex;
  justify-content: space-around;
  padding: 12px 0;
  margin: 12px 0;
  border-top: 1px solid ${p => p.theme.border};
  border-bottom: 1px solid ${p => p.theme.border};
  
  .stat {
    text-align: center;
    
    .value {
      font-size: 14px;
      font-weight: 700;
      color: #FFC107;
    }
    .label {
      font-size: 10px;
      color: ${p => p.theme.text.secondary};
    }
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 16px;
  
  button {
    flex: 1;
    padding: 8px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 600;
    
    &.contact {
      background: linear-gradient(135deg, #FFC107, #F9D423);
      color: #0A0A0F;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(255, 193, 7, 0.3);
      }
    }
    
    &.profile {
      background: transparent;
      border: 1px solid ${p => p.theme.border};
      color: ${p => p.theme.text.secondary};
      
      &:hover {
        border-color: #9B59E6;
        color: #9B59E6;
      }
    }
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 32px;
  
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

function EntrepriseTalents() {
  const { user: authUser } = useAuth();
  const [talents, setTalents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDomaine, setFilterDomaine] = useState('all');
  const [filterNiveau, setFilterNiveau] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const entrepriseUser = { name: authUser?.nom_entreprise || authUser?.username || 'Entreprise' };

  useEffect(() => {
    fetchTalents();
  }, []);

  const fetchTalents = async () => {
    try {
      const response = await API.get('/entreprise/talents/recommended/');
      setTalents(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setTalents([
        { id: 1, nom: 'Ahmed Benani', role: 'Développeur Full Stack', match: 95, domaine: 'informatique', niveau: 'bac5', ville: 'Casablanca', disponibilite: 'Immédiate', skills: ['React', 'Node.js', 'TypeScript', 'Python'], experience: 3, projets: 12, recommandations: 8 },
        { id: 2, nom: 'Sara Mansouri', role: 'UI/UX Designer', match: 92, domaine: 'design', niveau: 'bac5', ville: 'Rabat', disponibilite: '1 mois', skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'], experience: 4, projets: 15, recommandations: 12 },
        { id: 3, nom: 'Karim Tazi', role: 'Data Scientist', match: 88, domaine: 'informatique', niveau: 'bac5', ville: 'Casablanca', disponibilite: 'Immédiate', skills: ['Python', 'TensorFlow', 'SQL', 'Machine Learning'], experience: 2, projets: 8, recommandations: 5 },
        { id: 4, nom: 'Leila Benjelloun', role: 'Chef de Projet Marketing', match: 85, domaine: 'marketing', niveau: 'bac5', ville: 'Marrakech', disponibilite: '2 mois', skills: ['SEO', 'Google Analytics', 'Content Strategy', 'Social Media'], experience: 5, projets: 20, recommandations: 15 },
        { id: 5, nom: 'Yassine Alaoui', role: 'Comptable', match: 82, domaine: 'finance', niveau: 'bac5', ville: 'Tanger', disponibilite: 'Immédiate', skills: ['Comptabilité', 'SAGE', 'Excel', 'Audit'], experience: 4, projets: 10, recommandations: 6 },
        { id: 6, nom: 'Nadia Fassi', role: 'RH Manager', match: 80, domaine: 'rh', niveau: 'bac5', ville: 'Casablanca', disponibilite: '1 mois', skills: ['Recrutement', 'Gestion des talents', 'Droit du travail', 'SIRH'], experience: 6, projets: 18, recommandations: 20 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredTalents = talents.filter(talent => {
    const matchesSearch = talent.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          talent.role?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomaine = filterDomaine === 'all' || talent.domaine === filterDomaine;
    const matchesNiveau = filterNiveau === 'all' || talent.niveau === filterNiveau;
    return matchesSearch && matchesDomaine && matchesNiveau;
  });

  const totalPages = Math.ceil(filteredTalents.length / itemsPerPage);
  const paginatedTalents = filteredTalents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getDomaineIcon = (domaine) => {
    const icons = {
      informatique: <Code size={14} />,
      design: <Palette size={14} />,
      marketing: <TrendingUp size={14} />,
      finance: <Briefcase size={14} />,
      rh: <UserCheck size={14} />
    };
    return icons[domaine] || <Star size={14} />;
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
              placeholder="Rechercher un talent..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchWrapper>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Button variant="outline"><Download size={16} /> Exporter</Button>
            <ThemeToggle />
          </div>
        </TopAppBar>

        <Section>
          <HeaderSection>
            <div>
              <Title>Talents recommandés</Title>
              <Subtitle>Découvrez les profils qui correspondent à vos besoins</Subtitle>
            </div>
          </HeaderSection>

          <HeroCard>
            <HeroText>
              <h2><Sparkles size={22} color="#FBB724" /> 124 talents correspondent à vos critères</h2>
              <p>Basé sur vos offres actives et votre historique de recrutement</p>
            </HeroText>
            <HeroBadge>
              <Star size={18} className="zap-icon" color="#FBB724" />
              <span>Matching Algorithm</span>
            </HeroBadge>
          </HeroCard>

          <FiltersBar>
            <FilterGroup>
              <FilterChip $active={filterDomaine === 'all'} onClick={() => setFilterDomaine('all')}>Tous les domaines</FilterChip>
              <FilterChip $active={filterDomaine === 'informatique'} onClick={() => setFilterDomaine('informatique')}>Informatique</FilterChip>
              <FilterChip $active={filterDomaine === 'design'} onClick={() => setFilterDomaine('design')}>Design</FilterChip>
              <FilterChip $active={filterDomaine === 'marketing'} onClick={() => setFilterDomaine('marketing')}>Marketing</FilterChip>
              <FilterChip $active={filterDomaine === 'finance'} onClick={() => setFilterDomaine('finance')}>Finance</FilterChip>
              <FilterChip $active={filterDomaine === 'rh'} onClick={() => setFilterDomaine('rh')}>RH</FilterChip>
            </FilterGroup>
            
            <FilterGroup>
              <FilterChip $active={filterNiveau === 'all'} onClick={() => setFilterNiveau('all')}>Tous niveaux</FilterChip>
              <FilterChip $active={filterNiveau === 'bac3'} onClick={() => setFilterNiveau('bac3')}>Bac+3</FilterChip>
              <FilterChip $active={filterNiveau === 'bac5'} onClick={() => setFilterNiveau('bac5')}>Bac+5</FilterChip>
              <FilterChip $active={filterNiveau === 'bac8'} onClick={() => setFilterNiveau('bac8')}>Bac+8</FilterChip>
            </FilterGroup>
          </FiltersBar>

          <TalentsGrid>
            {paginatedTalents.map((talent) => (
              <TalentCard key={talent.id}>
                <TalentHeader>
                  <MatchScore>{talent.match}% match</MatchScore>
                  <TalentAvatar>{talent.nom?.charAt(0)}</TalentAvatar>
                  <TalentName>{talent.nom}</TalentName>
                  <TalentRole>{talent.role}</TalentRole>
                </TalentHeader>
                <TalentBody>
                  <TalentSkills>
                    {talent.skills?.slice(0, 4).map((skill, idx) => (
                      <SkillBadge key={idx}>{skill}</SkillBadge>
                    ))}
                    {talent.skills?.length > 4 && <SkillBadge>+{talent.skills.length - 4}</SkillBadge>}
                  </TalentSkills>
                  <TalentStats>
                    <div className="stat"><div className="value">{talent.experience} ans</div><div className="label">Expérience</div></div>
                    <div className="stat"><div className="value">{talent.projets}</div><div className="label">Projets</div></div>
                    <div className="stat"><div className="value">{talent.recommandations}</div><div className="label">Recommandations</div></div>
                  </TalentStats>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 12, fontSize: 12, color: '#A1A1AA' }}>
                    <span><MapPin size={12} style={{ display: 'inline', marginRight: 4 }} />{talent.ville}</span>
                    <span><Calendar size={12} style={{ display: 'inline', marginRight: 4 }} />{talent.disponibilite}</span>
                  </div>
                  <ActionButtons>
                    <button className="contact"><Mail size={14} /> Contacter</button>
                    <button className="profile"><Eye size={14} /> Profil</button>
                  </ActionButtons>
                </TalentBody>
              </TalentCard>
            ))}
          </TalentsGrid>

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

export default EntrepriseTalents;