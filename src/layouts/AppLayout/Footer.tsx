import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import GridViewIcon from '@mui/icons-material/GridView';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
        mt: 6,
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <GridViewIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem' }}>
                Book Worm
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 260, lineHeight: 1.7 }}>
              Your one-stop destination for books across every genre. Discover, read, and grow.
            </Typography>
          </Grid>

          {/* Links */}
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600, display: 'block', mb: 1.5, letterSpacing: 1, textTransform: 'uppercase' }}>
              Explore
            </Typography>
            {['All Books', 'New Arrivals', 'Bestsellers', 'Sale'].map((l) => (
              <Link key={l} href="#" underline="hover" color="text.secondary" sx={{ display: 'block', mb: 0.75, fontSize: '0.875rem' }}>
                {l}
              </Link>
            ))}
          </Grid>

          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600, display: 'block', mb: 1.5, letterSpacing: 1, textTransform: 'uppercase' }}>
              Account
            </Typography>
            {['My Orders', 'Wishlist', 'Profile', 'Gift Points'].map((l) => (
              <Link key={l} href="#" underline="hover" color="text.secondary" sx={{ display: 'block', mb: 0.75, fontSize: '0.875rem' }}>
                {l}
              </Link>
            ))}
          </Grid>

          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600, display: 'block', mb: 1.5, letterSpacing: 1, textTransform: 'uppercase' }}>
              Support
            </Typography>
            {['Help Centre', 'Returns', 'Contact Us', 'FAQ'].map((l) => (
              <Link key={l} href="#" underline="hover" color="text.secondary" sx={{ display: 'block', mb: 0.75, fontSize: '0.875rem' }}>
                {l}
              </Link>
            ))}
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" color="text.disabled">
            © {new Date().getFullYear()} Book Worm. All rights reserved.
          </Typography>
          <Typography variant="caption" color="text.disabled">
            Privacy Policy · Terms of Service
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
