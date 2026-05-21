// src/pages/public/UniversitePublic.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  MapPin, Globe, Mail, Phone, Users, Briefcase, Calendar, Star,
  GraduationCap, BookOpen, Heart, Share2, ArrowLeft, Building2,
  Award, TrendingUp, Eye
} from 'lucide-react';
import API from '../../services/api';
import { useTheme } from '../../context/ThemeContext';

// ─── Animations ───────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
`;

// ─── Layout ───────────────────────────────────────────────────
const Container = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.background};
`;

const BackButton = styled.button`
  position: fixed;
  top: 100px;
  left: 40px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 30px;
  color: ${p => p.theme.text.primary};
  cursor: pointer;
  z-index: 100;
  transition: all 0.3s;
  
  &:hover {
    background: ${p => p.theme.surfaceHover};
    transform: translateX(-3px);
  }
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 40px;
`;

// ─── Hero Section ─────────────────────────────────────────────
const HeroSection = styled.div`
  background: linear-gradient(135deg, rgba(155,89,230,0.1) 0%, rgba(89,168,230,0.05) 100%);
  border-radius: 32px;
  padding: 48px;
  margin-bottom: 40px;
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
  animation: ${fadeUp} 0.5s ease;
`;

const LogoSection = styled.div`
  text-align: center;
`;

const Logo = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 24px;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  color: white;
  margin-bottom: 16px;
`;

const FollowBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 20px;
  background: rgba(155,89,230,0.15);
  border: 1px solid rgba(155,89,230,0.3);
  border-radius: 30px;
  color: #9B59E6;
  cursor: pointer;
  transition: all 0.3s;
  width: 100%;
  justify-content: center;
  
  &:hover {
    background: rgba(155,89,230,0.25);
    transform: translateY(-2px);
  }
`;

const InfoSection = styled.div`
  flex: 1;
  
  h1 {
    font-size: 36px;
    font-weight: 700;
    margin-bottom: 12px;
    color: ${p => p.theme.text.primary};
  }
  
  .rating {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
    
    .stars {
      display: flex;
      gap: 2px;
      color: #FBB724;
    }
    
    span {
      color: ${p => p.theme.text.secondary};
      font-size: 14px;
    }
  }
  
  .location {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
    color: ${p => p.theme.text.secondary};
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 40px;
  animation: ${fadeUp} 0.5s 0.1s ease;
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  text-align: center;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-3px);
    border-color: #9B59E6;
  }
  
  .icon {
    width: 48px;
    height: 48px;
    margin: 0 auto 12px;
    background: rgba(155,89,230,0.1);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #9B59E6;
  }
  
  .value {
    font-size: 28px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
  }
  
  .label {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }
`;

const Section = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  padding: 32px;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.5s ${p => p.$delay} ease;
`;

const SectionTitle = styled.h2`
  font-size: 22px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  color: ${p => p.theme.text.primary};
  
  .icon {
    color: #9B59E6;
  }
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const Tag = styled.span`
  padding: 8px 20px;
  background: rgba(155,89,230,0.1);
  border: 1px solid rgba(155,89,230,0.2);
  border-radius: 30px;
  font-size: 14px;
  color: #9B59E6;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ContactRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: ${p => p.theme.background};
  border-radius: 12px;
  
  .icon {
    color: #9B59E6;
  }
  
  .content {
    flex: 1;
    
    .label {
      font-size: 11px;
      color: ${p => p.theme.text.secondary};
      text-transform: uppercase;
    }
    
    .value {
      font-size: 14px;
      font-weight: 500;
      color: ${p => p.theme.text.primary};
    }
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  color: ${p => p.theme.text.primary};
`;

