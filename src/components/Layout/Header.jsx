import styled from 'styled-components';
import { useState } from 'react';
import { Search, Bell, Globe, User } from 'lucide-react';

const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  right: 0;
  width: calc(100% - 260px);
  margin-left: 260px;
  height: 72px;
  background: rgba(10, 10, 15, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  z-index: 40;
`;

const TitleSection = styled.div`
  h1 {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 4px;
  }
  p {
    font-size: 12px;
    color: ${props => props.theme.text.secondary};
  }
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background: ${props => props.theme.dark.background};
  border: 1px solid ${props => props.theme.dark.border};
  border-radius: 12px;
  padding: 8px 16px;
  width: 380px;
  
  svg {
    color: ${props => props.theme.text.secondary};
    margin-right: 8px;
  }
  
  input {
    background: none;
    border: none;
    flex: 1;
    color: ${props => props.theme.text.primary};
    font-size: 14px;
    
    &:focus {
      outline: none;
    }
    
    &::placeholder {
      color: ${props => props.theme.text.disabled};
    }
  }
  
  &:focus-within {
    border-color: ${props => props.theme.purple.primary};
    box-shadow: 0 0 0 3px ${props => props.theme.purple.glow};
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${props => props.theme.text.secondary};
  padding: 8px;
  border-radius: 8px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: ${props => props.theme.purple.light};
    color: ${props => props.theme.purple.secondary};
  }
`;

const NotificationBadge = styled.span`
  position: absolute;
  top: 4px;
  right: 4px;
  width: 8px;
  height: 8px;
  background: ${props => props.theme.yellow.primary};
  border-radius: 50%;
`;

const NotificationButton = styled(IconButton)`
  position: relative;
`;

export const Header = ({ title, breadcrumb }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  return (
    <HeaderContainer>
      <TitleSection>
        <h1>{title}</h1>
        {breadcrumb && <p>{breadcrumb}</p>}
      </TitleSection>
      <SearchBar>
        <Search size={20} />
        <input 
          type="text" 
          placeholder="Rechercher..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </SearchBar>
      <Actions>
        <IconButton><Globe size={20} /></IconButton>
        <NotificationButton>
          <Bell size={20} />
          <NotificationBadge />
        </NotificationButton>
        <IconButton><User size={20} /></IconButton>
      </Actions>
    </HeaderContainer>
  );
};