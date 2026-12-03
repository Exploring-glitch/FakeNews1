/**
 * KnowIT colour tokens.
 *
 * The palette stays deliberately quiet: warm neutrals, near-black text
 * instead of pure black, and a single muted gold accent. Values here are
 * the only place colour should be defined.
 */

const lightPrimary = {
  main: '#8A6A2E',
  light: '#A9843F',
  dark: '#6E5322',
  contrastText: '#FFFFFF',
};

const darkPrimary = {
  main: '#D6B678',
  light: '#E3C98F',
  dark: '#B8945A',
  contrastText: '#1B1A17',
};

export const lightPalette = {
  mode: 'light',
  primary: lightPrimary,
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
    selected: 'rgba(169, 132, 63, 0.12)',
    focus: 'rgba(138, 106, 46, 0.24)',
  },
  success: { main: '#4F7A55' },
  warning: { main: '#A9762C' },
  error: { main: '#A44A44' },
  info: { main: '#5B7181' },
};

export const darkPalette = {
  mode: 'dark',
  primary: darkPrimary,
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
    selected: 'rgba(214, 182, 120, 0.14)',
    focus: 'rgba(214, 182, 120, 0.28)',
  },
  success: { main: '#7FA184' },
  warning: { main: '#D6B678' },
  error: { main: '#C58B86' },
  info: { main: '#8AA0AE' },
};

export const palettes = {
  light: lightPalette,
  dark: darkPalette,
};
