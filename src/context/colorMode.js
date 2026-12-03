import { createContext, useContext } from 'react';

export const colorModeStorageKey = 'knowit-color-mode';

export const ColorModeContext = createContext(null);

export function useColorMode() {
  const context = useContext(ColorModeContext);

  if (!context) {
    throw new Error('useColorMode must be used within a ColorModeProvider');
  }

  return context;
}

/**
 * Saved preference wins, otherwise follow the operating system.
 */
export function readInitialMode() {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const stored = window.localStorage.getItem(colorModeStorageKey);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}
