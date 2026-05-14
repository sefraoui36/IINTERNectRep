import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import {
  BookOpen, Users, Calendar, FileText,
  ArrowRight, GraduationCap, Briefcase, ChevronRight, Target
} from 'lucide-react';
import { Button } from '../../components/UI/Button';
import { GlassCard } from '../../components/UI/Card';
 
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;
 
const Page = styled.div`min-height: 100vh; background: ${p => p.theme.dark.background}; color: white;`;
 
const Nav = styled.nav`
  position: fixed; top: 0; left: 0; width: 100%;
  height: 72px;
  background: rgba(10,10,15,0.85);
  backdrop-filter: blur(12px);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 64px; z-index: 100;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  @media (max-width: 768px) { padding: 0 24px; }
`;
 
const Logo = styled(Link)`
  font-size: 22px; font-weight: 700;
  background: ${p => p.theme.yellow.gradient};
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  text-decoration: none;
`;
 
const NavRight = styled.div`display: flex; gap: 12px;`;
 
const Hero = styled.section`
  min-height: 100vh;
  display: flex; align-items: center; justify-content: center;
  text-align: center; position: relative; overflow: hidden;
  padding: 120px 32px 80px;
`;
 
const HeroGlow = styled.div`
  position: absolute; inset: 0;
  background: radial-gradient(circle at 50% 40%, rgba(255,193,7,0.07) 0%, rgba(155,89,230,0.05) 40%, transparent 70%);
  pointer-events: none;
`;
 
const HeroContent = styled.div`
  max-width: 760px;
  animation: ${fadeUp} 0.5s ease both;
  h1 {
    font-size: clamp(36px, 5vw, 56px); font-weight: 700;
    line-height: 1.15; margin-bottom: 20px;
    span { color: ${p => p.theme.yellow.primary}; }
  }
  p { font-size: 18px; color: ${p => p.theme.text.secondary}; margin-bottom: 36px; line-height: 1.6; }
`;
 
const HeroBtns = styled.div`display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;`;
 
const HeroBadge = styled.div`
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 14px;
  background: rgba(255,193,7,0.1); border: 1px solid rgba(255,193,7,0.25);
  border-radius: 20px; font-size: 13px;
  color: ${p => p.theme.yellow.primary}; margin-bottom: 20px;
`;
 
const StatsSection = styled.section`
  padding: 60px 64px; background: ${p => p.theme.dark.surface};
  @media (max-width: 768px) { padding: 40px 24px; }
`;
 
const StatsGrid = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 24px; max-width: 1100px; margin: 0 auto;
  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;
 
const StatCard = styled(GlassCard)`
  text-align: center; padding: 28px 20px;
  .value { font-size: 36px; font-weight: 700; color: ${p => p.theme.yellow.primary}; margin-bottom: 6px; }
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
  .bar { width: 60px; height: 4px; background: ${p => p.theme.yellow.gradient}; border-radius: 4px; margin: 12px auto 0; }
`;
 
const FeatGrid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 24px; max-width: 1100px; margin: 0 auto;
  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;
 
const FeatCard = styled(GlassCard)`
  padding: 28px 24px;
  .icon-wrap {
    width: 48px; height: 48px; border-radius: 12px;
    background: rgba(255,193,7,0.1);
    display: flex; align-items: center; justify-content: center;
    color: ${p => p.theme.yellow.primary}; margin-bottom: 16px;
  }
  h3 { font-size: 17px; font-weight: 600; margin-bottom: 8px; }
  p  { font-size: 14px; color: ${p => p.theme.text.secondary}; line-height: 1.6; }
`;
 
const TypesGrid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 20px; max-width: 900px; margin: 0 auto;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;
 
const TypeCard = styled(GlassCard)`
  padding: 28px 24px; text-align: center;
  border-color: ${p => p.$border || 'rgba(183,124,255,0.08)'};
  h4 { font-size: 18px; font-weight: 600; margin-bottom: 8px; color: ${p => p.$color || 'white'}; }
  p  { font-size: 13px; color: ${p => p.theme.text.secondary}; line-height: 1.5; }
  .icon { color: ${p => p.$color || p.theme.yellow.primary}; margin-bottom: 12px; }
`;
 
const StepsGrid = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 24px; max-width: 1100px; margin: 0 auto;
  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;
 
const StepCard = styled.div`
  text-align: center; padding: 24px 16px;
  .num {
    width: 44px; height: 44px; border-radius: 50%;
    background: ${p => p.theme.yellow.primary}; color: #0A0A0F;
    font-weight: 700; font-size: 18px;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 14px;
  }
  h4 { font-size: 15px; font-weight: 600; margin-bottom: 6px; }
  p  { font-size: 13px; color: ${p => p.theme.text.secondary}; line-height: 1.5; }
`;
 
const CTASection = styled.section`
  padding: 80px 64px; text-align: center;
  background: ${p => p.theme.dark.surface};
  @media (max-width: 768px) { padding: 60px 24px; }
`;
 
