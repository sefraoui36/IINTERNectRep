// src/pages/dashboard/diplome/DashboardDiplome.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import {
  LayoutDashboard, Briefcase, Calendar, FileText, User, TrendingUp,
  Sparkles, Bell, Search, ArrowUpRight, MapPin, Clock, Users,
  ChevronRight, Zap, Settings, Award, Rocket, Send, Bookmark,
  Video, CheckCircle, History, Brain, CalendarDays, Plus,
  LogOut, Globe, Heart, RefreshCw
} from 'lucide-react';
import SidebarDiplome from '../../../components/Layout/SidebarDiplome';
import { useAuth } from "../../../context/AuthContext";
import API from "../../../services/api";
import { ThemeToggle } from "../../../components/UI/ThemeToggle";

// ─── Animations ───────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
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
  }

  &::after {
    content: '';
    position: fixed;
    bottom: -150px;
    left: 100px;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(251, 183, 36, 0.05) 0%, transparent 65%);
    pointer-events: none;
    z-index: 0;
  }
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 28px 36px 48px;
  position: relative;
  z-index: 1;
  min-height: 100vh;
`;

// ─── Top Bar ─────────────────────────────────────────────────
const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.4s ease both;
  flex-wrap: wrap;
  gap: 16px;
`;

const PageTitle = styled.div`
  h1 {
    font-size: 26px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    letter-spacing: -0.5px;
  }
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-top: 2px;
  }
`;

const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  border: 1px solid ${p => p.theme.border};
  border-radius: 40px;
  padding: 8px 20px;
  width: 320px;
  transition: all 0.2s;

  &:focus-within {
    border-color: ${p => p.theme.purple.primary};
    box-shadow: 0 0 0 3px ${p => p.theme.purple.glow};
  }

  input {
    background: none;
    border: none;
    flex: 1;
    color: ${p => p.theme.text.primary};
    font-size: 14px;
    outline: none;

    &::placeholder {
      color: ${p => p.theme.text.disabled};
    }
  }

  svg {
    color: ${p => p.theme.text.secondary};
  }
`;

const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  padding: 8px;
  border-radius: 10px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &:hover {
    background: ${p => p.theme.purple.light};
    color: ${p => p.theme.purple.secondary};
  }
`;

const RefreshButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${p => p.theme.text.secondary};
  padding: 8px;
  border-radius: 10px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${p => p.theme.purple.light};
    color: ${p => p.theme.purple.secondary};
  }

  svg {
    animation: ${p => p.$spinning ? spin : 'none'} 0.5s linear infinite;
  }
`;

const NotificationBadge = styled.span`
  position: absolute;
  top: 4px;
  right: 4px;
  width: 8px;
  height: 8px;
  background: ${p => p.theme.yellow.primary};
  border-radius: 50%;
  border: 2px solid ${p => p.theme.background};
`;

// ─── Fonctions utilitaires pour les couleurs ─────────────────
const getCompanyColor = (companyName) => {
  const colors = [
    '#9B59E6', '#3498DB', '#2ECC71', '#FBB724', '#E74C3C', 
    '#1ABC9C', '#E67E22', '#FF6B6B', '#4ECDC4', '#45B7D1',
    '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7C6C6'
  ];
  
  let hash = 0;
  for (let i = 0; i < companyName.length; i++) {
    hash = ((hash << 5) - hash) + companyName.charCodeAt(i);
    hash = hash & hash;
  }
  const index = Math.abs(hash) % colors.length;
  return colors[index];
};

const getInitials = (companyName) => {
  if (!companyName) return '?';
  const words = companyName.split(' ');
  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  }
  return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
};

// ─── Hero Section ────────────────────────────────────────────
const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.4s 0.05s ease both;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const HeroCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  padding: 32px;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    right: -40px;
    bottom: -40px;
    width: 200px;
    height: 200px;
    opacity: 0.05;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%239B59E6"><path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z"/></svg>') center/contain no-repeat;
  }
`;

const HeroTitle = styled.h1`
  font-size: 36px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 12px;
`;

const HeroSubtitle = styled.p`
  font-size: 16px;
  color: ${p => p.theme.text.secondary};
  margin-bottom: 24px;
  max-width: 400px;
`;

const PrimaryButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #FBB724, #F9D423);
  color: #1a1a2e;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 15px rgba(251, 183, 36, 0.3);
  }
