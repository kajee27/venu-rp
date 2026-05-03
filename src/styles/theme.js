// src/styles/theme.js

import { createTheme } from '@mui/material/styles';

// Define light and dark themes
const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',  // Blue color
    },
    secondary: {
      main: '#9c27b0',  // Purple color
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#1976d2',  // Blue color
    },
    secondary: {
      main: '#9c27b0',  // Purple color
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

export { lightTheme, darkTheme };
