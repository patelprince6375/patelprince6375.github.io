export type Theme = 'light' | 'dark';
export const THEME_KEY = 'theme';

/** The first-paint theme is set by public/theme-init.js, which uses the same storage key. */
export function toggleTheme(): Theme {
  const root = document.documentElement;
  const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // The choice still applies to this visit when storage is blocked.
  }
  return next;
}