`;

const ScoreCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  padding: 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const ScoreCircle = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
  margin-bottom: 16px;

  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  circle {
    fill: none;
    stroke-width: 8;
  }

  .bg-circle {
    stroke: ${p => p.theme.border};
  }

  .progress-circle {
    stroke: ${p => p.theme.yellow.primary};
    stroke-dasharray: 364.4;
    stroke-dashoffset: ${p => 364.4 * (1 - (p.$score / 100))};
    stroke-linecap: round;
  }

  .score-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 28px;
    font-weight: 700;
    color: ${p => p.theme.yellow.primary};
  }
`;

const ScoreLabel = styled.p`
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: ${p => p.theme.text.secondary};
`;

// ─── KPI Grid ────────────────────────────────────────────────
const KPIGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.4s 0.1s ease both;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const KPIItem = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${p => p.theme.purple.primary}40;
  }
`;

const KPIIcon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color || '#9B59E6'};

  svg {
    width: 28px;
    height: 28px;
  }
`;

const KPIInfo = styled.div`
  flex: 1;

  .label {
    font-size: 12px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 4px;
  }

  .value {
    font-size: 28px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    line-height: 1;
  }

  .trend {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    color: #34D399;
    margin-top: 6px;
  }
`;

// ─── Section ──────────────────────────────────────────────────
const Section = styled.section`
  margin-bottom: 40px;
  animation: ${fadeUp} 0.4s ${p => p.$delay || '0.15s'} ease both;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 12px;
`;

const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};

  svg {
    color: ${p => p.$iconColor || '#9B59E6'};
  }
`;

const SeeAllLink = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: ${p => p.theme.purple.secondary};
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    gap: 8px;
  }
`;

// ─── Jobs Grid ────────────────────────────────────────────────
const JobsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const JobCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${p => p.theme.purple.primary}40;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  }
`;

const JobHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

const CompanyLogo = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: white;
  overflow: hidden;
`;

const ContractBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  background: ${p => p.theme.surfaceHover};
  color: ${p => p.theme.text.secondary};
`;

const JobTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;

  ${JobCard}:hover & {
    color: ${p => p.theme.purple.secondary};
  }
`;

const JobCompany = styled.p`
  font-size: 13px;
  color: ${p => p.theme.text.secondary};
  margin-bottom: 12px;
`;

const JobLocation = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${p => p.theme.text.secondary};
  margin-bottom: 16px;

  svg {
    width: 14px;
    height: 14px;
  }
`;

const JobFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const JobSalary = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: ${p => p.theme.yellow.primary};
`;

const SaveButton = styled.button`
  padding: 6px;
  border-radius: 8px;
  border: 1px solid ${p => p.theme.border};
  background: transparent;
  color: ${p => p.theme.text.secondary};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: ${p => p.theme.yellow.primary};
    color: ${p => p.theme.yellow.primary};
  }
`;

// ─── Activity Timeline ────────────────────────────────────────
const ActivityCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  position: relative;
  height: 100%;
`;

const Timeline = styled.div`
  position: relative;
  padding-left: 40px;

  &::before {
    content: '';
    position: absolute;
    left: 16px;
    top: 8px;
    bottom: 8px;
    width: 2px;
    background: ${p => p.theme.border};
  }
`;

const TimelineItem = styled.div`
  position: relative;
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const TimelineIcon = styled.div`
  position: absolute;
  left: -40px;
  top: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${p => p.$bg || '#9B59E6'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  z-index: 1;

  svg {
    width: 16px;
    height: 16px;
  }
`;

const TimelineContent = styled.div`
  p {
    font-size: 14px;
    font-weight: 500;
    color: ${p => p.theme.text.primary};
    margin-bottom: 2px;
  }

  span {
    font-size: 11px;
    color: ${p => p.theme.text.secondary};
  }

  .time {
    font-size: 10px;
    color: ${p => p.theme.purple.secondary};
    margin-top: 4px;
  }
`;

// ─── Skills Section ───────────────────────────────────────────
const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SkillsCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 24px;
  height: 100%;
`;

const SkillItem = styled.div`
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const SkillHeader = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 8px;

  span:first-child {
    color: ${p => p.theme.text.primary};
  }

  span:last-child {
    color: ${p => p.theme.purple.secondary};
  }
`;

const SkillBar = styled.div`
  height: 6px;
  background: ${p => p.theme.border};
  border-radius: 3px;
  overflow: hidden;

  div {
    height: 100%;
    border-radius: 3px;
    background: ${p => p.$color || '#9B59E6'};
    width: ${p => p.$width}%;
    transition: width 1s ease;
  }
`;

const TrainingButton = styled.button`
  width: 100%;
  margin-top: 20px;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${p => p.theme.purple.primary}40;
  background: transparent;
  color: ${p => p.theme.purple.secondary};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${p => p.theme.purple.light};
  }
