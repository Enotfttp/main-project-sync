import {
  EProcessCode,
  EventType,
  IComcMessages,
  IMessageMetadata,
} from "@entities/artemisTipp/types";
import { faker } from "@faker-js/faker";

export const EMPTY_COMC_MESSAGE: {
  metadata: IMessageMetadata;
  comcMessages: IComcMessages;
} = {
  metadata: {
    uuid: "",
    timestamp: new Date().toISOString(),
    systemCode: "",
  },
  comcMessages: {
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
  },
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

  // 2. Обрабатываем comcMessages с отдельной функцией для paymentSchedule
  const filledComcMessages = mergeComcMessages(
    existingData.comcMessages || {},
    newData.comcMessages,
  );

  return {
    metadata: filledMetadata,
    comcMessages: filledComcMessages,
  };
};

// Основная функция для слияния comcMessages
const mergeComcMessages = (
  existing: DeepPartial<IComcMessages>,
  generated: IComcMessages,
): IComcMessages => {
  // Функция для глубокого слияния объектов
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const deepMerge = (target: any, source: any): any => {
    const merged = { ...target };

    Object.keys(source).forEach((key) => {
      const sourceValue = source[key];
      const targetValue = target[key];

      if (sourceValue === undefined || sourceValue === null) {
        return;
      }

      if (Array.isArray(sourceValue)) {
        // Обработка массивов
        if (key === "paymentSchedule") {
          // Особый случай для paymentSchedule
          merged[key] = mergePaymentSchedules(targetValue || [], sourceValue);
        } else if (
          !targetValue ||
          !Array.isArray(targetValue) ||
          targetValue.length === 0
        ) {
          // Для остальных массивов - если target пустой, берем source
          merged[key] = [...sourceValue];
        } else {
          // Иначе оставляем target
          merged[key] = [...targetValue];
        }
      } else if (typeof sourceValue === "object") {
        // Рекурсивное слияние для вложенных объектов
        if (targetValue && typeof targetValue === "object") {
          merged[key] = deepMerge(targetValue, sourceValue);
        } else {
          merged[key] = { ...sourceValue };
        }
      } else {
        // Для примитивов - берем target если он есть и не пустой
        if (
          targetValue === undefined ||
          targetValue === null ||
          targetValue === ""
        ) {
          merged[key] = sourceValue;
        }
      }
    });

    return merged;
  };
  // Сначала делаем deep merge generated в пустой объект
  const baseWithGenerated = deepMerge({}, generated);

  // Затем deep merge existing в результат (приоритет у existing)
  return deepMerge(baseWithGenerated, existing);
};

// Функция для слияния paymentSchedule

const mergePaymentSchedules = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  existing: any[] = [],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  generated: any[] = [],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): any[] => {
  // Если existing пустой - возвращаем generated
  if (!existing || existing.length === 0) {
    return [...generated];
  }

  // Если generated пустой - возвращаем existing
  if (!generated || generated.length === 0) {
    return [...existing];
  }

  // Создаем результат на основе existing
  const result = [...existing];

  // Для каждого элемента в generated
  generated.forEach((genItem, index) => {
    if (!genItem) return;

    if (index < result.length) {
      // Если есть элемент на той же позиции - сливаем объекты
      result[index] = mergeScheduleItems(result[index], genItem);
    }
  });

  return result;
};

// Функция для слияния отдельных элементов paymentSchedule
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mergeScheduleItems = (existingItem: any, generatedItem: any): any => {
  if (!existingItem || typeof existingItem !== "object") {
    return { ...generatedItem };
  }

  if (!generatedItem || typeof generatedItem !== "object") {
    return { ...existingItem };
  }

  // Объединяем, отдавая приоритет existingItem
  return {
    // ID всегда из existing если есть
    id: existingItem.id || generatedItem.id || crypto.randomUUID(),
    // Даты - existing если есть, иначе generated
    startDate:
      existingItem.startDate ||
      generatedItem.startDate ||
      new Date().toISOString(),
    endDate:
      existingItem.endDate || generatedItem.endDate || new Date().toISOString(),
    // Суммы - existing если задана, иначе generated
    amount:
      existingItem.amount !== undefined
        ? existingItem.amount
        : generatedItem.amount,
    additionalAmount:
      existingItem.additionalAmount !== undefined
        ? existingItem.additionalAmount
        : generatedItem.additionalAmount,
    // Любые другие поля
    ...generatedItem,
    ...existingItem,
  };
};
