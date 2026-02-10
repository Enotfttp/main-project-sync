import {
  EProcessCode,
  EventType,
  IArtemisTipp,
  IComcMessages,
  IMessageMetadata,
} from "@entities/artemisTipp/types";
import { faker } from "@faker-js/faker";
import { required } from "@shared/utils/validate";

export const EMPTY_COMC_MESSAGE: IComcMessages = {
  message: {
    uuid: "",
    timestamp: new Date().toISOString(),
  },
  documentSourceGuid: "",
  documentDateTime: "",
  processingBranchCode: "",
  processingDepartmentCode: "",
  eventType: EventType.PACKAGE_ACTIVATION,
  packageSubscriptionId: 0,
  packageEventDate: new Date().toISOString(),
  packageData: {
    trfid: "",
    name: "",
    trfNumber: "",
  },
  newPackageData: {
    trfid: "",
    name: "",
    trfNumber: "",
  },
  optionSubscriptionId: undefined,
  optionEventDate: new Date().toISOString(),
  optionData: {
    trfid: "",
    name: "",
    trfNumber: "",
  },
  accountNumber: "",
  payer: {
    accountCode: "",
    accountId: "",
    accountBranchCode: "",
    accountDepartmentCode: "",
    contractId: "",
    inn: "",
    kpp: "",
    name: "",
    recBank: {
      BIC: "",
      corrAccount: "",
      name: "",
    },
    mdmCode: "",
  },
  utility: {
    currencyTariff: "RUB",
    amountFullCur: 0.0,
    priority: 1,
  },
  vatDocumentType: {
    amountFullNds: 0,
    vatRate: 0,
    amountNdsCur: 0,
  },
  processDoc: {
    processCode: EProcessCode.TOCART,
    processStartDate: new Date().toISOString(),
    processEndDate: new Date().toISOString(),
  },
  paymentSchedule: [
    {
      id: "",
      startDate: new Date().toISOString(),
      endDate: new Date().toISOString(),
      amount: 0.0,
      additionalAmount: 0.0,
    },
  ],
};

