import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { ArrowLeft, ArrowRight, Check, GraduationCap, Briefcase, Star, Sparkles, Users, Target, Zap, Heart, Code, Globe, Rocket, Palette, Gamepad, BookOpen, Monitor, TrendingUp } from 'lucide-react';
import API from '../../services/api';

// ─── Animations ───────────────────────────────────────────────
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const fadeSlide = keyframes`
  from { opacity: 0; transform: translateX(20px); }
  to   { opacity: 1; transform: translateX(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(-2deg); }
  50%       { transform: translateY(-10px) rotate(-2deg); }
`;

// ─── Layout ───────────────────────────────────────────────────
const Page = styled.div`
  min-height: 100vh;
  display: flex;
  background: #0A0A0F;
`;

// ─── LEFT PANEL ───────────────────────────────────────────────
const LeftPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -100px; left: -100px;
    width: 400px; height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(251,183,36,0.07) 0%, transparent 65%);
    pointer-events: none;
  }
`;

const LeftInner = styled.div`
  max-width: 380px;
  width: 100%;
  z-index: 1;
  animation: ${fadeIn} 0.5s ease both;
`;

const LogoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
`;

const LogoIcon = styled.div`
  width: 48px; height: 48px;
  background: rgba(251,183,36,0.1);
  border: 1.5px solid rgba(251,183,36,0.25);
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  animation: ${float} 4s ease-in-out infinite;
`;

const LogoText = styled.span`
  font-size: 26px;
  font-weight: 800;
  color: #FBB724;
  letter-spacing: -0.8px;
`;

const LeftTitle = styled.h2`
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.5px;
  margin-bottom: 12px;
  line-height: 1.3;

  span {
    background: linear-gradient(90deg, #FBB724, #F59E0B);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const LeftDesc = styled.p`
  font-size: 14px;
  color: rgba(255,255,255,0.4);
  line-height: 1.7;
  margin-bottom: 36px;
`;

// ─── Step Timeline ────────────────────────────────────────────
const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

const TimelineStep = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  position: relative;
`;

const TimelineLine = styled.div`
  position: absolute;
  left: 15px;
  top: 32px;
  width: 2px;
  height: calc(100% - 4px);
  background: ${p => p.$done ? 'rgba(155,89,230,0.4)' : 'rgba(255,255,255,0.06)'};
`;

const TimelineCircle = styled.div`
  width: 32px; height: 32px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700;
  transition: all 0.3s;
  background: ${p =>
    p.$done ? '#9B59E6' :
    p.$active ? 'rgba(251,183,36,0.15)' :
    'rgba(255,255,255,0.05)'};
  border: 1.5px solid ${p =>
    p.$done ? '#9B59E6' :
    p.$active ? '#FBB724' :
    'rgba(255,255,255,0.1)'};
  color: ${p =>
    p.$done ? '#fff' :
    p.$active ? '#FBB724' :
    'rgba(255,255,255,0.3)'};
  margin-bottom: 28px;
`;

const TimelineContent = styled.div`
  padding-top: 5px;
  margin-bottom: 28px;
`;

const TimelineLabel = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${p => p.$active ? '#fff' : 'rgba(255,255,255,0.35)'};
  transition: color 0.3s;
`;

const TimelineSub = styled.div`
  font-size: 12px;
  color: rgba(255,255,255,0.25);
  margin-top: 2px;
