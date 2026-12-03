import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { AnalyzerPanel } from '../components/home/AnalyzerPanel';
import { HomeIntro } from '../components/home/HomeIntro';
import { useNow } from '../hooks/useNow';

export function HomePage() {
  const now = useNow();

  return (
    <Container
      maxWidth="lg"
      disableGutters
      sx={{
        flexGrow: 1,
        px: { xs: 2, sm: 3 },
        py: { xs: 5, md: 7 },
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            md: 'minmax(0, 1fr) minmax(0, 1.05fr)',
          },
          gap: { xs: 5, md: 6, lg: 8 },
          alignItems: 'stretch',
        }}
      >
        <HomeIntro now={now} />

        <Box
          sx={{
            minWidth: 0,
            display: 'flex',
            alignItems: { xs: 'flex-start', md: 'center' },
          }}
        >
          <Box sx={{ width: '100%' }}>
            <AnalyzerPanel />
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
