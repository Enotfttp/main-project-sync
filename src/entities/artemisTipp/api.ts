import { IArtemisTipp, IResponseArtemisTipp } from "./types";
import { axiosInstance } from "@shared/api";

const BASE_URL = "/artemis/tipp-incoming-messages";

class ArtemisTippService {
  // Отправка запросов в Artemis от имени ТиПП и получение ответов
  async getIncomingMessages(): Promise<IResponseArtemisTipp[]> {
    const response = await axiosInstance.get(BASE_URL);
    return response.data;
  }

  // Отправка запросов в Artemis от имени ТиПП и получение ответов
  async getIncomingMessage(id: string): Promise<IArtemisTipp> {
    const response = await axiosInstance.get(`${BASE_URL}/${id}`);
    return response.data;
  }

  // Отправка запроса от имени ТиПП в сервис КОМСОЮЛ Пакеты услуг
  async postIncomingMessages(data?: IArtemisTipp): Promise<void> {
    const response = await axiosInstance.post(BASE_URL, {
      message: data,
    });
    return response.data;
  }

  // Очистка очереди ответов для ТиПП от сервиса КОМСОЮЛ Пакеты услуг
  async deleteIncomingMessages(): Promise<void> {
    const response = await axiosInstance.delete(BASE_URL);
    return response.data;
  }

  // Очистка очереди ответов для ТиПП от сервиса КОМСОЮЛ Пакеты услуг
  async deleteIncomingMessage(id: string): Promise<void> {
    const response = await axiosInstance.delete(`${BASE_URL}/${id}`);
    return response.data;
  }
}

export const artemisTippService = new ArtemisTippService();
