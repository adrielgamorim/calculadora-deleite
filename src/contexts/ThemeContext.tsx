import { useState, useEffect, type ReactNode } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { lightTheme, darkTheme } from '@styles/theme';

import { ThemeContext, type ThemeMode } from '@contexts/themeContextDefinition';

const THEME_STORAGE_KEY = 'calculadora-deleite-theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    // Check localStorage (it throws when the browser blocks storage)
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      // Storage unavailable: fall back to the system preference
    }
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    
    return 'light';
  });

  const theme = themeMode === 'dark' ? darkTheme : lightTheme;

  useEffect(() => {
    // Persist theme preference (best effort: storage may be blocked or full)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Not remembered in this browser; the app keeps working
    }
    
    // Update document class for any non-styled-components CSS
    document.documentElement.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  const toggleTheme = () => {
    setThemeModeState(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
  };

  return (
    <ThemeContext.Provider value={{ theme, themeMode, toggleTheme, setThemeMode }}>
      <StyledThemeProvider theme={theme}>
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
}