`;

// ─── RIGHT PANEL ──────────────────────────────────────────────
const RightPanel = styled.div`
  width: 520px;
  flex-shrink: 0;
  background: #111118;
  border-left: 1px solid rgba(255,255,255,0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 40px;
  overflow-y: auto;
`;

const FormBox = styled.div`
  width: 100%;
  max-width: 400px;
`;

// ─── Progress bar ─────────────────────────────────────────────
const ProgressWrap = styled.div`
  margin-bottom: 28px;
`;

const ProgressLabels = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const ProgLabel = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: ${p => p.$active ? '#FBB724' : 'rgba(255,255,255,0.25)'};
  transition: color 0.3s;
`;

const ProgressBar = styled.div`
  height: 3px;
  background: rgba(255,255,255,0.07);
  border-radius: 99px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, #FBB724, #9B59E6);
  width: ${p => p.$pct}%;
  transition: width 0.4s ease;
`;

// ─── Step Content ─────────────────────────────────────────────
const StepContent = styled.div`
  animation: ${fadeSlide} 0.3s ease both;
`;

const StepTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.3px;
  margin-bottom: 6px;
`;

const StepDesc = styled.p`
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  margin-bottom: 22px;
  line-height: 1.5;
`;

const StyledSelect = styled.select`
  width: 100%;
  padding: 12px 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 11px;
  color: #fff;
  font-size: 14px;
  outline: none;
  cursor: pointer;
  transition: all 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.3)' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;

  option { background: #1a1a2e; }

  &:focus {
    border-color: rgba(251,183,36,0.35);
    background-color: rgba(255,255,255,0.06);
    box-shadow: 0 0 0 3px rgba(251,183,36,0.06);
  }
`;

// ─── Interest Pills ───────────────────────────────────────────
const InterestsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
`;

const InterestPill = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 99px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: 1.5px solid ${p => p.$active ? 'rgba(251,183,36,0.5)' : 'rgba(255,255,255,0.08)'};
  background: ${p => p.$active ? 'rgba(251,183,36,0.1)' : 'rgba(255,255,255,0.02)'};
  color: ${p => p.$active ? '#FBB724' : 'rgba(255,255,255,0.45)'};

  &:hover {
    border-color: rgba(251,183,36,0.35);
    color: #FBB724;
    background: rgba(251,183,36,0.07);
  }
`;

// ─── Actions ──────────────────────────────────────────────────
const Actions = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid rgba(255,255,255,0.06);
`;

const BackBtn = styled.button`
  display: flex; align-items: center; gap: 8px;
  padding: 11px 20px;
  border-radius: 11px;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.04);
  color: rgba(255,255,255,0.5);
  font-size: 14px; font-weight: 600;
  cursor: pointer; transition: all 0.2s;

  &:hover {
    background: rgba(255,255,255,0.08);
    border-color: rgba(255,255,255,0.2);
    color: #fff;
  }
`;

const NextBtn = styled.button`
  display: flex; align-items: center; gap: 8px;
  padding: 11px 24px;
  border-radius: 11px;
  border: none;
  background: linear-gradient(135deg, #FBB724, #F59E0B);
  color: #0A0A0F;
  font-size: 14px; font-weight: 700;
  cursor: pointer; transition: all 0.2s;
  box-shadow: 0 4px 16px rgba(251,183,36,0.2);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 24px rgba(251,183,36,0.35);
  }
`;

// ─── Data ─────────────────────────────────────────────────────
const steps = [
  { label: 'Situation', sub: 'Votre statut actuel' },
  { label: 'Études',    sub: 'Niveau académique' },
  { label: 'Expérience',sub: 'Années de travail' },
  { label: 'Intérêts',  sub: 'Domaines préférés' },
];

const interestsList = ['Management', 'Engineering', 'IT / Informatique', 'Marketing', 'Finance', 'Logistics', 'Commerce', 'Droit', 'Santé', 'Design', 'Éducation', 'Communication'];

function BrandMark({ size = 24, color = '#FBB724' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="8" cy="28" r="5" stroke={color} strokeWidth="2.5" />
      <circle cx="22" cy="28" r="5" stroke={color} strokeWidth="2.5" />
      <circle cx="9" cy="28" r="1.5" fill={color} />
      <circle cx="14" cy="28" r="1.5" fill={color} />
      <circle cx="19" cy="28" r="1.5" fill={color} />
      <path d="M22 28 Q28 20 34 10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M29 8 L35 10 L33 16" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RegisterProfil() {
  const location = useLocation();
  const navigate = useNavigate();
  const userData = location.state?.userData || {};
  const apiData = location.state?.apiData || {};

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [profilData, setProfilData] = useState({ 
    situation: '', 
    niveauEtudes: '', 
    experience: '', 
    interests: [] 
  });

  const toggleInterest = (i) => setProfilData(p => ({
    ...p,
    interests: p.interests.includes(i) ? p.interests.filter(x => x !== i) : [...p.interests, i],
  }));

  const handleNext = async () => {
    if (step < 4) {
      setStep(s => s + 1);
    } else {
      // Sauvegarder le profil complet
      setLoading(true);
      try {
        await API.put('/users/profile/update/', {
          situation: profilData.situation,
          niveau_etudes: profilData.niveauEtudes,
          experience: profilData.experience,
          interets: profilData.interests.join(',')
        });
        navigate('/dashboard/etudiant');
      } catch (error) {
        console.error('Erreur sauvegarde profil:', error);
        alert('Erreur lors de la sauvegarde du profil');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBack = () => { 
    if (step > 1) setStep(s => s - 1); 
    else navigate('/register'); 
  };

  const progress = (step / 4) * 100;

  return (
    <Page>
      {/* ── LEFT ── */}
      <LeftPanel>
        <LeftInner>
          <LogoRow>
            <LogoIcon><BrandMark size={26} /></LogoIcon>
            <LogoText>INTERNect</LogoText>
          </LogoRow>

          <LeftTitle>
            Complétez votre <span>profil</span>
          </LeftTitle>
          <LeftDesc>
            Ces informations nous aident à vous proposer des offres et événements parfaitement adaptés à votre parcours.
          </LeftDesc>

          <Timeline>
            {steps.map((s, i) => {
              const num = i + 1;
              const isActive = step === num;
              const isDone = step > num;
              const isLast = i === steps.length - 1;
              return (
                <div key={s.label} style={{ position: 'relative' }}>
                  {!isLast && <TimelineLine $done={isDone} />}
                  <div style={{ display: 'flex', gap: 14 }}>
                    <TimelineCircle $active={isActive} $done={isDone}>
                      {isDone ? <Check size={14} /> : num}
                    </TimelineCircle>
                    <TimelineContent>
                      <TimelineLabel $active={isActive || isDone}>{s.label}</TimelineLabel>
                      <TimelineSub>{s.sub}</TimelineSub>
                    </TimelineContent>
                  </div>
                </div>
              );
            })}
          </Timeline>
        </LeftInner>
      </LeftPanel>

      {/* ── RIGHT ── */}
      <RightPanel>
        <FormBox>
          <ProgressWrap>
            <ProgressLabels>
              {steps.map((s, i) => (
                <ProgLabel key={s.label} $active={step >= i + 1}>{s.label}</ProgLabel>
              ))}
            </ProgressLabels>
            <ProgressBar><ProgressFill $pct={progress} /></ProgressBar>
          </ProgressWrap>

          {step === 1 && (
            <StepContent key="1">
              <StepTitle><Briefcase size={18} style={{ display: 'inline', marginRight: 8 }} /> Quelle est votre situation ?</StepTitle>
              <StepDesc>Sélectionnez votre statut actuel pour personnaliser votre expérience.</StepDesc>
              <StyledSelect value={profilData.situation} onChange={e => setProfilData({ ...profilData, situation: e.target.value })}>
                <option value="">Sélectionnez votre situation</option>
                <option value="student">Étudiant (lycée / université)</option>
                <option value="bachelor">Bachelier récent</option>
                <option value="intern">Stagiaire (stage obligatoire)</option>
                <option value="graduate">Diplômé</option>
                <option value="longTerm">Sans emploi depuis +6 mois</option>
              </StyledSelect>
            </StepContent>
          )}

          {step === 2 && (
            <StepContent key="2">
              <StepTitle><GraduationCap size={18} style={{ display: 'inline', marginRight: 8 }} /> Niveau d'études</StepTitle>
              <StepDesc>Votre niveau académique nous aide à filtrer les offres adaptées.</StepDesc>
              <StyledSelect value={profilData.niveauEtudes} onChange={e => setProfilData({ ...profilData, niveauEtudes: e.target.value })}>
                <option value="">Sélectionnez votre niveau</option>
                <option value="highschool">Lycée</option>
                <option value="baccalaureate">Baccalauréat</option>
                <option value="bac2">Bac+2 (DEUG, DUT, BTS)</option>
                <option value="bac3">Bac+3 (Licence)</option>
                <option value="bac5">Bac+5 (Master, Ingénieur)</option>
                <option value="bac8">Bac+8 (Doctorat)</option>
              </StyledSelect>
            </StepContent>
          )}

          {step === 3 && (
            <StepContent key="3">
              <StepTitle><Star size={18} style={{ display: 'inline', marginRight: 8 }} /> Expérience professionnelle</StepTitle>
              <StepDesc>Vos années d'expérience permettent d'affiner les recommandations.</StepDesc>
              <StyledSelect value={profilData.experience} onChange={e => setProfilData({ ...profilData, experience: e.target.value })}>
                <option value="">Sélectionnez votre expérience</option>
                <option value="0">0 an (aucune expérience)</option>
                <option value="less2">Moins de 2 ans</option>
                <option value="2-5">2 à 5 ans</option>
                <option value="5-10">5 à 10 ans</option>
                <option value="plus10">Plus de 10 ans</option>
              </StyledSelect>
            </StepContent>
          )}

          {step === 4 && (
            <StepContent key="4">
              <StepTitle><Heart size={18} style={{ display: 'inline', marginRight: 8 }} /> Centres d'intérêt</StepTitle>
              <StepDesc>Choisissez les domaines qui vous passionnent (plusieurs choix possibles).</StepDesc>
              <InterestsGrid>
                {interestsList.map(interest => (
                  <InterestPill
                    key={interest}
                    type="button"
                    $active={profilData.interests.includes(interest)}
                    onClick={() => toggleInterest(interest)}
                  >
                    {profilData.interests.includes(interest) && <Check size={12} />}
                    {interest}
                  </InterestPill>
                ))}
              </InterestsGrid>
            </StepContent>
          )}

          <Actions>
            <BackBtn type="button" onClick={handleBack}>
              <ArrowLeft size={15} />
              {step === 1 ? 'Retour' : 'Précédent'}
            </BackBtn>
            <NextBtn type="button" onClick={handleNext} disabled={loading}>
              {loading ? 'Enregistrement...' : (step === 4 ? 'Terminer' : 'Suivant')}
              <ArrowRight size={15} />
            </NextBtn>
          </Actions>
        </FormBox>
      </RightPanel>
    </Page>
  );
}

export default RegisterProfil;