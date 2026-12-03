import { alpha, createTheme } from '@mui/material/styles';
import { palettes } from './palette';

const fontFamily =
  '"Roboto", "Segoe UI", system-ui, -apple-system, sans-serif';

/**
 * Builds the MUI theme for a given colour mode.
 * Kept intentionally restrained: hairline dividers, flat surfaces and
 * small radii so the interface reads as a tool rather than a poster.
 */
export function createAppTheme(mode = 'light') {
  const palette = palettes[mode] ?? palettes.light;

  return createTheme({
    palette,
    shape: { borderRadius: 10 },
    typography: {
      fontFamily,
      fontSize: 15,
      h1: {
        fontSize: '2.75rem',
        fontWeight: 500,
        letterSpacing: '-0.025em',
        lineHeight: 1.12,
      },
      h2: {
        fontSize: '2.25rem',
        fontWeight: 500,
        letterSpacing: '-0.02em',
        lineHeight: 1.18,
      },
      h3: {
        fontSize: '1.75rem',
        fontWeight: 500,
        letterSpacing: '-0.015em',
        lineHeight: 1.24,
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: 500,
        letterSpacing: '-0.012em',
        lineHeight: 1.3,
      },
      h5: {
        fontSize: '1.25rem',
        fontWeight: 500,
        letterSpacing: '-0.008em',
        lineHeight: 1.35,
      },
      h6: {
        fontSize: '1.0625rem',
        fontWeight: 500,
        letterSpacing: '-0.005em',
        lineHeight: 1.4,
      },
      subtitle1: { fontWeight: 500, letterSpacing: 0 },
      subtitle2: { fontWeight: 500, letterSpacing: 0 },
      body1: { fontSize: '0.9375rem', lineHeight: 1.65 },
      body2: { fontSize: '0.875rem', lineHeight: 1.6 },
      button: {
        textTransform: 'none',
        fontWeight: 500,
        letterSpacing: 0,
      },
      caption: { fontSize: '0.75rem', lineHeight: 1.5 },
      overline: { letterSpacing: '0.14em', fontWeight: 500 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: palette.background.default,
            color: palette.text.primary,
          },
        },
      },
      MuiAppBar: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundColor: alpha(palette.background.paper, 0.82),
            backgroundImage: 'none',
            borderBottom: `1px solid ${palette.divider}`,
            boxShadow: 'none',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 8 },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: { borderRadius: 8 },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            border: `1px solid ${palette.divider}`,
            boxShadow: `0 12px 32px ${alpha('#000000', 0.12)}`,
            backgroundImage: 'none',
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: { fontSize: '0.875rem', minHeight: 40 },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: palette.text.primary,
            color: palette.background.paper,
            fontSize: '0.75rem',
            borderRadius: 6,
            padding: '6px 10px',
          },
        },
      },
      MuiAvatar: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(
              palette.primary.main,
              palette.mode === 'light' ? 0.14 : 0.18,
            ),
            color: palette.primary.main,
            fontWeight: 500,
            fontSize: '0.8125rem',
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: { borderColor: palette.divider },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: { backgroundImage: 'none' },
        },
      },
    },
  });
}