const CTACard = styled(GlassCard)`
  max-width: 700px; margin: 0 auto; padding: 48px 40px;
  background: rgba(255,193,7,0.03); border-color: rgba(255,193,7,0.15);
  h2 { font-size: 32px; font-weight: 700; margin-bottom: 12px; }
  p  { color: ${p => p.theme.text.secondary}; margin-bottom: 28px; font-size: 16px; }
`;
 
const features = [
  { icon: Briefcase,     title: "Jobs pour élèves",            desc: "Proposez des petits jobs adaptés aux lycéens et collégiens, avec tranche d'âge et autorisation parentale." },
  { icon: Calendar,      title: "Événements d'orientation",    desc: "Journées portes ouvertes, ateliers orientation, forums métiers — organisez et gérez les inscriptions." },
  { icon: Users,         title: "Gestion des inscriptions",    desc: "Tableau des élèves inscrits par classe, avec suivi des présences et export CSV." },
  { icon: GraduationCap, title: "Insertion professionnelle",   desc: "Accompagnez vos élèves vers leur premier stage ou emploi avec des offres adaptées à leur niveau." },
  { icon: Target,        title: "Orientation scolaire",        desc: "Connectez élèves et familles aux ressources d'orientation pour préparer l'après-bac." },
  { icon: FileText,      title: "Rapports administratifs",     desc: "Exportez facilement les données de participation pour vos bilans de fin d'année." },
];
 
const steps = [
  { num: 1, title: "Créez le profil école",     desc: "Renseignez votre établissement, niveaux et contacts." },
  { num: 2, title: "Publiez vos contenus",      desc: "Jobs et événements en quelques clics." },
  { num: 3, title: "Gérez les participants",    desc: "Inscriptions, présences et classes concernées." },
  { num: 4, title: "Exportez vos rapports",     desc: "Données complètes pour votre administration." },
];
 
export default function EcolePublic() {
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
          <HeroBadge><BookOpen size={14} /> Pour les Établissements Scolaires</HeroBadge>
          <h1>Préparez vos élèves pour leur <span>avenir professionnel</span></h1>
          <p>Des outils concrets pour accompagner l'orientation et l'insertion des lycéens et collégiens. Jobs, événements et suivi depuis une seule plateforme.</p>
          <HeroBtns>
            <Link to="/register"><Button variant="primary" size="large">Rejoindre INTERNect <ChevronRight size={16} /></Button></Link>
            <Link to="/login"><Button variant="outline" size="large">Se connecter</Button></Link>
          </HeroBtns>
        </HeroContent>
      </Hero>
 
      <StatsSection>
        <StatsGrid>
          {[
            { value: '120+',   label: 'Établissements partenaires' },
            { value: '8 500+', label: 'Élèves accompagnés' },
            { value: '300+',   label: 'Événements organisés' },
            { value: '91%',    label: 'Taux de satisfaction' },
          ].map((s, i) => <StatCard key={i}><div className="value">{s.value}</div><div className="label">{s.label}</div></StatCard>)}
        </StatsGrid>
      </StatsSection>
 
      <Section>
        <SectionTitle>
          <h2>Adapté à votre établissement</h2>
          <p>Des fonctionnalités pensées pour les lycées, collèges et écoles de formation.</p>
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
          <h2>Pour tous les types d'établissements</h2>
          <p>INTERNect s'adapte à votre contexte scolaire.</p>
          <div className="bar" />
        </SectionTitle>
        <TypesGrid>
          <TypeCard $color="#FFC107" $border="rgba(255,193,7,0.2)">
            <BookOpen size={28} className="icon" />
            <h4>Lycée</h4>
            <p>Orientation bac+, stages de découverte, forums métiers et ateliers CV pour les terminales.</p>
          </TypeCard>
          <TypeCard $color="#9B59E6" $border="rgba(155,89,230,0.2)">
            <GraduationCap size={28} className="icon" />
            <h4>Collège</h4>
            <p>Journées découverte métiers, mini-stages d'observation et événements d'orientation 3ème.</p>
          </TypeCard>
          <TypeCard $color="#00C853" $border="rgba(0,200,83,0.2)">
            <Target size={28} className="icon" />
            <h4>École de formation</h4>
            <p>Stages professionnels, partenariats entreprises et insertion directe en fin de formation.</p>
          </TypeCard>
        </TypesGrid>
      </Section>
 
      <Section>
        <SectionTitle>
          <h2>En 4 étapes simples</h2>
          <p>Démarrez sans configuration complexe.</p>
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
          <h2>Prêt à accompagner vos élèves ?</h2>
          <p>Rejoignez les établissements scolaires qui font confiance à INTERNect pour l'insertion professionnelle de leurs élèves.</p>
          <Link to="/register">
            <Button variant="primary" size="large">Créer mon compte établissement <ArrowRight size={16} /></Button>
          </Link>
        </CTACard>
      </CTASection>
    </Page>
  );
}