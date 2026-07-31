import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { bookwormTheme } from '@/theme';

interface ThemeProviderProps {
  children: React.ReactNode;
}

/**
 * ThemeProvider — wraps the entire app with the BookWorm dark theme.
 * Place this as high as possible in the component tree (in main.tsx).
 */
export default function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <MuiThemeProvider theme={bookwormTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
