import Box from '@mui/material/Box';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';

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
      <Box component="main" id="home" sx={{ flexGrow: 1 }}>
        <HomePage />
      </Box>
    </Box>
  );
}

export default App;
