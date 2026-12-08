import { notifyRestError } from "@features/notification-rest-api";
import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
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
