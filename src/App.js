import React from "react";
import { BrowserRouter as Router, Routes } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import Navbar from "./Navbar";
import ErrorBoundary from "./ErrorBoundary";
import ProgressRouteContext from "./progressRoute";
import appRoutes from "./routes";

const theme = createTheme({
  palette: { mode: "light" },
});

export default function App() {
  const [confirmIfEditing, setConfirmIfEditing] = React.useState(null);

  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <ProgressRouteContext.Provider value={{ confirmIfEditing, setConfirmIfEditing }}>
            <Navbar />
            <Routes>{appRoutes}</Routes>
          </ProgressRouteContext.Provider>
        </Router>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
