import { useEffect, useState } from 'react';
import {
  DARK_SCHEME_QUERY,
  getInitialTheme,
  getSavedTheme,
  saveTheme,
} from '../utils/theme.js';

export function useTheme() {
  // The function runs only on the first render.
  const [theme, setTheme] = useState(getInitialTheme);

  // Applies the theme to <html>: CSS reads the data-theme attribute.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  }, [theme]);

  // Follows the system theme while the user has made no manual choice.
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;

    const mediaQuery = window.matchMedia(DARK_SCHEME_QUERY);

    function handleChange(event) {
      if (getSavedTheme() === null) {
        setTheme(event.matches ? 'dark' : 'light');
      }
    }

    // Safari before 14 has only the older addListener / removeListener.
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    // From now on the manual choice wins over the system theme.
    saveTheme(next);
  }

  return { theme, toggleTheme };
}
