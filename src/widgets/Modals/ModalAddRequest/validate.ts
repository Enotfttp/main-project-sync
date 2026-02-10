import {
  IArtemisTipp,
  IComcMessages,
  IMessageMetadata,
} from "@entities/artemisTipp/types";
import { required } from "@shared/utils/validate";

export const validate = (values: Partial<IArtemisTipp>) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const errors: any = {};

  // 1. Валидация metadata (все поля обязательные)
  if (values.metadata) {
    const metadataErrors: Partial<
      Record<keyof IMessageMetadata, string | undefined>
    > = {};

    metadataErrors.uuid = required(values.metadata.uuid, "UUID");
    metadataErrors.timestamp = required(
      values.metadata.timestamp,
      "Дата и время создания",
    );
    metadataErrors.systemCode = required(
      values.metadata.systemCode,
      "Код подсистемы",
    );

    if (Object.keys(metadataErrors).some((key) => metadataErrors[key])) {
      errors.metadata = metadataErrors;
    }
  } else {
    errors.metadata = "Метаданные обязательны";
  }

  // 2. Валидация comcMessages
  if (values.comcMessages && Array.isArray(values.comcMessages)) {
    if (values.comcMessages.length === 0) {
      errors.comcMessages = "Должен быть хотя бы один COMC message";
    } else {
      const comcMessagesErrors: Partial<
        Record<keyof IComcMessages, string | undefined>
      >[] = [];

      values.comcMessages.forEach((message, index) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const messageErrors: any = {};

        // Обязательные поля сообщения
        messageErrors.documentSourceGuid = required(
          message.documentSourceGuid,
          "UUID графика оплат",
        );
        messageErrors.documentDateTime = required(
          message.documentDateTime,
          "Дата и время создания графика оплат",
        );
        messageErrors.processingBranchCode = required(
          message.processingBranchCode,
          "Код филиала обработки",
        );
        messageErrors.eventType = required(message.eventType, "Тип события");
        messageErrors.packageSubscriptionId = required(
          message.packageSubscriptionId,
          "ID подписки на ПУ",
        );
        messageErrors.packageEventDate = required(
          message.packageEventDate,
          "Дата подключения ПУ",
        );
        messageErrors.accountNumber = required(
          message.accountNumber,
          "Номер счета услуги",
        );

        // Валидация message
        if (message.message) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const messageInnerErrors: any = {};
          messageInnerErrors.uuid = required(
            message.message.uuid,
            "UUID сообщения",
          );
          messageInnerErrors.timestamp = required(
            message.message.timestamp,
            "Дата сообщения",
          );

          if (
            Object.keys(messageInnerErrors).some(
              (key) => messageInnerErrors[key],
            )
          ) {
            messageErrors.message = messageInnerErrors;
          }
        } else {
          messageErrors.message = "Объект message обязателен";
        }

        // Валидация packageData
        if (message.packageData) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const packageDataErrors: any = {};
          packageDataErrors.trfid = required(
            message.packageData.trfid,
            "ID пакета услуг",
          );
          packageDataErrors.name = required(
            message.packageData.name,
            "Наименование ПУ",
          );
          packageDataErrors.trfNumber = required(
            message.packageData.trfNumber,
            "Номер ПУ",
          );

          if (
            Object.keys(packageDataErrors).some((key) => packageDataErrors[key])
          ) {
            messageErrors.packageData = packageDataErrors;
          }
        } else {
          messageErrors.packageData = "Данные пакета обязательны";
        }

        // Валидация newPackageData если есть
        if (message.newPackageData) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const newPackageDataErrors: any = {};
          newPackageDataErrors.trfid = required(
            message.newPackageData.trfid,
            "ID нового пакета",
          );
          newPackageDataErrors.name = required(
            message.newPackageData.name,
            "Наименование нового ПУ",
          );
          newPackageDataErrors.trfNumber = required(
            message.newPackageData.trfNumber,
            "Номер нового ПУ",
          );

          if (
            Object.keys(newPackageDataErrors).some(
              (key) => newPackageDataErrors[key],
            )
          ) {
            messageErrors.newPackageData = newPackageDataErrors;
          }
        }

        // Валидация optionData если есть
        if (message.optionData) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const optionDataErrors: any = {};
          optionDataErrors.trfid = required(
            message.optionData.trfid,
            "ID опции",
          );
          optionDataErrors.name = required(
            message.optionData.name,
            "Наименование ДО",
          );
          optionDataErrors.trfNumber = required(
            message.optionData.trfNumber,
            "Номер ДО",
          );

          if (
            Object.keys(optionDataErrors).some((key) => optionDataErrors[key])
          ) {
            messageErrors.optionData = optionDataErrors;
          }
        }

        // Валидация payer (все поля обязательные)
        if (message.payer) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const payerErrors: any = {};
          payerErrors.accountCode = required(
            message.payer.accountCode,
            "Номер счета ССК",
          );
          payerErrors.accountId = required(
            message.payer.accountId,
            "Код филиала счета",
          );
          payerErrors.accountBranchCode = required(
            message.payer.accountBranchCode,
            "Подразделение счета",
          );
          payerErrors.accountDepartmentCode = required(
            message.payer.accountDepartmentCode,
            "Подразделение счета",
          );
          payerErrors.inn = required(message.payer.inn, "ИНН плательщика");
          payerErrors.name = required(
            message.payer.name,
            "Наименование клиента",
          );
          payerErrors.mdmCode = required(
            message.payer.mdmCode,
            "MDM код плательщика",
          );
          payerErrors.contractId = required(
            message.payer.contractId,
            "ID договора",
          );

          // Валидация recBank
          if (message.payer.recBank) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const bankErrors: any = {};
            bankErrors.BIC = required(message.payer.recBank.BIC, "БИК банка");
            bankErrors.corrAccount = required(
              message.payer.recBank.corrAccount,
              "Корреспондентский счет",
            );
            bankErrors.name = required(
              message.payer.recBank.name,
              "Наименование банка",
            );

            if (Object.keys(bankErrors).some((key) => bankErrors[key])) {
              payerErrors.recBank = bankErrors;
            }
          } else {
            payerErrors.recBank = "Реквизиты банка обязательны";
          }

          if (Object.keys(payerErrors).some((key) => payerErrors[key])) {
            messageErrors.payer = payerErrors;
          }
        } else {
          messageErrors.payer = "Данные плательщика обязательны";
        }

        // Валидация utility
        if (message.utility) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const utilityErrors: any = {};
          utilityErrors.currencyTariff = required(
            message.utility.currencyTariff,
            "Валюта тарифа",
          );
          utilityErrors.amountFullCur = required(
            message.utility.amountFullCur,
            "Сумма комиссии",
          );
          utilityErrors.priority = required(
            message.utility.priority,
            "Приоритет оплаты",
          );

          if (Object.keys(utilityErrors).some((key) => utilityErrors[key])) {
            messageErrors.utility = utilityErrors;
          }
        } else {
          messageErrors.utility = "Данные утилиты обязательны";
        }

        // Валидация vatDocumentType если есть
        if (message.vatDocumentType) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const vatErrors: any = {};
          vatErrors.amountFullNds = required(
            message.vatDocumentType.amountFullNds,
            "Сумма НДС",
          );
          vatErrors.vatRate = required(
            message.vatDocumentType.vatRate,
            "Ставка НДС",
          );
          vatErrors.amountNdsCur = required(
            message.vatDocumentType.amountNdsCur,
            "Сумма НДС в валюте",
          );

          if (Object.keys(vatErrors).some((key) => vatErrors[key])) {
            messageErrors.vatDocumentType = vatErrors;
          }
        }

        // Валидация processDoc
        if (message.processDoc) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const processDocErrors: any = {};
          processDocErrors.processCode = required(
            message.processDoc.processCode,
            "Код процесса",
          );
          processDocErrors.processStartDate = required(
            message.processDoc.processStartDate,
            "Дата начала списания",
          );
          processDocErrors.processEndDate = required(
            message.processDoc.processEndDate,
            "Дата окончания списания",
          );

          if (
            Object.keys(processDocErrors).some((key) => processDocErrors[key])
          ) {
            messageErrors.processDoc = processDocErrors;
          }
        } else {
          messageErrors.processDoc = "Данные процесса обязательны";
        }

        // Валидация paymentSchedule
        if (message.paymentSchedule && Array.isArray(message.paymentSchedule)) {
          if (message.paymentSchedule.length === 0) {
            messageErrors.paymentSchedule =
              "Должен быть хотя бы один платежный график";
          } else {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const paymentScheduleErrors: any[] = [];

            message.paymentSchedule.forEach((schedule, scheduleIndex) => {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const scheduleErrors: any = {};
              scheduleErrors.id = required(schedule.id, "ID периода");
              scheduleErrors.startDate = required(
                schedule.startDate,
                "Дата начала периода",
              );
              scheduleErrors.endDate = required(
                schedule.endDate,
                "Дата окончания периода",
              );
              scheduleErrors.amount = required(
                schedule.amount,
                "Сумма начисления",
              );
              scheduleErrors.additionalAmount = required(
                schedule.additionalAmount,
                "Сумма доначисления",
              );

              if (
                Object.keys(scheduleErrors).some((key) => scheduleErrors[key])
              ) {
                paymentScheduleErrors[scheduleIndex] = scheduleErrors;
              }
            });

            if (paymentScheduleErrors.length > 0) {
              messageErrors.paymentSchedule = paymentScheduleErrors;
            }
          }
        } else {
          messageErrors.paymentSchedule = "Платежный график обязателен";
        }

        // Удаляем undefined/пустые ошибки
        const cleanErrors = Object.keys(messageErrors).reduce((acc, key) => {
          const error = messageErrors[key];
          if (
            error &&
            (typeof error === "string" ||
              (typeof error === "object" && Object.keys(error).length > 0))
          ) {
            acc[key] = error;
          }
          return acc;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        }, {} as any);

        if (Object.keys(cleanErrors).length > 0) {
          comcMessagesErrors[index] = cleanErrors;
        }
      });

      if (comcMessagesErrors.length > 0) {
        errors.comcMessages = comcMessagesErrors;
      }
    }
  } else {
    errors.comcMessages = "COMC messages обязательны";
  }

  return errors;
};
