// src/pages/dashboard/etudiant/EtudiantPetitsJobs.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import Select from 'react-select';
import { 
  LayoutDashboard, Briefcase, Calendar, FileText, User, MapPin, 
  Clock, Search, ChevronLeft, ChevronRight, X, SlidersHorizontal, 
  TrendingUp, Sparkles, Star, DollarSign,
  GraduationCap, Zap, Target, Bell, Settings
} from 'lucide-react';
import { Sidebar } from '../../../components/Layout/Sidebar.jsx';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import API from '../../../services/api';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';

// ─── Animations ───────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(25px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
`;

const glowPulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(155, 89, 230, 0.4); }
  50% { box-shadow: 0 0 0 12px rgba(155, 89, 230, 0); }
`;

// ─── Layout ───────────────────────────────────────────────────
const Container = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.background};
  position: relative;
  overflow-x: hidden;

  &::before {
    content: '';
    position: fixed;
    top: -200px;
    right: -200px;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(155, 89, 230, 0.07) 0%, transparent 65%);
    pointer-events: none;
    z-index: 0;
    animation: ${float} 20s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: fixed;
    bottom: -150px;
    left: 100px;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(89, 168, 230, 0.05) 0%, transparent 65%);
    pointer-events: none;
    z-index: 0;
    animation: ${float} 15s ease-in-out infinite reverse;
  }
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 28px 36px 48px;
  position: relative;
  z-index: 1;
`;

const FloatingShape = styled.div`
  position: fixed;
  width: ${p => p.size || '100px'};
  height: ${p => p.size || '100px'};
  background: ${p => p.$bg || 'rgba(155, 89, 230, 0.03)'};
  border-radius: ${p => p.radius || '50%'};
  top: ${p => p.$top || 'auto'};
  bottom: ${p => p.$bottom || 'auto'};
  left: ${p => p.$left || 'auto'};
  right: ${p => p.$right || 'auto'};
  z-index: 0;
  pointer-events: none;
  animation: ${float} ${p => p.$duration || '15s'} ease-in-out infinite;
  backdrop-filter: blur(5px);
`;

// ─── Top Bar ──────────────────────────────────────────────────
const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  animation: ${fadeUp} 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
`;

const PageTitle = styled.div`
  h1 {
    font-size: 26px;
    font-weight: 700;
    background: linear-gradient(135deg, #FFC107, #F9D423);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    display: inline-block;
    letter-spacing: -0.5px;
  }
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-top: 10px;
  }
`;

const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  padding: 8px 16px;
  width: 240px;
  transition: all 0.3s;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'};
    border-color: rgba(89, 168, 230, 0.4);
    transform: translateY(-1px);
  }

  span {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }

  svg { color: ${p => p.theme.text.secondary}; }
`;

const NotifBtn = styled.button`
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.3s;

  &:hover {
    background: rgba(89, 168, 230, 0.12);
    border-color: rgba(89, 168, 230, 0.4);
    color: ${p => p.theme.text.primary};
    transform: translateY(-1px);
  }

  &::after {
    content: '';
    position: absolute;
    top: 10px;
    right: 10px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #59A8E6;
    border: 2px solid ${p => p.theme.background};
    animation: ${pulse} 2s infinite;
  }
`;

const SettingsBtn = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  transition: all 0.3s;

  &:hover {
    background: rgba(89, 168, 230, 0.12);
    border-color: rgba(89, 168, 230, 0.4);
    color: ${p => p.theme.text.primary};
    transform: translateY(-1px);
  }
`;

const ResultCount = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: rgba(52, 211, 153, 0.1);
  border: 1px solid rgba(52, 211, 153, 0.2);
  border-radius: 40px;
  
  span {
    font-size: 13px;
    color: #34D399;
    strong {
      color: #34D399;
      font-weight: 700;
    }
  }
