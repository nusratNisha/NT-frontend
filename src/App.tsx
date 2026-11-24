import { CssBaseline, GlobalStyles, ThemeProvider } from "@mui/material";
import NtForm from "./components/neonatal-tetanus/NtForm";
import { ntTheme } from "./neonatal-tetanus/ntTheme";

function App() {
  return (
    <ThemeProvider theme={ntTheme}>
      <CssBaseline />

      <GlobalStyles
        styles={{
          "html, body, #root": {
            minWidth: 320,
            minHeight: "100%",
          },
        }}
      />

      <NtForm />
    </ThemeProvider>
  );
}

export default App;