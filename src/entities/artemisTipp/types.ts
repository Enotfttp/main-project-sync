import { date, dateTime, uuid } from "@shared/types/types";

interface IMessage {
  // Универсальный идентификатор сообщения
  uuid: uuid;
  // Дата и время создания сообщения
  timestamp: dateTime;
}

interface IPackageData {
  // Сквозной идентификатор пакета услуг из 1745 ОПС Ценовые условия и решения ЮЛ
  trfid: string;
  // Наименование ПУ
  name: string;
  // Номер ПУ
  trfNumber: string;
}

interface INewPackageData {
  // Сквозной идентификатор пакета услуг из 1745 ОПС Ценовые условия и решения ЮЛ
  trfid: string;
  // Наименование ПУ
  name: string;
  // Номер ПУ в тарифном сборнике
  trfNumber: string;
}
interface IOptionData {
  // Сквозной идентификатор пакета услуг из 1745 ОПС Ценовые условия и решения ЮЛ
  trfid: string;
  // Наименование ДО
  name: string;
  // Номер ДО в тарифном сборнике
  trfNumber: string;
}

interface IBankDetails {
  // БИК банка
  BIC: string;
  // Корреспондентский счет
  corrAccount: string;
  // Наименование Банка
  name: string;
}

interface IUtility {
  // Валюта Тарифа
  currencyTariff: string;
  // Общая сумма комиссии с учетом скидок, не включая НДС
  amountFullCur: number;
  // Приоритет оплаты
  priority: number;
}

interface IVatDocument {
  amountFullNds: number;
  // Ставка НДС, которая была использована в расчете
  vatRate: number;
  // Сумма НДС в валюте тарифа
  amountNdsCur: number;
}

interface IPayer {
  // Номер счета списания комиссии (ССК)
  accountCode: string;
  // Код филиала счета
  accountId: string;
  // Подразделение счета
  accountBranchCode: string;
  // Подразделение счета
  accountDepartmentCode: string;
  // ИНН плательщика
  inn: string;
  // КПП плательщика. Для индивидуальных предпринимателей пусто
  kpp: string;
  // Наименование клиента
  name: string;
  recBank: IBankDetails;
  // mdm code Плательщика
  mdmCode: string;
  // Идентификатор договора
  contractId: string;
}

interface IProcessDoc {
  // Код управляющего признака
  processCode: EProcessCode;
  // Дата начала списания комиссии
  processStartDate: date;
  // Дата окончания списания комиссии
  processEndDate: date;
}

interface IPaymentSchedule {
  // ИД периода действия
  id: uuid;
  // Дата начала периода действия
  startDate: date;
  // Дата окончания периода действия
  endDate: date;
  // Сумма начисления в валюте
  amount: number;
  // Сумма доначисления в валюте
  additionalAmount: number;
}

export interface IComcMessages {
  message: IMessage;
  // uuid графика оплат
  documentSourceGuid: uuid;
  // Дата и время создания графика оплат
  documentDateTime: dateTime;
  // Код филиала обработки документа
  processingBranchCode: string;
  // Код подразделения счета ССК
  processingDepartmentCode?: string;
  // Тип события
  eventType?: keyof typeof EventType;
  // Идентификатор подписки на ПУ
  packageSubscriptionId: number;
  // Дата и время подключения подписки на ПУ в СУБО ТиПП
  packageEventDate: dateTime;
  packageData: IPackageData;
  newPackageData?: INewPackageData;
  // Идентификатор подписки на ДО
  optionSubscriptionId?: number;
  // Дата-время подключения ДО
  optionEventDate?: dateTime;
  optionData?: IOptionData;
  // Номер счета, по которому оказана услуга
  accountNumber: string;
  payer: IPayer;
  utility: IUtility;
  vatDocumentType?: IVatDocument;
  processDoc: IProcessDoc;
  paymentSchedule: IPaymentSchedule[];
}

export enum EventType {
  PACKAGE_ACTIVATION = "Подключение ПУ",
  OPTION_ACTIVATION = "Подключение ДО",
  PACKAGE_PROLONGATION = "Пролонгация ПУ",
  OPTION_PROLONGATION = "Пролонгация ДО",
  PACKAGE_MIGRATION = "Миграция бух.учета по авансовой подписке на ПУ из ЦФТ в КОМСОЮЛ",
  OPTION_MIGRATION = "Миграция бух.учета по авансовой подписке на ДО из ЦФТ в КОМСОЮЛ",
  PACKAGE_CHANGE = "Смена ПУ",
  PRE_OPTION_ACTIVATION = "Авансовое подключение ДО (на текущий момент актуально только для подключения ВТБ-Кассы)",
  PRIORITY_CHANGE = "Смена приоритета у запроса на списание комиссии",
  SCHEDULE_UPDATE = "Изменение платежных данных",
  DISABLE_PACKAGE = "Отключения подписки на ПУ",
  DISABLE_OPTION = "Отключения подписки на ДО",
  CANCEL_FEE = "Aннулирования комиссии",
}

export enum EProcessCode {
  TOCART = "TOCART",
  DECLINE = "DECLINE",
}

export interface IMessageMetadata {
  // Универсальный идентификатор сообщения
  uuid: uuid;
  // Дата и время создания сообщения
  timestamp: dateTime;
  // Код подсистемы
  systemCode: string;
}

export interface IArtemisTipp {
  metadata: IMessageMetadata;
  //  Пачка инструкций для удержания комиссий
  comcMessages: IComcMessages[];
}

export enum EResponseStatusArtemisTipp {
  DELIVERED = "Отправлен",
}

export interface IResponseArtemisTipp {
  messageId: uuid;
  status: EResponseStatusArtemisTipp;
  statusCode: string;
  statusDescription?: string;
}
