import { createTheme } from "@mui/material/styles";

export const ntTheme = createTheme({
  palette: {
    primary: { main: "#1769e0", dark: "#0f4fae" },
    secondary: { main: "#1d385f" },
    background: { default: "#f4f7fb", paper: "#ffffff" },
    text: { primary: "#172f59", secondary: "#687a93" },
    divider: "#c9d5e8",
    error: { main: "#d93645" },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontSize: "1.5rem", fontWeight: 800 },
    h2: { fontSize: "1.2rem", fontWeight: 800 },
    subtitle1: { fontWeight: 800 },
    button: { fontWeight: 800, textTransform: "none" },
  },
  components: {
    MuiTextField: {
      defaultProps: { size: "small", fullWidth: true },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { minHeight: 40, backgroundColor: "#fff" } },
    },
    MuiInputLabel: {
      styleOverrides: { root: { fontWeight: 700 } },
    },
    MuiButton: {
      styleOverrides: { root: { minHeight: 38 } },
    },
    MuiPaper: {
      styleOverrides: { rounded: { borderRadius: 5 } },
    },
  },
});