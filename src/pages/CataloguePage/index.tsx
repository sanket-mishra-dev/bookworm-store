import { useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';
import FilterListIcon from '@mui/icons-material/FilterList';
import Drawer from '@mui/material/Drawer';
import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/store';
import { fetchCatalogueThunk, setFilters, resetFilters } from '@/store/slices/booksSlice';
import { getCategoriesApi } from '@/services/mockApi';
import { addToCart } from '@/store/slices/cartSlice';
import { showSnackbar } from '@/store/slices/uiSlice';
import CategorySidebar from '@/components/CategorySidebar';
import SearchBar from '@/components/SearchBar';
import BookCard from '@/components/BookCard';
import Pagination from '@/components/Pagination';
import Loader from '@/components/Loader';
import EmptyState from '@/components/EmptyState';
import ErrorState from '@/components/ErrorState';
import type { Book, Category, BookFormat, SortOption } from '@/types';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Rating' },
  { value: 'newest', label: 'Newest First' },
];

const FORMAT_OPTIONS: BookFormat[] = ['Paperback', 'Hardcover', 'eBook', 'Audiobook'];

export default function CataloguePage() {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { catalogue, loading, error, filters } = useAppSelector((s) => s.books);

  // Load categories once
  useEffect(() => {
    getCategoriesApi().then((res) => setCategories(res.data));
  }, []);

  // Sync URL params → filters on mount
  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      const cat = categories.find((c) => c.slug === category);
      if (cat) dispatch(setFilters({ categoryId: cat.id }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories]);

  // Re-fetch on filter change
  useEffect(() => {
    dispatch(fetchCatalogueThunk(filters));
  }, [dispatch, filters]);

  const handleCategorySelect = useCallback(
    (id: string | null) => {
      dispatch(setFilters({ categoryId: id, page: 1 }));
      const cat = categories.find((c) => c.id === id);
      if (cat) setSearchParams({ category: cat.slug });
      else setSearchParams({});
    },
    [dispatch, categories, setSearchParams],
  );

  const handleSearch = useCallback(
    (value: string) => dispatch(setFilters({ search: value, page: 1 })),
    [dispatch],
  );

  const handleAddToCart = (book: Book) => {
    dispatch(addToCart({ book }));
    dispatch(showSnackbar({ message: `"${book.title}" added to cart`, severity: 'success' }));
  };

  const sidebar = (
    <CategorySidebar
      categories={categories}
      selectedId={filters.categoryId}
      onSelect={handleCategorySelect}
    />
  );

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ py: 0 }}>
        <Box sx={{ display: 'flex', minHeight: 'calc(100vh - 56px)' }}>
          {/* ── Desktop Sidebar ── */}
          {!isMobile && sidebar}

          {/* ── Mobile sidebar drawer ── */}
          <Drawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            slotProps={{ paper: { sx: { bgcolor: 'background.default', width: 220 } } }}
          >
            {sidebar}
          </Drawer>

          {/* ── Main area ── */}
          <Box sx={{ flex: 1, py: 3, px: { xs: 2, md: 3 }, minWidth: 0 }}>
            {/* Filter bar */}
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1.5,
                mb: 3,
                alignItems: 'center',
              }}
            >
              {isMobile && (
                <Button
                  size="small"
                  startIcon={<FilterListIcon />}
                  variant="outlined"
                  onClick={() => setDrawerOpen(true)}
                  sx={{ textTransform: 'none' }}
                >
                  Categories
                </Button>
              )}
              <SearchBar
                value={filters.search}
                onSearch={handleSearch}
                fullWidth={isMobile}
              />

              {/* Language filter */}
              <FormControl size="small" sx={{ minWidth: 100 }}>
                <InputLabel sx={{ fontSize: '0.8rem' }}>Language</InputLabel>
                <Select
                  value={filters.language ?? ''}
                  label="Language"
                  onChange={(e) =>
                    dispatch(setFilters({ language: e.target.value || null, page: 1 }))
                  }
                  sx={{ fontSize: '0.8rem' }}
                >
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="Hindi">Hindi</MenuItem>
                </Select>
              </FormControl>

              {/* Format filter */}
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel sx={{ fontSize: '0.8rem' }}>Format</InputLabel>
                <Select
                  value={filters.format ?? ''}
                  label="Format"
                  onChange={(e) =>
                    dispatch(setFilters({ format: (e.target.value as BookFormat) || null, page: 1 }))
                  }
                  sx={{ fontSize: '0.8rem' }}
                >
                  <MenuItem value="">All</MenuItem>
                  {FORMAT_OPTIONS.map((f) => (
                    <MenuItem key={f} value={f}>{f}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Sort */}
              <FormControl size="small" sx={{ minWidth: 160, ml: 'auto' }}>
                <InputLabel sx={{ fontSize: '0.8rem' }}>Sort by</InputLabel>
                <Select
                  value={filters.sortBy}
                  label="Sort by"
                  onChange={(e) =>
                    dispatch(setFilters({ sortBy: e.target.value as SortOption, page: 1 }))
                  }
                  sx={{ fontSize: '0.8rem' }}
                >
                  {SORT_OPTIONS.map((o) => (
                    <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Clear filters */}
              {(filters.search || filters.categoryId || filters.language || filters.format) && (
                <Button
                  size="small"
                  onClick={() => { dispatch(resetFilters()); setSearchParams({}); }}
                  sx={{ textTransform: 'none', color: 'error.main', fontSize: '0.75rem' }}
                >
                  Clear All
                </Button>
              )}
            </Box>

            {/* Result count */}
            {catalogue && !loading && (
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
                {catalogue.total} {catalogue.total === 1 ? 'result' : 'results'} found
              </Typography>
            )}

            {/* Book grid */}
            {loading ? (
              <Loader fullPage message="Searching books..." />
            ) : error ? (
              <ErrorState description={error} onRetry={() => dispatch(fetchCatalogueThunk(filters))} />
            ) : catalogue && catalogue.data.length > 0 ? (
              <>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: '1fr',
                      sm: 'repeat(2, 1fr)',
                      md: 'repeat(3, 1fr)',
                      lg: 'repeat(4, 1fr)',
                    },
                    gap: 2,
                    mb: 3,
                  }}
                >
                  {catalogue.data.map((book) => (
                    <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} />
                  ))}
                </Box>
                <Pagination
                  page={filters.page}
                  totalPages={catalogue.totalPages}
                  total={catalogue.total}
                  pageSize={filters.pageSize}
                  onChange={(p) => dispatch(setFilters({ page: p }))}
                />
              </>
            ) : (
              <EmptyState
                title="No books found"
                description="Try adjusting your search or removing some filters."
                actionLabel="Reset Filters"
                onAction={() => dispatch(resetFilters())}
              />
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
