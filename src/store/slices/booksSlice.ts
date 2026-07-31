import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Book, CatalogueFilters, PaginatedResponse } from '@/types';
import {
  getBooksApi,
  getBookByIdApi,
  getFeaturedBooksApi,
  getBestsellerBooksApi,
  getNewLaunchBooksApi,
  getRelatedBooksApi,
} from '@/services/mockApi';

// ─── State ────────────────────────────────────────────────────────────────────

interface BooksState {
  catalogue: PaginatedResponse<Book> | null;
  featured: Book[];
  bestsellers: Book[];
  newLaunches: Book[];
  currentBook: Book | null;
  relatedBooks: Book[];
  filters: CatalogueFilters;
  loading: boolean;
  bookLoading: boolean;
  error: string | null;
}

const defaultFilters: CatalogueFilters = {
  search: '',
  categoryId: null,
  language: null,
  format: null,
  priceRange: null,
  sortBy: 'relevance',
  page: 1,
  pageSize: 12,
};

const initialState: BooksState = {
  catalogue: null,
  featured: [],
  bestsellers: [],
  newLaunches: [],
  currentBook: null,
  relatedBooks: [],
  filters: defaultFilters,
  loading: false,
  bookLoading: false,
  error: null,
};

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const fetchCatalogueThunk = createAsyncThunk(
  'books/fetchCatalogue',
  async (filters: Partial<CatalogueFilters>) => {
    const res = await getBooksApi(filters);
    return res.data;
  },
);

export const fetchBookByIdThunk = createAsyncThunk(
  'books/fetchBookById',
  async (id: string) => {
    const res = await getBookByIdApi(id);
    return res.data;
  },
);

export const fetchFeaturedBooksThunk = createAsyncThunk('books/fetchFeatured', async () => {
  const res = await getFeaturedBooksApi();
  return res.data;
});

export const fetchBestsellerBooksThunk = createAsyncThunk(
  'books/fetchBestsellers',
  async () => {
    const res = await getBestsellerBooksApi();
    return res.data;
  },
);

export const fetchNewLaunchBooksThunk = createAsyncThunk(
  'books/fetchNewLaunches',
  async () => {
    const res = await getNewLaunchBooksApi();
    return res.data;
  },
);

export const fetchRelatedBooksThunk = createAsyncThunk(
  'books/fetchRelated',
  async (bookId: string) => {
    const res = await getRelatedBooksApi(bookId);
    return res.data;
  },
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Partial<CatalogueFilters>>) {
      state.filters = { ...state.filters, ...action.payload, page: 1 };
    },
    setPage(state, action: PayloadAction<number>) {
      state.filters.page = action.payload;
    },
    resetFilters(state) {
      state.filters = defaultFilters;
    },
    clearCurrentBook(state) {
      state.currentBook = null;
      state.relatedBooks = [];
    },
  },
  extraReducers: (builder) => {
    // Catalogue
    builder
      .addCase(fetchCatalogueThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCatalogueThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.catalogue = action.payload;
      })
      .addCase(fetchCatalogueThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load books';
      });

    // Single book
    builder
      .addCase(fetchBookByIdThunk.pending, (state) => {
        state.bookLoading = true;
        state.error = null;
      })
      .addCase(fetchBookByIdThunk.fulfilled, (state, action) => {
        state.bookLoading = false;
        state.currentBook = action.payload;
      })
      .addCase(fetchBookByIdThunk.rejected, (state, action) => {
        state.bookLoading = false;
        state.error = action.error.message ?? 'Failed to load book';
      });

    // Featured
    builder
      .addCase(fetchFeaturedBooksThunk.fulfilled, (state, action) => {
        state.featured = action.payload;
      });

    // Bestsellers
    builder
      .addCase(fetchBestsellerBooksThunk.fulfilled, (state, action) => {
        state.bestsellers = action.payload;
      });

    // New launches
    builder
      .addCase(fetchNewLaunchBooksThunk.fulfilled, (state, action) => {
        state.newLaunches = action.payload;
      });

    // Related
    builder
      .addCase(fetchRelatedBooksThunk.fulfilled, (state, action) => {
        state.relatedBooks = action.payload;
      });
  },
});

export const { setFilters, setPage, resetFilters, clearCurrentBook } = booksSlice.actions;
export default booksSlice.reducer;
