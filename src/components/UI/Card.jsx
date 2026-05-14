import styled from 'styled-components';

export const Card = styled.div`
  background: ${props => props.theme.surface};
  border: 1px solid ${props => props.theme.border};
  border-radius: 16px;
  padding: 24px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    background: ${props => props.theme.surfaceHover};
    border-color: ${props => props.theme.purple.primary};
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, ${props => props.theme.isDark ? 0.4 : 0.1});
  }
`;

export const GlassCard = styled.div`
  background: ${props => props.theme.isDark ? 'rgba(26, 26, 46, 0.85)' : 'rgba(255, 255, 255, 0.85)'};
  backdrop-filter: blur(24px);
  border: 1px solid ${props => props.theme.border};
  border-radius: 20px;
  padding: 24px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    background: ${props => props.theme.surfaceHover};
    border-color: ${props => props.theme.purple.primary};
    box-shadow: 0 0 30px ${props => props.theme.isDark ? 'rgba(255, 193, 7, 0.1)' : 'rgba(155, 89, 230, 0.15)'};
  }
`;