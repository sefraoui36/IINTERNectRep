import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { 
  Search, Briefcase, GraduationCap, Calendar, Users, Bell,
  ArrowRight, MapPin, Building, School, BookOpen, Heart,
  Rocket, Award, Star, TrendingUp
} from 'lucide-react';
import { Button } from '../../components/UI/Button';
import { GlassCard } from '../../components/UI/Card';
 
const Container = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.background};  /* ← MODIFIÉ */
`;
 
const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 72px;
  background: ${props => props.theme.isDark ? 'rgba(10, 10, 15, 0.85)' : 'rgba(255, 255, 255, 0.85)'};
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 64px;
  z-index: 100;
  border-bottom: 1px solid ${props => props.theme.border};
`;
 
// ── LOGO UPGRADÉ ──────────────────────────────────────────────
const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
 
  .logo-icon {
    width: 36px;
    height: 36px;
    background: rgba(251, 183, 36, 0.1);
    border: 1.5px solid rgba(251, 183, 36, 0.25);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
 
  span {
    font-size: 22px;
    font-weight: 800;
    background: linear-gradient(135deg, #FFC107, #F9D423);
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;  /* ← AJOUTE CELLE-CI */
    letter-spacing: -0.5px;
  }
`;
// ─────────────────────────────────────────────────────────────
 
const NavLinks = styled.div`
  display: flex;
  gap: 32px;
  
  a {
    color: ${props => props.theme.text.secondary};
    text-decoration: none;
    transition: color 0.3s;
    
    &:hover {
      color: ${props => props.theme.yellow.primary};
    }
  }
`;
 
const NavButtons = styled.div`
  display: flex;
  gap: 16px;
`;
 
const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  padding-top: 72px;
`;
 
const HeroContent = styled.div`
  max-width: 800px;
  padding: 32px;
  z-index: 10;
  
  h1 {
    font-size: 56px;
    font-weight: 700;
    margin-bottom: 24px;
    line-height: 1.2;
    color: ${props => props.theme.text.primary};
    
    span {
      color: ${props => props.theme.yellow.primary};
    }
  }
  
  p {
    font-size: 18px;
    color: ${props => props.theme.text.secondary};
    margin-bottom: 32px;
  }
`;
 
const HeroButtons = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
`;
 
const HeroGradient = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, ${props => props.theme.purple.light || 'rgba(155, 89, 230, 0.1)'} 0%, ${props => props.theme.background} 70%);
  z-index: 0;
`;
 
const FeaturesSection = styled.section`
  padding: 64px;
  background: ${props => props.theme.surface};  /* ← MODIFIÉ */
`;
 
const SectionTitle = styled.div`
  text-align: center;
  margin-bottom: 48px;
  
  h2 {
    font-size: 40px;
    font-weight: 700;
    margin-bottom: 16px;
    color: ${props => props.theme.text.primary};
  }
  
  .underline {
    width: 80px;
    height: 4px;
    background: ${props => props.theme.yellow.gradient};
    margin: 0 auto;
    border-radius: 4px;
  }
`;
 
const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;
 
const FeatureCard = styled(GlassCard)`
  text-align: center;
  padding: 32px;
  
  .icon {
    width: 48px;
    height: 48px;
    margin: 0 auto 16px;
    color: ${props => props.theme.yellow.primary};
  }
  
  h3 {
    font-size: 24px;
    margin-bottom: 12px;
    color: ${props => props.theme.text.primary};
  }
  
  p {
    color: ${props => props.theme.text.secondary};
    line-height: 1.6;
  }
`;
 
const ProfilesSection = styled.section`
  padding: 64px;
  background: ${props => props.theme.background};  /* ← MODIFIÉ */
`;
 
const ProfilesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;
 
const ProfileCard = styled.div`
  background: ${props => props.theme.surface};
  border: 1px solid ${props => props.theme.border};
  border-radius: 16px;
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
 
  &:hover {
    border-color: ${props => props.$accent};
    transform: translateY(-4px);
  }
 
  .icon-wrap {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: ${props => props.$accent}22;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${props => props.$accent};
  }
 
  h4 {
    font-size: 18px;
    font-weight: 600;
    margin: 0;
    color: ${props => props.theme.text.primary};
  }
 
  p {
    font-size: 13px;
    color: ${props => props.theme.text.secondary};
    margin: 0;
    text-align: center;
  }
`;
 
const OrgsSection = styled.section`
  padding: 64px;
  background: ${props => props.theme.surface};  /* ← MODIFIÉ */
`;
 
const OrgsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;
 
const OrgCard = styled(GlassCard)`
  text-align: center;
  padding: 32px;
  
  .icon {
    width: 48px;
    height: 48px;
    margin: 0 auto 16px;
    color: ${props => props.theme.text.secondary};
  }
  
  h4 {
    font-size: 18px;
    margin-bottom: 8px;
    color: ${props => props.theme.text.primary};
  }
  
  a {
    background: none;
    border: none;
    color: ${props => props.theme.yellow.primary};
    cursor: pointer;
    margin-top: 16px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;
 
const Footer = styled.footer`
  padding: 64px;
  background: ${props => props.theme.surface};  /* ← MODIFIÉ */
  border-top: 1px solid ${props => props.theme.border};
`;
 
const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;
 
const FooterCol = styled.div`
  h5 {
    font-size: 16px;
    margin-bottom: 16px;
    color: ${props => props.theme.text.primary};
  }
  
  a {
    display: block;
    color: ${props => props.theme.text.secondary};
    text-decoration: none;
    margin-bottom: 8px;
    font-size: 14px;
    
    &:hover {
      color: ${props => props.theme.yellow.primary};
    }
  }
  
  p {
    color: ${props => props.theme.text.secondary};
    font-size: 14px;
  }
`;
 
const FooterBottom = styled.div`
  text-align: center;
  padding-top: 48px;
  margin-top: 48px;
  border-top: 1px solid ${props => props.theme.border};
  color: ${props => props.theme.text.secondary};
  font-size: 12px;
`;
 
const profiles = [
  { name: 'Étudiant',     desc: 'En cours de formation',   icon: GraduationCap, accent: '#9B59E6' },
  { name: 'Bachelier',    desc: 'Fraîchement diplômé',     icon: Award,         accent: '#FFC107' },
  { name: 'Stagiaire',    desc: 'Première expérience',     icon: Briefcase,     accent: '#9B59E6' },
  { name: 'Junior',       desc: "0–2 ans d'expérience",    icon: Rocket,        accent: '#FFC107' },
  { name: 'Expérimenté',  desc: "3–5 ans d'expérience",    icon: TrendingUp,    accent: '#9B59E6' },
  { name: 'Longue durée', desc: 'Senior confirmé',          icon: Star,          accent: '#FFC107' },
];
 
const organizations = [
  { name: 'Entreprise', icon: Building, link: 'Voir les offres',  to: '/organisations/entreprise' },
  { name: 'Université', icon: School,   link: 'Partenariats',     to: '/organisations/universite' },
  { name: 'École',      icon: BookOpen, link: 'Insertion pro',    to: '/organisations/ecole'      },
  { name: 'Association',icon: Heart,    link: 'Impact social',    to: '/organisations/association'},
];
 
const features = [
  { icon: Search,        title: 'Recherche',   desc: "Algorithmes de matching intelligents pour trouver l'opportunité parfaite." },
  { icon: Briefcase,     title: 'Offres',      desc: 'Accédez aux meilleures opportunités des grandes entreprises.' },
  { icon: GraduationCap, title: 'Stages',      desc: 'Des stages adaptés à votre cursus académique.' },
  { icon: Calendar,      title: 'Événements',  desc: 'Salons, webinars et ateliers de formation.' },
  { icon: Users,         title: 'Networking',  desc: 'Connectez-vous avec des professionnels.' },
  { icon: Bell,          title: 'Alertes',     desc: 'Soyez informé des nouvelles opportunités en temps réel.' },
];
 
// ── Brand Mark SVG ────────────────────────────────────────────
function BrandMark() {
  const color = '#FBB724';
  return (
    <svg width="22" height="22" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8"  cy="28" r="5"   stroke={color} strokeWidth="2.5" />
      <circle cx="22" cy="28" r="5"   stroke={color} strokeWidth="2.5" />
      <circle cx="9"  cy="28" r="1.5" fill={color} />
      <circle cx="14" cy="28" r="1.5" fill={color} />
      <circle cx="19" cy="28" r="1.5" fill={color} />
      <path d="M22 28 Q28 20 34 10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M29 8 L35 10 L33 16"  stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
 
function LandingPage() {
  return (
    <Container>
      <Nav>
        {/* ── LOGO UPGRADÉ ── */}
        <Logo>
          <div className="logo-icon"><BrandMark /></div>
          <span>INTERNect</span>
        </Logo>
 
        <NavLinks>
          <a href="#features">Fonctionnalités</a>
          <a href="#profiles">Publics</a>
          <a href="#organizations">Organisations</a>
          <a href="#contact">Contact</a>
        </NavLinks>
        <NavButtons>
          <Link to="/login">
            <Button variant="outline">Connexion</Button>
          </Link>
          <Link to="/register">
            <Button variant="primary">Inscription</Button>
          </Link>
        </NavButtons>
      </Nav>
 
      <HeroSection>
        <HeroGradient />
        <HeroContent>
          <h1>Votre Connexion Professionnelle <span>Intelligente</span></h1>
          <p>Propulsez votre carrière au Maroc avec la plateforme de recrutement nouvelle génération.</p>
          <HeroButtons>
            <Link to="/register">
              <Button variant="primary" size="large">Commencer</Button>
            </Link>
            <Button variant="outline" size="large">En savoir plus</Button>
          </HeroButtons>
        </HeroContent>
      </HeroSection>
 
      <FeaturesSection id="features">
        <SectionTitle>
          <h2>Fonctionnalités</h2>
          <div className="underline" />
        </SectionTitle>
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard key={index}>
              <feature.icon className="icon" />
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </FeaturesSection>
 
      <ProfilesSection id="profiles">
        <SectionTitle>
          <h2>Profils Utilisateurs</h2>
          <p style={{ color: '#A1A1AA', marginTop: 8 }}>Des solutions sur mesure pour chaque étape de votre ascension.</p>
          <div className="underline" />
        </SectionTitle>
        <ProfilesGrid>
          {profiles.map((profile, index) => (
            <ProfileCard key={index} $accent={profile.accent}>
              <div className="icon-wrap">
                <profile.icon size={24} />
              </div>
              <h4>{profile.name}</h4>
              <p>{profile.desc}</p>
            </ProfileCard>
          ))}
        </ProfilesGrid>
      </ProfilesSection>
 
      <OrgsSection id="organizations">
        <SectionTitle>
          <h2>Organisations</h2>
          <p style={{ color: '#A1A1AA', marginTop: 8 }}>Rejoignez l'écosystème INTERNect et accédez à un vivier de talents exceptionnels.</p>
          <div className="underline" />
        </SectionTitle>
        <OrgsGrid>
          {organizations.map((org, index) => (
            <OrgCard key={index}>
              <org.icon className="icon" />
              <h4>{org.name}</h4>
              <Link to={org.to}>{org.link} <ArrowRight size={14} /></Link>
            </OrgCard>
          ))}
        </OrgsGrid>
      </OrgsSection>
 
      <Footer id="contact">
        <FooterGrid>
          <FooterCol>
            <h5>INTERNect</h5>
            <p>L'excellence du recrutement au service de la jeunesse marocaine.</p>
          </FooterCol>
          <FooterCol>
            <h5>Navigation</h5>
            <a href="#">Accueil</a>
            <a href="#">Opportunités</a>
            <a href="#">Blog</a>
            <a href="#">À propos</a>
          </FooterCol>
          <FooterCol>
            <h5>Légal</h5>
            <a href="#">Confidentialité</a>
            <a href="#">CGU</a>
            <a href="#">Cookies</a>
          </FooterCol>
          <FooterCol>
            <h5>Contact</h5>
            <a href="mailto:contact@internect.ma">contact@internect.ma</a>
            <a href="#"><MapPin size={14} /> Casablanca Tech Hub, Maroc</a>
          </FooterCol>
        </FooterGrid>
        <FooterBottom>
          <p>© 2026 INTERNect — Maroc. Tous droits réservés.</p>
        </FooterBottom>
      </Footer>
    </Container>
  );
}
 
export default LandingPage;