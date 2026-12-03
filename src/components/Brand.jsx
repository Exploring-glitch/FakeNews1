import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function Brand({ onClick }) {
  return (
    <Box
      component="a"
      href="#home"
      onClick={onClick}
      aria-label="KnowIT, Know Its Truth. Back to home."
      sx={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '2px',
        borderRadius: 1,
        color: 'text.primary',
        textDecoration: 'none',
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'action.focus',
          outlineOffset: 4,
        },
      }}
    >
      <Typography
        component="span"
        sx={{
          fontSize: '1.375rem',
          fontWeight: 600,
          letterSpacing: '-0.03em',
          lineHeight: 1.05,
        }}
      >
        Know
        <Box component="span" sx={{ color: 'primary.main' }}>
          IT
        </Box>
      </Typography>
      <Typography
        component="span"
        sx={{
          fontSize: '0.625rem',
          fontWeight: 500,
          lineHeight: 1.2,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'text.secondary',
        }}
      >
        Know Its Truth
      </Typography>
    </Box>
  );
}
