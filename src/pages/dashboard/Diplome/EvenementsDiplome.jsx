// src/pages/dashboard/diplome/EvenementsDiplome.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import {
  Calendar, MapPin, Clock, Users, Search, Filter, ChevronRight,
  Bell, Heart, User, Settings, LogOut, LayoutDashboard, Briefcase,
  FileText, Mail, Rocket, CheckCircle, TrendingUp, Video, Building,
  Globe, Award, Send, AlertCircle, Plus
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

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.02); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const spin = keyframes`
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

// ─── Header Section ──────────────────────────────────────────
const HeaderSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.4s 0.05s ease both;
`;

const HeaderTitle = styled.h1`
  font-size: 36px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 8px;
`;

const HeaderSubtitle = styled.p`
  font-size: 16px;
  color: ${p => p.theme.text.secondary};
  max-width: 600px;
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
`;

const FilterTabs = styled.div`
  display: flex;
  gap: 8px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  padding: 4px;
`;

const FilterTab = styled.button`
  padding: 8px 20px;
  border-radius: 8px;
  border: none;
  background: ${p => p.active ? 'linear-gradient(135deg, #FBB724, #F9D423)' : 'transparent'};
  color: ${p => p.active ? p.theme.text.dark || '#1a1a2e' : p.theme.text.secondary};
  font-size: 13px;
  font-weight: ${p => p.active ? '700' : '500'};
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(:active) {
    background: ${p => p.active ? 'linear-gradient(135deg, #FBB724, #F9D423)' : p.theme.surfaceHover};
    color: ${p => p.active ? p.theme.text.dark : p.theme.text.primary};
  }
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.surface};
  color: ${p => p.theme.text.secondary};
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: ${p => p.theme.purple.primary};
    color: ${p => p.theme.purple.secondary};
  }
`;

// ─── Events Grid ─────────────────────────────────────────────
const EventsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 48px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const EventCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s ease;
  opacity: ${p => p.$past ? 0.6 : 1};

  &:hover {
    transform: translateY(-4px);
    border-color: ${p => p.theme.purple.primary}40;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
  }
`;

const EventImage = styled.div`
  position: relative;
  height: 180px;
  overflow: hidden;
  background: linear-gradient(135deg, ${p => p.$bgStart || '#9B59E6'}, ${p => p.$bgEnd || '#7B3FCA'});

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  ${EventCard}:hover & img {
    transform: scale(1.05);
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, ${p => p.theme.surface} 0%, transparent 60%);
    pointer-events: none;
  }
`;

const EventTypeBadge = styled.div`
  position: absolute;
  top: 16px;
  left: 16px;
  background: ${p => p.$bg || '#9B59E6'};
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  z-index: 1;
`;

const PopularBadge = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(251, 183, 36, 0.15);
  color: #FBB724;
  border: 1px solid rgba(251, 183, 36, 0.3);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  z-index: 1;
`;

const OrganisateurBadge = styled.div`
  position: absolute;
  bottom: 16px;
  left: 16px;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 500;
  color: white;
  display: flex;
  align-items: center;
  gap: 6px;
  z-index: 1;
`;

const EventContent = styled.div`
  padding: 20px;
`;

const EventTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 8px;
  line-height: 1.3;
`;

const EventLocation = styled.div`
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

const EventDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;
`;

const EventDetailItem = styled.div`
  .label {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: ${p => p.theme.text.secondary}80;
    margin-bottom: 4px;
  }
  .value {
    font-size: 13px;
    font-weight: 600;
    color: ${p => p.theme.purple.secondary};
  }
`;

const CapacityContainer = styled.div`
  margin-bottom: 20px;
`;

const CapacityHeader = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  margin-bottom: 6px;

  span:first-child {
    color: ${p => p.theme.text.secondary};
  }
  span:last-child {
    color: ${p => p.theme.purple.secondary};
    font-weight: 600;
  }
`;

const CapacityBar = styled.div`
  height: 6px;
  background: ${p => p.theme.border};
  border-radius: 3px;
  overflow: hidden;

  div {
    height: 100%;
    border-radius: 3px;
    background: linear-gradient(90deg, #FBB724, #F9D423);
    width: ${p => p.$width}%;
    transition: width 0.5s ease;
  }
`;

const RegisterButton = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: none;
  background: ${p => p.disabled ? p.theme.surfaceHover : 'linear-gradient(135deg, #FBB724, #F9D423)'};
  color: ${p => p.disabled ? p.theme.text.secondary : p.theme.text.dark || '#1a1a2e'};
  font-size: 13px;
  font-weight: ${p => p.disabled ? '500' : '700'};
  cursor: ${p => p.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 15px rgba(251, 183, 36, 0.3);
  }
