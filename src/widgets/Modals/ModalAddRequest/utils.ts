import {
  EProcessCode,
  EventType,
  IComcMessages,
  IMessageMetadata,
} from "@entities/artemisTipp/types";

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
