import { responseTicketService } from "./api";
import { IResponseTicket } from "./types";
import { QueryKey, useQuery, UseQueryOptions } from "@tanstack/react-query";

// Получение входящих сообщений (GET)
export const useGetResponseTicketMessages = (
  options?: Omit<
    UseQueryOptions<IResponseTicket[], Error, IResponseTicket[], QueryKey>,
    "queryKey" | "queryFn"
  >,
) => {
  return useQuery({
    queryKey: ["artemis-tipp"],
    queryFn: () => responseTicketService.getResponseTicketMessages(),
    retry: 5000,
    ...options,
  });
};

// Получение входящих сообщений (GET)
export const useGetResponseTicketMessage = (
  id: string,
  options?: Omit<
    UseQueryOptions<IResponseTicket, Error, IResponseTicket, QueryKey>,
    "queryKey" | "queryFn"
  >,
) => {
  return useQuery({
    queryKey: ["artemis-tipp", id],
    queryFn: () => responseTicketService.getResponseTicketMessage(id),
    retry: 5000,
    ...options,
  });
};
