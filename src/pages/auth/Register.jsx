import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  User, Mail, Lock, GraduationCap, Award, Briefcase, BookOpen, Clock, 
  Building2, ChevronRight, Check, Eye, EyeOff, AlertCircle, 
  Sparkles, Users, Star, Hand, ArrowRight, Zap, Target, Globe,
  Landmark
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

// ─── Animations ───────────────────────────────────────────────
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(-2deg); }
  50%       { transform: translateY(-10px) rotate(-2deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50%       { opacity: 1; transform: scale(1.05); }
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

  &::after {
    content: '';
    position: absolute;
    bottom: -80px; right: -80px;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(155,89,230,0.07) 0%, transparent 65%);
    pointer-events: none;
  }
`;

const LeftInner = styled.div`
  max-width: 400px;
  width: 100%;
  text-align: center;
  animation: ${fadeIn} 0.5s ease both;
  z-index: 1;
`;

const LogoBox = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
`;

const LogoIcon = styled.div`
  width: 56px; height: 56px;
  background: rgba(251,183,36,0.1);
  border: 1.5px solid rgba(251,183,36,0.25);
  border-radius: 16px;
  display: flex; align-items: center; justify-content: center;
  animation: ${float} 4s ease-in-out infinite;
`;

const LogoText = styled.span`
  font-size: 32px;
  font-weight: 800;
  color: #FBB724;
  letter-spacing: -1px;
`;

const Tagline = styled.div`
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  background: linear-gradient(90deg, #FBB724, #9B59E6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 20px;
`;

const Description = styled.p`
  font-size: 15px;
  color: rgba(255,255,255,0.45);
  line-height: 1.7;
  max-width: 320px;
  margin: 0 auto 40px;
`;

const BrandCard = styled.div`
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 20px;
  padding: 28px;
  animation: ${pulse} 5s ease-in-out infinite;
`;

const BrandCardLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: center;
`;

const BrandCardIcon = styled.div`
  width: 40px; height: 40px;
  background: rgba(251,183,36,0.1);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
`;

const BrandCardTextEl = styled.span`
  font-size: 22px;
  font-weight: 700;
  color: rgba(255,255,255,0.75);
  strong { color: #FBB724; }
`;

const FeatureList = styled.div`
  margin-top: 24px;
  border-top: 1px solid rgba(255,255,255,0.06);
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-align: left;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: rgba(255,255,255,0.5);

  .dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #FBB724;
    flex-shrink: 0;
  }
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
  padding: 40px;
  overflow-y: auto;
`;

const FormBox = styled.div`
  width: 100%;
  max-width: 400px;
  animation: ${fadeIn} 0.5s 0.1s ease both;
`;

// ─── Tab ──────────────────────────────────────────────────────
const TabBar = styled.div`
  display: flex;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 12px;
  padding: 4px;
  margin-bottom: 28px;
`;

const Tab = styled(Link)`
  flex: 1;
  text-align: center;
  padding: 9px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
  color: ${p => p.$active ? '#0A0A0F' : 'rgba(255,255,255,0.4)'};
  background: ${p => p.$active ? '#FBB724' : 'transparent'};
`;

// ─── Step indicator ───────────────────────────────────────────
const StepRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 24px;
`;

const StepDot = styled.div`
  height: 4px;
  border-radius: 99px;
  background: ${p => p.$active ? '#FBB724' : p.$done ? '#9B59E6' : 'rgba(255,255,255,0.1)'};
  width: ${p => p.$active ? '28px' : '14px'};
  transition: all 0.3s;
`;

const FormTitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
  letter-spacing: -0.3px;
`;

const FormSubtitle = styled.p`
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  margin-bottom: 22px;
`;

// ─── Fields ───────────────────────────────────────────────────
const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

const FieldGroup = styled.div`
  margin-bottom: 14px;
`;

const FieldLabel = styled.label`
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: rgba(255,255,255,0.45);
  letter-spacing: 0.3px;
  margin-bottom: 6px;
`;

const InputWrap = styled.div`
  position: relative;

  .icon-left {
    position: absolute;
    left: 13px; top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.25);
    pointer-events: none;
  }

  .icon-right {
    position: absolute;
    right: 13px; top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.25);
    cursor: pointer;
    transition: color 0.2s;
    &:hover { color: rgba(255,255,255,0.7); }
  }
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 11px 13px 11px 40px;
  background: rgba(255,255,255,0.04);
  border: 1px solid ${p => p.$error ? 'rgba(239,68,68,0.4)' : 'rgba(255,255,255,0.08)'};
  border-radius: 10px;
  color: #fff;
  font-size: 13px;
  outline: none;
  transition: all 0.2s;
  box-sizing: border-box;

  &::placeholder { color: rgba(255,255,255,0.18); }
  &:focus {
    border-color: ${p => p.$error ? 'rgba(239,68,68,0.5)' : 'rgba(251,183,36,0.35)'};
    background: rgba(255,255,255,0.06);
    box-shadow: 0 0 0 3px ${p => p.$error ? 'rgba(239,68,68,0.05)' : 'rgba(251,183,36,0.06)'};
  }
