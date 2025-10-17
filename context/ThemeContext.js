import React, { createContext, useState, useContext } from 'react';

// Creamos el contexto para el tema
const ThemeContext = createContext();

// Colores para modo claro y oscuro
export const lightTheme = {
  background: '#f5f5f5',
  cardBackground: '#fff',
  headerBackground: '#f4c430',
  footerBackground: '#2d8659',
  cardHeader: '#6b6b6b',
  cardContent: '#e0e0e0',
  text: '#000',
  textSecondary: '#666',
  border: '#2d8659',
};

export const darkTheme = {
  background: '#1a1a1a',
  cardBackground: '#2d2d2d',
  headerBackground: '#3d3d3d',
  footerBackground: '#1f5438',
  cardHeader: '#4a4a4a',
  cardContent: '#3a3a3a',
  text: '#fff',
  textSecondary: '#aaa',
  border: '#2d8659',
};

// Proveedor del tema
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook personalizado para usar el tema
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de ThemeProvider');
  }
  return context;
};