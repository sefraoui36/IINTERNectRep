import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Calendar, 
  FileText, 
  User,
  Users,
  Bell,
  Settings,
  LogOut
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
  flex-shrink: 0;
`;
 
const LogoText = styled.span`
  font-size: 20px;
  font-weight: 800;
  background: linear-gradient(135deg, #FFC107, #F9D423);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;
`;
 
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
  
  svg {
    width: 20px;
    height: 20px;
  }
  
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
  background: #9B59E6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: white;
`;
 
function BrandMark() {
  const color = '#FBB724';
  return (
    <svg width="22" height="22" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="28" r="5" stroke={color} strokeWidth="2.5" />
      <circle cx="22" cy="28" r="5" stroke={color} strokeWidth="2.5" />
      <circle cx="9"  cy="28" r="1.5" fill={color} />
      <circle cx="14" cy="28" r="1.5" fill={color} />
      <circle cx="19" cy="28" r="1.5" fill={color} />
      <path d="M22 28 Q28 20 34 10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M29 8 L35 10 L33 16" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
 
export const SidebarUniversite = ({ user, navItems: customNavItems, onLogout }) => {
  // Navigation principale pour université
  const defaultNavItems = [
    { path: '/dashboard/universite', icon: LayoutDashboard, label: 'Tableau de bord' },
    { path: '/dashboard/universite/offres', icon: Briefcase, label: 'Offres/Jobs' },
    { path: '/dashboard/universite/evenements', icon: Calendar, label: 'Événements' },
    { path: '/dashboard/universite/inscriptions', icon: Users, label: 'Inscriptions' },
    { path: '/dashboard/universite/candidatures', icon: FileText, label: 'Candidatures' },
  ];
 
  // Navigation du bas
  const bottomItems = [
    { path: '/dashboard/universite/profil', icon: User, label: 'Profil' },
    { path: '/dashboard/universite/notifications', icon: Bell, label: 'Notifications' },
    { path: '/dashboard/universite/parametres', icon: Settings, label: 'Paramètres' },
    { path: '/', icon: LogOut, label: 'Déconnexion', isLogout: true },
  ];
 
  const navItems = customNavItems || defaultNavItems;
 
  const handleLogout = (e, item) => {
    if (item.isLogout && onLogout) {
      e.preventDefault();
      onLogout();
    }
  };
 
  return (
    <SidebarContainer>
      <Logo>
        <LogoIconWrap>
          <BrandMark />
        </LogoIconWrap>
        <LogoText>INTERNect</LogoText>
      </Logo>
      
      {/* Navigation principale */}
      <MainNav>
        {navItems.map((item) => (
          <NavItem key={item.path} to={item.path}>
            <item.icon />
            <span>{item.label}</span>
          </NavItem>
        ))}
      </MainNav>
      
      {/* Navigation du bas */}
      <BottomNav>
        {bottomItems.map((item) => (
          <NavItem 
            key={item.path} 
            to={item.path}
            onClick={(e) => handleLogout(e, item)}
          >
            <item.icon />
            <span>{item.label}</span>
          </NavItem>
        ))}
      </BottomNav>
      
      {/* User Info */}
      <UserInfo>
        <Avatar>{user?.avatar || '🏫'}</Avatar>
        <div>
          <p style={{ fontWeight: 500, color: p => p.theme.text.primary }}>{user?.name || 'Université'}</p>
          <p style={{ fontSize: 12, color: p => p.theme.text.secondary }}>{user?.role || 'Établissement'}</p>
        </div>
      </UserInfo>
    </SidebarContainer>
  );
};