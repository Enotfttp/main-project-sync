export const DocumentStatus = {
  CREATED: "Создан",
  SENT: "Отправлен в МС Комиссии",
  DELIVERED: "Доставлен в МС Комиссии",
  VALIDATION_ERROR: "Ошибка валидации",
  ACCEPTED: "Принят оркестратором",
  REJECTED: "Отклонен оркестратором",
  COMPLETED: "Обработан",
  OUTDATED: "Переформирован",
  ERROR: "Ошибка доставки",
  ANNULLED: "Аннулирован",
} as const;

export type TDocumentStatus = keyof typeof DocumentStatus;

export const mapDocumentStatus = (status: TDocumentStatus) =>
  DocumentStatus[status];

export const DocumentType = {
  PT_COM: "PT_COM",
  PT_COMNDS: "PT_COMNDS",
  UNIVERSALDOC: "UNIVERSALDOC",
  CREDITDOC: "CREDITDOC",
  NULL_PAYMENT_DOC: "NULL_PAYMENT_DOC",
  NULL_OPERATION_DOC: "NULL_OPERATION_DOC",
} as const;

export type TDocumentType = keyof typeof DocumentType;

export const DocumentProcessCode = {
  PKG_PAY_ADVANCE: "PKG_PAY_ADVANCE",
  PKG_INCOME: "PKG_INCOME",
  PKG_SETTLEMENT: "PKG_SETTLEMENT",
  PKG_REFUND_ADVANCE: "PKG_REFUND_ADVANCE",
  PKG_PAY_CHANGE: "PKG_PAY_CHANGE",
  PKG_INCOME_NDS: "PKG_INCOME_NDS",
  ACCRUE: "ACCRUE",
  PKG_SETTLE: "PKG_SETTLE",
} as const;

export type TDocumentProcessCode = keyof typeof DocumentProcessCode;

export const OrderStatus = {
  CREATED: "Запрос разобран",
  FORMED: "ПТ сформировано",
  FRM_ERR: "Ошибка валидации",
  SENT: "Отправлен в оркестратор",
  ACCEPTED: "Принят оркестратором",
  REJECTED: "Отклонен оркестратором",
  KART: "Поставлен в картотеку",
  PROV: "Исполнен",
  QUEUE: "В очереди",
  REVOKED: "Отозван",
  DELETED: "Аннулирован",
} as const;

export type TOrderStatus = keyof typeof OrderStatus;

export const mapOrderStatus = (status: TOrderStatus) => OrderStatus[status];

export const EventType = {
  PACKAGE_ACTIVATION: "Подключение ПУ",
  OPTION_ACTIVATION: "Подключение ДО",
  PACKAGE_PROLONGATION: "Пролонгация ПУ",
  OPTION_PROLONGATION: "Пролонгация ДО",
  PACKAGE_CHANGE: "Смена ПУ",
  PACKAGE_MIGRATION: "Миграция ПУ",
  OPTION_MIGRATION: "Миграция ДО",
  PRE_OPTION_ACTIVATION: "ВТБ-Касса",
  PRIORITY_CHANGE: "Смена приоритета",
  SCHEDULE_UPDATE: "Обновление данных",
  DISABLE_PACKAGE: "Отключение ПУ",
  DISABLE_OPTION: "Отключение ДО",
  CANCEL_FEE: "Отмена графика",
} as const;

export type TEventType = keyof typeof EventType;
export const mapEventType = (status: TEventType) => EventType[status];

export const PeriodStatus = {
  CREATED: "Создан",
  PAYMENT_PROCESSED: "Отнесено на промежуточный счет",
  INCOME_NDS_PROCESSED: " НДС отнесено на доходы",
  INCOME_PROCESSED: "Отнесено на доходы",
  DEBT_ACCOUNTED: "Учет требований",
  ACCOUNTS_SETTLED: "Урегулирование счетов",
  ADDITIONAL_DEBT_ACCOUNTED: "Доучет требований",
  PAYMENT_REFUNDED: "Выполнен возврат",
  ANNULLED: "Аннулирован",
  CARD_INDEXED: "В картотеке",
  DECLINED: "Оплата не выполнена",
  REVOKED: "Отозван",
  COMPLETED: "Обработан ",
  CANCEL: "Отменен",
  ERROR: "В ошибке",
} as const;

export type TPeriodStatus = keyof typeof PeriodStatus;

export const mapPeriodStatus = (status: TPeriodStatus) => PeriodStatus[status];

export const ScheduleStatus = {
  CREATED: "Создан",
  PROCESSED: "В обработке",
  COMPLETED: "Обработан",
  CANCEL: "Отменен",
  ERROR: "В ошибке",
} as const;

export type TScheduleStatus = keyof typeof ScheduleStatus;

export const mapScheduleStatus = (status: TScheduleStatus) =>
  ScheduleStatus[status];
