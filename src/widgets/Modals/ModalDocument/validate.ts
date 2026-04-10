import type { DocumentFullInfoDto } from "@entities/document";
import { required } from "@shared/utils/validate";

export type DocumentFormValues = Partial<DocumentFullInfoDto>;

export type DocumentFormErrors = Partial<
  Record<keyof DocumentFullInfoDto, string | undefined>
>;

export const ALL_FIELDS: (keyof DocumentFullInfoDto)[] = [
  "id",
  "status",
  "orderStatus",
  "docType",
  "eventType",
  "vkus",
  "payerInn",
  "payerKpp",
  "payerName",
  "payerMdmCode",
  "payerRecBankBic",
  "payerRecBankName",
  "payerRecBankCorrAccount",
  "payerAccountId",
  "payerAccountCode",
  "payerAccountBranchCode",
  "payerAccountDepartmentCode",
  "codeTs",
  "nameTs",
  "purpose",
  "vkusPattern",
  "amountFullCur",
  "amountCur",
  "currencyTariff",
  "vatDocumentVatRate",
  "vatDocumentAmountNdsCur",
  "processDocProcessCode",
  "paramsIterimAccountCode",
  "paramsIterimAccountId",
  "paramsPkgQueueCompleteDate",
  "paramsProductInstanceId",
  "bankInn",
  "bankKpp",
  "bankPayerName",
  "bankMdmCode",
  "bankBic",
  "bankName",
  "bankCorrAccount",
  "bankBranchCode",
  "documentDate",
  "documentLabel",
  "priority",
  "processEndDate",
  "processAccDate",
  "executionDateTime",
  "attemptsCount",
  "availableAt",
  "createdAt",
  "updatedAt",
];

export const NUMBER_FIELDS: (keyof DocumentFullInfoDto)[] = [
  "amountFullCur",
  "amountCur",
  "vatDocumentVatRate",
  "vatDocumentAmountNdsCur",
  "priority",
  "attemptsCount",
];

// TODO использовать, если понадобиться
export const validate = (
  values: DocumentFormValues | undefined,
): DocumentFormErrors | undefined => {
  if (values == null) {
    return undefined;
  }

  const errors: DocumentFormErrors = {};

  for (const key of ALL_FIELDS) {
    const value = values[key];

    const requiredError = required(value);
    if (requiredError) {
      errors[key] = requiredError;
      continue;
    }

    if (NUMBER_FIELDS.includes(key)) {
      const num = Number(value);
      if (Number.isNaN(num)) {
        errors[key] = "Введите число";
      }
    }
  }

  return Object.keys(errors).length > 0 ? errors : undefined;
};
