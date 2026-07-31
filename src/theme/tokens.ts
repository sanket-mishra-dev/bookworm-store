/**
 * Design tokens extracted directly from the BookWorm UI mockups.
 * All colours, spacing, radii, and typography values live here.
 * Import this file in theme.ts — never hardcode values elsewhere.
 */

export const palette = {
  // ── Backgrounds ────────────────────────────────────────────────────────────
  bgDefault: '#0d1117',       // outermost page background
  bgPaper: '#161b22',         // cards, panels, drawers
  bgElevated: '#1c2128',      // modals, popovers, tooltips
  bgHover: '#21262d',         // hover state on list items
  bgSelected: '#2d333b',      // selected / active states

  // ── Borders ─────────────────────────────────────────────────────────────────
  borderDefault: '#30363d',
  borderMuted: '#21262d',
  borderSubtle: '#161b22',

  // ── Text ────────────────────────────────────────────────────────────────────
  textPrimary: '#e6edf3',
  textSecondary: '#7d8590',
  textMuted: '#484f58',
  textDisabled: '#3d444d',
  textLink: '#58a6ff',
  textLinkHover: '#79c0ff',

  // ── Accent / Brand ──────────────────────────────────────────────────────────
  accentBlue: '#388bfd',
  accentBlueMuted: '#1f6feb',
  accentGreen: '#3fb950',
  accentGreenMuted: '#238636',
  accentOrange: '#d29922',
  accentRed: '#da3633',
  accentPurple: '#8957e5',

  // ── CTA / Buttons ───────────────────────────────────────────────────────────
  ctaPrimary: '#1f6feb',
  ctaPrimaryHover: '#388bfd',
  ctaSuccess: '#238636',
  ctaSuccessHover: '#2ea043',

  // ── Price / Sale ─────────────────────────────────────────────────────────────
  price: '#e6edf3',
  originalPrice: '#7d8590',
  saleBadge: '#da3633',

  // ── Star Rating ──────────────────────────────────────────────────────────────
  starFilled: '#e3b341',
  starEmpty: '#3d444d',

  // ── Sidebar ──────────────────────────────────────────────────────────────────
  sidebarBg: '#0d1117',
  sidebarActive: '#1f6feb',
  sidebarActiveText: '#e6edf3',
  sidebarText: '#7d8590',
  sidebarHoverText: '#e6edf3',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const radii = {
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const shadows = {
  card: '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
  cardHover: '0 4px 16px rgba(0,0,0,0.5)',
  modal: '0 8px 32px rgba(0,0,0,0.6)',
  nav: '0 1px 0 #30363d',
} as const;

export const typography = {
  fontFamily: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`,
  fontFamilyMono: `'JetBrains Mono', 'Fira Code', Consolas, monospace`,
  // Font sizes in rem
  h1: '2.5rem',
  h2: '2rem',
  h3: '1.5rem',
  h4: '1.25rem',
  h5: '1.125rem',
  h6: '1rem',
  body1: '0.9375rem',   // 15px
  body2: '0.875rem',    // 14px
  caption: '0.75rem',   // 12px
  overline: '0.6875rem', // 11px
} as const;

export const breakpoints = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
} as const;

export const zIndex = {
  sidebar: 100,
  nav: 200,
  modal: 300,
  snackbar: 400,
  tooltip: 500,
} as const;

export const transitions = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  normal: '250ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '400ms cubic-bezier(0.4, 0, 0.2, 1)',
} as const;
