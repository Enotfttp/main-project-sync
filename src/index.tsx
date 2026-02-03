import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import "./index.css";
import {
  DropdownProvider,
  FontsVTBGroup,
  LIGHT_THEME,
} from "@admiral-ds/react-ui";
import { AppRouter } from "@app/index";
import { ErrorBoundary } from "@app/providers/errorBoundary/ErrorBoundary";
import { ThemeProvider } from "styled-components";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={LIGHT_THEME}>
      <DropdownProvider>
        <FontsVTBGroup />
        <QueryClientProvider client={queryClient}>
          <ErrorBoundary>
            <AppRouter />
          </ErrorBoundary>
        </QueryClientProvider>
      </DropdownProvider>
    </ThemeProvider>
  </StrictMode>,
);
