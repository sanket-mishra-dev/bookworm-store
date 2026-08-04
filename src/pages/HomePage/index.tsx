import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';

import { useAppDispatch, useAppSelector } from '@/store';
import {
  fetchFeaturedBooksThunk,
  fetchBestsellerBooksThunk,
  fetchNewLaunchBooksThunk,
} from '@/store/slices/booksSlice';
import { addToCart } from '@/store/slices/cartSlice';
import { showSnackbar } from '@/store/slices/uiSlice';
import BookCard from '@/components/BookCard';
import { buildRoute, ROUTES } from '@/routes/paths';
import type { Book } from '@/types';
import heroImage from '@/assets/hero.png';

// ─── Section skeleton ─────────────────────────────────────────────────────────
function SectionSkeleton() {
  return (
    <Box sx={{ display: 'flex', gap: 2, overflow: 'hidden' }}>
      {[0, 1, 2, 3].map((i) => (
        <Box key={i} sx={{ minWidth: 200, flexShrink: 0 }}>
          <Skeleton variant="rectangular" height={120} sx={{ borderRadius: 1, mb: 1, bgcolor: 'background.paper' }} />
          <Skeleton width="80%" height={16} sx={{ bgcolor: 'background.paper', mb: 0.5 }} />
          <Skeleton width="60%" height={14} sx={{ bgcolor: 'background.paper' }} />
        </Box>
      ))}
    </Box>
  );
}

// ─── Section header ───────────────────────────────────────────────────────────
interface SectionHeaderProps {
  title: string;
  onViewAll?: () => void;
}

function SectionHeader({ title, onViewAll }: SectionHeaderProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
      <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.125rem' }, fontWeight: 700 }}>
        {title}
      </Typography>
      {onViewAll && (
        <Button
          size="small"
          endIcon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
          onClick={onViewAll}
          sx={{ color: 'primary.main', textTransform: 'none', fontSize: '0.8rem', px: 0 }}
        >
          View All
        </Button>
      )}
    </Box>
  );
}

// ─── Book section ─────────────────────────────────────────────────────────────
interface BookSectionProps {
  title: string;
  books: Book[];
  loading: boolean;
  onViewAll?: () => void;
  onAddToCart: (book: Book) => void;
}

