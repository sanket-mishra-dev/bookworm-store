import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { ROUTES } from '@/routes/paths';

export default function NotFoundPage() {
  const navigate = useNavigate();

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
      <Container maxWidth="sm" sx={{ textAlign: 'center', py: 8 }}>
        <MenuBookIcon sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h2" sx={{ fontWeight: 800, color: 'text.disabled', fontSize: '6rem', lineHeight: 1 }}>
          404
        </Typography>
        <Typography variant="h5" sx={{ mt: 2, mb: 1, fontWeight: 700 }}>
          Page not found
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
          The page you're looking for has gone on an adventure of its own.
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate(ROUTES.HOME)}
          sx={{ textTransform: 'none', fontWeight: 600, px: 4, py: 1.5 }}
        >
          Back to Home
        </Button>
      </Container>
    </Box>
  );
}
