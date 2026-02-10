import { IArtemisTipp, IResponseArtemisTipp } from "./types";
import { axiosInstance } from "@shared/api";

const BASE_URL = "/artemis/tipp-incoming-messages";

export const TEST_DATA = {
  metadata: {
    uuid: "eecd2284-bfd2-47fe-2398-446e65627b5a",
    timestamp: "2025-08-06T12:00:00+03:00",
    systemCode: "TSPB",
  },
  comcMessages: [
    {
      message: {
        uuid: "a1b2c3d4-e5f6-9365-abcd-ef1299967890",
        timestamp: "2024-03-27T15:30:45+03:00",
      },
      documentSourceGuid: "98e9d141-efa7-3865-b6ea-c8e313dc7229",
      documentDateTime: "2024-03-27T15:30:45+03:00",
      processingBranchCode: "0130",
      processingDepartmentCode: "DEP001",
      eventType: "PACKAGE_ACTIVATION",
      packageSubscriptionId: 123456789,
      packageEventDate: "2024-03-27T15:30:00+03:00",
      packageData: {
        trfid: "a7320aa4-c5b7-4615-8ae8-fbf886ded72d",
        name: "Самое важное",
        trfNumber: "17.1.3",
      },
      accountNumber: "40702810000000001234",
      payer: {
        accountCode: "40702810000000001234",
        accountId: "2cb20269-20d2-4051-b57a-177123db8b89",
        accountBranchCode: "0130",
        accountDepartmentCode: "DEP001",
        inn: "7712345678",
        kpp: "770501001",
        name: "ООО 'Ромашка'",
        recBank: {
          BIC: "044525225",
          corrAccount: "30101810400000000225",
          name: "ПАО ВТБ",
        },
        mdmCode: "1234567890",
      },
      utility: {
        currencyTariff: "RUB",
        amountFullCur: 0.0,
        priority: 1,
      },
      processDoc: {
        processCode: "TOCART",
        processStartDate: "2027-04-01",
        processEndDate: "2027-04-05",
      },
      paymentSchedule: [
        {
          id: "3a6c8f3b-72d1-4a89-b8e2-abc123def456",
          startDate: "2024-04-01T00:00:00+03:00",
          endDate: "2077-04-30T23:59:59+03:00",
          amount: 0.0,
          additionalAmount: 0.0,
        },
      ],
    },
    {
      message: {
        uuid: "a1b2c3d4-e5f6-9365-abcd-ef1299967890",
        timestamp: "2024-03-27T15:30:45+03:00",
      },
      documentSourceGuid: "98e9d141-efa7-3865-b6ea-c8e313dc7229",
      documentDateTime: "2024-03-27T15:30:45+03:00",
      processingBranchCode: "0130",
      processingDepartmentCode: "DEP001",
      eventType: "PACKAGE_ACTIVATION",
      packageSubscriptionId: 123456789,
      packageEventDate: "2024-03-27T15:30:00+03:00",
      packageData: {
        trfid: "a7320aa4-c5b7-4615-8ae8-fbf886ded72d",
        name: "Самое важное",
        trfNumber: "17.1.3",
      },
      accountNumber: "40702810000000001234",
      payer: {
        accountCode: "40702810000000001234",
        accountId: "2cb20269-20d2-4051-b57a-177123db8b89",
        accountBranchCode: "0130",
        accountDepartmentCode: "DEP001",
        inn: "7712345678",
        kpp: "770501001",
        name: "ООО 'Ромашка'",
        recBank: {
          BIC: "044525225",
          corrAccount: "30101810400000000225",
          name: "ПАО ВТБ",
        },
        mdmCode: "1234567890",
      },
      utility: {
        currencyTariff: "RUB",
        amountFullCur: 0.0,
        priority: 1,
      },
      processDoc: {
        processCode: "TOCART",
        processStartDate: "2027-04-01",
        processEndDate: "2027-04-05",
      },
      paymentSchedule: [
        {
          id: "3a6c8f3b-72d1-4a89-b8e2-abc123def456",
          startDate: "2024-04-01T00:00:00+03:00",
          endDate: "2077-04-30T23:59:59+03:00",
          amount: 0.0,
          additionalAmount: 0.0,
        },
      ],
    },
  ],
};

const TEST_DATA_ARR = [
  {
    messageId: "eecd2284-bfd2-47fe-2398-446e6562722a",
    status: "DELIVERED",
    statusCode: "0",
    statusDescription: "Сообщение с таким ID уже было обработано",
  },
  {
    messageId: "eecd2284-bfd2-47fe-2398-446e65627b1a",
    status: "DELIVERED",
    statusCode: "0",
    statusDescription: "Сообщение с таким ID уже было обработано",
  },
  {
    messageId: "eecd2284-bfd2-47fe-2398-446e65627b3a",
    status: "DELIVERED",
    statusCode: "0",
  },
];

class ArtemisTippService {
  // Отправка запросов в Artemis от имени ТиПП и получение ответов
  async getIncomingMessages(): Promise<IResponseArtemisTipp[]> {
    const response = await axiosInstance.get(BASE_URL);
    return response?.data.length ? response.data : TEST_DATA_ARR;
  }

  // Отправка запросов в Artemis от имени ТиПП и получение ответов
  async getIncomingMessage(id: string): Promise<IArtemisTipp> {
    const response = await axiosInstance.get(`${BASE_URL}/${id}`);
    return response?.data.length ? response.data : TEST_DATA;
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
