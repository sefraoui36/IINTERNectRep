import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import {
  Heart, Users, Calendar, FileText, BarChart2,
  ArrowRight, Globe, ChevronRight, Download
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
  background: radial-gradient(circle at 50% 40%, rgba(155,89,230,0.09) 0%, rgba(255,193,7,0.04) 50%, transparent 70%);
  pointer-events: none;
`;
 
const HeroContent = styled.div`
  max-width: 760px;
  animation: ${fadeUp} 0.5s ease both;
  h1 {
    font-size: clamp(36px, 5vw, 56px); font-weight: 700;
    line-height: 1.15; margin-bottom: 20px;
    span { color: ${p => p.theme.purple.secondary}; }
  }
  p { font-size: 18px; color: ${p => p.theme.text.secondary}; margin-bottom: 36px; line-height: 1.6; }
`;
 
const HeroBtns = styled.div`display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;`;
 
const HeroBadge = styled.div`
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 14px;
  background: rgba(155,89,230,0.12); border: 1px solid rgba(155,89,230,0.3);
  border-radius: 20px; font-size: 13px;
  color: ${p => p.theme.purple.secondary}; margin-bottom: 20px;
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
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 24px; max-width: 1100px; margin: 0 auto;
  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;
 
const FeatCard = styled(GlassCard)`
  padding: 28px 24px;
  .icon-wrap {
    width: 48px; height: 48px; border-radius: 12px;
    background: rgba(155,89,230,0.12);
    display: flex; align-items: center; justify-content: center;
    color: ${p => p.theme.purple.secondary}; margin-bottom: 16px;
  }
  h3 { font-size: 17px; font-weight: 600; margin-bottom: 8px; }
  p  { font-size: 14px; color: ${p => p.theme.text.secondary}; line-height: 1.6; }
`;
 
const ImpactGrid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 20px; max-width: 900px; margin: 0 auto;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;
 
const ImpactCard = styled(GlassCard)`
  padding: 28px 24px; text-align: center;
  border-left: 3px solid ${p => p.$accent};
  h4 { font-size: 18px; font-weight: 600; margin-bottom: 8px; color: ${p => p.$accent}; }
  p  { font-size: 13px; color: ${p => p.theme.text.secondary}; line-height: 1.5; }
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
    background: ${p => p.theme.purple.primary}; color: white;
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
  background: rgba(155,89,230,0.04); border-color: rgba(155,89,230,0.2);
  h2 { font-size: 32px; font-weight: 700; margin-bottom: 12px; }
  p  { color: ${p => p.theme.text.secondary}; margin-bottom: 28px; font-size: 16px; }
`;
 
const features = [
  { icon: Calendar,   title: 'Créez des événements',        desc: 'Salons, conférences, job fairs, ateliers — publiez et gérez vos événements en quelques minutes.' },
  { icon: Users,      title: "Gestion des participants',    desc: 'Suivez les inscriptions, confirmez les présences, gérez les listes d'attente."},
  { icon: Download,   title: 'Export multi-format',         desc: 'Exportez vos listes de participants en CSV, PDF ou Excel pour vos rapports et bilans.' },
  { icon: BarChart2,  title: 'Statistiques d\'impact',      desc: 'Mesurez l\'impact de chaque événement : inscriptions, taux de présence, profils participants.' },
  { icon: Globe,      title: 'Visibilité nationale',        desc: 'Vos événements visibles par des milliers de jeunes professionnels à travers tout le Maroc.' },
  { icon: FileText,   title: 'Communication intégrée',      desc: 'Envoyez des confirmations et rappels par email directement depuis la plateforme.' },
];
 
const steps = [
  { num: 1, title: 'Créez votre profil',    desc: 'Renseignez votre association, mission et contacts.' },
  { num: 2, title: 'Publiez un événement',  desc: 'Titre, date, lieu, capacité en quelques minutes.' },
  { num: 3, title: 'Gérez les inscrits',    desc: 'Confirmez, contactez et suivez les participants.' },
  { num: 4, title: 'Mesurez votre impact',  desc: 'Statistiques et exports pour vos bilans.' },
];
 
export default function AssociationPublic() {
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
          <HeroBadge><Heart size={14} /> Pour les Associations</HeroBadge>
          <h1>Amplifiez votre <span>impact social</span> au Maroc</h1>
          <p>Organisez des événements, gérez vos participants et mesurez votre impact. INTERNect donne à votre association les outils d'une grande organisation.</p>
          <HeroBtns>
            <Link to="/register"><Button variant="primary" size="large">Rejoindre la plateforme <ChevronRight size={16} /></Button></Link>
            <Link to="/login"><Button variant="outline" size="large">Se connecter</Button></Link>
          </HeroBtns>
        </HeroContent>
      </Hero>
 
      <StatsSection>
        <StatsGrid>
          {[
            { value: '85+',    label: 'Associations partenaires' },
            { value: '5 000+', label: 'Participants accompagnés' },
            { value: '220+',   label: 'Événements organisés' },
            { value: '96%',    label: 'Taux de satisfaction' },
          ].map((s, i) => <StatCard key={i}><div className="value">{s.value}</div><div className="label">{s.label}</div></StatCard>)}
        </StatsGrid>
      </StatsSection>
 
      <Section>
        <SectionTitle>
          <h2>Tout pour gérer vos événements</h2>
          <p>Des outils professionnels adaptés aux besoins des associations.</p>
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
          <h2>Votre impact, amplifié</h2>
          <p>INTERNect vous connecte aux bons profils pour maximiser votre portée.</p>
          <div className="bar" />
        </SectionTitle>
        <ImpactGrid>
          <ImpactCard $accent="#FFC107">
            <h4>Insertion emploi</h4>
            <p>Connectez les demandeurs d'emploi de longue durée aux entreprises locales via vos événements.</p>
          </ImpactCard>
          <ImpactCard $accent="#9B59E6">
            <h4>Développement social</h4>
            <p>Organisez des ateliers de montée en compétences pour les publics éloignés de l'emploi.</p>
          </ImpactCard>
          <ImpactCard $accent="#00C853">
            <h4>Networking solidaire</h4>
            <p>Créez des ponts entre professionnels établis et jeunes en recherche d'opportunités.</p>
          </ImpactCard>
        </ImpactGrid>
      </Section>
 
      <Section>
        <SectionTitle>
          <h2>Démarrez en 4 étapes</h2>
          <p>Aucune compétence technique requise.</p>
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
          <h2>Rejoignez l'écosystème INTERNect</h2>
          <p>Des centaines d'associations marocaines font déjà confiance à INTERNect pour organiser leurs événements et amplifier leur impact.</p>
          <Link to="/register">
            <Button variant="primary" size="large">Créer mon compte association <ArrowRight size={16} /></Button>
          </Link>
        </CTACard>
      </CTASection>
    </Page>
  );
}