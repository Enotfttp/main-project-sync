import { IResponseTicket } from "./types";
import { axiosInstance } from "@shared/api";

const BASE_URL = "/artemis/ticket-response-messages";

class ResponseTicketService {
  // Отправка запросов в Artemis от имени ТиПП и получение ответов
  async getResponseTicketMessages(): Promise<IResponseTicket[]> {
    const response = await axiosInstance.get(BASE_URL);
    return response.data;
  }

  // Отправка запросов в Artemis от имени ТиПП и получение ответов
  async getResponseTicketMessage(id: string): Promise<IResponseTicket> {
    const response = await axiosInstance.get(`${BASE_URL}/${id}`);
    return response.data;
  }
}
export const responseTicketService = new ResponseTicketService();
