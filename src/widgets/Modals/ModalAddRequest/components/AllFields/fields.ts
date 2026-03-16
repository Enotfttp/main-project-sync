import { requiredFromEventType } from "./requiredFromEventType";
import {
  ComcRequestContentDto,
  ComcRequestContentDtoEventType,
  PaymentSchedulesObjectProcessCode,
  ProcessDocDtoProcessCode,
} from "@entities/artemis-tipp-incoming-messages";
import { RenderField } from "@features/Fields/RenderFields.types";

export const requiredFieldsFromEventType = (
  name: string,
  eventType?: ComcRequestContentDtoEventType,
): Record<keyof ComcRequestContentDto, Partial<RenderField>> => {
  const allComcMessageFields = comcMessageFields(name, eventType);
  if (!eventType) return allComcMessageFields;

  const res = {};
  const requiredFields = requiredFromEventType[eventType];

  requiredFields.forEach((field) => {
    res[field] = allComcMessageFields[field];
  });

  return res as Record<keyof ComcRequestContentDto, Partial<RenderField>>;
};

export const comcMessageFields = (
  name: string,
  selectedEventType?: ComcRequestContentDtoEventType,
): Record<keyof ComcRequestContentDto, Partial<RenderField>> => {
  return {
    message: {
      title: "Message",
      required: true,
      includeField: {
        uuId: {
          required: true,
          dimension: "m",
          type: "text",
          name: `${name}.message.uuId`,
          id: `${name}.message.uuId`,
          label: "Универсальный идентификатор сообщения (uuId)",
        },
        timestamp: {
          required: true,
          dimension: "m",
          type: "date",
          name: `${name}.message.timestamp`,
          id: `${name}.message.timestamp`,
          label: "Дата и время создания сообщения (timestamp)",
          withTime: true,
        },
      },
    },
    documentSourceGuid: {
      required: true,
      dimension: "m",
      type: "text",
      name: `${name}.documentSourceGuid`,
      id: `${name}.documentSourceGuid`,
      label: "uuId графика оплат (documentSourceGuid)",
    },
    documentDateTime: {
      required: true,
      dimension: "m",
      type: "date",
      name: `${name}.documentDateTime`,
      id: `${name}.documentDateTime`,
      label: "Дата и время создания графика оплат (documentDateTime)",
      withTime: true,
    },
    processingBranchCode: {
      required: !!selectedEventType,
      dimension: "m",
      type: "text",
      name: `${name}.processingBranchCode`,
      id: `${name}.processingBranchCode`,
      label: "Код филиала обработки документа (processingBranchCode)",
    },
    processingDepartmentCode: {
      required: !!selectedEventType,
      dimension: "m",
      type: "text",
      name: `${name}.processingDepartmentCode`,
      id: `${name}.processingDepartmentCode`,
      label: "Код подразделения счета ССК (processingDepartmentCode)",
    },
    eventType: {
      required: true,
      type: "select",
      id: `${name}.eventType`,
      name: `${name}.eventType`,
      label: "Тип события (eventType)",
      placeholder: "Выберите тип события...",
      options: Object.entries(ComcRequestContentDtoEventType).map(
        ([key, val]) => ({
          value: key,
          label: val,
        }),
      ),
    },
    packageSubscriptionId: {
      required: true,
      dimension: "m",
      type: "text",
      name: `${name}.packageSubscriptionId`,
      id: `${name}.packageSubscriptionId`,
      label: "Идентификатор подписки на ПУ (packageSubscriptionId)",
    },
    packageEventDate: {
      required: true,
      dimension: "m",
      name: `${name}.packageEventDate`,
      id: `${name}.packageEventDate`,
      label:
        "Дата и время подключения подписки на ПУ в СУБО ТиПП (packageEventDate)",
      type: "date",
      withTime: true,
    },
    packageData: {
      required: true,
      title: "Package Data",
      includeField: {
        trfId: {
          required: true,
          dimension: "m",
          type: "text",
          name: `${name}.packageData.trfId`,
          id: `${name}.packageData.trfId`,
          label:
            "Сквозной идентификатор пакета услуг из 1745 ОПС Ценовые условия и решения ЮЛ (trfId)",
        },
        trfNumber: {
          required: true,
          dimension: "m",
          type: "text",
          name: `${name}.packageData.trfNumber`,
          id: `${name}.packageData.trfNumber`,
          label: "Номер ПУ (trfNumber)",
        },
        name: {
          required: true,
          dimension: "m",
          type: "text",
          fullWidth: true,
          name: `${name}.packageData.name`,
          id: `${name}.packageData.name`,
          label: "Наименование ПУ (name)",
        },
      },
    },
    newPackageData: {
      required: !!selectedEventType,
      title: "New Package Data",
      includeField: {
        trfId: {
          required: !!selectedEventType,
          dimension: "m",
          type: "text",
          name: `${name}.newPackageData.trfId`,
          id: `${name}.newPackageData.trfId`,
          label:
            "Сквозной идентификатор пакета услуг из 1745 ОПС Ценовые условия и решения ЮЛ (trfId)",
        },
        trfNumber: {
          required: !!selectedEventType,
          dimension: "m",
          type: "text",
          name: `${name}.newPackageData.trfNumber`,
          id: `${name}.newPackageData.trfNumber`,
          label: "Номер ПУ (trfNumber)",
        },
        name: {
          required: !!selectedEventType,
          dimension: "m",
          type: "text",
          fullWidth: true,
          name: `${name}.newPackageData.name`,
          id: `${name}.newPackageData.name`,
          label: "Наименование ПУ (name)",
        },
      },
    },
    optionSubscriptionId: {
      required: !!selectedEventType,
      dimension: "m",
      type: "number",
      name: `${name}.optionSubscriptionId`,
      id: `${name}.optionSubscriptionId`,
      label: "Идентификатор подписки на ДО (optionSubscriptionId)",
    },
    optionEventDate: {
      required: !!selectedEventType,
      dimension: "m",
      type: "text",
      name: `${name}.optionEventDate`,
      id: `${name}.optionEventDate`,
      label: " Дата-время подключения ДО (optionEventDate)",
      withTime: true,
    },
    optionData: {
      required: !!selectedEventType,
      title: "Option Information",
      includeField: {
        trfId: {
          required: !!selectedEventType,
          dimension: "m",
          type: "text",
          name: `${name}.optionData.trfId`,
          id: `${name}.optionData.trfId`,
          label:
            "Сквозной идентификатор пакета услуг из 1745 ОПС Ценовые условия и решения ЮЛ (trfId)",
        },
        trfNumber: {
          required: !!selectedEventType,
          dimension: "m",
          type: "text",
          name: `${name}.optionData.trfNumber`,
          id: `${name}.optionData.trfNumber`,
          label: "Номер ДО в тарифном сборнике (trfNumber)",
        },
        name: {
          required: !!selectedEventType,
          dimension: "m",
          type: "text",
          fullWidth: true,
          name: `${name}.optionData.name`,
          id: `${name}.optionData.name`,
          label: "Наименование ДО (name)",
        },
      },
    },
    accountNumber: {
      required: true,
      dimension: "m",
      type: "text",
      name: `${name}.accountNumber`,
      id: `${name}.accountNumber`,
      label: "Номер счета, по которому оказана услуга (accountNumber)",
    },
    payer: {
      title: "Payer Information",
      required: true,
      includeField: {
        accountCode: {
          required: true,
          dimension: "m",
          type: "text",
          name: `${name}.payer.accountCode`,
          id: `${name}.payer.accountCode`,
          label: "Номер счета списания комиссии (ССК) (accountCode)",
        },
        accountId: {
          required: true,
          type: "text",
          dimension: "m",
          name: `${name}.payer.accountId`,
          id: `${name}.payer.accountId`,
          label: "Код филиала счета (accountId)",
        },
        accountBranchCode: {
          required: true,
          type: "text",
          dimension: "m",
          name: `${name}.payer.accountBranchCode`,
          id: `${name}.payer.accountBranchCode`,
          label: "Подразделение счета (accountBranchCode)",
        },
        accountDepartmentCode: {
          required: true,
          type: "text",
          dimension: "m",
          name: `${name}.payer.accountDepartmentCode`,
          id: `${name}.payer.accountDepartmentCode`,
          label: "Подразделение счета (accountDepartmentCode)",
        },
        inn: {
          required: true,
          type: "text",
          dimension: "m",
          name: `${name}.payer.inn`,
          id: `${name}.payer.inn`,
          label: "ИНН плательщика (inn)",
        },
        kpp: {
          required: true,
          type: "text",
          dimension: "m",
          name: `${name}.payer.kpp`,
          id: `${name}.payer.kpp`,
          label:
            "КПП плательщика. Для индивидуальных предпринимателей пусто (kpp)",
        },
        name: {
          required: true,
          type: "text",
          dimension: "m",
          name: `${name}.payer.name`,
          id: `${name}.payer.name`,
          label: "Наименование клиента (name)",
        },
        recBank: {
          required: true,
          includeField: {
            BIC: {
              required: true,
              type: "text",
              dimension: "m",
              name: `${name}.payer.recBank.BIC`,
              id: `${name}.payer.recBank.BIC`,
              label: "БИК банка (BIC)",
            },
            corrAccount: {
              required: true,
              type: "text",
              dimension: "m",
              name: `${name}.payer.recBank.corrAccount`,
              id: `${name}.payer.recBank.corrAccount`,
              label: "Корреспондентский счет (corrAccount)",
            },
            name: {
              required: true,
              type: "text",
              dimension: "m",
              name: `${name}.payer.recBank.name`,
              id: `${name}.payer.recBank.name`,
              label: "Наименование Банка (name)",
            },
          },
        },
        mdmCode: {
          required: true,
          type: "text",
          dimension: "m",
          name: `${name}.payer.mdmCode`,
          id: `${name}.payer.mdmCode`,
          label: "Mdm code Плательщика (mdmCode)",
        },
        contractId: {
          required: true,
          type: "text",
          dimension: "m",
          name: `${name}.payer.contractId`,
          id: `${name}.payer.contractId`,
          label: "Идентификатор договора (contractId)",
        },
      },
    },
    utility: {
      title: "Utility Information",
      required: true,
      includeField: {
        currencyTariff: {
          required: true,
          type: "text",
          dimension: "m",
          name: `${name}.utility.currencyTariff`,
          id: `${name}.utility.currencyTariff`,
          label: "Валюта Тарифа (currencyTariff)",
        },
        amountFullCur: {
          required: true,
          type: "number",
          dimension: "m",
          name: `${name}.utility.amountFullCur`,
          id: `${name}.utility.amountFullCur`,
          label:
            "Общая сумма комиссии с учетом скидок, не включая НДС (amountFullCur)",
        },
        priority: {
          required: true,
          type: "number",
          dimension: "m",
          name: `${name}.utility.priority`,
          id: `${name}.utility.priority`,
          label: "Приоритет оплаты (priority)",
        },
      },
    },
    vatDocumentType: {
      title: "VatDocument Information",
      required: !!selectedEventType,
      includeField: {
        amountFullNds: {
          required: !!selectedEventType,
          type: "number",
          dimension: "m",
          name: `${name}.vatDocumentType.amountFullNds`,
          id: `${name}.vatDocumentType.amountFullNds`,
          label: "Сумма со ставкой НДС (amountFullNds)",
        },
        vatRate: {
          required: !!selectedEventType,
          type: "number",
          dimension: "m",
          name: `${name}.vatDocumentType.vatRate`,
          id: `${name}.vatDocumentType.vatRate`,
          label: "Ставка НДС, которая была использована в расчете (vatRate)",
        },
        amountNdsCur: {
          required: !!selectedEventType,
          type: "number",
          dimension: "m",
          name: `${name}.vatDocumentType.amountNdsCur`,
          id: `${name}.vatDocumentType.amountNdsCur`,
          label: "Сумма НДС в валюте тарифа (amountNdsCur)",
        },
      },
    },
    processDoc: {
      title: "ProcessDoc Information",
      required: true,
      includeField: {
        processCode: {
          type: "select",
          required: true,
          name: `${name}.processDoc.processCode`,
          id: `${name}.processDoc.processCode`,
          label: "Код управляющего признака (processCode)",
          placeholder: "Выберите код управляющего признака...",
          options: Object.entries(ProcessDocDtoProcessCode).map(
            ([key, val]) => ({
              value: key,
              label: val,
            }),
          ),
        },
        processStartDate: {
          type: "date",
          required: true,
          dimension: "m",
          name: `${name}.processDoc.processStartDate`,
          id: `${name}.processDoc.processStartDate`,
          label: "Дата начала списания комиссии (processStartDate)",
          withTime: true,
        },
        processEndDate: {
          type: "date",
          required: true,
          dimension: "m",
          name: `${name}.processDoc.processEndDate`,
          id: `${name}.processDoc.processEndDate`,
          label: "Дата окончания списания комиссии (processEndDate)",
          withTime: true,
        },
      },
    },
    paymentSchedule: {
      title: "Payment Schedule",
      required: true,
      includeField: {
        // scheduleName
        id: {
          required: true,
          dimension: "s",
          name: `${name}.id`,
          id: `${name}.id`,
          type: "text",
          label: "uuId периода действия (id)",
        },
        startDate: {
          required: true,
          dimension: "s",
          name: `${name}.startDate`,
          id: `${name}.startDate`,
          label: "Дата начала периода действия (startDate)",
          type: "date",
          withTime: true,
        },
        endDate: {
          required: true,
          dimension: "s",
          name: `${name}.endDate`,
          id: `${name}.endDate`,
          label: "Дата окончания периода действия (endDate)",
          type: "date",
          withTime: true,
        },
        amount: {
          required: true,
          dimension: "s",
          name: `${name}.amount`,
          id: `${name}.amount`,
          label: "Сумма начисления в валюте (amount)",
          type: "number",
        },
        additionalAmount: {
          required: true,
          dimension: "s",
          name: `${name}.additionalAmount`,
          id: `${name}.additionalAmount`,
          label: "Сумма доначисления в валюте (additionalAmount)",
          type: "number",
        },
      },
    },
    paymentSchedules: {
      title: "Payment Schedules",
      required: true,
      includeField: {
        // scheduleName
        id: {
          required: true,
          dimension: "s",
          name: `${name}.id`,
          id: `${name}.id`,
          type: "text",
          label: "uuId периода действия (id)",
        },
        processCode: {
          required: true,
          dimension: "s",
          name: `${name}.processCode`,
          id: `${name}.processCode`,
          label: "Код поведения при бух. учёте (processCode)",
          type: "select",
          placeholder: "Выберите код поведения при бух. учёте (processCode)...",
          options: Object.entries(PaymentSchedulesObjectProcessCode).map(
            ([key, val]) => ({
              value: key,
              label: val,
            }),
          ),
        },
      },
    },
  };
};
