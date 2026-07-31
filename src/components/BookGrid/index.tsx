import Grid from '@mui/material/Grid';
import type { Book } from '@/types';
import BookCard from '@/components/BookCard';
import Loader from '@/components/Loader';
import EmptyState from '@/components/EmptyState';
import ErrorState from '@/components/ErrorState';

interface BookGridProps {
  books: Book[];
  loading?: boolean;
  error?: string | null;
  onAddToCart?: (book: Book) => void;
  onRetry?: () => void;
  columns?: { xs: number; sm: number; md: number; lg: number };
}

export default function BookGrid({
  books,
  loading = false,
  error = null,
  onAddToCart,
  onRetry,
  columns = { xs: 1, sm: 2, md: 3, lg: 4 },
}: BookGridProps) {
  if (loading) return <Loader fullPage message="Loading books..." />;
  if (error) return <ErrorState description={error} onRetry={onRetry} />;
  if (!books.length)
    return (
      <EmptyState
        title="No books found"
        description="Try adjusting your filters or search query."
        actionLabel="Clear Filters"
        onAction={onRetry}
      />
    );

  return (
    <Grid container spacing={2}>
      {books.map((book) => (
        <Grid key={book.id} size={columns}>
          <BookCard book={book} onAddToCart={onAddToCart} />
        </Grid>
      ))}
    </Grid>
  );
}
