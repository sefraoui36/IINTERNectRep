// src/pages/auth/Login.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { 
  Mail, Lock, ChevronRight, AlertCircle, Eye, EyeOff, 
  Briefcase, GraduationCap, Heart, Sparkles, Users, Star,
  Hand, Zap, ArrowRight, Building2, School, Globe
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

// ─── Animations ───────────────────────────────────────────────
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  20%       { transform: translateX(-8px); }
  40%       { transform: translateX(8px); }
  60%       { transform: translateX(-5px); }
  80%       { transform: translateX(5px); }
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

const BrandCardText = styled.span`
  font-size: 22px;
  font-weight: 700;
  color: rgba(255,255,255,0.75);

  strong { color: #FBB724; }
`;

const Stats = styled.div`
  display: flex;
  gap: 0;
  margin-top: 28px;
  border-top: 1px solid rgba(255,255,255,0.06);
  padding-top: 20px;
`;

const Stat = styled.div`
  flex: 1;
  text-align: center;
  padding: 0 16px;
  border-right: 1px solid rgba(255,255,255,0.06);

  &:last-child { border-right: none; }

  .val { font-size: 22px; font-weight: 800; color: #FBB724; }
  .lbl { font-size: 11px; color: rgba(255,255,255,0.35); margin-top: 2px; }
`;

// ─── RIGHT PANEL ──────────────────────────────────────────────
const RightPanel = styled.div`
  width: 480px;
  flex-shrink: 0;
  background: #111118;
  border-left: 1px solid rgba(255,255,255,0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 40px;
  position: relative;
`;

const FormBox = styled.div`
  width: 100%;
  max-width: 360px;
  animation: ${fadeIn} 0.5s 0.1s ease both;
`;

// ─── Tab Switcher ──────────────────────────────────────────────
const TabBar = styled.div`
  display: flex;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 12px;
  padding: 4px;
  margin-bottom: 32px;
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

const FormTitle = styled.h2`
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 6px;
  letter-spacing: -0.4px;
`;

const FormSubtitle = styled.p`
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  margin-bottom: 28px;
`;

// ─── Field ────────────────────────────────────────────────────
const FieldLabel = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: rgba(255,255,255,0.55);
  letter-spacing: 0.3px;
  margin-bottom: 7px;
`;

const ForgotLink = styled(Link)`
  font-size: 12px;
  color: #9B59E6;
  text-decoration: none;
  &:hover { text-decoration: underline; }
`;

const InputWrap = styled.div`
  position: relative;
  margin-bottom: 16px;

  .icon-left {
    position: absolute;
    left: 14px; top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.3);
    pointer-events: none;
  }

  .icon-right {
    position: absolute;
    right: 14px; top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.3);
    cursor: pointer;
    transition: color 0.2s;
    &:hover { color: rgba(255,255,255,0.7); }
  }
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 12px 14px 12px 42px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 11px;
  color: #fff;
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
  box-sizing: border-box;

  &::placeholder { color: rgba(255,255,255,0.2); }
  &:focus {
    border-color: rgba(251,183,36,0.4);
    background: rgba(255,255,255,0.06);
    box-shadow: 0 0 0 3px rgba(251,183,36,0.06);
  }
`;

const RememberRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
`;

const Checkbox = styled.input`
  width: 15px; height: 15px;
  accent-color: #FBB724;
  cursor: pointer;
`;

const RememberLabel = styled.label`
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  cursor: pointer;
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
  margin-bottom: 16px;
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
  box-shadow: 0 4px 20px rgba(251,183,36,0.25);

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 28px rgba(251,183,36,0.38);
  }

  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

const Divider = styled.div`
  display: flex; align-items: center; gap: 12px;
  color: rgba(255,255,255,0.2);
  font-size: 12px;
  margin: 20px 0;

  &::before, &::after {
    content: ''; flex: 1; height: 1px;
    background: rgba(255,255,255,0.07);
  }
`;

const SocialRow = styled.div`
  display: flex; gap: 10px;
`;

const SocialBtn = styled.button`
  flex: 1;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.03);
  color: rgba(255,255,255,0.6);
  font-size: 13px; font-weight: 500;
  cursor: pointer; transition: all 0.2s;
  display: flex; align-items: center; justify-content: center; gap: 7px;

  &:hover {
    background: rgba(255,255,255,0.07);
    border-color: rgba(255,255,255,0.15);
    color: #fff;
  }
`;

