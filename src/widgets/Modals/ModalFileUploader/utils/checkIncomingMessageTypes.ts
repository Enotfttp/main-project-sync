import {
  ComcRequestContentDtoEventType,
  PaymentSchedulesObjectProcessCode,
  ProcessDocDtoProcessCode,
} from "@entities/artemis-tipp-incoming-messages";

const EVENT_TYPES = new Set(
  Object.values(ComcRequestContentDtoEventType) as string[],
);
const PROCESS_CODES = new Set(
  Object.values(ProcessDocDtoProcessCode) as string[],
);
const PAYMENT_SCHEDULES_PROCESS_CODES = new Set(
  Object.values(PaymentSchedulesObjectProcessCode) as string[],
);

function add(errors: string[], path: string, message: string) {
  errors.push(`${path}: ${message}`);
}

function checkString(value: unknown, path: string, errors: string[]): void {
  if (value !== undefined && value !== null && typeof value !== "string") {
    add(errors, path, `ожидается строка, получено ${typeof value}`);
  }
}

function checkNumber(value: unknown, path: string, errors: string[]): void {
  if (value !== undefined && value !== null) {
    if (typeof value !== "number" || Number.isNaN(value)) {
      add(errors, path, `ожидается число, получено ${typeof value}`);
    }
  }
}

function checkEnum(
  value: unknown,
  path: string,
  allowed: Set<string>,
  errors: string[],
): void {
  if (value === undefined || value === null) return;
  if (typeof value !== "string") {
    add(errors, path, `ожидается строка (enum), получено ${typeof value}`);
    return;
  }
  if (!allowed.has(value)) {
    add(errors, path, `неверное значение enum: "${value}"`);
  }
}

function checkMetadata(obj: unknown, path: string, errors: string[]): void {
  if (obj === null || obj === undefined) return;
  if (typeof obj !== "object" || Array.isArray(obj)) {
    add(errors, path, "ожидается объект");
    return;
  }
  const m = obj as Record<string, unknown>;
  checkString(m.uuid, `${path}.uuid`, errors);
  checkString(m.timestamp, `${path}.timestamp`, errors);
  checkString(m.systemCode, `${path}.systemCode`, errors);
}

function checkBankDetails(obj: unknown, path: string, errors: string[]): void {
  if (obj === null || obj === undefined) return;
  if (typeof obj !== "object" || Array.isArray(obj)) {
    add(errors, path, "ожидается объект");
    return;
  }
  const b = obj as Record<string, unknown>;
  checkString(b.BIC, `${path}.BIC`, errors);
  checkString(b.corrAccount, `${path}.corrAccount`, errors);
}

function checkPayer(obj: unknown, path: string, errors: string[]): void {
  if (obj === null || obj === undefined) return;
  if (typeof obj !== "object" || Array.isArray(obj)) {
    add(errors, path, "ожидается объект");
    return;
  }
  const p = obj as Record<string, unknown>;
  checkString(p.accountCode, `${path}.accountCode`, errors);
  checkString(p.accountId, `${path}.accountId`, errors);
  checkString(p.accountBranchCode, `${path}.accountBranchCode`, errors);
  checkString(p.inn, `${path}.inn`, errors);
  checkString(p.name, `${path}.name`, errors);
  checkString(p.mdmCode, `${path}.mdmCode`, errors);
  checkString(p.contractId, `${path}.contractId`, errors);
  checkBankDetails(p.recBank, `${path}.recBank`, errors);
}

function checkUtility(obj: unknown, path: string, errors: string[]): void {
  if (obj === null || obj === undefined) return;
  if (typeof obj !== "object" || Array.isArray(obj)) {
    add(errors, path, "ожидается объект");
    return;
  }
  const u = obj as Record<string, unknown>;
  checkString(u.currencyTariff, `${path}.currencyTariff`, errors);
  checkNumber(u.amountFullCur, `${path}.amountFullCur`, errors);
  checkNumber(u.priority, `${path}.priority`, errors);
}

function checkProcessDoc(obj: unknown, path: string, errors: string[]): void {
  if (obj === null || obj === undefined) return;
  if (typeof obj !== "object" || Array.isArray(obj)) {
    add(errors, path, "ожидается объект");
    return;
  }
  const d = obj as Record<string, unknown>;
  checkEnum(d.processCode, `${path}.processCode`, PROCESS_CODES, errors);
  checkString(d.processStartDate, `${path}.processStartDate`, errors);
  checkString(d.processEndDate, `${path}.processEndDate`, errors);
}

function checkPaymentScheduleItem(
  obj: unknown,
  path: string,
  errors: string[],
): void {
  if (obj === null || obj === undefined) return;
  if (typeof obj !== "object" || Array.isArray(obj)) {
    add(errors, path, "ожидается объект");
    return;
  }
  const i = obj as Record<string, unknown>;
  checkString(i.id, `${path}.id`, errors);
  checkString(i.startDate, `${path}.startDate`, errors);
  checkString(i.endDate, `${path}.endDate`, errors);
  checkNumber(i.amount, `${path}.amount`, errors);
  checkNumber(i.additionalAmount, `${path}.additionalAmount`, errors);
}

