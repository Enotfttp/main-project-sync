import {
  ComcMessageDto,
  MetaDataDto,
  ProcessDocProcessCode,
} from "@entities/artemis-ticket-response-messages";

export const EMPTY_COMC_MESSAGE: {
  metadata: MetaDataDto;
  comcMessages: ComcMessageDto;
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
    eventType: undefined,
    packageSubscriptionId: 0,
    packageEventDate: "",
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
    optionEventDate: "",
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
      processCode: ProcessDocProcessCode.TOCART,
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
  },
};
