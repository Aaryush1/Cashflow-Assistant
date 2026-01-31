'use client'

import { createTheme } from '@mui/material/styles'

// Cashflow Assistant theme - green for money/finance
const theme = createTheme({
  palette: {
    primary: {
      main: '#2e7d32', // Green 800 - professional money green
      light: '#4caf50',
      dark: '#1b5e20',
    },
    secondary: {
      main: '#1976d2', // Blue for secondary actions
    },
    error: {
      main: '#d32f2f', // Red for negative cashflow/errors
    },
    success: {
      main: '#388e3c', // Green for positive cashflow
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 500,
    },
    h2: {
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', // Don't uppercase button text
        },
      },
    },
  },
})

export default theme
