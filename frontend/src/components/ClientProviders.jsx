"use client"

import { ThemeProvider, createTheme } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import { MessageProvider } from "@/src/context/MessageContext"

const THEME = createTheme({
  palette: {
    primary: {
      main: "#2563EB",
      light: "#60A5FA",
      dark: "#1E40AF",
    },
    secondary: {
      main: "#F97316",
      light: "#FB923C",
      dark: "#EA580C",
    },
    success: {
      main: "#10B981",
    },
    error: {
      main: "#EF4444",
    },
    background: {
      default: "#F9FAFB",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1F2937",
      secondary: "#6B7280",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
})

function ClientProviders({ children }) {
  return (
    <ThemeProvider theme={THEME}>
      <CssBaseline />
      <MessageProvider>{children}</MessageProvider>
    </ThemeProvider>
  )
}

export default ClientProviders
