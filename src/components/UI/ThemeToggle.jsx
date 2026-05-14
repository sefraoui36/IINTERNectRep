import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../../context/ThemeContext';  // ← CHEMIN CORRIGÉ
import { Sun, Moon } from 'lucide-react';

const ToggleButton = styled.button`
  background: ${props => props.theme.surface};
  border: 1px solid ${props => props.theme.border};
  border-radius: 40px;
  padding: 8px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.theme.surfaceHover};
    border-color: ${props => props.theme.purple.primary};
    transform: scale(1.02);
  }
`;

const IconWrapper = styled.span`
  display: flex;
  align-items: center;
  color: ${props => props.$active ? props.theme.yellow.primary : props.theme.text.secondary};
  transition: all 0.3s ease;
`;

const Label = styled.span`
  font-size: 13px;
  font-weight: 500;
  color: ${props => props.theme.text.secondary};
`;

export const ThemeToggle = () => {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <ToggleButton onClick={toggleTheme}>
      <IconWrapper $active={!isDark}>
        <Sun size={16} />
      </IconWrapper>
      <IconWrapper $active={isDark}>
        <Moon size={16} />
      </IconWrapper>
      <Label>{isDark ? 'Sombre' : 'Clair'}</Label>
    </ToggleButton>
  );
};