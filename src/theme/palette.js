/**
 * KnowIT colour tokens.
 *
 * Warm neutrals, near-black text instead of pure black, and a single muted
 * terracotta accent (#AE7454). Values here are the only place colour should
 * be defined.
 */

const accent = {
  main: '#AE7454',
  light: '#BC8262',
  dark: '#9A6043',
  contrastText: '#1B1A17',
};

const ACCENT_RGB = '174, 116, 84';

export const lightPalette = {
  mode: 'light',
  primary: { ...accent },
  secondary: { main: '#5F5B54' },
  background: {
    default: '#FBFAF7',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#171614',
    secondary: '#5F5B54',
    disabled: '#9A948A',
  },
  divider: '#E7E3DB',
  action: {
    hover: '#F4F1EA',
    selected: `rgba(${ACCENT_RGB}, 0.12)`,
    focus: `rgba(${ACCENT_RGB}, 0.28)`,
  },
  success: { main: '#4F7A55' },
  warning: { main: '#9A6043' },
  error: { main: '#A44A44' },
  info: { main: '#5B7181' },
};

export const darkPalette = {
  mode: 'dark',
  primary: { ...accent },
  secondary: { main: '#A8A29A' },
  background: {
    default: '#1B1A17',
    paper: '#22211D',
  },
  text: {
    primary: '#EDE8DE',
    secondary: '#A8A29A',
    disabled: '#6E6A62',
  },
  divider: '#33312B',
  action: {
    hover: '#2A2823',
    selected: `rgba(${ACCENT_RGB}, 0.16)`,
    focus: `rgba(${ACCENT_RGB}, 0.3)`,
  },
  success: { main: '#7FA184' },
  warning: { main: '#BC8262' },
  error: { main: '#C58B86' },
  info: { main: '#8AA0AE' },
};

export const palettes = {
  light: lightPalette,
  dark: darkPalette,
};
