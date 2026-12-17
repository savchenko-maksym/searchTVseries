// The same key is used by the inline script in index.html.
export const THEME_STORAGE_KEY = 'theme';

export const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

function isTheme(value) {
  return value === 'light' || value === 'dark';
}

// The manual choice of the user, or null if there is none.
export function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(saved) ? saved : null;
  } catch {
    // Storage is blocked (for example, by privacy settings).
    return null;
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage is blocked: the theme still changes, but is not remembered.
  }
}

// The system preference; light if the browser cannot tell.
export function getSystemTheme() {
  if (typeof window.matchMedia !== 'function') return 'light';
  return window.matchMedia(DARK_SCHEME_QUERY).matches ? 'dark' : 'light';
}

// The theme the page starts with: the one set by index.html, if valid.
export function getInitialTheme() {
  const current = document.documentElement.dataset.theme;
  if (isTheme(current)) return current;
  return getSavedTheme() ?? getSystemTheme();
}