function BookSection({ title, books, loading, onViewAll, onAddToCart }: BookSectionProps) {
  return (
    <Box sx={{ mb: 5 }}>
      <SectionHeader title={title} onViewAll={onViewAll} />
      {loading ? (
        <SectionSkeleton />
      ) : (
        <Grid container spacing={2}>
          {books.slice(0, 4).map((book) => (
            <Grid key={book.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <BookCard book={book} onAddToCart={onAddToCart} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

// ─── Categories ───────────────────────────────────────────────────────────────
const QUICK_CATEGORIES = [
  'Self-help', 'Mystery', 'Science Fiction', 'Romance', 'Biography',
  "Children's", 'Fantasy', 'Historical', 'Drama', 'Science',
];

// ─── Stat item ────────────────────────────────────────────────────────────────
function StatItem({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Box
        sx={{
          color: 'primary.main',
          display: 'flex',
          bgcolor: 'action.hover',
          borderRadius: '50%',
          p: 1,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
          {value}
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1 }}>
          {label}
        </Typography>
      </Box>
    </Box>
  );
}

// ─── HomePage ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { featured, bestsellers, newLaunches, loading } = useAppSelector((s) => s.books);
  const { user } = useAppSelector((s) => s.auth);

  useEffect(() => {
    dispatch(fetchFeaturedBooksThunk());
    dispatch(fetchBestsellerBooksThunk());
    dispatch(fetchNewLaunchBooksThunk());
  }, [dispatch]);

  const handleAddToCart = (book: Book) => {
    dispatch(addToCart({ book }));
    dispatch(showSnackbar({ message: `"${book.title}" added to cart`, severity: 'success' }));
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      {/* ── Hero Banner ─────────────────────────────────────────────────── */}
      <Box
        sx={{
          borderBottom: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden',
          background: (t) =>
            t.palette.mode === 'dark'
              ? `linear-gradient(135deg, ${t.palette.background.default} 0%, ${t.palette.background.paper} 55%, ${t.palette.background.default} 100%)`
              : 'linear-gradient(135deg, #eef4ff 0%, #ffffff 55%, #f0f6ff 100%)',
        }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 9 } }}>
          <Grid container spacing={4} sx={{ alignItems: 'center' }}>
            {/* Left: headline + CTA */}
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                variant="overline"
                sx={{ color: 'primary.main', letterSpacing: 3, fontSize: '0.7rem', fontWeight: 700 }}
              >
                Welcome to Book Worm
              </Typography>

              <Typography
                component="h1"
                sx={{
                  mt: 1.5,
                  mb: 2.5,
                  fontSize: { xs: '2rem', sm: '2.5rem', md: '3.25rem' },
                  lineHeight: 1.1,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: 'text.primary',
                }}
              >
                Discover Your Next{' '}
                <Box
                  component="span"
                  sx={{
                    color: 'primary.main',
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: -2,
                      left: 0,
                      right: 0,
                      height: 3,
                      bgcolor: 'primary.main',
                      borderRadius: 2,
                      opacity: 0.4,
                    },
                  }}
                >
                  Favourite Read
                </Box>
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: 'text.secondary', mb: 4, maxWidth: 440, lineHeight: 1.75 }}
              >
                Browse thousands of books across every genre — fiction, non-fiction, science,
                romance, and more. Free delivery on orders above ₹500.
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => navigate(ROUTES.CATALOGUE)}
                  endIcon={<ArrowForwardIcon />}
                  sx={{ fontWeight: 700, px: 3.5 }}
                >
                  Browse Catalogue
                </Button>
                {user && (
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate(ROUTES.ORDERS)}
                    sx={{ fontWeight: 600 }}
                  >
                    My Orders
                  </Button>
                )}
              </Box>

              {/* Stats row */}
              <Box
                sx={{
                  display: 'flex',
                  gap: { xs: 3, md: 4 },
                  mt: 5,
                  pt: 3,
                  borderTop: '1px solid',
                  borderColor: 'divider',
                  flexWrap: 'wrap',
                }}
              >
                <StatItem
                  icon={<AutoStoriesOutlinedIcon sx={{ fontSize: 18 }} />}
                  value="50,000+"
                  label="Books"
                />
                <StatItem
                  icon={<CategoryOutlinedIcon sx={{ fontSize: 18 }} />}
                  value="100+"
                  label="Genres"
                />
                <StatItem
                  icon={<LocalShippingOutlinedIcon sx={{ fontSize: 18 }} />}
                  value="Free"
                  label="Delivery on ₹500+"
                />
              </Box>
            </Grid>

            {/* Right: hero image */}
            <Grid
              size={{ xs: 12, md: 5 }}
              sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center', alignItems: 'center' }}
            >
              <Box
                component="img"
                src={heroImage}
                alt="Books collection"
                sx={{
                  width: '100%',
                  maxHeight: 400,
                  objectFit: 'contain',
                  filter: (t) =>
                    t.palette.mode === 'dark'
                      ? 'drop-shadow(0 12px 40px rgba(56,139,253,0.18))'
                      : 'drop-shadow(0 12px 40px rgba(9,105,218,0.14))',
                  transition: 'filter 300ms ease',
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        {/* Genre chips */}
        <Typography
          variant="overline"
          sx={{ color: 'text.secondary', fontSize: '0.68rem', fontWeight: 600, letterSpacing: 2, mb: 1.5, display: 'block' }}
        >
          Browse by Genre
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 5 }}>
          {QUICK_CATEGORIES.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              size="small"
              clickable
              onClick={() => navigate(buildRoute.catalogue(cat.toLowerCase().replace(/[^a-z]/g, '-')))}
              sx={{
                bgcolor: 'background.paper',
                color: 'text.secondary',
                border: '1px solid',
                borderColor: 'divider',
                fontSize: '0.8rem',
                height: 28,
                '&:hover': { bgcolor: 'action.hover', borderColor: 'primary.main', color: 'primary.main' },
                transition: 'all 150ms ease',
              }}
            />
          ))}
        </Box>

        <BookSection
          title={user ? 'Recommended for You' : 'Recommended Books'}
          books={featured}
          loading={loading}
          onViewAll={() => navigate(ROUTES.CATALOGUE)}
          onAddToCart={handleAddToCart}
        />

        <BookSection
          title="Bestsellers this Month"
          books={bestsellers}
          loading={loading}
          onViewAll={() => navigate(ROUTES.CATALOGUE)}
          onAddToCart={handleAddToCart}
        />

        <BookSection
          title="New Launches"
          books={newLaunches}
          loading={loading}
          onViewAll={() => navigate(ROUTES.CATALOGUE)}
          onAddToCart={handleAddToCart}
        />
      </Container>
    </Box>
  );
}
