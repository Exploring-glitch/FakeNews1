import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { useColorMode } from '../context/colorMode';

export function ThemeToggle() {
  const { mode, toggleMode } = useColorMode();
  const isDark = mode === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <Tooltip title={label}>
      <IconButton
        onClick={toggleMode}
        aria-label={label}
        sx={{
          width: 38,
          height: 38,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: '50%',
          color: 'text.secondary',
          transition:
            'color 160ms ease, background-color 160ms ease, border-color 160ms ease',
          '&:hover': {
            color: 'primary.main',
            borderColor: 'primary.main',
            backgroundColor: 'action.hover',
          },
          '&:focus-visible': {
            outline: '2px solid',
            outlineColor: 'action.focus',
            outlineOffset: 2,
          },
        }}
      >
        {isDark ? (
          <LightModeOutlinedIcon fontSize="small" />
        ) : (
          <DarkModeOutlinedIcon fontSize="small" />
        )}
      </IconButton>
    </Tooltip>
  );
}