// Функция для генерации случайных русских слов/фраз
export const generateMock = (
  overrides: Partial<IComcMessages> = {},
): { metadata: IMessageMetadata; comcMessages: IComcMessages } => {
  // Функции для генерации русских данных
  const randomRussianWords = (count: number) => {
    const words = [
      "Компания",
      "Технологии",
      "Развитие",
      "Бизнес",
      "Инновации",
      "Решения",
      "Сервис",
      "Партнерство",
      "Качество",
      "Эффективность",
      "Производство",
      "Логистика",
      "Маркетинг",
      "Финансы",
      "Инвестиции",
      "Консалтинг",
      "Аналитика",
      "Безопасность",
      "Управление",
      "Оптимизация",
      "Автоматизация",
      "Цифровизация",
    ];
    return faker.helpers.arrayElements(words, count).join(" ");
  };

  const randomCompanyName = () => {
    const forms = ["ООО", "АО", "ПАО", "ИП"];
    const types = [
      "Технологии",
      "Консалтинг",
      "Сервис",
      "Групп",
      "Холдинг",
      "Инвест",
    ];
    return `${faker.helpers.arrayElement(forms)} "${faker.person.lastName()} ${faker.helpers.arrayElement(types)}"`;
  };

  const randomBankName = () => {
    const banks = [
      'ПАО "Сбербанк"',
      'ПАО "ВТБ"',
      'АО "Альфа-Банк"',
      'ПАО "Газпромбанк"',
      'ПАО "Россельхозбанк"',
      'ПАО "Открытие"',
      'ПАО "Совкомбанк"',
      'АО "Тинькофф Банк"',
      'ПАО "МКБ"',
    ];
    return faker.helpers.arrayElement(banks);
  };

  const metaData: IMessageMetadata = {
    uuid: faker.string.uuid(),
    timestamp: new Date().toISOString(),
    systemCode: "TSPB",
  };

  const baseMessage: IComcMessages = {
    message: {
      uuid: faker.string.uuid(),
      timestamp: new Date().toISOString(),
    },
    documentSourceGuid: faker.string.uuid(),
    documentDateTime: faker.date.past().toISOString(),
    processingBranchCode: faker.string.numeric(4),
    processingDepartmentCode:
      faker.string.alpha(3).toUpperCase() + faker.string.numeric(3),
    eventType: faker.helpers.arrayElement(Object.values(EventType)),
    packageSubscriptionId: faker.number.int({ min: 100000, max: 999999 }),
    packageEventDate: faker.date.future().toISOString(),
    packageData: {
      trfid: faker.string.uuid(),
      name: `Пакет "${randomRussianWords(3)}"`,
      trfNumber: `${faker.number.int({ min: 1, max: 99 })}.${faker.number.int({ min: 1, max: 9 })}.${faker.number.int({ min: 1, max: 99 })}`,
    },
    newPackageData: {
      trfid: faker.string.uuid(),
      name: `Новый пакет "${randomRussianWords(2)}"`,
      trfNumber: `${faker.number.int({ min: 1, max: 99 })}.${faker.number.int({ min: 1, max: 9 })}.${faker.number.int({ min: 1, max: 99 })}`,
    },
    optionSubscriptionId: faker.datatype.boolean()
      ? faker.number.int({ min: 100000, max: 999999 })
      : undefined,
    optionEventDate: faker.date.future().toISOString(),
    optionData: {
      trfid: faker.string.uuid(),
      name: `Опция "${randomRussianWords(2)}"`,
      trfNumber: `${faker.number.int({ min: 1, max: 99 })}.${faker.number.int({ min: 1, max: 9 })}.${faker.number.int({ min: 1, max: 99 })}`,
    },
    accountNumber: `40702810${faker.string.numeric(12)}`,
    payer: {
      accountCode: `40702810${faker.string.numeric(12)}`,
      accountId: faker.string.uuid(),
      accountBranchCode: faker.string.numeric(4),
      accountDepartmentCode:
        faker.string.alpha(3).toUpperCase() + faker.string.numeric(3),
      contractId: faker.string.uuid(),
      inn: faker.string.numeric(12),
      kpp: faker.string.numeric(9),
      name: randomCompanyName(),
      recBank: {
        BIC: faker.string.numeric(9),
        corrAccount: `30101810${faker.string.numeric(11)}`,
        name: randomBankName(),
      },
      mdmCode: faker.string.numeric(10),
    },
    utility: {
      currencyTariff: "RUB",
      amountFullCur: parseFloat(
        faker.finance.amount({ min: 1000, max: 1000000, dec: 2 }),
      ),
      priority: faker.number.int({ min: 1, max: 5 }),
    },
    vatDocumentType: {
      amountFullNds: parseFloat(
        faker.finance.amount({ min: 1000, max: 1000000, dec: 2 }),
      ),
      vatRate: faker.helpers.arrayElement([0, 10, 20]),
      amountNdsCur: parseFloat(
        faker.finance.amount({ min: 1000, max: 1000000, dec: 2 }),
      ),
    },
    processDoc: {
      processCode: faker.helpers.arrayElement(Object.values(EProcessCode)),
      processStartDate: faker.date.future().toISOString(),
      processEndDate: faker.date.future().toISOString(),
    },
    paymentSchedule: Array.from(
      { length: faker.number.int({ min: 1, max: 3 }) },
      (_) => ({
        id: faker.string.uuid(),
        startDate: faker.date.future().toISOString(),
        endDate: faker.date.future().toISOString(),
        amount: parseFloat(
          faker.finance.amount({ min: 1000, max: 50000, dec: 2 }),
        ),
        additionalAmount: parseFloat(
          faker.finance.amount({ min: 0, max: 50000, dec: 2 }),
        ),
      }),
    ),
  };

  return {
    metadata: metaData,
    comcMessages: { ...baseMessage, ...overrides },
  };
};
// Тип для глубокого Partial
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Функция автозаполнения с сохранением заполненных полей
export const autoFillForm = (
  existingData: {
    metadata?: Partial<IMessageMetadata>;
    comcMessages?: DeepPartial<IComcMessages>;
  } = {},
): { metadata: IMessageMetadata; comcMessages: IComcMessages } => {
  // Генерируем новые данные
  const newData = generateMock();

  // 1. Обрабатываем metadata (заполняем только пустые поля)
  const filledMetadata: IMessageMetadata = {
    uuid: existingData.metadata?.uuid || newData.metadata.uuid,
    timestamp: existingData.metadata?.timestamp || newData.metadata.timestamp,
    systemCode:
      existingData.metadata?.systemCode || newData.metadata.systemCode,
  };

  // Функция для рекурсивного слияния
  const mergeKeepingExisting = (
    existing: DeepPartial<IComcMessages>,
    generated: IComcMessages,
  ): IComcMessages => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result: any = { ...generated };

    Object.keys(existing).forEach((key) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const existingValue = (existing as any)[key];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const generatedValue = (generated as any)[key];

      if (
        existingValue !== undefined &&
        existingValue !== null &&
        existingValue !== ""
      ) {
        if (
          typeof existingValue === "object" &&
          !Array.isArray(existingValue)
        ) {
          // Объект
          if (generatedValue && typeof generatedValue === "object") {
            result[key] = mergeKeepingExisting(existingValue, generatedValue);
          } else {
            result[key] = existingValue;
          }
        } else if (Array.isArray(existingValue)) {
          // Массив
          if (existingValue.length > 0) {
            result[key] = [...existingValue];
          }
        } else {
          // Примитив - сохраняем существующее значение
          result[key] = existingValue;
        }
      }
    });

    return result as IComcMessages;
  };

  const filledComcMessages = mergeKeepingExisting(
    existingData.comcMessages || {},
    newData.comcMessages,
  );

  return {
    metadata: filledMetadata,
    comcMessages: filledComcMessages,
  };
};