`;

// ─── Welcome Card ─────────────────────────────────────────────
const WelcomeCard = styled.div`
  background: linear-gradient(135deg, rgba(155, 89, 230, 0.12) 0%, rgba(89, 130, 230, 0.06) 50%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(155, 89, 230, 0.2);
  border-radius: 20px;
  padding: 20px 28px;
  margin-bottom: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  animation: ${fadeUp} 0.5s 0.05s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
    animation: ${shimmer} 3s infinite;
  }
`;

const WelcomeText = styled.div`
  h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${p => p.theme.text.primary};
  }
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
  }
`;

const WelcomeBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 18px;
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.2);
  border-radius: 40px;
  animation: ${glowPulse} 2s infinite;
  
  .zap-icon {
    animation: ${pulse} 1s infinite;
  }
  
  span {
    font-size: 14px;
    font-weight: 600;
    color: #FBB724;
  }
`;

// ─── Stats Grid ───────────────────────────────────────────────
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 28px;
`;

const StatCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 18px;
  display: flex;
  align-items: center;
  gap: 14px;
  transition: all 0.3s;
  animation: ${fadeUp} 0.5s ${p => p.$delay} both;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(155, 89, 230, 0.3);
    transform: translateY(-2px);
  }
`;

const StatIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.12)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color || '#9B59E6'};
`;

const StatInfo = styled.div`
  flex: 1;
  .value {
    font-size: 24px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    line-height: 1;
    margin-bottom: 4px;
  }
  .label {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
`;

const StatTrend = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #34D399;
  margin-top: 6px;
`;

// ─── Filter Bar ───────────────────────────────────────────────
const FilterBar = styled.div`
  margin-bottom: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-end;
  animation: ${fadeUp} 0.5s 0.1s both;
  padding: 24px;
  position: relative;
  overflow: visible;
  z-index: 10;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(155, 89, 230, 0.5), transparent);
  }
`;

const SearchWrap = styled.div`
  position: relative;
  flex: 1;
  min-width: 220px;
  align-self: flex-end;

  svg {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: ${p => p.theme.text.secondary};
    z-index: 1;
    transition: color 0.2s;
    pointer-events: none;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 11px 16px 11px 42px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
  font-weight: 500;
  height: 44px;
  box-sizing: border-box;

  &::placeholder { 
    color: ${p => p.theme.text.disabled};
    font-weight: 400;
  }
  &:focus {
    border-color: #FBB724;
    background: ${p => p.theme.surfaceHover};
    box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.15);
  }
  &:hover {
    border-color: rgba(155, 89, 230, 0.5);
    background: ${p => p.theme.surfaceHover};
  }
`;

const FilterGroup = styled.div`
  flex: 1;
  min-width: 150px;

  label {
    display: block;
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 8px;
    text-transform: uppercase;
    font-weight: 600;
    letter-spacing: 0.8px;
  }
`;

// Styles personnalisés pour react-select - VERSION DYNAMIQUE
const getCustomSelectStyles = (isDark) => ({
  control: (base, { isFocused }) => ({
    ...base,
    backgroundColor: isFocused ? (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)') : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'),
    background: isFocused ? (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)') : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'),
    borderColor: isFocused ? '#FBB724' : (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'),
    borderRadius: '12px',
    padding: '2px 4px',
    cursor: 'pointer',
    boxShadow: isFocused ? '0 0 0 3px rgba(251, 191, 36, 0.15)' : 'none',
    minHeight: '44px',
    '&:hover': {
      borderColor: '#9B59E6',
    }
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: isDark ? 'rgba(18, 18, 35, 0.97)' : 'rgba(255, 255, 255, 0.97)',
    background: isDark ? 'rgba(18, 18, 35, 0.97)' : 'rgba(255, 255, 255, 0.97)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderRadius: '12px',
    border: `1px solid ${isDark ? 'rgba(155, 89, 230, 0.2)' : 'rgba(155, 89, 230, 0.3)'}`,
    overflow: 'hidden',
    zIndex: 9999,
    marginTop: '8px',
    boxShadow: '0 16px 40px rgba(0,0,0,0.2)',
  }),
  menuList: (base) => ({
    ...base,
    padding: '4px',
    maxHeight: '200px',
    overflowY: 'auto',
    backgroundColor: 'transparent',
    background: 'transparent',
    '&::-webkit-scrollbar': { width: '4px' },
    '&::-webkit-scrollbar-track': { background: 'transparent' },
    '&::-webkit-scrollbar-thumb': { background: 'rgba(155, 89, 230, 0.5)', borderRadius: '4px' }
  }),
  option: (base, { isFocused, isSelected }) => ({
    ...base,
    backgroundColor: isSelected ? 'rgba(155, 89, 230, 0.85)' : isFocused ? (isDark ? 'rgba(155, 89, 230, 0.15)' : 'rgba(155, 89, 230, 0.1)') : 'transparent',
    background: isSelected ? 'rgba(155, 89, 230, 0.85)' : isFocused ? (isDark ? 'rgba(155, 89, 230, 0.15)' : 'rgba(155, 89, 230, 0.1)') : 'transparent',
    color: isSelected ? '#fff' : (isDark ? '#fff' : '#1A1A1A'),
    padding: '10px 14px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '13px',
    '&:active': { backgroundColor: 'rgba(123, 63, 202, 0.7)' }
  }),
  singleValue: (base) => ({ ...base, color: isDark ? '#fff' : '#1A1A1A', fontSize: '13px' }),
  dropdownIndicator: (base) => ({
    ...base,
    color: 'rgba(155, 89, 230, 0.7)',
    padding: '0 6px',
    '&:hover': { color: '#FBB724' }
  }),
  clearIndicator: (base) => ({
    ...base,
    color: isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)',
    padding: '0 4px',
    '&:hover': { color: '#FF6B6B' }
  }),
  indicatorSeparator: (base) => ({
    ...base,
    backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)',
  }),
  placeholder: (base) => ({ ...base, color: isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.4)', fontSize: '13px' }),
  input: (base) => ({ ...base, color: isDark ? '#fff' : '#1A1A1A', fontSize: '13px' }),
  valueContainer: (base) => ({ ...base, padding: '2px 8px' }),
});

const ActiveTagsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
  width: 100%;
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 24px;
  border-radius: 12px;
  border: 1px solid rgba(155,89,230,0.4);
  background: rgba(155,89,230,0.12);
  color: #9B59E6;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  height: 44px;
  white-space: nowrap;

  &:hover {
    background: rgba(155,89,230,0.25);
    border-color: rgba(155,89,230,0.7);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(155,89,230,0.2);
  }
  &:active { transform: translateY(0); }
`;

const ActiveTag = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  background: rgba(155,89,230,0.1);
  border: 1px solid rgba(155,89,230,0.2);
  border-radius: 30px;
  font-size: 12px;
  color: #9B59E6;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(155,89,230,0.2);
    transform: scale(1.02);
  }
`;

const villeOptions = [
  { value: '', label: 'Toutes les villes' },
  { value: 'casablanca', label: 'Casablanca' },
  { value: 'rabat', label: 'Rabat' },
  { value: 'tanger', label: 'Tanger' },
];

const typeOptions = [
  { value: '', label: 'Tous les types' },
  { value: 'Weekend', label: 'Weekend' },
  { value: 'Soirée', label: 'Soirée' },
  { value: 'Flexible', label: 'Flexible' },
];

const domainOptions = [
  { value: '', label: 'Tous domaines' },
  { value: 'vente', label: 'Vente' },
  { value: 'support', label: 'Support' },
  { value: 'enseignement', label: 'Enseignement' },
];

// ─── Jobs Grid ────────────────────────────────────────────────
const JobsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 36px;
  
  @media (max-width: 1200px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 768px)  { grid-template-columns: 1fr; }