function checkPaymentSchedulesObject(
  obj: unknown,
  path: string,
  errors: string[],
): void {
  if (obj === null || obj === undefined) return;
  if (typeof obj !== "object" || Array.isArray(obj)) {
    add(errors, path, "ожидается объект");
    return;
  }
  const o = obj as Record<string, unknown>;
  checkString(o.id, `${path}.id`, errors);
  checkEnum(
    o.processCode,
    `${path}.processCode`,
    PAYMENT_SCHEDULES_PROCESS_CODES,
    errors,
  );
}

function checkComcMessage(
  obj: unknown,
  index: number,
  basePath: string,
  errors: string[],
): void {
  const path = `${basePath}[${index}]`;
  if (obj === null || obj === undefined) {
    add(errors, path, "ожидается объект");
    return;
  }
  if (typeof obj !== "object" || Array.isArray(obj)) {
    add(errors, path, "ожидается объект");
    return;
  }
  const msg = obj as Record<string, unknown>;

  checkString(msg.documentSourceGuid, `${path}.documentSourceGuid`, errors);
  checkString(msg.documentDateTime, `${path}.documentDateTime`, errors);
  checkEnum(msg.eventType, `${path}.eventType`, EVENT_TYPES, errors);
  checkNumber(
    msg.packageSubscriptionId,
    `${path}.packageSubscriptionId`,
    errors,
  );
  checkString(msg.packageEventDate, `${path}.packageEventDate`, errors);
  checkString(msg.accountNumber, `${path}.accountNumber`, errors);

  if (
    msg.optionSubscriptionId !== undefined &&
    msg.optionSubscriptionId !== null
  ) {
    checkNumber(
      msg.optionSubscriptionId,
      `${path}.optionSubscriptionId`,
      errors,
    );
  }

  if (msg.message !== undefined) {
    const m = msg.message as Record<string, unknown>;
    checkString(m.timestamp, `${path}.message.timestamp`, errors);
    checkString(m.uuid, `${path}.message.uuid`, errors);
  }

  checkPayer(msg.payer, `${path}.payer`, errors);
  checkUtility(msg.utility, `${path}.utility`, errors);
  checkProcessDoc(msg.processDoc, `${path}.processDoc`, errors);

  if (Array.isArray(msg.paymentSchedule)) {
    msg.paymentSchedule.forEach((item, i) =>
      checkPaymentScheduleItem(item, `${path}.paymentSchedule[${i}]`, errors),
    );
  }

  if (Array.isArray(msg.paymentSchedules)) {
    msg.paymentSchedules.forEach((item, i) =>
      checkPaymentSchedulesObject(
        item,
        `${path}.paymentSchedules[${i}]`,
        errors,
      ),
    );
  }

  if (msg.packageData !== undefined) {
    const pkg = msg.packageData as Record<string, unknown>;
    checkString(pkg.trfId, `${path}.packageData.trfId`, errors);
    checkString(pkg.name, `${path}.packageData.name`, errors);
    checkString(pkg.trfNumber, `${path}.packageData.trfNumber`, errors);
  }

  if (msg.newPackageData !== undefined) {
    const np = msg.newPackageData as Record<string, unknown>;
    checkString(np.trfId, `${path}.newPackageData.trfId`, errors);
    checkString(np.name, `${path}.newPackageData.name`, errors);
    checkString(np.trfNumber, `${path}.newPackageData.trfNumber`, errors);
  }

  if (msg.optionData !== undefined) {
    const opt = msg.optionData as Record<string, unknown>;
    checkString(opt.trfId, `${path}.optionData.trfId`, errors);
    checkString(opt.name, `${path}.optionData.name`, errors);
    checkString(opt.trfNumber, `${path}.optionData.trfNumber`, errors);
  }

  if (msg.vatDocumentType !== undefined) {
    const vat = msg.vatDocumentType as Record<string, unknown>;
    checkNumber(
      vat.amountFullNds,
      `${path}.vatDocumentType.amountFullNds`,
      errors,
    );
    checkNumber(vat.vatRate, `${path}.vatDocumentType.vatRate`, errors);
    checkNumber(
      vat.amountNdsCur,
      `${path}.vatDocumentType.amountNdsCur`,
      errors,
    );
  }
}

/**
 * Проверяет типы полей объекта в соответствии с IncomingMessageDto.
 * Возвращает список строк "путь: сообщение" для полей с неверным типом.
 */
export function checkIncomingMessageTypes(value: unknown): string[] {
  const errors: string[] = [];

  if (value === null || value === undefined) {
    add(errors, "(корень)", "ожидается объект");
    return errors;
  }
  if (typeof value !== "object" || Array.isArray(value)) {
    add(errors, "(корень)", "ожидается объект");
    return errors;
  }

  const root = value as Record<string, unknown>;

  checkMetadata(root.metadata, "metadata", errors);

  if (!Array.isArray(root.comcMessages)) {
    if (root.comcMessages !== undefined && root.comcMessages !== null) {
      add(errors, "comcMessages", "ожидается массив");
    }
  } else {
    root.comcMessages.forEach((item, i) =>
      checkComcMessage(item, i, "comcMessages", errors),
    );
  }

  return errors;
}
