import { createTheme, alpha } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';
import { palette as darkPalette, lightPalette, radii, shadows, typography } from './tokens';
import type { ThemeMode } from './ThemeContext';

// ─── Module augmentation: extend MUI palette with custom tokens ───────────────
declare module '@mui/material/styles' {
  interface Palette {
    surface: {
      default: string;
      paper: string;
      elevated: string;
      hover: string;
    };
    border: {
      default: string;
      muted: string;
    };
    price: string;
    starFilled: string;
  }
  interface PaletteOptions {
    surface?: {
      default?: string;
      paper?: string;
      elevated?: string;
      hover?: string;
    };
    border?: {
      default?: string;
      muted?: string;
    };
    price?: string;
    starFilled?: string;
  }
}

export function createBookwormTheme(mode: ThemeMode = 'dark') {
  const p = mode === 'dark' ? darkPalette : lightPalette;

  const themeOptions: ThemeOptions = {
    palette: {
      mode,
      background: {
        default: p.bgDefault,
        paper: p.bgPaper,
      },
      primary: {
        main: p.accentBlue,
        dark: p.accentBlueMuted,
        contrastText: '#ffffff',
      },
      secondary: {
        main: p.accentPurple,
        contrastText: '#ffffff',
      },
      success: {
        main: p.accentGreen,
        dark: p.accentGreenMuted,
      },
      warning: {
        main: p.accentOrange,
      },
      error: {
        main: p.accentRed,
      },
      text: {
        primary: p.textPrimary,
        secondary: p.textSecondary,
        disabled: p.textDisabled,
      },
      divider: p.borderDefault,
      action: {
        hover: alpha(p.textPrimary, 0.06),
        selected: alpha(p.textPrimary, 0.1),
        disabled: alpha(p.textPrimary, 0.3),
        disabledBackground: alpha(p.textPrimary, 0.06),
      },
      surface: {
        default: p.bgDefault,
        paper: p.bgPaper,
        elevated: p.bgElevated,
        hover: p.bgHover,
      },
      border: {
        default: p.borderDefault,
        muted: p.borderMuted,
      },
      price: p.price,
      starFilled: p.starFilled,
    },

    // ─── Typography ──────────────────────────────────────────────────────────────
    typography: {
      fontFamily: typography.fontFamily,
      h1: { fontSize: typography.h1, fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em' },
      h2: { fontSize: typography.h2, fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.015em' },
      h3: { fontSize: typography.h3, fontWeight: 600, lineHeight: 1.3 },
      h4: { fontSize: typography.h4, fontWeight: 600, lineHeight: 1.4 },
      h5: { fontSize: typography.h5, fontWeight: 600, lineHeight: 1.5 },
      h6: { fontSize: typography.h6, fontWeight: 600, lineHeight: 1.5 },
      body1: { fontSize: typography.body1, lineHeight: 1.6 },
      body2: { fontSize: typography.body2, lineHeight: 1.57 },
      caption: { fontSize: typography.caption, lineHeight: 1.5, color: p.textSecondary },
      overline: { fontSize: typography.overline, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' },
      button: { fontSize: typography.body2, fontWeight: 600, textTransform: 'none', letterSpacing: '0.01em' },
    },

    // ─── Shape ────────────────────────────────────────────────────────────────────
    shape: { borderRadius: radii.md },

    // ─── Component overrides ──────────────────────────────────────────────────────
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: p.bgDefault,
            color: p.textPrimary,
            scrollbarWidth: 'thin',
            scrollbarColor: `${p.borderDefault} ${p.bgPaper}`,
          },
          '&::-webkit-scrollbar': { width: 6 },
          '&::-webkit-scrollbar-track': { background: p.bgPaper },
          '&::-webkit-scrollbar-thumb': { background: p.borderDefault, borderRadius: 3 },
        },
      },

      MuiAppBar: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundColor: p.bgPaper,
            borderBottom: `1px solid ${p.borderDefault}`,
            boxShadow: shadows.nav,
            backdropFilter: 'blur(8px)',
          },
        },
      },

      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: radii.sm,
            fontWeight: 600,
            textTransform: 'none',
            padding: '8px 20px',
            transition: 'all 150ms cubic-bezier(0.4, 0, 0.2, 1)',
            '&.MuiButton-containedPrimary': {
              backgroundColor: p.ctaPrimary,
              '&:hover': { backgroundColor: p.ctaPrimaryHover },
            },
            '&.MuiButton-containedSuccess': {
              backgroundColor: p.ctaSuccess,
              '&:hover': { backgroundColor: p.ctaSuccessHover },
            },
            '&.MuiButton-outlined': {
              borderColor: p.borderDefault,
              '&:hover': { borderColor: p.accentBlue, backgroundColor: alpha(p.accentBlue, 0.08) },
            },
            '&.MuiButton-text': {
              '&:hover': { backgroundColor: alpha(p.textPrimary, 0.06) },
            },
            '&.MuiButton-sizeLarge': { padding: '10px 28px', fontSize: typography.body1 },
            '&.MuiButton-sizeSmall': { padding: '4px 12px', fontSize: typography.caption },
          },
        },
      },

      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundColor: p.bgPaper,
            border: `1px solid ${p.borderDefault}`,
            borderRadius: radii.md,
            transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              borderColor: p.borderDefault,
              boxShadow: shadows.cardHover,
              transform: 'translateY(-2px)',
            },
          },
        },
      },

      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: { backgroundImage: 'none', backgroundColor: p.bgPaper, border: `1px solid ${p.borderDefault}` },
          elevation1: { backgroundColor: p.bgElevated, boxShadow: shadows.card },
          elevation8: { backgroundColor: p.bgElevated, boxShadow: shadows.modal },
        },
      },

      MuiDrawer: {
        styleOverrides: {
          paper: { backgroundColor: p.bgPaper, borderRight: `1px solid ${p.borderDefault}` },
        },
      },

      MuiDialog: {
        styleOverrides: {
          paper: {
            backgroundColor: p.bgElevated,
            border: `1px solid ${p.borderDefault}`,
            borderRadius: radii.lg,
            boxShadow: shadows.modal,
          },
          backdrop: {
            backgroundColor: alpha(p.bgDefault, 0.8),
            backdropFilter: 'blur(4px)',
          },
        },
      },

      MuiTextField: {
        defaultProps: { variant: 'outlined', size: 'small' },
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              backgroundColor: p.bgDefault,
              borderRadius: radii.sm,
              '& fieldset': { borderColor: p.borderDefault },
              '&:hover fieldset': { borderColor: p.accentBlue },
              '&.Mui-focused fieldset': { borderColor: p.accentBlue, borderWidth: 1 },
            },
            '& .MuiInputLabel-root': { color: p.textSecondary, fontSize: typography.body2 },
            '& .MuiInputBase-input': { color: p.textPrimary, fontSize: typography.body2 },
          },
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: p.bgDefault,
            '& fieldset': { borderColor: p.borderDefault },
            '&:hover fieldset': { borderColor: p.accentBlue },
            '&.Mui-focused fieldset': { borderColor: p.accentBlue, borderWidth: 1 },
          },
          input: {
            color: p.textPrimary,
            fontSize: typography.body2,
            '&::placeholder': { color: p.textMuted, opacity: 1 },
          },
        },
      },

      MuiSelect: {
        styleOverrides: { icon: { color: p.textSecondary } },
      },

      MuiMenu: {
        styleOverrides: {
          paper: {
            backgroundColor: p.bgElevated,
            border: `1px solid ${p.borderDefault}`,
            borderRadius: radii.md,
            boxShadow: shadows.modal,
            marginTop: 4,
          },
        },
      },

      MuiMenuItem: {
        styleOverrides: {
          root: {
            fontSize: typography.body2,
            color: p.textPrimary,
            borderRadius: radii.xs,
            margin: '2px 4px',
            '&:hover': { backgroundColor: p.bgHover },
            '&.Mui-selected': {
              backgroundColor: alpha(p.accentBlue, 0.15),
              '&:hover': { backgroundColor: alpha(p.accentBlue, 0.2) },
            },
          },
        },
      },

      MuiChip: {
        styleOverrides: {
          root: {
            backgroundColor: p.bgElevated,
            border: `1px solid ${p.borderDefault}`,
            color: p.textSecondary,
            borderRadius: radii.sm,
            height: 24,
            fontSize: typography.caption,
            '&:hover': { backgroundColor: p.bgHover, color: p.textPrimary },
          },
          colorPrimary: {
            backgroundColor: alpha(p.accentBlue, 0.15),
            borderColor: alpha(p.accentBlue, 0.3),
            color: p.textLink,
          },
        },
      },

      MuiTabs: {
        styleOverrides: {
          root: { borderRight: `1px solid ${p.borderDefault}` },
          indicator: { backgroundColor: p.accentBlue, width: 3 },
        },
      },

      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontSize: typography.body2,
            fontWeight: 400,
            color: p.textSecondary,
            alignItems: 'flex-start',
            padding: '10px 16px',
            minHeight: 44,
            '&.Mui-selected': { color: p.textPrimary, fontWeight: 600 },
            '&:hover': { color: p.textPrimary, backgroundColor: p.bgHover },
          },
        },
      },

      MuiTooltip: {
        defaultProps: { arrow: true },
        styleOverrides: {
          tooltip: {
            backgroundColor: p.bgElevated,
            border: `1px solid ${p.borderDefault}`,
            color: p.textPrimary,
            fontSize: typography.caption,
            borderRadius: radii.sm,
          },
          arrow: { color: p.bgElevated },
        },
      },

      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: radii.md,
            border: '1px solid transparent',
            '&.MuiAlert-standardSuccess': {
              backgroundColor: alpha(p.accentGreen, 0.1),
              borderColor: alpha(p.accentGreen, 0.3),
              color: p.accentGreen,
            },
            '&.MuiAlert-standardError': {
              backgroundColor: alpha(p.accentRed, 0.1),
              borderColor: alpha(p.accentRed, 0.3),
              color: p.accentRed,
            },
            '&.MuiAlert-standardWarning': {
              backgroundColor: alpha(p.accentOrange, 0.1),
              borderColor: alpha(p.accentOrange, 0.3),
              color: p.accentOrange,
            },
            '&.MuiAlert-standardInfo': {
              backgroundColor: alpha(p.accentBlue, 0.1),
              borderColor: alpha(p.accentBlue, 0.3),
              color: p.accentBlue,
            },
          },
        },
      },

      MuiDivider: {
        styleOverrides: { root: { borderColor: p.borderDefault } },
      },

      MuiAvatar: {
        styleOverrides: {
          root: {
            backgroundColor: p.bgElevated,
            border: `1px solid ${p.borderDefault}`,
            color: p.textSecondary,
          },
        },
      },

      MuiPaginationItem: {
        styleOverrides: {
          root: {
            color: p.textSecondary,
            borderColor: p.borderDefault,
            '&.Mui-selected': {
              backgroundColor: p.accentBlue,
              color: '#ffffff',
              borderColor: p.accentBlue,
              '&:hover': { backgroundColor: p.accentBlueMuted },
            },
            '&:hover': { backgroundColor: p.bgHover, color: p.textPrimary },
          },
        },
      },

      MuiCheckbox: {
        styleOverrides: {
          root: { color: p.borderDefault, '&.Mui-checked': { color: p.accentBlue } },
        },
      },

      MuiRadio: {
        styleOverrides: {
          root: { color: p.borderDefault, '&.Mui-checked': { color: p.accentBlue } },
        },
      },

      MuiFormLabel: {
        styleOverrides: { root: { color: p.textSecondary, fontSize: typography.body2 } },
      },

      MuiLink: {
        defaultProps: { underline: 'hover' },
        styleOverrides: {
          root: { color: p.textLink, '&:hover': { color: p.textLinkHover } },
        },
      },

      MuiBreadcrumbs: {
        styleOverrides: {
          separator: { color: p.textMuted },
          li: {
            '& .MuiTypography-root': { fontSize: typography.body2, color: p.textSecondary },
            '& a': { color: p.textLink, fontSize: typography.body2, '&:hover': { color: p.textLinkHover } },
          },
        },
      },

      MuiLinearProgress: {
        styleOverrides: {
          root: { backgroundColor: p.borderDefault, borderRadius: radii.full },
          bar: { backgroundColor: p.accentBlue, borderRadius: radii.full },
        },
      },

      MuiSkeleton: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(p.textPrimary, 0.08),
            '&::after': {
              background: `linear-gradient(90deg, transparent, ${alpha(p.textPrimary, 0.04)}, transparent)`,
            },
          },
        },
      },

      MuiBadge: {
        styleOverrides: {
          badge: {
            backgroundColor: p.accentRed,
            color: '#ffffff',
            fontWeight: 700,
            fontSize: 10,
            minWidth: 18,
            height: 18,
            padding: '0 4px',
          },
        },
      },

      MuiAccordion: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundColor: 'transparent',
            border: `1px solid ${p.borderDefault}`,
            borderRadius: `${radii.sm}px !important`,
            '&:before': { display: 'none' },
            '&.Mui-expanded': { margin: '8px 0' },
          },
        },
      },

      MuiAccordionSummary: {
        styleOverrides: {
          root: { color: p.textPrimary, '&.Mui-expanded': { minHeight: 48 } },
          content: { '&.Mui-expanded': { margin: '12px 0' } },
        },
      },

      MuiAccordionDetails: {
        styleOverrides: {
          root: { color: p.textSecondary, fontSize: typography.body2, paddingTop: 0 },
        },
      },

      MuiRating: {
        styleOverrides: {
          iconFilled: { color: p.starFilled },
          iconEmpty: { color: p.starEmpty },
          iconHover: { color: p.starFilled },
        },
      },
    },
  };

  return createTheme(themeOptions);
}

const bookwormTheme = createBookwormTheme('dark');
export default bookwormTheme;
