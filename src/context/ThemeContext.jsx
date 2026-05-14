import React, { createContext, useState, useEffect, useContext } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

// Thèmes simple (à mettre directement ici ou à importer)
const darkTheme = {
  name: 'dark',
  background: '#0A0A0F',
  surface: '#1A1A2E',
  surfaceHover: '#252542',
  border: '#2A2A3E',
  text: { primary: '#FFFFFF', secondary: '#A1A1AA', disabled: '#6B6B7A' },
  yellow: { primary: '#FFC107' },
  purple: { primary: '#9B59E6' },
  isDark: true,
};

const lightTheme = {
  name: 'light',
  background: '#F5F5F9',
  surface: '#FFFFFF',
  surfaceHover: '#F0F0F4',
  border: '#E0E0E8',
  text: { primary: '#1A1A1A', secondary: '#6B6B7A', disabled: '#B0B0C0' },
  yellow: { primary: '#FFC107' },
  purple: { primary: '#9B59E6' },
  isDark: false,
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('internect-theme');
    return savedTheme === 'light' ? lightTheme : darkTheme;
  });

  useEffect(() => {
    localStorage.setItem('internect-theme', theme.name);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev.name === 'dark' ? lightTheme : darkTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme.isDark }}>
      <StyledThemeProvider theme={theme}>
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};