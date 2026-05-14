import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import {
  School, Users, Calendar, FileText, BookOpen,
  ArrowRight, Award, TrendingUp, ChevronRight
} from 'lucide-react';
import { Button } from '../../components/UI/Button';
import { GlassCard } from '../../components/UI/Card';
 
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;
 
const Page = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.dark.background};
  color: white;
`;
 
const Nav = styled.nav`
  position: fixed;
  top: 0; left: 0; width: 100%;
  height: 72px;
  background: rgba(10,10,15,0.85);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 64px;
  z-index: 100;
  border-bottom: 1px solid rgba(255,255,255,0.05);
 
  @media (max-width: 768px) { padding: 0 24px; }
`;
 
const Logo = styled(Link)`
  font-size: 22px;
  font-weight: 700;
  background: ${p => p.theme.yellow.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-decoration: none;
`;
 
const NavRight = styled.div`display: flex; gap: 12px;`;
 
const Hero = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  padding: 120px 32px 80px;
`;
 
const HeroGlow = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 40%, rgba(155,89,230,0.1) 0%, transparent 65%);
  pointer-events: none;
`;
 
const HeroContent = styled.div`
  max-width: 760px;
  animation: ${fadeUp} 0.5s ease both;
 
  h1 {
    font-size: clamp(36px, 5vw, 56px);
    font-weight: 700;
    line-height: 1.15;
    margin-bottom: 20px;
    span { color: ${p => p.theme.purple.secondary}; }
  }
  p {
    font-size: 18px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 36px;
    line-height: 1.6;
  }
`;
 
const HeroBtns = styled.div`
  display: flex; gap: 14px;
  justify-content: center; flex-wrap: wrap;
`;
 
const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center; gap: 6px;
  padding: 6px 14px;
  background: rgba(155,89,230,0.12);
  border: 1px solid rgba(155,89,230,0.3);
  border-radius: 20px;
  font-size: 13px;
  color: ${p => p.theme.purple.secondary};
  margin-bottom: 20px;
`;
 
const StatsSection = styled.section`
  padding: 60px 64px;
  background: ${p => p.theme.dark.surface};
  @media (max-width: 768px) { padding: 40px 24px; }
`;
 
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: 1100px;
  margin: 0 auto;
  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;
 
const StatCard = styled(GlassCard)`
  text-align: center; padding: 28px 20px;
  .value { font-size: 36px; font-weight: 700; color: ${p => p.theme.purple.secondary}; margin-bottom: 6px; }
  .label { font-size: 14px; color: ${p => p.theme.text.secondary}; }
`;
 
const Section = styled.section`
  padding: 80px 64px;
  background: ${p => p.$alt ? p.theme.dark.surface : p.theme.dark.background};
  @media (max-width: 768px) { padding: 60px 24px; }
`;
 
const SectionTitle = styled.div`
  text-align: center; margin-bottom: 48px;
  h2 { font-size: clamp(28px, 4vw, 40px); font-weight: 700; margin-bottom: 12px; }
  p  { color: ${p => p.theme.text.secondary}; font-size: 16px; }
  .bar { width: 60px; height: 4px; background: ${p => p.theme.purple.primary}; border-radius: 4px; margin: 12px auto 0; }
`;
 
const FeatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 1100px;
  margin: 0 auto;
  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;
 
const FeatCard = styled(GlassCard)`
  padding: 28px 24px;
  .icon-wrap {
    width: 48px; height: 48px;
    border-radius: 12px;
    background: rgba(155,89,230,0.12);
    display: flex; align-items: center; justify-content: center;
    color: ${p => p.theme.purple.secondary};
    margin-bottom: 16px;
  }
  h3 { font-size: 17px; font-weight: 600; margin-bottom: 8px; }
  p  { font-size: 14px; color: ${p => p.theme.text.secondary}; line-height: 1.6; }
`;
 
const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: 1100px;
  margin: 0 auto;
  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;
 
const StepCard = styled.div`
  text-align: center; padding: 24px 16px;
  .num {
    width: 44px; height: 44px;
    border-radius: 50%;
    background: ${p => p.theme.purple.primary};
    color: white;
    font-weight: 700; font-size: 18px;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 14px;
  }
  h4 { font-size: 15px; font-weight: 600; margin-bottom: 6px; }
  p  { font-size: 13px; color: ${p => p.theme.text.secondary}; line-height: 1.5; }
`;
 
const CTASection = styled.section`
  padding: 80px 64px;
  text-align: center;
  background: ${p => p.theme.dark.surface};
  @media (max-width: 768px) { padding: 60px 24px; }
`;
 