export const validate = (values: Partial<IArtemisTipp>) => {
  const errors: Partial<IArtemisTipp> = {};

  // Metadata
  if (values.metadata) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const metadataErrors: any = {};

    metadataErrors.uuid = required(values.metadata.uuid, "UUID");
    metadataErrors.timestamp = required(values.metadata.timestamp, "timestamp");
    metadataErrors.systemCode = required(
      values.metadata.systemCode,
      "systemCode",
    );

    // Удаляем undefined
    Object.keys(metadataErrors).forEach((key) => {
      if (!metadataErrors[key]) delete metadataErrors[key];
    });

    if (Object.keys(metadataErrors).length > 0) {
      errors.metadata = metadataErrors;
    }
  }

  // comcMessages
  if (values.comcMessages && Array.isArray(values.comcMessages)) {
    errors.comcMessages = values.comcMessages
      .map((message) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const messageErrors: any = {};

        messageErrors.documentSourceGuid = required(
          message.documentSourceGuid,
          "documentSourceGuid",
        );
        messageErrors.eventType = required(message.eventType, "eventType");

        // Payer
        if (message.payer) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const payerErrors: any = {};
          payerErrors.inn = required(message.payer.inn, "ИНН");
          payerErrors.name = required(
            message.payer.name,
            "Наименование компании",
          );

          // Bank
          if (message.payer.recBank) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const bankErrors: any = {};
            bankErrors.BIC = required(message.payer.recBank.BIC, "БИК");
            bankErrors.name = required(
              message.payer.recBank.name,
              "Наименование банка",
            );

            Object.keys(bankErrors).forEach((key) => {
              if (!bankErrors[key]) delete bankErrors[key];
            });

            if (Object.keys(bankErrors).length > 0) {
              payerErrors.recBank = bankErrors;
            }
          }

          Object.keys(payerErrors).forEach((key) => {
            if (!payerErrors[key]) delete payerErrors[key];
          });

          if (Object.keys(payerErrors).length > 0) {
            messageErrors.payer = payerErrors;
          }
        } else {
          messageErrors.payer = "Данные плательщика обязательны";
        }

        // Удаляем undefined
        Object.keys(messageErrors).forEach((key) => {
          if (!messageErrors[key]) delete messageErrors[key];
        });

        return Object.keys(messageErrors).length > 0
          ? messageErrors
          : undefined;
      })
      .filter(Boolean);

    if (errors.comcMessages.length === 0) {
      delete errors.comcMessages;
    }
  }

  return errors;
};
