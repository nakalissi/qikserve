import React, { useState, useEffect, useCallback } from "react";
import { Theme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useDispatch } from "react-redux";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Routes from "./routes";
import createDynamicTheme from "./theme";
import { fetchRestaurantDetails } from "./services/api";
import { setup } from "./redux/settings";

const App: React.FC = () => {
  const dispatch = useDispatch();
  const [theme, setTheme] = useState<Theme>({} as Theme);
  const [isLoading, setIsLoading] = useState(true);

  const loadTheme = useCallback(() => {
    const tenantId = process.env.REACT_APP_TENANT_ID || "";
    fetchRestaurantDetails(tenantId)
      .then((response) => {
        const dynamicTheme = createDynamicTheme(response);
        setTheme(dynamicTheme);
        dispatch(setup(response));
        document.title = response.name;
        setIsLoading(false);
      })
      .catch(console.error);
  }, [dispatch]);

  useEffect(() => {
    loadTheme();
  }, [loadTheme]);

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes />
    </ThemeProvider>
  );
};

export default App;
