import Box from '@mui/material/Box';
import { Navbar } from './components/Navbar';

function App() {
  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Navbar />
      <Box component="main" id="home" sx={{ flexGrow: 1 }} />
    </Box>
  );
}

export default App;