const Form = styled.form`
  animation: ${p => p.$shake ? shake : 'none'} 0.4s ease;
`;

// ─── Logo SVG (inline recreation of brand mark) ───────────────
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

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [shaking, setShaking] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const triggerShake = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 400);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const result = await login({ username: email, password });
      console.log('🔐 Résultat login:', result);
      
      // Récupérer le type d'utilisateur depuis la réponse
      const userType = result.user?.user_type || result.user_type;
      
      switch (userType) {
        case 'admin':
          navigate('/dashboard/admin');
          break;
        case 'entreprise':
          navigate('/dashboard/entreprise');
          break;
        case 'diplome':
          navigate('/dashboard/diplome');
          break;
        case 'association':
          navigate('/dashboard/association');
          break;
        case 'universite':
          navigate('/dashboard/universite');
          break;
        case 'etudiant':
          navigate('/dashboard/etudiant');
          break;
        case 'stagiaire':
          navigate('/dashboard/etudiant');
          break;
        default:
          navigate('/dashboard/etudiant');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || 'Email ou mot de passe incorrect';
      setError(errorMessage);
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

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
            Le pont d'élite entre les talents de demain et les entreprises visionnaires au Maroc.
          </Description>

          <BrandCard>
            <BrandCardLogo>
              <BrandCardIcon><BrandMark size={22} /></BrandCardIcon>
              <BrandCardText><strong>INTERN</strong>ect</BrandCardText>
            </BrandCardLogo>
            <Stats>
              <Stat><div className="val">12k+</div><div className="lbl"><Users size={10} style={{ display: 'inline', marginRight: 2 }} /> Étudiants</div></Stat>
              <Stat><div className="val">800+</div><div className="lbl"><Building2 size={10} style={{ display: 'inline', marginRight: 2 }} /> Entreprises</div></Stat>
              <Stat><div className="val">95%</div><div className="lbl"><Star size={10} style={{ display: 'inline', marginRight: 2 }} /> Satisfaction</div></Stat>
            </Stats>
          </BrandCard>
        </LeftInner>
      </LeftPanel>

      {/* ── RIGHT ── */}
      <RightPanel>
        <FormBox>
          <TabBar>
            <Tab to="/login" $active={true}>Se connecter</Tab>
            <Tab to="/register" $active={false}>S'inscrire</Tab>
          </TabBar>

          <FormTitle>Bon retour <Hand size={22} style={{ display: 'inline' }} /></FormTitle>
          <FormSubtitle>Connectez-vous pour accéder à votre espace</FormSubtitle>

          <Form onSubmit={handleSubmit} $shake={shaking}>
            <div>
              <FieldLabel>Adresse Email</FieldLabel>
              <InputWrap>
                <Mail size={15} className="icon-left" />
                <StyledInput
                  type="email"
                  placeholder="nom@exemple.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </InputWrap>
            </div>

            <div>
              <FieldLabel>
                Mot de passe
                <ForgotLink to="/forgot-password">Mot de passe oublié</ForgotLink>
              </FieldLabel>
              <InputWrap>
                <Lock size={15} className="icon-left" />
                <StyledInput
                  type={showPwd ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  style={{ paddingRight: 42 }}
                />
                <span className="icon-right" onClick={() => setShowPwd(v => !v)}>
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </span>
              </InputWrap>
            </div>

            <RememberRow>
              <Checkbox
                type="checkbox"
                id="remember"
                checked={remember}
                onChange={e => setRemember(e.target.checked)}
              />
              <RememberLabel htmlFor="remember">Se souvenir de moi</RememberLabel>
            </RememberRow>

            {error && (
              <ErrorBox><AlertCircle size={14} />{error}</ErrorBox>
            )}

            <SubmitBtn type="submit" disabled={loading}>
              {loading ? 'Connexion…' : <>SE CONNECTER <ChevronRight size={16} /></>}
            </SubmitBtn>
          </Form>

          <Divider>OU CONTINUER AVEC</Divider>

          <SocialRow>
            <SocialBtn type="button">
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </SocialBtn>
            <SocialBtn type="button">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </SocialBtn>
          </SocialRow>
        </FormBox>
      </RightPanel>
    </Page>
  );
}

export default Login;