`;

// ─── Newsletter Section ──────────────────────────────────────
const NewsletterCard = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
`;

const NewsletterIcon = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: rgba(251, 183, 36, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;

  svg {
    width: 48px;
    height: 48px;
    color: #FBB724;
  }

  .badge {
    position: absolute;
    top: -5px;
    right: -5px;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #9B59E6;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: 700;
    font-size: 14px;
  }
`;

const NewsletterContent = styled.div`
  flex: 1;

  h3 {
    font-size: 20px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    color: ${p => p.theme.text.secondary};
    margin-bottom: 16px;
  }
`;

const NewsletterForm = styled.form`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;

  input {
    flex: 1;
    padding: 12px 16px;
    border-radius: 10px;
    border: 1px solid ${p => p.theme.border};
    background: ${p => p.theme.background};
    color: ${p => p.theme.text.primary};
    font-size: 13px;
    outline: none;

    &:focus {
      border-color: #9B59E6;
    }
  }
`;

const SubscribeButton = styled.button`
  padding: 12px 28px;
  border-radius: 10px;
  border: none;
  background: #9B59E6;
  color: white;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #B77CFF;
    transform: translateY(-1px);
  }
`;

// ─── Promo Card ──────────────────────────────────────────────
const PromoCard = styled.div`
  background: linear-gradient(135deg, rgba(155, 89, 230, 0.3), #470083);
  border-radius: 20px;
  padding: 28px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    bottom: -40px;
    right: -40px;
    width: 180px;
    height: 180px;
    background: rgba(155, 89, 230, 0.2);
    border-radius: 50%;
  }

  &::after {
    content: '';
    position: absolute;
    top: -60px;
    right: -20px;
    width: 120px;
    height: 120px;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%239B59E6" opacity="0.1"><path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z"/></svg>') center/contain no-repeat;
    opacity: 0.3;
  }
`;

const PromoTitle = styled.h3`
  font-size: 22px;
  font-weight: 700;
  color: white;
  margin-bottom: 8px;
  position: relative;
  z-index: 1;
`;

const PromoText = styled.p`
  font-size: 14px;
  color: rgba(183, 124, 255, 0.8);
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
`;

const PromoLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #FBB724;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  position: relative;
  z-index: 1;

  &:hover {
    gap: 12px;
  }
`;

// ─── Bottom Grid ─────────────────────────────────────────────
const BottomGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  margin-top: 48px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

// ─── FAB Button ──────────────────────────────────────────────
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
  transition: all 0.3s ease;
  z-index: 90;
  overflow: hidden;
  white-space: nowrap;

  &:hover {
    width: 180px;
    justify-content: space-between;
    padding: 0 20px;
  }

  svg {
    color: #1a1a2e;
    flex-shrink: 0;
  }

  span {
    max-width: 0;
    opacity: 0;
    transition: all 0.3s ease;
    font-size: 12px;
    font-weight: 700;
    color: #1a1a2e;
  }

  &:hover span {
    max-width: 120px;
    opacity: 1;
    margin-left: 8px;
  }
`;

// ─── Toast ───────────────────────────────────────────────────
const Toast = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #10B981;
  color: white;
  padding: 12px 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 1100;
  animation: ${fadeUp} 0.3s ease;
`;

