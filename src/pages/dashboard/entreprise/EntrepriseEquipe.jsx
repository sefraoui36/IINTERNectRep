// src/pages/dashboard/entreprise/EntrepriseEquipe.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Users, UserPlus, Search, Mail, Phone, Edit, Trash2,
  Award, Calendar, Clock, Download, Plus, X, UserCheck, UserX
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
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 20px;
  
  .value { font-size: 28px; font-weight: 700; color: ${p => p.theme.text.primary}; }
  .label { font-size: 12px; color: ${p => p.theme.text.secondary}; }
`;

const EquipeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  
  @media (max-width: 1200px) { grid-template-columns: repeat(3, 1fr); }
  @media (max-width: 768px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;

const MembreCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  text-align: center;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-4px);
    border-color: rgba(155, 89, 230, 0.3);
  }
`;

const MembreAvatar = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 700;
  color: white;
`;

const MembreName = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;
`;

const MembreRole = styled.p`
  font-size: 12px;
  color: #9B59E6;
  margin-bottom: 12px;
`;

const MembreContact = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin: 12px 0;
  padding: 8px 0;
  border-top: 1px solid ${p => p.theme.border};
  border-bottom: 1px solid ${p => p.theme.border};
  
  svg {
    cursor: pointer;
    transition: all 0.2s;
    
    &:hover {
      color: #FFC107;
    }
  }
`;

const MembreStats = styled.div`
  display: flex;
  justify-content: space-around;
  margin: 12px 0;
  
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
  gap: 8px;
  margin-top: 12px;
  
  button {
    flex: 1;
    padding: 6px;
    border-radius: 8px;
    border: 1px solid ${p => p.theme.border};
    background: transparent;
    cursor: pointer;
    transition: all 0.2s;
    
    &:hover {
      background: rgba(155, 89, 230, 0.1);
      border-color: #9B59E6;
    }
    
    &.delete:hover { border-color: #EF4444; color: #EF4444; }
  }
`;

function EntrepriseEquipe() {
  const { user: authUser } = useAuth();
  const [membres, setMembres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const entrepriseUser = { name: authUser?.nom_entreprise || authUser?.username || 'Entreprise' };

  useEffect(() => {
    fetchMembres();
  }, []);

  const fetchMembres = async () => {
    try {
      const response = await API.get('/entreprise/equipe/');
      setMembres(response.data);
    } catch (error) {
      console.error('Erreur:', error);
      setMembres([
        { id: 1, nom: 'Ahmed Benani', role: 'DRH', email: 'ahmed@entreprise.ma', telephone: '+212 6 12 34 56 78', recrutements: 45, annee_experience: 8 },
        { id: 2, nom: 'Sara Mansouri', role: 'Recruteuse Senior', email: 'sara@entreprise.ma', telephone: '+212 6 23 45 67 89', recrutements: 32, annee_experience: 5 },
        { id: 3, nom: 'Karim Tazi', role: 'Chargé de recrutement', email: 'karim@entreprise.ma', telephone: '+212 6 34 56 78 90', recrutements: 28, annee_experience: 4 },
        { id: 4, nom: 'Leila Benjelloun', role: 'Responsable RH', email: 'leila@entreprise.ma', telephone: '+212 6 45 67 89 01', recrutements: 38, annee_experience: 6 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredMembres = membres.filter(membre =>
    membre.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    membre.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
              placeholder="Rechercher un membre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchWrapper>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Button variant="outline"><Download size={16} /> Exporter</Button>
            <Button variant="primary"><UserPlus size={16} /> Inviter</Button>
            <ThemeToggle />
          </div>
        </TopAppBar>

        <Section>
          <HeaderSection>
            <div>
              <Title>Équipe recrutement</Title>
              <Subtitle>Gérez les membres de votre équipe de recrutement</Subtitle>
            </div>
          </HeaderSection>

          <StatsGrid>
            <StatCard><div className="value">{membres.length}</div><div className="label">Membres</div></StatCard>
            <StatCard><div className="value">8</div><div className="label">Actifs</div></StatCard>
            <StatCard><div className="value">143</div><div className="label">Recrutements</div></StatCard>
            <StatCard><div className="value">92%</div><div className="label">Satisfaction</div></StatCard>
          </StatsGrid>

          <EquipeGrid>
            {filteredMembres.map((membre) => (
              <MembreCard key={membre.id}>
                <MembreAvatar>{membre.nom?.charAt(0)}</MembreAvatar>
                <MembreName>{membre.nom}</MembreName>
                <MembreRole>{membre.role}</MembreRole>
                <MembreContact>
                  <Mail size={16} />
                  <Phone size={16} />
                </MembreContact>
                <MembreStats>
                  <div className="stat"><div className="value">{membre.recrutements}</div><div className="label">Recrutements</div></div>
                  <div className="stat"><div className="value">{membre.annee_experience} ans</div><div className="label">Expérience</div></div>
                </MembreStats>
                <ActionButtons>
                  <button><Edit size={14} /> Modifier</button>
                  <button className="delete"><Trash2 size={14} /> Supprimer</button>
                </ActionButtons>
              </MembreCard>
            ))}
          </EquipeGrid>
        </Section>
      </MainContent>
    </Container>
  );
}

export default EntrepriseEquipe;  // ← ASSURE-TOI QUE CETTE LIGNE EXISTE