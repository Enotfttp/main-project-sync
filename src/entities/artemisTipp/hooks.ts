import { artemisTippService } from "./api";
import { IArtemisTipp, IResponseArtemisTipp } from "./types";
import {
  QueryKey,
  useMutation,
  UseMutationOptions,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

// Получение входящих сообщений (GET)
export const useGetArtemisTippMessages = (
  options?: Omit<
    UseQueryOptions<
      IResponseArtemisTipp[],
      Error,
      IResponseArtemisTipp[],
      QueryKey
    >,
    "queryKey" | "queryFn"
  >,
) => {
  return useQuery({
    queryKey: ["artemis-tipp"],
    queryFn: () => artemisTippService.getIncomingMessages(),
    retry: 5000,
    ...options,
  });
};

// Получение входящих сообщений (GET)
export const useGetArtemisTippMessage = (
  id: string,
  options?: Omit<
    UseQueryOptions<IArtemisTipp, Error, IArtemisTipp, QueryKey>,
    "queryKey" | "queryFn"
  >,
) => {
  return useQuery({
    queryKey: ["artemis-tipp", id],
    queryFn: () => artemisTippService.getIncomingMessage(id),
    retry: 5000,
    ...options,
  });
};

// Отправка сообщения (POST)
export const usePostArtemisTipp = (
  options?: Omit<
    UseMutationOptions<void, Error, IArtemisTipp | undefined, QueryKey>,
    "mutationKey" | "mutationFn"
  >,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["artemis-tipp", "post"],
    mutationFn: (data?: IArtemisTipp) =>
      artemisTippService.postIncomingMessages(data),
    onSuccess: () => {
      // Инвалидируем кэш GET запроса после успешной отправки
      queryClient.invalidateQueries({ queryKey: ["artemis-tipp"] });
    },
    ...options,
  });
};

// Очистка очереди (DELETE)
export const useDeleteRequestsArtemisTipp = (
  options?: Omit<
    UseMutationOptions<void, Error, void, QueryKey>,
    "mutationKey" | "mutationFn"
  >,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["artemis-tipp", "delete"],
    mutationFn: () => artemisTippService.deleteIncomingMessages(),
    onSuccess: () => {
      // Инвалидируем кэш GET запроса после успешного удаления
      queryClient.invalidateQueries({ queryKey: ["artemis-tipp"] });
    },
    ...options,
  });
};

// Удаление элемента из очереди (DELETE)
export const useDeleteRequestArtemisTipp = (
  options?: Omit<
    UseMutationOptions<void, Error, string, QueryKey>,
    "mutationKey" | "mutationFn"
  >,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["artemis-tipp", "delete"],
    mutationFn: (id: string) => artemisTippService.deleteIncomingMessage(id),
    onSuccess: () => {
      // Инвалидируем кэш GET запроса после успешного удаления
      queryClient.invalidateQueries({ queryKey: ["artemis-tipp"] });
    },
    ...options,
  });
};