`;

// ─── Events List ──────────────────────────────────────────────
const EventsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const EventItem = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${p => p.theme.purple.primary}40;
    transform: translateX(4px);
  }
`;

const EventDate = styled.div`
  width: 64px;
  text-align: center;
  padding: 8px;
  background: ${p => p.theme.surfaceHover};
  border-radius: 12px;

  .month {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    color: ${p => p.theme.purple.secondary};
  }

  .day {
    font-size: 20px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    line-height: 1;
  }
`;

const EventInfo = styled.div`
  flex: 1;

  h4 {
    font-size: 15px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 6px;
  }

  .event-meta {
    display: flex;
    gap: 16px;
    font-size: 11px;
    color: ${p => p.theme.text.secondary};

    span {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    svg {
      width: 12px;
      height: 12px;
    }
  }
`;

const EventArrow = styled.div`
  color: ${p => p.theme.text.secondary};
  opacity: 0;
  transition: opacity 0.2s;

  ${EventItem}:hover & {
    opacity: 1;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: ${p => p.theme.text.secondary};
  background: ${p => p.theme.surface};
  border-radius: 20px;
  
  svg {
    opacity: 0.3;
    margin-bottom: 16px;
  }
  
  p {
    font-size: 14px;
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
  
  svg {
    animation: ${spin} 1s linear infinite;
  }
`;

// ─── FAB Button ───────────────────────────────────────────────
const FAB = styled.button`
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 56px;
  height: 56px;
  border-radius: 28px;
  background: linear-gradient(135deg, #FBB724, #F9D423);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(251, 183, 36, 0.4);
  transition: all 0.2s;
  z-index: 90;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 25px rgba(251, 183, 36, 0.5);
  }

  svg {
    color: #1a1a2e;
  }
`;

