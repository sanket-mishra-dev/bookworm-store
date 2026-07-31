import { Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import TopNav from './TopNav';
import Footer from './Footer';
import Snackbar from '@/components/Snackbar';

export default function AppLayout() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <TopNav />
      <Box component="main" sx={{ flex: 1 }}>
        <Outlet />
      </Box>
      <Footer />
      <Snackbar />
    </Box>
  );
}
