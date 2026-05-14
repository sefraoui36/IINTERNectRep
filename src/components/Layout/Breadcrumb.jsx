import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const BreadcrumbContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: ${props => props.theme.text.secondary};
  
  a {
    color: ${props => props.theme.text.secondary};
    text-decoration: none;
    transition: color 0.3s ease;
    
    &:hover {
      color: ${props => props.theme.purple.secondary};
    }
  }
  
  span:last-child {
    color: ${props => props.theme.text.primary};
  }
`;

export const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);
  
  if (pathnames.length === 0) return null;
  
  return (
    <BreadcrumbContainer>
      <Link to="/">Accueil</Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const displayName = name === 'dashboard' ? 'Dashboard' : name;
        
        return (
          <span key={name}>
            <ChevronRight size={12} />
            {isLast ? (
              <span>{decodeURIComponent(displayName)}</span>
            ) : (
              <Link to={routeTo}>{decodeURIComponent(displayName)}</Link>
            )}
          </span>
        );
      })}
    </BreadcrumbContainer>
  );
};