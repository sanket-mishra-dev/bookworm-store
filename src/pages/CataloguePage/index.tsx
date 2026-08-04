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
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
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
  { value: 'price_asc', label: 'Price ↑' },
  { value: 'price_desc', label: 'Price ↓' },
  { value: 'rating', label: 'Rating' },
  { value: 'newest', label: 'Newest' },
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

  useEffect(() => {
    getCategoriesApi().then((res) => setCategories(res.data));
  }, []);

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      const cat = categories.find((c) => c.slug === category);
      if (cat) dispatch(setFilters({ categoryId: cat.id }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories]);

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

  const handleClearAll = () => { dispatch(resetFilters()); setSearchParams({}); };

  // Derived filter state
  const activeFilterCount = [filters.categoryId, filters.language, filters.format].filter(Boolean).length;
  const hasActiveFilters = !!(filters.search || filters.categoryId || filters.language || filters.format);
  const activeCategoryName = filters.categoryId
    ? categories.find((c) => c.id === filters.categoryId)?.name
    : null;

  const sidebar = (
    <CategorySidebar
      categories={categories}
      selectedId={filters.categoryId}
      onSelect={handleCategorySelect}
    />
  );

  // ── Sort select (shared between mobile/desktop) ──────────────────────────────
  const sortSelect = (
    <FormControl size="small" sx={{ minWidth: { xs: 140, md: 160 } }}>
      <InputLabel sx={{ fontSize: '0.8rem' }}>Sort by</InputLabel>
      <Select
        value={filters.sortBy}
        label="Sort by"
        onChange={(e) => dispatch(setFilters({ sortBy: e.target.value as SortOption, page: 1 }))}
        sx={{ fontSize: '0.8rem' }}
      >
        {SORT_OPTIONS.map((o) => (
          <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ py: 0 }}>
        <Box sx={{ display: 'flex', minHeight: 'calc(100vh - 56px)' }}>

          {/* ── Desktop Sidebar ── */}
          {!isMobile && sidebar}

          {/* ── Mobile Drawer — includes Category + secondary filters ── */}
          <Drawer
            anchor="left"
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            slotProps={{ paper: { sx: { bgcolor: 'background.default', width: 270 } } }}
          >
            {/* Drawer header */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, pt: 2, pb: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Filters</Typography>
              <IconButton size="small" onClick={() => setDrawerOpen(false)} aria-label="Close filters">
                <CloseIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>

            {sidebar}

            <Divider sx={{ my: 1 }} />

            {/* Secondary filters inside drawer on mobile */}
            <Box sx={{ px: 2, pb: 2 }}>
              <Typography
                variant="caption"
                sx={{ color: 'text.disabled', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', display: 'block', mb: 1.5 }}
              >
                More Filters
              </Typography>
              <FormControl fullWidth size="small" sx={{ mb: 1.5 }}>
                <InputLabel sx={{ fontSize: '0.8rem' }}>Language</InputLabel>
                <Select
                  value={filters.language ?? ''}
                  label="Language"
                  onChange={(e) => dispatch(setFilters({ language: e.target.value || null, page: 1 }))}
                  sx={{ fontSize: '0.8rem' }}
                >
                  <MenuItem value="">All Languages</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="Hindi">Hindi</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth size="small">
                <InputLabel sx={{ fontSize: '0.8rem' }}>Format</InputLabel>
                <Select
                  value={filters.format ?? ''}
                  label="Format"
                  onChange={(e) => dispatch(setFilters({ format: (e.target.value as BookFormat) || null, page: 1 }))}
                  sx={{ fontSize: '0.8rem' }}
                >
                  <MenuItem value="">All Formats</MenuItem>
                  {FORMAT_OPTIONS.map((f) => (
                    <MenuItem key={f} value={f}>{f}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            {/* Clear all — only shown when filters are active */}
            {hasActiveFilters && (
              <Box sx={{ px: 2, pb: 3 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => { handleClearAll(); setDrawerOpen(false); }}
                  sx={{ textTransform: 'none' }}
                >
                  Clear All Filters
                </Button>
              </Box>
            )}
          </Drawer>

          {/* ── Main area ── */}
          <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>

            {/* ── Sticky filter bar ── */}
            <Box
              sx={{
                position: 'sticky',
                top: { xs: 52, md: 56 },
                zIndex: 10,
                bgcolor: 'background.default',
                borderBottom: '1px solid',
                borderColor: 'divider',
                py: 1.5,
                px: { xs: 2, md: 3 },
                mx: { xs: -0, md: 0 },
                backdropFilter: 'blur(10px)',
              }}
            >
              {isMobile ? (
                /* ── Mobile filter bar: 2-row layout ── */
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {/* Row 1: Filters button + Sort */}
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <Badge badgeContent={activeFilterCount || null} color="primary">
                      <Button
                        size="small"
                        startIcon={<FilterListIcon />}
                        variant="outlined"
                        onClick={() => setDrawerOpen(true)}
                        sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}
                      >
                        Filters
                      </Button>
                    </Badge>
                    <Box sx={{ flex: 1 }} />
                    {sortSelect}
                    {hasActiveFilters && (
                      <IconButton
                        size="small"
                        onClick={handleClearAll}
                        aria-label="Clear all filters"
                        sx={{ color: 'error.main', p: 0.5 }}
                      >
                        <CloseIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    )}
                  </Box>

                  {/* Row 2: Full-width search */}
                  <SearchBar value={filters.search} onSearch={handleSearch} fullWidth />

                  {/* Active filter chips */}
                  {(activeCategoryName || filters.format || filters.language) && (
                    <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                      {activeCategoryName && (
                        <Chip
                          label={activeCategoryName}
                          size="small"
                          onDelete={() => handleCategorySelect(null)}
                          color="primary"
                          variant="outlined"
                          sx={{ height: 24, fontSize: '0.75rem' }}
                        />
                      )}
                      {filters.format && (
                        <Chip
                          label={filters.format}
                          size="small"
                          onDelete={() => dispatch(setFilters({ format: null, page: 1 }))}
                          variant="outlined"
                          sx={{ height: 24, fontSize: '0.75rem' }}
                        />
                      )}
                      {filters.language && (
                        <Chip
                          label={filters.language}
                          size="small"
                          onDelete={() => dispatch(setFilters({ language: null, page: 1 }))}
                          variant="outlined"
                          sx={{ height: 24, fontSize: '0.75rem' }}
                        />
                      )}
                    </Box>
                  )}
                </Box>
              ) : (
                /* ── Desktop filter bar: single row ── */
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
                  <SearchBar value={filters.search} onSearch={handleSearch} />
                  <FormControl size="small" sx={{ minWidth: 100 }}>
                    <InputLabel sx={{ fontSize: '0.8rem' }}>Language</InputLabel>
                    <Select
                      value={filters.language ?? ''}
                      label="Language"
                      onChange={(e) => dispatch(setFilters({ language: e.target.value || null, page: 1 }))}
                      sx={{ fontSize: '0.8rem' }}
                    >
                      <MenuItem value="">All</MenuItem>
                      <MenuItem value="English">English</MenuItem>
                      <MenuItem value="Hindi">Hindi</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControl size="small" sx={{ minWidth: 120 }}>
                    <InputLabel sx={{ fontSize: '0.8rem' }}>Format</InputLabel>
                    <Select
                      value={filters.format ?? ''}
                      label="Format"
                      onChange={(e) => dispatch(setFilters({ format: (e.target.value as BookFormat) || null, page: 1 }))}
                      sx={{ fontSize: '0.8rem' }}
                    >
                      <MenuItem value="">All</MenuItem>
                      {FORMAT_OPTIONS.map((f) => <MenuItem key={f} value={f}>{f}</MenuItem>)}
                    </Select>
                  </FormControl>
                  <Box sx={{ ml: 'auto', display: 'flex', gap: 1, alignItems: 'center' }}>
                    {sortSelect}
                    {hasActiveFilters && (
                      <Button
                        size="small"
                        onClick={handleClearAll}
                        sx={{ textTransform: 'none', color: 'error.main', fontSize: '0.75rem' }}
                      >
                        Clear All
                      </Button>
                    )}
                  </Box>
                </Box>
              )}
            </Box>

            {/* ── Scrollable content ── */}
            <Box sx={{ flex: 1, py: 2.5, px: { xs: 2, md: 3 } }}>
              {/* Result count + active category label */}
              {catalogue && !loading && (
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 2 }}>
                  {activeCategoryName && (
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: { xs: '0.9rem', md: '1rem' } }}>
                      {activeCategoryName}
                    </Typography>
                  )}
                  <Typography variant="caption" color="text.secondary">
                    {catalogue.total} {catalogue.total === 1 ? 'result' : 'results'}
                  </Typography>
                </Box>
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
                    onChange={(p) => {
                      dispatch(setFilters({ page: p }));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  />
                </>
              ) : (
                <EmptyState
                  title="No books found"
                  description="Try adjusting your search or removing some filters."
                  actionLabel="Reset Filters"
                  onAction={handleClearAll}
                />
              )}
            </Box>
          </Box>

        </Box>
      </Container>
    </Box>
  );
}
