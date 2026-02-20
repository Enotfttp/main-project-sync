import { uuid } from "@shared/types/types";

export enum EResponseTicketStatus {
  DELIVERED = "Отправлен",
  ERROR = "Ошибка",
}

export interface IResponseTicket {
  messageId: uuid;
  status: EResponseTicketStatus;
  statusCode: string;
  statusDescription?: string;
}
