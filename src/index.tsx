import {
  DropdownProvider,
  FontsVTBGroup,
  LIGHT_THEME,
  LightThemeCssVars,
} from "@admiral-ds/react-ui";
import { AppRouter, GlobalStyle } from "@app/index";
import {
  NotificationRestApi,
  notifyRestError,
} from "@features/notification-rest-api";
import { enableMocking } from "@mocks/index";
import { Loader } from "@shared/ui";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import * as React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "styled-components";

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      notifyRestError(error);
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      notifyRestError(error);
    },
  }),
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

const ReactQueryDevtoolsProduction = React.lazy(() =>
  import("@tanstack/react-query-devtools/build/modern/production.js").then(
    (d) => ({
      default: d.ReactQueryDevtools,
    }),
  ),
);

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <ThemeProvider theme={LIGHT_THEME}>
        <LightThemeCssVars />
        <GlobalStyle />
        <DropdownProvider>
          <FontsVTBGroup />
          <QueryClientProvider client={queryClient}>
            <NotificationRestApi />
            <AppRouter />
            <ReactQueryDevtools initialIsOpen />
            {import.meta.env.VITE_APP_STAND === "development" && (
              <React.Suspense fallback={<Loader />}>
                <ReactQueryDevtoolsProduction />
              </React.Suspense>
            )}
          </QueryClientProvider>
        </DropdownProvider>
      </ThemeProvider>
    </StrictMode>,
  );
});