const CTACard = styled(GlassCard)`
  max-width: 700px; margin: 0 auto;
  padding: 48px 40px;
  background: rgba(155,89,230,0.04);
  border-color: rgba(155,89,230,0.2);
  h2 { font-size: 32px; font-weight: 700; margin-bottom: 12px; }
  p  { color: ${p => p.theme.text.secondary}; margin-bottom: 28px; font-size: 16px; }
`;
 
const features = [
  { icon: BookOpen,   title: 'Publiez des petits jobs',      desc: 'Proposez des jobs étudiants (soir, weekend, flexible) directement aux étudiants de votre établissement.' },
  { icon: Calendar,   title: 'Organisez des événements',     desc: 'Forums, ateliers CV, journées portes ouvertes — gérez tout depuis un seul tableau de bord.' },
  { icon: Users,      title: 'Gestion des inscriptions',     desc: 'Suivez les inscriptions, confirmez les présences et exportez les listes en CSV.' },
  { icon: TrendingUp, title: 'Statistiques de participation',desc: "Analysez le taux de participation, les filières les plus actives et l'impact de vos événements." },
  { icon: Award,      title: 'Partenariats entreprises',     desc: 'Connectez vos étudiants aux entreprises partenaires pour des opportunités exclusives.' },
  { icon: FileText,   title: 'Export & reporting',           desc: 'Exportez toutes vos données en CSV, PDF ou Excel pour vos rapports administratifs.' },
];
 
const steps = [
  { num: 1, title: 'Créez le profil université', desc: 'Renseignez vos filières, contacts et logo officiel.' },
  { num: 2, title: 'Publiez jobs & événements',  desc: 'Créez et diffusez en quelques minutes.' },
  { num: 3, title: 'Gérez les inscriptions',     desc: 'Suivez en temps réel les candidatures et présences.' },
  { num: 4, title: 'Exportez vos données',       desc: 'Téléchargez les rapports pour votre administration.' },
];
 
export default function UniversitePublic() {
  return (
    <Page>
      <Nav>
        <Logo to="/">INTERNect</Logo>
        <NavRight>
          <Link to="/login"><Button variant="outline" size="small">Connexion</Button></Link>
          <Link to="/register"><Button variant="primary" size="small">Inscription</Button></Link>
        </NavRight>
      </Nav>
 
      <Hero>
        <HeroGlow />
        <HeroContent>
          <HeroBadge><School size={14} /> Pour les Universités</HeroBadge>
          <h1>Connectez vos étudiants aux <span>meilleures opportunités</span></h1>
          <p>Gérez les petits jobs, organisez vos événements universitaires et suivez l'insertion professionnelle de vos diplômés depuis un tableau de bord centralisé.</p>
          <HeroBtns>
            <Link to="/register"><Button variant="primary" size="large">Créer un partenariat <ChevronRight size={16} /></Button></Link>
            <Link to="/login"><Button variant="outline" size="large">Se connecter</Button></Link>
          </HeroBtns>
        </HeroContent>
      </Hero>
 
      <StatsSection>
        <StatsGrid>
          {[
            { value: '38',      label: 'Universités partenaires' },
            { value: '12 000+', label: 'Étudiants inscrits' },
            { value: '600+',    label: 'Événements organisés' },
            { value: '94%',     label: 'Taux de satisfaction' },
          ].map((s, i) => <StatCard key={i}><div className="value">{s.value}</div><div className="label">{s.label}</div></StatCard>)}
        </StatsGrid>
      </StatsSection>
 
      <Section>
        <SectionTitle>
          <h2>Une plateforme pensée pour vous</h2>
          <p>Tous les outils dont votre université a besoin pour accompagner ses étudiants.</p>
          <div className="bar" />
        </SectionTitle>
        <FeatGrid>
          {features.map((f, i) => (
            <FeatCard key={i}>
              <div className="icon-wrap"><f.icon size={22} /></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </FeatCard>
          ))}
        </FeatGrid>
      </Section>
 
      <Section $alt>
        <SectionTitle>
          <h2>Démarrer en 4 étapes</h2>
          <p>Simple, rapide et sans contrainte technique.</p>
          <div className="bar" />
        </SectionTitle>
        <StepsGrid>
          {steps.map((s, i) => (
            <StepCard key={i}>
              <div className="num">{s.num}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </StepCard>
          ))}
        </StepsGrid>
      </Section>
 
      <CTASection>
        <CTACard>
          <h2>Devenez partenaire INTERNect</h2>
          <p>Rejoignez le réseau des universités marocaines qui accompagnent leurs étudiants vers l'emploi.</p>
          <Link to="/register">
            <Button variant="primary" size="large">Créer mon compte université <ArrowRight size={16} /></Button>
          </Link>
        </CTACard>
      </CTASection>
    </Page>
  );
}