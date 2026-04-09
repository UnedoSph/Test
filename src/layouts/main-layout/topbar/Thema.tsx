import React, { createContext, useMemo, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { theme as baseTheme } from 'theme/theme';

export const ColorModeContext = createContext({ toggleColorMode: () => {} });

export const ThemeContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<'light' | 'dark'>('light');

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
    }),
    [],
  );

  const theme = useMemo(
    () =>
      createTheme({
        ...baseTheme,
        palette: {
          ...baseTheme.palette,
          mode,
          ...(mode === 'light'
            ? {
                background: { default: '#ffffff', paper: '#ffffff' },
                text: { primary: '#1a1a1a', secondary: '#666666' },
                divider: 'rgba(0, 0, 0, 0.12)',
              }
            : {
                background: { default: '#000000', paper: '#121212' },
                text: { primary: '#ffffff', secondary: '#b0b0b0' },
                divider: 'rgba(255, 255, 255, 0.12)',
              }),
        },
        components: {
          ...baseTheme.components,
          MuiAppBar: {
            styleOverrides: {
              root: {
                transition: 'background-color 0.3s ease, border-color 0.3s ease',
              },
            },
          },
        },
      }),
    [mode],
  );

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
};
