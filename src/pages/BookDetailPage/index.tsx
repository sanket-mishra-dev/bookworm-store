import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import TextField from '@mui/material/TextField';
import Skeleton from '@mui/material/Skeleton';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import TranslateIcon from '@mui/icons-material/Translate';

import { useAppDispatch, useAppSelector } from '@/store';
import { fetchBookByIdThunk, fetchRelatedBooksThunk } from '@/store/slices/booksSlice';
import { addToCart } from '@/store/slices/cartSlice';
import { showSnackbar } from '@/store/slices/uiSlice';
import { getAuthorByIdApi, getReviewsByBookIdApi, submitReviewApi } from '@/services/mockApi';
import type { Author, Review } from '@/types';
import Rating from '@/components/Rating';
import PriceTag from '@/components/PriceTag';
import DeliveryBadge from '@/components/DeliveryBadge';
import Breadcrumb from '@/components/Breadcrumb';
import BookCard from '@/components/BookCard';
import Loader from '@/components/Loader';
import ErrorState from '@/components/ErrorState';
import { ROUTES } from '@/routes/paths';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const { currentBook, relatedBooks, bookLoading, error } = useAppSelector((s) => s.books);
  const { user } = useAppSelector((s) => s.auth);

  const [author, setAuthor] = useState<Author | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;
    dispatch(fetchBookByIdThunk(id));
    dispatch(fetchRelatedBooksThunk(id));
    getReviewsByBookIdApi(id).then((r) => setReviews(r.data));
  }, [id, dispatch]);

  useEffect(() => {
    if (currentBook?.authorId) {
      getAuthorByIdApi(currentBook.authorId).then((r) => setAuthor(r.data)).catch(() => null);
    }
  }, [currentBook]);

  const handleAddToCart = () => {
    if (!currentBook) return;
    dispatch(addToCart({ book: currentBook }));
    dispatch(showSnackbar({ message: `"${currentBook.title}" added to cart`, severity: 'success' }));
  };

  const handleSubmitReview = async () => {
    if (!currentBook || !reviewText.trim() || reviewRating === 0) return;
    setSubmitting(true);
    try {
      const res = await submitReviewApi(
        currentBook.id,
        reviewText,
        reviewRating,
        user?.id ?? 'guest',
        user?.name ?? 'Guest',
      );
      setReviews((prev) => [res.data, ...prev]);
      setReviewText('');
      setReviewRating(0);
      dispatch(showSnackbar({ message: 'Review submitted!', severity: 'success' }));
    } finally {
      setSubmitting(false);
    }
  };

  if (bookLoading) return <Loader fullPage message="Loading book details..." />;
  if (error || !currentBook) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <ErrorState description={error ?? 'Book not found'} onRetry={() => id && dispatch(fetchBookByIdThunk(id))} />
      </Container>
    );
  }

  const breadcrumbs = [
    { label: 'Home', href: ROUTES.HOME },
    { label: currentBook.categories[0] ?? 'Books', href: ROUTES.CATALOGUE },
    { label: currentBook.title },
  ];

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Breadcrumb items={breadcrumbs} />

        <Grid container spacing={3}>
          {/* ── Left: Cover + Book Info ── */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Box sx={{ display: 'flex', gap: { xs: 2, md: 3 }, flexDirection: { xs: 'column', sm: 'row' } }}>
              {/* Cover */}
              <Box sx={{ flexShrink: 0, textAlign: 'center' }}>
                <Box
                  component="img"
                  src={currentBook.coverImage}
                  alt={currentBook.title}
                  sx={{
                    width: { xs: 160, sm: 200 },
                    height: { xs: 224, sm: 280 },
                    objectFit: 'cover',
                    borderRadius: 2,
                    display: 'block',
                    mx: 'auto',
                  }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/200x280/1c2128/e6edf3?text=${encodeURIComponent(currentBook.title.slice(0, 12))}`;
                  }}
                />
              </Box>

              {/* Info */}
              <Box sx={{ flex: 1 }}>
                {/* Quote */}
                {currentBook.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontStyle: 'italic', mb: 1.5, borderLeft: '2px solid', borderColor: 'primary.main', pl: 1.5 }}
                  >
                    "{currentBook.description.slice(0, 100)}…"
                  </Typography>
                )}

                <Typography variant="h5" sx={{ mb: 0.5, lineHeight: 1.3, fontWeight: 800 }}>
                  {currentBook.title}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: 'primary.main', cursor: 'pointer', mb: 0.5 }}
                >
                  by {currentBook.author}
                </Typography>

                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                  Published by{' '}
                  <Box component="span" sx={{ color: 'primary.main' }}>
                    {currentBook.publisher}
                  </Box>
                </Typography>

                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1.5 }}>
                  {currentBook.format}
                </Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1.5 }}>
                  {currentBook.categories.map((cat) => (
                    <Chip
                      key={cat}
                      label={cat}
                      size="small"
                      sx={{
                        bgcolor: 'transparent',
                        border: '1px solid',
                        borderColor: 'primary.main',
                        color: 'primary.main',
                        fontSize: '0.65rem',
                        height: 20,
                      }}
                    />
                  ))}
                </Box>

                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.8 }}>
                  {currentBook.description}
                </Typography>

                <PriceTag price={currentBook.price} originalPrice={currentBook.originalPrice} size="large" />
                <DeliveryBadge deliveryDate={currentBook.deliveryDate} size="medium" />

                {/* Actions */}
                <Box sx={{ display: 'flex', gap: 1.5, mt: 2, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    startIcon={<ShoppingCartOutlinedIcon />}
                    onClick={handleAddToCart}
                    sx={{ textTransform: 'none', fontWeight: 600, px: 2.5 }}
                  >
                    Add to Cart
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<FavoriteBorderIcon />}
                    sx={{ textTransform: 'none' }}
                  >
                    Add to Wishlist
                  </Button>
                </Box>

                {/* Meta */}
                <Box sx={{ display: 'flex', gap: 3, mt: 2, flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <TranslateIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>Language</Typography>
                    <Typography variant="caption" sx={{ color: 'primary.main' }}>{currentBook.language}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>⭐ Rating</Typography>
                    <Rating value={currentBook.rating} size="small" />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>$ Sells</Typography>
                    <Typography variant="caption" sx={{ color: 'text.primary', ml: 0.5 }}>{currentBook.sellsCount} copies sold</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* About the author */}
            {author && (
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                  About the writer
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Avatar src={author.avatar} alt={author.name} sx={{ width: 56, height: 56 }} />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{author.name}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8, mt: 0.5 }}>
                      {author.bio}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )}

            <Divider sx={{ my: 3 }} />

            {/* Reviews */}
            <Box>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                Reviews
              </Typography>

              {/* Submit review */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  Leave Your Review
                </Typography>
                <TextField
                  multiline
                  rows={3}
                  fullWidth
                  size="small"
                  placeholder="Placeholder text"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  slotProps={{ htmlInput: { maxLength: 500 } }}
                  sx={{ mb: 1 }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Rating value={reviewRating} readOnly={false} onChange={(v) => setReviewRating(v ?? 0)} size="medium" />
                  <Button
                    variant="contained"
                    size="small"
                    onClick={handleSubmitReview}
                    disabled={submitting || !reviewText.trim() || reviewRating === 0}
                    sx={{ textTransform: 'none' }}
                  >
                    Submit →
                  </Button>
                </Box>
              </Box>

              {/* Review list */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {reviews.map((review) => (
                  <Box key={review.id} sx={{ display: 'flex', gap: 2 }}>
                    <Avatar src={review.userAvatar} alt={review.userName} sx={{ width: 36, height: 36 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{review.userName}</Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mt: 0.5 }}>
                        {review.comment}
                      </Typography>
                      <Rating value={review.rating} size="small" />
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* ── Right: Related Reads ── */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{
                position: { md: 'sticky' },
                top: { md: 80 },
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                p: 2,
              }}
            >
              <Typography variant="body2" sx={{ mb: 2, fontWeight: 700 }}>
                Related Reads
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {relatedBooks.length > 0
                  ? relatedBooks.map((book) => (
                      <BookCard
                        key={book.id}
                        book={book}
                        variant="list"
                        onAddToCart={(b) => {
                          dispatch(addToCart({ book: b }));
                          dispatch(showSnackbar({ message: `"${b.title}" added to cart`, severity: 'success' }));
                        }}
                      />
                    ))
                  : [0, 1, 2].map((i) => (
                      <Box key={i} sx={{ display: 'flex', gap: 1.5 }}>
                        <Skeleton variant="rectangular" width={64} height={90} sx={{ borderRadius: 1, bgcolor: 'background.default' }} />
                        <Box sx={{ flex: 1 }}>
                          <Skeleton width="80%" height={14} sx={{ bgcolor: 'background.default', mb: 0.5 }} />
                          <Skeleton width="60%" height={12} sx={{ bgcolor: 'background.default' }} />
                        </Box>
                      </Box>
                    ))}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