// ─── Loading & Empty States ──────────────────────────────────
const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  text-align: center;

  .spinner {
    width: 50px;
    height: 50px;
    border: 3px solid ${p => p.theme.border};
    border-top-color: #9B59E6;
    border-radius: 50%;
    animation: ${spin} 1s linear infinite;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px;
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;

  svg {
    width: 64px;
    height: 64px;
    color: ${p => p.theme.text.disabled};
    margin-bottom: 16px;
  }

  h3 {
    font-size: 20px;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }

  p {
    color: ${p => p.theme.text.secondary};
  }
`;

// ─── Fonctions utilitaires pour images et couleurs ──────────
const getEventColors = (type) => {
  const colors = {
    forum: { bg: '#9B59E6', text: '#9B59E6' },
    atelier: { bg: '#59A8E6', text: '#59A8E6' },
    conference: { bg: '#FFC107', text: '#FFC107' },
    webinar: { bg: '#34D399', text: '#34D399' },
    job_fair: { bg: '#EF4444', text: '#EF4444' },
    networking: { bg: '#2ECC71', text: '#2ECC71' }
  };
  return colors[type] || { bg: '#9B59E6', text: '#9B59E6' };
};

const getEventImage = (type, organisateur, titre) => {
  const colors = getEventColors(type);
  // Génère une image SVG avec les initiales du type d'événement et de l'organisateur
  const typeInitials = type ? type.substring(0, 2).toUpperCase() : 'EV';
  const orgInitials = organisateur ? organisateur.substring(0, 2).toUpperCase() : 'EV';
  
  // Retourne une URL Data URI avec SVG généré dynamiquement
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="${colors.bg}" opacity="0.8"/>
    <circle cx="300" cy="200" r="80" fill="white" opacity="0.2"/>
    <text x="300" y="220" text-anchor="middle" fill="white" font-size="48" font-weight="bold" font-family="Arial">${typeInitials}</text>
    <text x="300" y="350" text-anchor="middle" fill="white" font-size="14" opacity="0.7">${organisateur || 'Événement'}</text>
  </svg>`;
  
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const getTypeLabel = (type) => {
  const labels = {
    forum: 'Forum',
    atelier: 'Atelier',
    conference: 'Conférence',
    webinar: 'Webinaire',
    job_fair: 'Job Fair',
    networking: 'Networking'
  };
  return labels[type] || type || 'Événement';
};

const getOrganisateurIcon = (type) => {
  if (type === 'entreprise') return <Building size={12} />;
  if (type === 'association') return <Users size={12} />;
  if (type === 'universite') return <Award size={12} />;
  return <Calendar size={12} />;
};

// ─── Main Component ───────────────────────────────────────────
function EvenementsDiplome() {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('upcoming');
  const [registeredEvents, setRegisteredEvents] = useState(new Set());
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [email, setEmail] = useState('');

  const user = {
    name: authUser?.first_name + ' ' + authUser?.last_name || authUser?.username || 'Diplômé',
    role: 'Diplômé • Promo 2023',
    avatar: (authUser?.first_name?.charAt(0) || 'D') + (authUser?.last_name?.charAt(0) || 'P')
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [events, searchTerm, activeTab]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await API.get('/users/diplome/evenements-all/');
      console.log('📊 Événements API:', response.data);
      
      const formattedEvents = response.data.map(event => {
        const colors = getEventColors(event.type);
        return {
          id: event.id,
          title: event.titre,
          type: getTypeLabel(event.type),
          type_key: event.type,
          location: event.lieu,
          date: event.date,
          time: event.heure || '09:00 - 18:00',
          capacity: event.capacite_max || 100,
          registered: event.participants || 0,
          image: getEventImage(event.type, event.organisateur_nom, event.titre),
          isPast: event.est_passe,
          isRegistered: false,
          isPopular: event.est_populaire,
          organisateur: event.organisateur_nom,
          organisateur_type: event.organisateur_type,
          bgColor: colors.bg
        };
      });
      
      setEvents(formattedEvents);
      setLoading(false);
    } catch (error) {
      console.error('Erreur chargement événements:', error);
      setEvents([]);
      setLoading(false);
    }
  };

 const filterEvents = () => {
  let filtered = [...events];

  // Pour debug - afficher tous les événements sans filtre de date
  console.log("📅 Filtre actif:", activeTab);
  console.log("📅 Événements avant filtre:", events.map(e => ({ titre: e.title, estPasse: e.isPast })));

  // NE PAS FILTRER PAR DATE POUR LE MOMENT - AFFICHER TOUT
  // filtered = filtered.filter(event => 
  //   activeTab === 'upcoming' ? !event.isPast : event.isPast
  // );

  // Filtrer par recherche
  if (searchTerm) {
    filtered = filtered.filter(event =>
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.organisateur?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  console.log("📅 Événements après filtre:", filtered.length);
  setFilteredEvents(filtered);
};

  const handleRegister = (eventId) => {
    setRegisteredEvents(prev => new Set([...prev, eventId]));
    const event = events.find(e => e.id === eventId);
    setToastMessage(`Inscription confirmée pour "${event?.title}"`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setToastMessage(`Abonnement confirmé pour ${email}`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      setEmail('');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Date à confirmer';
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  if (loading) {
    return (
      <Container>
        <SidebarDiplome user={user} />
        <MainContent>
          <TopBar>
            <PageTitle>
              <h1>Événements</h1>
              <p>Networking et développement professionnel</p>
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
          <LoadingContainer>
            <div className="spinner" />
            <p>Chargement des événements...</p>
          </LoadingContainer>
        </MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarDiplome user={user} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Événements</h1>
            <p>Networking et développement professionnel</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={18} />
              <input
                type="text"
                placeholder="Rechercher un événement..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <IconButton><Globe size={20} /></IconButton>
            <IconButton>
              <Bell size={20} />
              <NotificationBadge />
            </IconButton>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <HeaderSection>
          <div>
            <HeaderTitle>Événements</HeaderTitle>
            <HeaderSubtitle>
              Propulsez votre carrière en participant aux forums de recrutement,
              ateliers de coaching et webinaires exclusifs pour notre communauté de diplômés.
            </HeaderSubtitle>
          </div>
          <FilterGroup>
            <FilterTabs>
              <FilterTab active={activeTab === 'upcoming'} onClick={() => setActiveTab('upcoming')}>
                À venir
              </FilterTab>
              <FilterTab active={activeTab === 'past'} onClick={() => setActiveTab('past')}>
                Passés
              </FilterTab>
            </FilterTabs>
            <FilterButton>
              <Filter size={14} />
              Type d'événement
            </FilterButton>
          </FilterGroup>
        </HeaderSection>

        {filteredEvents.length === 0 ? (
          <EmptyState>
            <Calendar size={64} />
            <h3>Aucun événement trouvé</h3>
            <p>Essayez de modifier vos critères de recherche</p>
          </EmptyState>
        ) : (
          <EventsGrid>
            {filteredEvents.map((event) => {
              const percentage = Math.round((event.registered / event.capacity) * 100);
              const isFull = event.registered >= event.capacity;
              const isRegistered = registeredEvents.has(event.id);
              const colors = getEventColors(event.type_key);

              return (
                <EventCard key={event.id} $past={event.isPast}>
                  <EventImage $bgStart={colors.bg} $bgEnd={colors.bg} bgColor={colors.bg}>
                    <img src={event.image} alt={event.title} />
                    <EventTypeBadge $bg={colors.bg}>
                      {event.type}
                    </EventTypeBadge>
                    {event.isPopular && <PopularBadge>Populaire</PopularBadge>}
                    <OrganisateurBadge>
                      {getOrganisateurIcon(event.organisateur_type)}
                      {event.organisateur}
                    </OrganisateurBadge>
                  </EventImage>
                  <EventContent>
                    <EventTitle>{event.title}</EventTitle>
                    <EventLocation>
                      {event.location?.includes('En ligne') || event.location?.includes('Zoom') || event.location?.includes('Teams') ? 
                        <Video size={14} /> : <MapPin size={14} />}
                      {event.location || 'Lieu à confirmer'}
                    </EventLocation>
                    <EventDetails>
                      <EventDetailItem>
                        <div className="label">Date</div>
                        <div className="value">{formatDate(event.date)}</div>
                      </EventDetailItem>
                      <EventDetailItem>
                        <div className="label">Heure</div>
                        <div className="value">{event.time}</div>
                      </EventDetailItem>
                    </EventDetails>
                    <CapacityContainer>
                      <CapacityHeader>
                        <span>Capacité</span>
                        <span>{event.registered} / {event.capacity} places</span>
                      </CapacityHeader>
                      <CapacityBar $width={percentage}>
                        <div />
                      </CapacityBar>
                    </CapacityContainer>
                    <RegisterButton
                      disabled={isRegistered || isFull || event.isPast}
                      onClick={() => handleRegister(event.id)}
                    >
                      {isRegistered ? (
                        <>
                          <CheckCircle size={16} />
                          Inscrit
                        </>
                      ) : isFull ? (
                        'Complet'
                      ) : event.isPast ? (
                        'Terminé'
                      ) : (
                        'S\'inscrire'
                      )}
                    </RegisterButton>
                  </EventContent>
                </EventCard>
              );
            })}
          </EventsGrid>
        )}

        <BottomGrid>
          <NewsletterCard>
            <NewsletterIcon>
              <Mail size={48} />
              <div className="badge">!</div>
            </NewsletterIcon>
            <NewsletterContent>
              <h3>Alertes Événements</h3>
              <p>
                Ne manquez plus aucune opportunité. Recevez une notification hebdomadaire
                personnalisée selon votre domaine d'expertise.
              </p>
              <NewsletterForm onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <SubscribeButton type="submit">S'abonner</SubscribeButton>
              </NewsletterForm>
            </NewsletterContent>
          </NewsletterCard>

          <PromoCard>
            <PromoTitle>Devenir organisateur</PromoTitle>
            <PromoText>
              Vous avez une expertise à partager ? Organisez votre propre atelier ou webinaire sur INTERNect.
            </PromoText>
            <PromoLink href="#">
              En savoir plus <ChevronRight size={16} />
            </PromoLink>
          </PromoCard>
        </BottomGrid>
      </MainContent>

      <FAB>
        <Plus size={20} />
        <span>CRÉER UNE ALERTE</span>
      </FAB>

      {showToast && (
        <Toast>
          <CheckCircle size={18} />
          {toastMessage}
        </Toast>
      )}
    </Container>
  );
}

export default EvenementsDiplome;