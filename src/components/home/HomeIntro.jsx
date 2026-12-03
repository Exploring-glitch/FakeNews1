import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { formatDisplayDate, getGreeting } from '../../utils/dateTime';

const goldDot = {
  width: 6,
  height: 6,
  borderRadius: '50%',
  backgroundColor: 'primary.main',
  flexShrink: 0,
};

export function HomeIntro({ now }) {
  return (
    <Stack
      sx={{
        height: '100%',
        minHeight: { md: 460 },
        justifyContent: 'space-between',
        gap: { xs: 5, md: 6 },
      }}
    >
      <Stack spacing={{ xs: 2.25, md: 2.75 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box sx={goldDot} />
          <Typography
            sx={{
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: 'text.secondary',
              letterSpacing: '0.01em',
            }}
          >
            {formatDisplayDate(now)}
          </Typography>
        </Box>

        <Typography
          component="h1"
          sx={{
            fontSize: { xs: '2rem', sm: '2.5rem', md: '2.75rem' },
            fontWeight: 500,
            letterSpacing: '-0.03em',
            lineHeight: 1.12,
            color: 'text.primary',
          }}
        >
          {getGreeting(now)}, Guest!
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: '1.0625rem', md: '1.125rem' },
            fontWeight: 500,
            color: 'text.primary',
            letterSpacing: '-0.005em',
          }}
        >
          With KnowIT, you stay on top of your game.
        </Typography>

        <Stack spacing={1.5}>
          <Typography
            sx={{
              fontSize: '0.9375rem',
              lineHeight: 1.7,
              color: 'text.secondary',
              maxWidth: '42ch',
            }}
          >
            Stay informed about fake news and get any suspicious content
            verified instantly.
          </Typography>

          <Typography
            sx={{
              fontSize: '0.8125rem',
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: 'text.secondary',
            }}
          >
            Think{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>
              ∙
            </Box>{' '}
            Verify{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>
              ∙
            </Box>{' '}
            Trust
          </Typography>
        </Stack>
      </Stack>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.25,
          pt: 2.5,
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box sx={goldDot} />
        <Typography
          sx={{
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: 'text.secondary',
          }}
        >
          Stop misinformation. Be cyber-safe.
        </Typography>
      </Box>
    </Stack>
  );
}