`;

const ErrMsg = styled.p`
  font-size: 11px;
  color: #f87171;
  margin-top: 4px;
`;

// ─── Role Grid ────────────────────────────────────────────────
const SectionLabel = styled.p`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: rgba(255,255,255,0.35);
  margin-bottom: 10px;
`;

const RoleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 4px;
`;

const RoleCard = styled.div`
  position: relative;
  border: 1.5px solid ${p => p.$selected ? p.$accent : 'rgba(255,255,255,0.07)'};
  border-radius: 11px;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  transition: all 0.2s;
  background: ${p => p.$selected ? `${p.$accent}12` : 'rgba(255,255,255,0.02)'};

  &:hover {
    border-color: ${p => p.$accent};
    background: ${p => `${p.$accent}0d`};
    transform: translateY(-1px);
  }

  .icon-wrap {
    width: 34px; height: 34px;
    border-radius: 9px;
    background: ${p => `${p.$accent}20`};
    display: flex; align-items: center; justify-content: center;
    color: ${p => p.$accent};
  }

  span {
    font-size: 11px;
    font-weight: 500;
    color: ${p => p.$selected ? '#fff' : 'rgba(255,255,255,0.4)'};
    text-align: center;
    line-height: 1.3;
  }
`;

const CheckBadge = styled.div`
  position: absolute;
  top: 5px; right: 5px;
  width: 15px; height: 15px;
  border-radius: 50%;
  background: ${p => p.$accent};
  display: flex; align-items: center; justify-content: center;
`;

// ─── Terms ────────────────────────────────────────────────────
const TermsRow = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 9px;
  cursor: pointer;
  font-size: 12px;
  color: rgba(255,255,255,0.4);
  line-height: 1.5;
  margin-bottom: 16px;

  input {
    margin-top: 2px;
    width: 14px; height: 14px;
    accent-color: #FBB724;
    flex-shrink: 0;
  }

  a {
    color: #9B59E6;
    text-decoration: none;
    &:hover { text-decoration: underline; }
  }
