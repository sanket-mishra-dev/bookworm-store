import { createTheme, alpha } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';
import { palette, radii, shadows, typography } from './tokens';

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

// ─── Theme options ─────────────────────────────────────────────────────────────
const themeOptions: ThemeOptions = {
  palette: {
    mode: 'dark',
    background: {
      default: palette.bgDefault,
      paper: palette.bgPaper,
    },
    primary: {
      main: palette.accentBlue,
      dark: palette.accentBlueMuted,
      contrastText: '#ffffff',
    },
    secondary: {
      main: palette.accentPurple,
      contrastText: '#ffffff',
    },
    success: {
      main: palette.accentGreen,
      dark: palette.accentGreenMuted,
    },
    warning: {
      main: palette.accentOrange,
    },
    error: {
      main: palette.accentRed,
    },
    text: {
      primary: palette.textPrimary,
      secondary: palette.textSecondary,
      disabled: palette.textDisabled,
    },
    divider: palette.borderDefault,
    action: {
      hover: alpha(palette.textPrimary, 0.06),
      selected: alpha(palette.textPrimary, 0.1),
      disabled: alpha(palette.textPrimary, 0.3),
      disabledBackground: alpha(palette.textPrimary, 0.06),
    },
    // Custom tokens
    surface: {
      default: palette.bgDefault,
      paper: palette.bgPaper,
      elevated: palette.bgElevated,
      hover: palette.bgHover,
    },
    border: {
      default: palette.borderDefault,
      muted: palette.borderMuted,
    },
    price: palette.price,
    starFilled: palette.starFilled,
  },

  // ─── Typography ──────────────────────────────────────────────────────────────
  typography: {
    fontFamily: typography.fontFamily,
    h1: {
      fontSize: typography.h1,
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: typography.h2,
      fontWeight: 700,
      lineHeight: 1.25,
      letterSpacing: '-0.015em',
    },
    h3: {
      fontSize: typography.h3,
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h4: {
      fontSize: typography.h4,
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: typography.h5,
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: typography.h6,
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: typography.body1,
      lineHeight: 1.6,
    },
    body2: {
      fontSize: typography.body2,
      lineHeight: 1.57,
    },
    caption: {
      fontSize: typography.caption,
      lineHeight: 1.5,
      color: palette.textSecondary,
    },
    overline: {
      fontSize: typography.overline,
      fontWeight: 600,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
    },
    button: {
      fontSize: typography.body2,
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
  },

  // ─── Shape ────────────────────────────────────────────────────────────────────
  shape: {
    borderRadius: radii.md,
  },

  // ─── Component overrides ──────────────────────────────────────────────────────
  components: {
    // ── CssBaseline ────────────────────────────────────────────────────────────
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: palette.bgDefault,
          color: palette.textPrimary,
          scrollbarWidth: 'thin',
          scrollbarColor: `${palette.borderDefault} ${palette.bgPaper}`,
        },
        '&::-webkit-scrollbar': { width: 6 },
        '&::-webkit-scrollbar-track': { background: palette.bgPaper },
        '&::-webkit-scrollbar-thumb': {
          background: palette.borderDefault,
          borderRadius: 3,
        },
      },
    },

    // ── AppBar / TopNav ────────────────────────────────────────────────────────
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: palette.bgPaper,
          borderBottom: `1px solid ${palette.borderDefault}`,
          boxShadow: shadows.nav,
          backdropFilter: 'blur(8px)',
        },
      },
    },

    // ── Button ─────────────────────────────────────────────────────────────────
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
            backgroundColor: palette.ctaPrimary,
            '&:hover': { backgroundColor: palette.ctaPrimaryHover },
          },
          '&.MuiButton-containedSuccess': {
            backgroundColor: palette.ctaSuccess,
            '&:hover': { backgroundColor: palette.ctaSuccessHover },
          },
          '&.MuiButton-outlined': {
            borderColor: palette.borderDefault,
            '&:hover': {
              borderColor: palette.accentBlue,
              backgroundColor: alpha(palette.accentBlue, 0.08),
            },
          },
          '&.MuiButton-text': {
            '&:hover': { backgroundColor: alpha(palette.textPrimary, 0.06) },
          },
          '&.MuiButton-sizeLarge': {
            padding: '10px 28px',
            fontSize: typography.body1,
          },
          '&.MuiButton-sizeSmall': {
            padding: '4px 12px',
            fontSize: typography.caption,
          },
        },
      },
    },

    // ── Card ───────────────────────────────────────────────────────────────────
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: palette.bgPaper,
          border: `1px solid ${palette.borderDefault}`,
          borderRadius: radii.md,
          transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            borderColor: palette.borderDefault,
            boxShadow: shadows.cardHover,
            transform: 'translateY(-2px)',
          },
        },
      },
    },

    // ── Paper ──────────────────────────────────────────────────────────────────
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: palette.bgPaper,
          border: `1px solid ${palette.borderDefault}`,
        },
        elevation1: {
          backgroundColor: palette.bgElevated,
          boxShadow: shadows.card,
        },
        elevation8: {
          backgroundColor: palette.bgElevated,
          boxShadow: shadows.modal,
        },
      },
    },

    // ── Drawer ─────────────────────────────────────────────────────────────────
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: palette.bgPaper,
          borderRight: `1px solid ${palette.borderDefault}`,
        },
      },
    },

    // ── Dialog ─────────────────────────────────────────────────────────────────
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: palette.bgElevated,
          border: `1px solid ${palette.borderDefault}`,
          borderRadius: radii.lg,
          boxShadow: shadows.modal,
        },
        backdrop: {
          backgroundColor: alpha('#0d1117', 0.8),
          backdropFilter: 'blur(4px)',
        },
      },
    },

    // ── TextField / Input ──────────────────────────────────────────────────────
    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'small' },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: palette.bgDefault,
            borderRadius: radii.sm,
            '& fieldset': {
              borderColor: palette.borderDefault,
            },
            '&:hover fieldset': {
              borderColor: palette.accentBlue,
            },
            '&.Mui-focused fieldset': {
              borderColor: palette.accentBlue,
              borderWidth: 1,
            },
          },
          '& .MuiInputLabel-root': {
            color: palette.textSecondary,
            fontSize: typography.body2,
          },
          '& .MuiInputBase-input': {
            color: palette.textPrimary,
            fontSize: typography.body2,
          },
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: palette.bgDefault,
          '& fieldset': { borderColor: palette.borderDefault },
          '&:hover fieldset': { borderColor: palette.accentBlue },
          '&.Mui-focused fieldset': {
            borderColor: palette.accentBlue,
            borderWidth: 1,
          },
        },
        input: {
          color: palette.textPrimary,
          fontSize: typography.body2,
          '&::placeholder': { color: palette.textMuted, opacity: 1 },
        },
      },
    },

    // ── Select ─────────────────────────────────────────────────────────────────
    MuiSelect: {
      styleOverrides: {
        icon: { color: palette.textSecondary },
      },
    },

    // ── Menu ───────────────────────────────────────────────────────────────────
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: palette.bgElevated,
          border: `1px solid ${palette.borderDefault}`,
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
          color: palette.textPrimary,
          borderRadius: radii.xs,
          margin: '2px 4px',
          '&:hover': { backgroundColor: palette.bgHover },
          '&.Mui-selected': {
            backgroundColor: alpha(palette.accentBlue, 0.15),
            '&:hover': { backgroundColor: alpha(palette.accentBlue, 0.2) },
          },
        },
      },
    },

    // ── Chip ───────────────────────────────────────────────────────────────────
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: palette.bgElevated,
          border: `1px solid ${palette.borderDefault}`,
          color: palette.textSecondary,
          borderRadius: radii.sm,
          height: 24,
          fontSize: typography.caption,
          '&:hover': {
            backgroundColor: palette.bgHover,
            color: palette.textPrimary,
          },
        },
        colorPrimary: {
          backgroundColor: alpha(palette.accentBlue, 0.15),
          borderColor: alpha(palette.accentBlue, 0.3),
          color: palette.textLink,
        },
      },
    },

    // ── Tabs ───────────────────────────────────────────────────────────────────
    MuiTabs: {
      styleOverrides: {
        root: {
          borderRight: `1px solid ${palette.borderDefault}`,
        },
        indicator: {
          backgroundColor: palette.accentBlue,
          width: 3,
        },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontSize: typography.body2,
          fontWeight: 400,
          color: palette.textSecondary,
          alignItems: 'flex-start',
          padding: '10px 16px',
          minHeight: 44,
          '&.Mui-selected': {
            color: palette.textPrimary,
            fontWeight: 600,
          },
          '&:hover': {
            color: palette.textPrimary,
            backgroundColor: palette.bgHover,
          },
        },
      },
    },

    // ── Tooltip ────────────────────────────────────────────────────────────────
    MuiTooltip: {
      defaultProps: { arrow: true },
      styleOverrides: {
        tooltip: {
          backgroundColor: palette.bgElevated,
          border: `1px solid ${palette.borderDefault}`,
          color: palette.textPrimary,
          fontSize: typography.caption,
          borderRadius: radii.sm,
        },
        arrow: {
          color: palette.bgElevated,
        },
      },
    },

    // ── Snackbar / Alert ────────────────────────────────────────────────────────
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: radii.md,
          border: '1px solid transparent',
          '&.MuiAlert-standardSuccess': {
            backgroundColor: alpha(palette.accentGreen, 0.1),
            borderColor: alpha(palette.accentGreen, 0.3),
            color: palette.accentGreen,
          },
          '&.MuiAlert-standardError': {
            backgroundColor: alpha(palette.accentRed, 0.1),
            borderColor: alpha(palette.accentRed, 0.3),
            color: palette.accentRed,
          },
          '&.MuiAlert-standardWarning': {
            backgroundColor: alpha(palette.accentOrange, 0.1),
            borderColor: alpha(palette.accentOrange, 0.3),
            color: palette.accentOrange,
          },
          '&.MuiAlert-standardInfo': {
            backgroundColor: alpha(palette.accentBlue, 0.1),
            borderColor: alpha(palette.accentBlue, 0.3),
            color: palette.accentBlue,
          },
        },
      },
    },

    // ── Divider ────────────────────────────────────────────────────────────────
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: palette.borderDefault },
      },
    },

    // ── Avatar ─────────────────────────────────────────────────────────────────
    MuiAvatar: {
      styleOverrides: {
        root: {
          backgroundColor: palette.bgElevated,
          border: `1px solid ${palette.borderDefault}`,
          color: palette.textSecondary,
        },
      },
    },

    // ── Pagination ─────────────────────────────────────────────────────────────
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          color: palette.textSecondary,
          borderColor: palette.borderDefault,
          '&.Mui-selected': {
            backgroundColor: palette.accentBlue,
            color: '#ffffff',
            borderColor: palette.accentBlue,
            '&:hover': { backgroundColor: palette.accentBlueMuted },
          },
          '&:hover': {
            backgroundColor: palette.bgHover,
            color: palette.textPrimary,
          },
        },
      },
    },

    // ── Checkbox ────────────────────────────────────────────────────────────────
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: palette.borderDefault,
          '&.Mui-checked': { color: palette.accentBlue },
        },
      },
    },

    // ── Radio ───────────────────────────────────────────────────────────────────
    MuiRadio: {
      styleOverrides: {
        root: {
          color: palette.borderDefault,
          '&.Mui-checked': { color: palette.accentBlue },
        },
      },
    },

    // ── FormLabel ──────────────────────────────────────────────────────────────
    MuiFormLabel: {
      styleOverrides: {
        root: {
          color: palette.textSecondary,
          fontSize: typography.body2,
        },
      },
    },

    // ── Link ───────────────────────────────────────────────────────────────────
    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: {
        root: {
          color: palette.textLink,
          '&:hover': { color: palette.textLinkHover },
        },
      },
    },

    // ── Breadcrumbs ────────────────────────────────────────────────────────────
    MuiBreadcrumbs: {
      styleOverrides: {
        separator: { color: palette.textMuted },
        li: {
          '& .MuiTypography-root': {
            fontSize: typography.body2,
            color: palette.textSecondary,
          },
          '& a': {
            color: palette.textLink,
            fontSize: typography.body2,
            '&:hover': { color: palette.textLinkHover },
          },
        },
      },
    },

    // ── LinearProgress ─────────────────────────────────────────────────────────
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          backgroundColor: palette.borderDefault,
          borderRadius: radii.full,
        },
        bar: {
          backgroundColor: palette.accentBlue,
          borderRadius: radii.full,
        },
      },
    },

    // ── Skeleton ───────────────────────────────────────────────────────────────
    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: alpha(palette.textPrimary, 0.08),
          '&::after': {
            background: `linear-gradient(90deg, transparent, ${alpha(palette.textPrimary, 0.04)}, transparent)`,
          },
        },
      },
    },

    // ── Badge ──────────────────────────────────────────────────────────────────
    MuiBadge: {
      styleOverrides: {
        badge: {
          backgroundColor: palette.accentRed,
          color: '#ffffff',
          fontWeight: 700,
          fontSize: 10,
          minWidth: 18,
          height: 18,
          padding: '0 4px',
        },
      },
    },

    // ── Accordion ─────────────────────────────────────────────────────────────
    MuiAccordion: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          border: `1px solid ${palette.borderDefault}`,
          borderRadius: `${radii.sm}px !important`,
          '&:before': { display: 'none' },
          '&.Mui-expanded': { margin: '8px 0' },
        },
      },
    },

    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          color: palette.textPrimary,
          '&.Mui-expanded': { minHeight: 48 },
        },
        content: {
          '&.Mui-expanded': { margin: '12px 0' },
        },
      },
    },

    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          color: palette.textSecondary,
          fontSize: typography.body2,
          paddingTop: 0,
        },
      },
    },

    // ── Rating ─────────────────────────────────────────────────────────────────
    MuiRating: {
      styleOverrides: {
        iconFilled: { color: palette.starFilled },
        iconEmpty: { color: palette.starEmpty },
        iconHover: { color: palette.starFilled },
      },
    },
  },
};

// ─── Create and export the theme ─────────────────────────────────────────────
const bookwormTheme = createTheme(themeOptions);

export default bookwormTheme;
