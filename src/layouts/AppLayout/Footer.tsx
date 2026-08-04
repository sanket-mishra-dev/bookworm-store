import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import GridViewIcon from '@mui/icons-material/GridView';
import { ROUTES } from '@/routes/paths';

const EXPLORE_LINKS = [
  { label: 'All Books', to: ROUTES.CATALOGUE },
  { label: 'New Arrivals', to: ROUTES.CATALOGUE },
  { label: 'Bestsellers', to: ROUTES.CATALOGUE },
  { label: 'Sale', to: ROUTES.CATALOGUE },
];

const ACCOUNT_LINKS = [
  { label: 'My Orders', to: ROUTES.ORDERS },
  { label: 'Wishlist', to: ROUTES.WISHLIST },
  { label: 'Profile', to: null },
  { label: 'Gift Points', to: null },
];

const SUPPORT_LINKS = [
  { label: 'Help Centre', to: null },
  { label: 'Returns', to: null },
  { label: 'Contact Us', to: null },
  { label: 'FAQ', to: null },
];

function FooterLinkGroup({ title, links }: { title: string; links: { label: string; to: string | null }[] }) {
  const navigate = useNavigate();
  return (
    <Grid size={{ xs: 6, md: 2 }}>
      <Typography
        variant="caption"
        sx={{ color: 'text.disabled', fontWeight: 600, display: 'block', mb: 1.5, letterSpacing: 1, textTransform: 'uppercase' }}
      >
        {title}
      </Typography>
      {links.map(({ label, to }) => (
        <Typography
          key={label}
          onClick={to ? () => navigate(to) : undefined}
          variant="body2"
          sx={{
            display: 'block',
            mb: 0.75,
            color: to ? 'text.secondary' : 'text.disabled',
            cursor: to ? 'pointer' : 'default',
            transition: 'color 150ms ease',
            '&:hover': to ? { color: 'primary.main' } : {},
          }}
        >
          {label}
        </Typography>
      ))}
    </Grid>
  );
}

export default function Footer() {
  const navigate = useNavigate();

  return (
    <Box
      component="footer"
      sx={{ bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'divider', mt: 6, py: 4 }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5, cursor: 'pointer', width: 'fit-content' }}
              onClick={() => navigate(ROUTES.HOME)}
            >
              <GridViewIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem' }}>
                Book Worm
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 260, lineHeight: 1.7 }}>
              Your one-stop destination for books across every genre. Discover, read, and grow.
            </Typography>
          </Grid>

          <FooterLinkGroup title="Explore" links={EXPLORE_LINKS} />
          <FooterLinkGroup title="Account" links={ACCOUNT_LINKS} />
          <FooterLinkGroup title="Support" links={SUPPORT_LINKS} />
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Box
          sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 1 }}
        >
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
