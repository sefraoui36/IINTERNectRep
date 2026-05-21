// src/components/Layout/SidebarEntreprise.jsx
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Briefcase, GraduationCap, FileText, 
  Star, Calendar, Users, Bell, Settings, User, LogOut,
  TrendingUp
} from 'lucide-react';

const SidebarContainer = styled.aside`
  position: fixed;
  left: 0;
  top: 0;
  width: 260px;
  height: 100vh;
  background: ${p => p.theme.surface};
  border-right: 1px solid ${p => p.theme.border};
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  z-index: 50;
`;

const Logo = styled.div`
  margin-bottom: 32px;
  padding: 0 8px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const LogoIconWrap = styled.div`
  width: 38px;
  height: 38px;
  background: rgba(251, 183, 36, 0.1);
  border: 1.5px solid rgba(251, 183, 36, 0.25);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LogoText = styled.span`
  font-size: 20px;
  font-weight: 800;
  background: linear-gradient(135deg, #FFC107, #F9D423);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;
`;

const BrandMark = () => (
  <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
    <circle cx="8" cy="28" r="5" stroke="#FBB724" strokeWidth="2.5" />
    <circle cx="22" cy="28" r="5" stroke="#FBB724" strokeWidth="2.5" />
    <circle cx="9" cy="28" r="1.5" fill="#FBB724" />
    <circle cx="14" cy="28" r="1.5" fill="#FBB724" />
    <circle cx="19" cy="28" r="1.5" fill="#FBB724" />
    <path d="M22 28 Q28 20 34 10" stroke="#FBB724" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M29 8 L35 10 L33 16" stroke="#FBB724" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const MainNav = styled(Nav)`
  flex: 1;
  margin-bottom: auto;
`;

const BottomNav = styled(Nav)`
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid ${p => p.theme.border};
`;

const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  color: ${p => p.theme.text.secondary};
  text-decoration: none;
  transition: all 0.3s ease;
  
  svg { width: 20px; height: 20px; }
  
  &:hover {
    background: rgba(183, 124, 255, 0.08);
    color: #B77CFF;
  }
  
  &.active {
    background: rgba(255, 193, 7, 0.08);
    color: #FFC107;
    border-left: 3px solid #FFC107;
  }
`;

const UserInfo = styled.div`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid ${p => p.theme.border};
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #9B59E6, #7B3FCA);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: white;
`;

export const SidebarEntreprise = ({ user, onLogout }) => {
  const navItems = [
    { path: '/dashboard/entreprise', icon: LayoutDashboard, label: 'Tableau de bord' },
    { path: '/dashboard/entreprise/stages', icon: Briefcase, label: 'Offres de stage' },
    { path: '/dashboard/entreprise/emplois', icon: GraduationCap, label: 'Offres d\'emploi' },
    { path: '/dashboard/entreprise/candidatures', icon: FileText, label: 'Candidatures' },
    { path: '/dashboard/entreprise/talents', icon: Star, label: 'Talents recommandés' },
    { path: '/dashboard/entreprise/evenements', icon: Calendar, label: 'Événements' },
    { path: '/dashboard/entreprise/equipe', icon: Users, label: 'Équipe recrutement' },
  ];

  const bottomItems = [
    { path: '/dashboard/entreprise/profil', icon: User, label: 'Profil' },
    { path: '/dashboard/entreprise/notifications', icon: Bell, label: 'Notifications' },
    { path: '/dashboard/entreprise/parametres', icon: Settings, label: 'Paramètres' },
    { path: '/', icon: LogOut, label: 'Déconnexion', isLogout: true },
  ];

  const handleLogout = (e, item) => {
    if (item.isLogout && onLogout) {
      e.preventDefault();
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }
  };

  return (
    <SidebarContainer>
      <Logo>
        <LogoIconWrap><BrandMark /></LogoIconWrap>
        <LogoText>INTERNect</LogoText>
      </Logo>
      
      <MainNav>
        {navItems.map((item) => (
          <NavItem key={item.path} to={item.path}>
            <item.icon />
            <span>{item.label}</span>
          </NavItem>
        ))}
      </MainNav>
      
      <BottomNav>
        {bottomItems.map((item) => (
          <NavItem key={item.path} to={item.path} onClick={(e) => handleLogout(e, item)}>
            <item.icon />
            <span>{item.label}</span>
          </NavItem>
        ))}
      </BottomNav>
      
      <UserInfo>
        <Avatar>{user?.name?.charAt(0) || 'E'}</Avatar>
        <div>
          <p style={{ fontWeight: 500, color: p => p.theme.text.primary }}>{user?.name || 'Entreprise'}</p>
          <p style={{ fontSize: 12, color: p => p.theme.text.secondary }}>{user?.role || 'Recruteur'}</p>
        </div>
      </UserInfo>
    </SidebarContainer>
  );
};