`;

const JobCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 22px;
  transition: all 0.4s;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  animation: ${fadeUp} 0.5s ${p => p.$delay} cubic-bezier(0.2, 0.9, 0.4, 1.1) both;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, #9B59E6, #7B3FCA);
    transform: translateX(-100%);
    transition: transform 0.4s ease;
  }

  &:hover {
    background: ${p => p.theme.surfaceHover};
    border-color: rgba(155,89,230,0.3);
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.25);
    &::before { transform: translateX(0); }
  }

  &:hover .apply-btn {
    opacity: 1;
    transform: translateY(0);
  }
`;

const JobHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 14px;
`;

const CompanyLogo = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.12)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  color: ${p => p.$color || '#9B59E6'};
  letter-spacing: -0.5px;
  flex-shrink: 0;
  transition: transform 0.2s;
  ${JobCard}:hover & { transform: scale(1.05); }
`;

const TypeBadge = styled.span`
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
  background: ${p => p.$bg};
  color: ${p => p.$color};
`;

const JobTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;
  line-height: 1.3;
  transition: color 0.2s;
  ${JobCard}:hover & { color: #9B59E6; }
`;

const JobCompany = styled.p`
  font-size: 13px;
  color: ${p => p.theme.text.secondary};
  margin-bottom: 12px;
`;

const JobMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 15px;
`;

const MetaChip = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: ${p => p.theme.text.secondary};
  svg { opacity: 0.6; }
`;

const Divider = styled.div`
  height: 1px;
  background: ${p => p.theme.border};
  margin-bottom: 15px;
`;

const JobSalary = styled.div`
  font-size: 16px;
  font-weight: 700;
  background: linear-gradient(90deg, #9B59E6, #7B8FE6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 5px;
`;

const ApplyBtn = styled.button`
  width: 100%;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid rgba(155,89,230,0.3);
  background: rgba(155,89,230,0.08);
  color: #9B59E6;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  opacity: 0;
  transform: translateY(5px);

  &:hover {
    background: rgba(155,89,230,0.18);
    border-color: rgba(155,89,230,0.5);
    transform: translateY(-1px);
  }
`;

// ─── Pagination ───────────────────────────────────────────────
const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  animation: ${fadeUp} 0.4s ease both;
`;

const PageBtn = styled.button`
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  border: 1px solid ${p => p.$active ? 'rgba(155,89,230,0.5)' : p.theme.border};
  background: ${p => p.$active ? 'rgba(155,89,230,0.18)' : p.theme.surface};
  color: ${p => p.$active ? '#9B59E6' : p.theme.text.secondary};
  font-size: 13px;
  font-weight: ${p => p.$active ? '700' : '400'};
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background: rgba(155,89,230,0.12);
    border-color: rgba(155,89,230,0.35);
    color: #9B59E6;
    transform: translateY(-2px);
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    transform: none;
  }
`;

// ─── Component ────────────────────────────────────────────────
function EtudiantPetitsJobs() {
  const { user: authUser } = useAuth();
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({ postules: 0, note: 0, tauxReponse: 0 });
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ ville: '', type: '', domain: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const customSelectStyles = getCustomSelectStyles(isDark);

  const user = { 
    name: authUser?.first_name + ' ' + authUser?.last_name || 'Ahmed Alaoui', 
    role: 'Étudiant • Bac+3' 
  };
  
  const navItems = [
    { path: '/dashboard/etudiant',              icon: LayoutDashboard, label: 'Tableau de bord' },
    { path: '/dashboard/etudiant/petits-jobs',  icon: Briefcase,       label: 'Petits jobs' },
    { path: '/dashboard/etudiant/evenements',   icon: Calendar,        label: 'Événements' },
    { path: '/dashboard/etudiant/universites',  icon: GraduationCap,   label: 'Universités' },
    { path: '/dashboard/etudiant/candidatures', icon: FileText,        label: 'Mes candidatures' },
  ];

  useEffect(() => {
    fetchJobs();
    fetchStats();
  }, [filters, search]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      let url = '/offres/list/';
      const params = new URLSearchParams();
      if (search)        params.append('search', search);
      if (filters.ville) params.append('ville', filters.ville);
      if (filters.type)  params.append('type', filters.type);
      if (filters.domain)params.append('domain', filters.domain);
      if (params.toString()) url += `?${params.toString()}`;
      const response = await API.get(url);
      setJobs(response.data);
    } catch (error) {
      console.error('Erreur chargement offres:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await API.get('/offres/stats/');
      setStats(response.data);
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    }
  };

  const handlePostuler = async (jobId) => {
    try {
      await API.post(`/candidatures/postuler/${jobId}/`);
      alert('Candidature envoyée avec succès !');
      fetchStats();
    } catch (error) {
      alert(error.response?.data?.error || 'Erreur lors de la candidature');
    }
  };

  const selectedVille  = villeOptions.find(opt => opt.value === filters.ville);
  const selectedType   = typeOptions.find(opt => opt.value === filters.type);
  const selectedDomain = domainOptions.find(opt => opt.value === filters.domain);

  const filtered    = jobs;
  const totalPages  = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const displayed   = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const activeTags = [
    filters.ville  && { key: 'ville',  label: filters.ville },
    filters.type   && { key: 'type',   label: filters.type },
    filters.domain && { key: 'domain', label: filters.domain },
  ].filter(Boolean);

  const removeTag = (key) => { setFilters(f => ({ ...f, [key]: '' })); setCurrentPage(1); };

  if (loading) return (
    <Container>
      <FloatingShape size="180px" $top="15%"  $right="-60px" $duration="25s" />
      <FloatingShape size="120px" $bottom="20%" $left="-40px" $duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
      <Sidebar user={user} navItems={navItems} />
      <MainContent>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
          Chargement...
        </div>
      </MainContent>
    </Container>
  );

  return (
    <Container>
      <FloatingShape size="180px" $top="15%"  $right="-60px" $duration="25s" />
      <FloatingShape size="120px" $bottom="20%" $left="-40px" $duration="18s" radius="30% 70% 70% 30% / 30% 30% 70% 70%" />
      
      <Sidebar user={user} navItems={navItems} />
      
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Petits jobs</h1>
            <p>Missions flexibles adaptées à votre emploi du temps étudiant</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar><Search size={15} /><span>Rechercher...</span></SearchBar>
            <NotifBtn><Bell size={18} /></NotifBtn>
            <SettingsBtn><Settings size={18} /></SettingsBtn>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <WelcomeCard>
          <WelcomeText>
            <h3><Sparkles size={18} color="#FBB724" /> Des opportunités près de chez vous !</h3>
            <p>Découvrez les jobs étudiants les mieux notés par votre communauté</p>
          </WelcomeText>
          <WelcomeBadge>
            <Zap size={16} className="zap-icon" color="#FBB724" />
            <span>{filtered.length} offres actives</span>
          </WelcomeBadge>
        </WelcomeCard>

        <StatsGrid>
          <StatCard $delay="0.05s">
            <StatIcon $bg="rgba(155,89,230,0.1)" $color="#9B59E6"><Briefcase size={20} /></StatIcon>
            <StatInfo>
              <div className="value">{stats.postules || 12}</div>
              <div className="label">Jobs postulés</div>
              <StatTrend><TrendingUp size={10} />+{stats.postulesGrowth || 3} ce mois</StatTrend>
            </StatInfo>
          </StatCard>
          <StatCard $delay="0.1s">
            <StatIcon $bg="rgba(52,211,153,0.1)" $color="#34D399"><Star size={20} /></StatIcon>
            <StatInfo>
              <div className="value">{stats.note || 4.8}</div>
              <div className="label">Note moyenne</div>
              <StatTrend><Sparkles size={10} />Excellent</StatTrend>
            </StatInfo>
          </StatCard>
          <StatCard $delay="0.15s">
            <StatIcon $bg="rgba(251,191,36,0.1)" $color="#FBB724"><Zap size={20} /></StatIcon>
            <StatInfo>
              <div className="value">{stats.tauxReponse || 92}%</div>
              <div className="label">Taux de réponse</div>
              <StatTrend><TrendingUp size={10} />+{stats.tauxReponseGrowth || 8}%</StatTrend>
            </StatInfo>
          </StatCard>
        </StatsGrid>

        <FilterBar>
          <SearchWrap>
            <Search size={14} />
            <SearchInput
              placeholder="Rechercher un job…"
              value={search}
              onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
            />
          </SearchWrap>

          <FilterGroup>
            <label><MapPin size={12} style={{ marginRight: 4 }} /> Ville</label>
            <Select
              options={villeOptions}
              styles={customSelectStyles}
              value={selectedVille}
              onChange={(option) => setFilters({...filters, ville: option?.value || ''})}
              placeholder="Toutes les villes"
              isClearable
            />
          </FilterGroup>

          <FilterGroup>
            <label><Clock size={12} style={{ marginRight: 4 }} /> Type</label>
            <Select
              options={typeOptions}
              styles={customSelectStyles}
              value={selectedType}
              onChange={(option) => setFilters({...filters, type: option?.value || ''})}
              placeholder="Tous les types"
              isClearable
            />
          </FilterGroup>

          <FilterGroup>
            <label><Target size={12} style={{ marginRight: 4 }} /> Domaine</label>
            <Select
              options={domainOptions}
              styles={customSelectStyles}
              value={selectedDomain}
              onChange={(option) => setFilters({...filters, domain: option?.value || ''})}
              placeholder="Tous domaines"
              isClearable
            />
          </FilterGroup>

          <FilterButton><SlidersHorizontal size={14} />Filtrer</FilterButton>

          {activeTags.length > 0 && (
            <ActiveTagsWrapper>
              {activeTags.map(t => (
                <ActiveTag key={t.key} onClick={() => removeTag(t.key)}>
                  {t.label} <X size={12} />
                </ActiveTag>
              ))}
            </ActiveTagsWrapper>
          )}
        </FilterBar>

        <JobsGrid>
          {displayed.map((job, i) => (
            <JobCard key={job.id} $delay={`${0.15 + i * 0.05}s`}>
              <JobHeader>
                <CompanyLogo $bg={job.bg || 'rgba(155,89,230,0.12)'} $color={job.color || '#9B59E6'}>
                  {job.initials || job.titre?.charAt(0) || 'J'}
                </CompanyLogo>
                <TypeBadge $bg={job.badgeBg || 'rgba(155,89,230,0.1)'} $color={job.badgeColor || '#9B59E6'}>
                  {job.badge || job.type}
                </TypeBadge>
              </JobHeader>
              <JobTitle>{job.title}</JobTitle>
              <JobCompany>{job.entreprise_nom || job.company}</JobCompany>
              <JobMeta>
                <MetaChip><MapPin size={12} />{job.ville || job.location}</MetaChip>
                <MetaChip><Clock size={12} />{job.type_emploi || job.type}</MetaChip>
              </JobMeta>
              <Divider />
              <JobSalary><DollarSign size={14} />{job.salaire || job.salary}</JobSalary>
              <ApplyBtn className="apply-btn" onClick={() => handlePostuler(job.id)}>
                Postuler maintenant →
              </ApplyBtn>
            </JobCard>
          ))}
        </JobsGrid>

        {totalPages > 1 && (
          <Pagination>
            <PageBtn onClick={() => setCurrentPage(p => Math.max(p-1,1))} disabled={currentPage===1}>
              <ChevronLeft size={15}/>
            </PageBtn>
            {Array.from({ length: totalPages }, (_, i) => i+1).map(p => (
              <PageBtn key={p} $active={p===currentPage} onClick={() => setCurrentPage(p)}>{p}</PageBtn>
            ))}
            <PageBtn onClick={() => setCurrentPage(p => Math.min(p+1,totalPages))} disabled={currentPage===totalPages}>
              <ChevronRight size={15}/>
            </PageBtn>
          </Pagination>
        )}
      </MainContent>
    </Container>
  );
}

export default EtudiantPetitsJobs;