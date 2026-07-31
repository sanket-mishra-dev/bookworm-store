import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';

/**
 * AuthLayout — centered single-column layout for login page.
 */
export default function AuthLayout() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
      }}
    >
      <Outlet />
    </Box>
  );
}