`;

const ErrorBox = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: rgba(239,68,68,0.08);
  border: 1px solid rgba(239,68,68,0.2);
  border-radius: 10px;
  color: #f87171;
  font-size: 13px;
  margin-bottom: 14px;
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 13px;
  border-radius: 11px;
  border: none;
  background: linear-gradient(135deg, #FBB724, #F59E0B);
  color: #0A0A0F;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  box-shadow: 0 4px 20px rgba(251,183,36,0.2);

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 28px rgba(251,183,36,0.35);
  }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

const Footer = styled.div`
  margin-top: 18px;
  text-align: center;
  font-size: 13px;
  color: rgba(255,255,255,0.35);

  a { color: #9B59E6; text-decoration: none; &:hover { text-decoration: underline; } }
`;

// ─── Data ─────────────────────────────────────────────────────
const roleOptions = [
  { value: 'etudiant',     label: 'Étudiant',    icon: GraduationCap, accent: '#9B59E6' },
  { value: 'bachelier',    label: 'Bachelier',   icon: Award,         accent: '#FBB724' },
  { value: 'stagiaire',    label: 'Stagiaire',   icon: Briefcase,     accent: '#9B59E6' },
  { value: 'diplome',      label: 'Diplômé',     icon: BookOpen,      accent: '#FBB724' },
  { value: 'universite',   label: 'Université',  icon: Landmark, accent: '#FBB724' },  // ← MODIFIÉ
  { value: 'entreprise',   label: 'Entreprise',  icon: Building2,     accent: '#FBB724' },
];

function BrandMark({ size = 28, color = '#FBB724' }) {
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

function Register() {
  const [formData, setFormData] = useState({ 
    nom: '', prenom: '', email: '', password: '', confirmPassword: '', role: '' 
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const selectRole = (value) => {
    setFormData({ ...formData, role: value });
    if (errors.role) setErrors({ ...errors, role: '' });
  };

  const validate = () => {
    const e = {};
    if (!formData.nom) e.nom = 'Requis';
    if (!formData.prenom) e.prenom = 'Requis';
    if (!formData.email) e.email = 'Requis';
    if (!formData.password) e.password = 'Requis';
    if (formData.password !== formData.confirmPassword) e.confirmPassword = 'Ne correspondent pas';
    if (!formData.role) e.role = 'Veuillez sélectionner votre profil';
    if (!acceptTerms) e.terms = "Acceptez les conditions d'utilisation";
    return e;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  const newErrors = validate();
  if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
  setLoading(true);
  try {
    const result = await register({
      username: formData.email,
      email: formData.email,
      password: formData.password,
      first_name: formData.prenom,
      last_name: formData.nom,
      user_type: formData.role,
    });
    
    // Redirection selon le type d'utilisateur
    if (formData.role === 'etudiant') {
      navigate('/register/profil', { state: { userData: formData, apiData: result } });
    } else if (formData.role === 'universite') {
      navigate('/dashboard/universite');  // ← REDIRECTION VERS DASHBOARD UNIVERSITÉ
    } else {
      navigate('/dashboard');
    }
  } catch (err) {
    setErrors({ submit: err.response?.data?.error || "Erreur lors de l'inscription" });
  } finally {
    setLoading(false);
  }
};

  const filledFields = [formData.nom, formData.prenom, formData.email, formData.password].filter(Boolean).length;
  const step = filledFields < 4 ? 0 : 1;

  return (
    <Page>
      {/* ── LEFT ── */}
      <LeftPanel>
        <LeftInner>
          <LogoBox>
            <LogoIcon><BrandMark size={30} /></LogoIcon>
            <LogoText>INTERNect</LogoText>
          </LogoBox>
          <Tagline>Career Ascent</Tagline>
          <Description>
            Rejoignez la plateforme qui connecte les talents marocains aux meilleures opportunités.
          </Description>

          <BrandCard>
            <BrandCardLogo>
              <BrandCardIcon><BrandMark size={22} /></BrandCardIcon>
              <BrandCardTextEl><strong>INTERN</strong>ect</BrandCardTextEl>
            </BrandCardLogo>
            <FeatureList>
              {[
                'Accès à +800 entreprises partenaires',
                'Offres de stages et petits jobs flexibles',
                'Événements career et networking',
                'Profil visible par les recruteurs',
              ].map((f, i) => (
                <FeatureItem key={i}>
                  <div className="dot" />
                  {f}
                </FeatureItem>
              ))}
            </FeatureList>
          </BrandCard>
        </LeftInner>
      </LeftPanel>

      {/* ── RIGHT ── */}
      <RightPanel>
        <FormBox>
          <TabBar>
            <Tab to="/login" $active={false}>Se connecter</Tab>
            <Tab to="/register" $active={true}>S'inscrire</Tab>
          </TabBar>

          <StepRow>
            <StepDot $active={step === 0} $done={step > 0} />
            <StepDot $active={step === 1} $done={false} />
          </StepRow>

          <FormTitle>Créer un compte</FormTitle>
          <FormSubtitle>Quelques secondes pour rejoindre INTERNect <Sparkles size={14} style={{ display: 'inline' }} /></FormSubtitle>

          <form onSubmit={handleSubmit}>
            <Row>
              <FieldGroup>
                <FieldLabel>Nom</FieldLabel>
                <InputWrap>
                  <User size={14} className="icon-left" />
                  <StyledInput name="nom" placeholder="Dupont" value={formData.nom} onChange={handleChange} $error={!!errors.nom} />
                </InputWrap>
                {errors.nom && <ErrMsg>{errors.nom}</ErrMsg>}
              </FieldGroup>
              <FieldGroup>
                <FieldLabel>Prénom</FieldLabel>
                <InputWrap>
                  <User size={14} className="icon-left" />
                  <StyledInput name="prenom" placeholder="Jean" value={formData.prenom} onChange={handleChange} $error={!!errors.prenom} />
                </InputWrap>
                {errors.prenom && <ErrMsg>{errors.prenom}</ErrMsg>}
              </FieldGroup>
            </Row>

            <FieldGroup>
              <FieldLabel>Email</FieldLabel>
              <InputWrap>
                <Mail size={14} className="icon-left" />
                <StyledInput name="email" type="email" placeholder="jean.dupont@email.com" value={formData.email} onChange={handleChange} $error={!!errors.email} />
              </InputWrap>
              {errors.email && <ErrMsg>{errors.email}</ErrMsg>}
            </FieldGroup>

            <Row>
              <FieldGroup>
                <FieldLabel>Mot de passe</FieldLabel>
                <InputWrap>
                  <Lock size={14} className="icon-left" />
                  <StyledInput name="password" type={showPwd ? 'text' : 'password'} placeholder="••••••••" value={formData.password} onChange={handleChange} $error={!!errors.password} style={{ paddingRight: 38 }} />
                  <span className="icon-right" onClick={() => setShowPwd(v => !v)}>
                    {showPwd ? <EyeOff size={13} /> : <Eye size={13} />}
                  </span>
                </InputWrap>
                {errors.password && <ErrMsg>{errors.password}</ErrMsg>}
              </FieldGroup>
              <FieldGroup>
                <FieldLabel>Confirmation</FieldLabel>
                <InputWrap>
                  <Lock size={14} className="icon-left" />
                  <StyledInput name="confirmPassword" type={showConfirm ? 'text' : 'password'} placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} $error={!!errors.confirmPassword} style={{ paddingRight: 38 }} />
                  <span className="icon-right" onClick={() => setShowConfirm(v => !v)}>
                    {showConfirm ? <EyeOff size={13} /> : <Eye size={13} />}
                  </span>
                </InputWrap>
                {errors.confirmPassword && <ErrMsg>{errors.confirmPassword}</ErrMsg>}
              </FieldGroup>
            </Row>

            <FieldGroup>
              <SectionLabel>Votre profil</SectionLabel>
              <RoleGrid>
                {roleOptions.map(({ value, label, icon: Icon, accent }) => (
                  <RoleCard key={value} $selected={formData.role === value} $accent={accent} onClick={() => selectRole(value)}>
                    {formData.role === value && (
                      <CheckBadge $accent={accent}><Check size={9} color="#000" strokeWidth={3} /></CheckBadge>
                    )}
                    <div className="icon-wrap"><Icon size={16} /></div>
                    <span>{label}</span>
                  </RoleCard>
                ))}
              </RoleGrid>
              {errors.role && <ErrMsg style={{ marginTop: 4 }}>{errors.role}</ErrMsg>}
            </FieldGroup>

            <TermsRow>
              <input type="checkbox" checked={acceptTerms} onChange={e => setAcceptTerms(e.target.checked)} />
              J'accepte les <a href="#">conditions d'utilisation</a> de INTERNect
            </TermsRow>
            {errors.terms && <ErrMsg style={{ marginTop: -10, marginBottom: 10 }}>{errors.terms}</ErrMsg>}
            {errors.submit && <ErrorBox><AlertCircle size={14} />{errors.submit}</ErrorBox>}

            <SubmitBtn type="submit" disabled={loading}>
              {loading ? 'Inscription…' : <>Continuer <ChevronRight size={16} /></>}
            </SubmitBtn>
          </form>

          <Footer>
            <p>Déjà membre ? <Link to="/login">Se connecter</Link></p>
          </Footer>
        </FormBox>
      </RightPanel>
    </Page>
  );
}

export default Register;