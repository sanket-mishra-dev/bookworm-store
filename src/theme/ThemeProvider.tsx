import { useMemo } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { ThemeModeProvider, useThemeMode } from './ThemeContext';
import { createBookwormTheme } from './theme';

function InnerThemeProvider({ children }: { children: React.ReactNode }) {
  const { mode } = useThemeMode();
  const theme = useMemo(() => createBookwormTheme(mode), [mode]);

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeModeProvider>
      <InnerThemeProvider>{children}</InnerThemeProvider>
    </ThemeModeProvider>
  );
}