// ─── Main Component ───────────────────────────────────────────
function DashboardDiplome() {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [dashboardData, setDashboardData] = useState({
    stats: {
      candidatures: 0,
      entretiens: 0,
      matchsIA: 0,
      profilScore: 0
    },
    recommendedJobs: [],
    upcomingEvents: [],
    recentActivities: [],
    skillsToDevelop: []
  });

  const user = {
    name: authUser?.first_name + ' ' + authUser?.last_name || authUser?.username || 'Diplômé',
    role: 'Diplômé • Recherche CDI/CDD',
    avatar: (authUser?.first_name?.charAt(0) || 'D') + (authUser?.last_name?.charAt(0) || 'P')
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setRefreshing(true);
    try {
      // Appel API pour les offres d'emploi des entreprises
      const offresResponse = await API.get('/users/diplome/offres-emploi/');
      console.log('📊 Offres emploi API:', offresResponse.data);
      
      // Appel API pour les statistiques
      const statsResponse = await API.get('/users/diplome/stats/');
      console.log('📊 Stats diplômé:', statsResponse.data);
      
      // Appel API pour l'activité
      const activityResponse = await API.get('/users/diplome/activite/');
      console.log('📝 Activité:', activityResponse.data);
      
      // Appel API pour les compétences
      const skillsResponse = await API.get('/users/diplome/competences/');
      console.log('🎯 Compétences:', skillsResponse.data);
      
      // Appel API pour les événements
      const eventsResponse = await API.get('/users/diplome/evenements/');
      console.log('📅 Événements:', eventsResponse.data);

      // Formater les offres avec logo automatique
      const formattedJobs = offresResponse.data.map(offre => ({
        id: offre.id,
        title: offre.titre,
        company: offre.entreprise,
        logo: getInitials(offre.entreprise),
        logoColor: getCompanyColor(offre.entreprise),
        location: offre.lieu || 'Non spécifié',
        contract: offre.type_contrat,
        salary: offre.salaire_min && offre.salaire_max 
          ? `${offre.salaire_min} - ${offre.salaire_max} MAD` 
          : 'À négocier',
        type: offre.type_contrat
      }));

      // Formater les événements
      const formattedEvents = eventsResponse.data.map(event => ({
        id: event.id,
        title: event.titre,
        date: event.date,
        time: event.time,
        location: event.location,
        month: event.month,
        day: event.day
      }));

      setDashboardData({
        stats: statsResponse.data,
        recommendedJobs: formattedJobs,
        upcomingEvents: formattedEvents,
        recentActivities: activityResponse.data,
        skillsToDevelop: skillsResponse.data
      });
    } catch (error) {
      console.error('Erreur chargement dashboard:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleViewJobs = () => {
    navigate('/dashboard/diplome/offres');
  };

  const handleViewJobDetail = (jobId) => {
    navigate(`/dashboard/diplome/offres/${jobId}`);
  };

  const handleViewEvents = () => {
    navigate('/dashboard/diplome/evenements');
  };

  const handleSaveJob = async (jobId) => {
    try {
      console.log('Sauvegarder offre:', jobId);
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
    }
  };

  const getIconComponent = (iconName) => {
    switch(iconName) {
      case 'check': return <CheckCircle size={16} />;
      case 'video': return <Video size={16} />;
      default: return <FileText size={16} />;
    }
  };

  if (loading) {
    return (
      <Container>
        <SidebarDiplome user={user} />
        <MainContent>
          <TopBar>
            <PageTitle>
              <h1>Tableau de bord</h1>
              <p>Diplômé</p>
            </PageTitle>
            <TopBarActions>
              <SearchBar>
                <Search size={18} />
                <input type="text" placeholder="Rechercher..." />
              </SearchBar>
              <IconButton><Heart size={20} /></IconButton>
              <IconButton><Bell size={20} /></IconButton>
              <ThemeToggle />
            </TopBarActions>
          </TopBar>
          <LoadingSpinner>
            <RefreshCw size={40} />
          </LoadingSpinner>
        </MainContent>
      </Container>
    );
  }

  const { stats, recommendedJobs, upcomingEvents, recentActivities, skillsToDevelop } = dashboardData;

  return (
    <Container>
      <SidebarDiplome user={user} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Tableau de bord</h1>
            <p>Bienvenue sur votre espace diplômé</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={18} />
              <input
                type="text"
                placeholder="Rechercher des opportunités..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <RefreshButton onClick={fetchDashboardData} $spinning={refreshing}>
              <RefreshCw size={18} />
            </RefreshButton>
            <IconButton>
              <Globe size={20} />
            </IconButton>
            <IconButton>
              <Bell size={20} />
              <NotificationBadge />
            </IconButton>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <HeroGrid>
          <HeroCard>
            <HeroTitle>Bienvenue, {user.name.split(' ')[0]} !</HeroTitle>
            <HeroSubtitle>
              Votre ascension professionnelle continue. Vous avez{' '}
              <span style={{ color: '#FBB724', fontWeight: 700 }}>{stats.matchsIA} nouvelles offres</span>{' '}
              correspondant à votre profil aujourd'hui.
            </HeroSubtitle>
            <PrimaryButton onClick={handleViewJobs}>
              Voir les offres <ArrowUpRight size={16} />
            </PrimaryButton>
          </HeroCard>
          <ScoreCard>
            <ScoreCircle $score={stats.profilScore}>
              <svg viewBox="0 0 120 120">
                <circle className="bg-circle" cx="60" cy="60" r="52" />
                <circle className="progress-circle" cx="60" cy="60" r="52" />
              </svg>
              <div className="score-text">{stats.profilScore}%</div>
            </ScoreCircle>
            <ScoreLabel>Score de profil</ScoreLabel>
          </ScoreCard>
        </HeroGrid>

        <KPIGrid>
          <KPIItem>
            <KPIIcon $bg="rgba(155,89,230,0.1)" $color="#9B59E6">
              <Send size={28} />
            </KPIIcon>
            <KPIInfo>
              <div className="label">Candidatures actives</div>
              <div className="value">{stats.candidatures}</div>
              <div className="trend">En cours</div>
            </KPIInfo>
          </KPIItem>
          <KPIItem>
            <KPIIcon $bg="rgba(251,183,36,0.1)" $color="#FBB724">
              <Calendar size={28} />
            </KPIIcon>
            <KPIInfo>
              <div className="label">Entretiens</div>
              <div className="value">{stats.entretiens}</div>
              <div className="trend">Programmés</div>
            </KPIInfo>
          </KPIItem>
          <KPIItem>
            <KPIIcon $bg="rgba(155,89,230,0.1)" $color="#9B59E6">
              <Sparkles size={28} />
            </KPIIcon>
            <KPIInfo>
              <div className="label">Matchs IA</div>
              <div className="value">{stats.matchsIA}</div>
              <div className="trend">Nouvelles offres</div>
            </KPIInfo>
          </KPIItem>
        </KPIGrid>

        <Section $delay="0.15s">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
            <div>
              <SectionHeader>
                <SectionTitle $iconColor="#FBB724">
                  <Sparkles size={22} />
                  Offres recommandées
                </SectionTitle>
                <SeeAllLink onClick={handleViewJobs}>Voir tout <ChevronRight size={14} /></SeeAllLink>
              </SectionHeader>
              {recommendedJobs.length > 0 ? (
                <JobsGrid>
                  {recommendedJobs.slice(0, 4).map((job) => (
                    <JobCard key={job.id} onClick={() => handleViewJobDetail(job.id)}>
                      <JobHeader>
                        <CompanyLogo style={{ background: job.logoColor }}>
                          {job.logo}
                        </CompanyLogo>
                        <ContractBadge>{job.contract}</ContractBadge>
                      </JobHeader>
                      <JobTitle>{job.title}</JobTitle>
                      <JobCompany>{job.company}</JobCompany>
                      <JobLocation>
                        <MapPin size={14} />
                        {job.location}
                      </JobLocation>
                      <JobFooter>
                        <JobSalary>{job.salary}</JobSalary>
                        <SaveButton onClick={(e) => { e.stopPropagation(); handleSaveJob(job.id); }}>
                          <Bookmark size={16} />
                        </SaveButton>
                      </JobFooter>
                    </JobCard>
                  ))}
                </JobsGrid>
              ) : (
                <EmptyState>
                  <Briefcase size={48} />
                  <p>Aucune offre recommandée pour le moment</p>
                </EmptyState>
              )}
            </div>

            <div>
              <SectionHeader>
                <SectionTitle $iconColor="#9B59E6">
                  <History size={20} />
                  Activité récente
                </SectionTitle>
              </SectionHeader>
              <ActivityCard>
                {recentActivities.length > 0 ? (
                  <Timeline>
                    {recentActivities.map((activity, idx) => (
                      <TimelineItem key={idx}>
                        <TimelineIcon $bg={activity.color}>
                          {getIconComponent(activity.icon)}
                        </TimelineIcon>
                        <TimelineContent>
                          <p>{activity.title}</p>
                          <span>{activity.description}</span>
                          <div className="time">{activity.time}</div>
                        </TimelineContent>
                      </TimelineItem>
                    ))}
                  </Timeline>
                ) : (
                  <EmptyState>
                    <History size={48} />
                    <p>Aucune activité récente</p>
                  </EmptyState>
                )}
              </ActivityCard>
            </div>
          </div>
        </Section>

        <Section $delay="0.2s">
          <SkillsGrid>
            <div>
              <SectionHeader>
                <SectionTitle $iconColor="#FBB724">
                  <Brain size={22} />
                  Compétences à développer
                </SectionTitle>
              </SectionHeader>
              <SkillsCard>
                {skillsToDevelop.length > 0 ? (
                  skillsToDevelop.map((skill, idx) => (
                    <SkillItem key={idx}>
                      <SkillHeader>
                        <span>{skill.name}</span>
                        <span>{skill.percentage}%</span>
                      </SkillHeader>
                      <SkillBar $color={skill.color} $width={skill.percentage}>
                        <div />
                      </SkillBar>
                    </SkillItem>
                  ))
                ) : (
                  <EmptyState>
                    <Brain size={48} />
                    <p>Complétez votre profil pour des recommandations</p>
                  </EmptyState>
                )}
                <TrainingButton>Trouver une formation</TrainingButton>
              </SkillsCard>
            </div>

            <div>
              <SectionHeader>
                <SectionTitle $iconColor="#9B59E6">
                  <CalendarDays size={22} />
                  Événements à venir
                </SectionTitle>
                <SeeAllLink onClick={handleViewEvents}>Voir tout <ChevronRight size={14} /></SeeAllLink>
              </SectionHeader>
              {upcomingEvents.length > 0 ? (
                <EventsList>
                  {upcomingEvents.slice(0, 3).map((event) => (
                    <EventItem key={event.id} onClick={handleViewEvents}>
                      <EventDate>
                        <div className="month">{event.month}</div>
                        <div className="day">{event.day}</div>
                      </EventDate>
                      <EventInfo>
                        <h4>{event.title}</h4>
                        <div className="event-meta">
                          <span><Clock size={12} /> {event.time}</span>
                          <span><MapPin size={12} /> {event.location}</span>
                        </div>
                      </EventInfo>
                      <EventArrow>
                        <ChevronRight size={18} />
                      </EventArrow>
                    </EventItem>
                  ))}
                </EventsList>
              ) : (
                <EmptyState>
                  <Calendar size={48} />
                  <p>Aucun événement à venir</p>
                </EmptyState>
              )}
            </div>
          </SkillsGrid>
        </Section>
      </MainContent>

      <FAB onClick={() => navigate('/dashboard/diplome/offres')}>
        <Briefcase size={24} />
      </FAB>
    </Container>
  );
}

export default DashboardDiplome;