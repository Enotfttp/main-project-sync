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
export const useGetArtemisTipp = (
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
export const useGetSingleArtemisTipp = (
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
export const useDeleteArtemisTipp = (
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

// Оптимизированный хук с возможностью переотправки
export const useSendArtemisTippMessage = (
  data?: IArtemisTipp,
  options?: Omit<
    UseMutationOptions<void, Error, IArtemisTipp | undefined, QueryKey>,
    "mutationKey" | "mutationFn"
  >,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["artemis-tipp", "send", data],
    mutationFn: (newMessage?: IArtemisTipp) =>
      artemisTippService.postIncomingMessages(newMessage || data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["artemis-tipp"] });
    },
    ...options,
  });
};
