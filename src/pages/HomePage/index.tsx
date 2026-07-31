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

// ─── Book section (horizontal scroll on mobile) ───────────────────────────────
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

// ─── Category chips ───────────────────────────────────────────────────────────
const QUICK_CATEGORIES = [
  'Self-help', 'Mystery', 'Science Fiction', 'Romance', 'Biography',
  'Children\'s', 'Fantasy', 'Historical', 'Drama', 'Science',
];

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
          bgcolor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider',
          py: { xs: 4, md: 6 },
          px: { xs: 2, md: 0 },
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 600 }}>
            <Typography
              variant="overline"
              sx={{ color: 'primary.main', letterSpacing: 2, fontSize: '0.75rem', fontWeight: 600 }}
            >
              Welcome to Book Worm
            </Typography>
            <Typography
              variant="h3"
              sx={{
                mt: 1,
                mb: 2,
                fontSize: { xs: '1.75rem', md: '2.5rem' },
                lineHeight: 1.2,
                color: 'text.primary',
                fontWeight: 800,
              }}
            >
              Discover Your Next{' '}
              <Box component="span" sx={{ color: 'primary.main' }}>
                Favourite Read
              </Box>
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, maxWidth: 480 }}>
              Browse thousands of books across every genre. Free delivery on orders above ₹500.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                onClick={() => navigate(ROUTES.CATALOGUE)}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Browse Catalogue
              </Button>
              {user && (
                <Button
                  variant="outlined"
                  onClick={() => navigate(ROUTES.ORDERS)}
                  sx={{ textTransform: 'none' }}
                >
                  My Orders
                </Button>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        {/* Quick category chips */}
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
                '&:hover': { bgcolor: 'action.hover', borderColor: 'primary.main', color: 'primary.main' },
              }}
            />
          ))}
        </Box>

        {/* Recommended section */}
        <BookSection
          title={user ? `Recommended for You` : 'Recommended Books'}
          books={featured}
          loading={loading}
          onViewAll={() => navigate(ROUTES.CATALOGUE)}
          onAddToCart={handleAddToCart}
        />

        {/* Bestsellers */}
        <BookSection
          title="Bestsellers this Month"
          books={bestsellers}
          loading={loading}
          onViewAll={() => navigate(ROUTES.CATALOGUE)}
          onAddToCart={handleAddToCart}
        />

        {/* New Launches */}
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
