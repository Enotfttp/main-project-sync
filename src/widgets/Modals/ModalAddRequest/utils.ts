import {
  ComcRequestContentDto,
  MessageMetadataDto,
  ProcessDocDtoProcessCode,
} from "@entities/artemis-tipp-incoming-messages";

export const EMPTY_COMC_MESSAGE: {
  metadata: MessageMetadataDto;
  comcMessages: ComcRequestContentDto;
} = {
  metadata: {
    uuid: "",
    timestamp: "",
    systemCode: "",
  },
  comcMessages: {
    message: {
      uuid: "",
      timestamp: "",
    },
    documentSourceGuid: "",
    documentDateTime: "",
    processingBranchCode: "",
    processingDepartmentCode: "",
    eventType: undefined as never,
    packageSubscriptionId: 0,
    packageEventDate: "",
    packageData: {
      trfId: "",
      name: "",
      trfNumber: "",
    },
    newPackageData: {
      trfId: "",
      name: "",
      trfNumber: "",
    },
    optionSubscriptionId: undefined,
    optionEventDate: "",
    optionData: {
      trfId: "",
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
      processCode: ProcessDocDtoProcessCode.TOCART,
      processStartDate: "",
      processEndDate: "",
    },
    paymentSchedule: [
      {
        id: "",
        startDate: "",
        endDate: "",
        amount: 0.0,
        additionalAmount: 0.0,
      },
    ],
    paymentSchedules: [
      {
        id: "",
        processCode: "CANCEL",
      },
    ],
  },
};
