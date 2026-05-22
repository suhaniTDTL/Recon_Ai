import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#102044',
      light: '#1d3158',
      dark: '#0d1830',
      contrastText: '#fff',
    },
    secondary: {
      main: '#6366f1',
      light: '#8b5cf6',
      dark: '#4f46e5',
      contrastText: '#fff',
    },
    background: {
      default: '#f5f7fb',
      paper: '#ffffff',
    },
    text: {
      primary: '#172033',
      secondary: '#63718a',
    },
    error: {
      main: '#ef4444',
    },
    warning: {
      main: '#f59e0b',
    },
    success: {
      main: '#10b981',
    },
    info: {
      main: '#3b82f6',
    },
  },
  typography: {
    fontFamily: '"Inter", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#102044',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      color: '#102044',
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 600,
      color: '#102044',
    },
    body1: {
      fontSize: '1rem',
      color: '#172033',
    },
    body2: {
      fontSize: '0.875rem',
      color: '#63718a',
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 12,
          padding: '10px 20px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          boxShadow: '0 15px 40px rgba(16, 32, 68, 0.06)',
          border: '1px solid #e5eaf4',
        },
      },
    },
  },
});

export default theme;