function UniversitePublic() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [university, setUniversity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    fetchUniversity();
  }, [id]);

  const fetchUniversity = async () => {
    try {
      setLoading(true);
      const response = await API.get(`/universites/${id}/`);
      setUniversity(response.data);
    } catch (error) {
      console.error('Erreur chargement université:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      await API.post(`/universites/${id}/follow/`);
      setIsFollowing(true);
    } catch (error) {
      console.error('Erreur follow:', error);
    }
  };

  if (loading) {
    return (
      <Container>
        <LoadingSpinner>Chargement...</LoadingSpinner>
      </Container>
    );
  }

  if (!university) {
    return (
      <Container>
        <Content>
          <h1>Université non trouvée</h1>
          <button onClick={() => navigate(-1)}>Retour</button>
        </Content>
      </Container>
    );
  }

  return (
    <Container>
      <BackButton onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Retour
      </BackButton>
      
      <Content>
        {/* Hero Section */}
        <HeroSection>
          <LogoSection>
            <Logo>{university.nom?.charAt(0) || 'U'}</Logo>
            <FollowBtn onClick={handleFollow}>
              {isFollowing ? <Heart size={16} fill="#9B59E6" /> : <Heart size={16} />}
              {isFollowing ? 'Abonné' : 'S\'abonner'}
            </FollowBtn>
          </LogoSection>
          <InfoSection>
            <h1>{university.nom}</h1>
            <div className="rating">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < 4 ? '#FBB724' : 'none'} />
                ))}
              </div>
              <span>({university.avis || 245} avis)</span>
            </div>
            <div className="location">
              <MapPin size={16} /> {university.ville || 'Maroc'}
            </div>
            <p style={{ color: theme.text.secondary, lineHeight: 1.6 }}>
              {university.description || 'Description non disponible'}
            </p>
          </InfoSection>
        </HeroSection>

        {/* Stats */}
        <StatsGrid>
          <StatCard>
            <div className="icon"><Users size={24} /></div>
            <div className="value">{university.nombre_etudiants || '5 000'}</div>
            <div className="label">Étudiants</div>
          </StatCard>
          <StatCard>
            <div className="icon"><Briefcase size={24} /></div>
            <div className="value">{university.offres_count || 24}</div>
            <div className="label">Offres publiées</div>
          </StatCard>
          <StatCard>
            <div className="icon"><GraduationCap size={24} /></div>
            <div className="value">{university.filieres?.split(',').length || 0}</div>
            <div className="label">Filières</div>
          </StatCard>
          <StatCard>
            <div className="icon"><Eye size={24} /></div>
            <div className="value">{university.vues || '1.2k'}</div>
            <div className="label">Vues</div>
          </StatCard>
        </StatsGrid>

        {/* Filières */}
        <Section $delay="0.15s">
          <SectionTitle>
            <BookOpen className="icon" size={22} />
            Filières proposées
          </SectionTitle>
          <TagsContainer>
            {university.filieres?.split(',').map((filiere, idx) => (
              <Tag key={idx}>{filiere.trim()}</Tag>
            ))}
          </TagsContainer>
        </Section>

        {/* Contact */}
        <Section $delay="0.2s">
          <SectionTitle>
            <Building2 className="icon" size={22} />
            Coordonnées
          </SectionTitle>
          <ContactInfo>
            <ContactRow>
              <Mail size={18} className="icon" />
              <div className="content">
                <div className="label">Email</div>
                <div className="value">{university.email || 'contact@universite.ma'}</div>
              </div>
            </ContactRow>
            <ContactRow>
              <Phone size={18} className="icon" />
              <div className="content">
                <div className="label">Téléphone</div>
                <div className="value">{university.phone || '+212 5 22 33 44 55'}</div>
              </div>
            </ContactRow>
            <ContactRow>
              <Globe size={18} className="icon" />
              <div className="content">
                <div className="label">Site web</div>
                <div className="value">
                  <a href={university.site_web} target="_blank" rel="noopener noreferrer" style={{ color: '#9B59E6' }}>
                    {university.site_web || 'www.universite.ma'}
                  </a>
                </div>
              </div>
            </ContactRow>
            <ContactRow>
              <MapPin size={18} className="icon" />
              <div className="content">
                <div className="label">Adresse</div>
                <div className="value">{university.adresse || 'Casablanca, Maroc'}</div>
              </div>
            </ContactRow>
          </ContactInfo>
        </Section>
      </Content>
    </Container>
  );
}

export default UniversitePublic;