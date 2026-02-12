import { EventType } from "@entities/artemisTipp/types";

export const PACKAGE_ACTIVATION = [
  "message",
  "documentSourceGuid",
  "documentDateTime",
  "processingBranchCode",
  "eventType",
  "packageSubscriptionId",
  "packageEventDate",
  "packageData",
  "accountNumber",
  "payer",
  "utility",
  "processDoc",
  "paymentSchedule",
];

export const OPTION_ACTIVATION = [
  "message",
  "documentSourceGuid",
  "documentDateTime",
  "eventType",
  "packageSubscriptionId",
  "optionSubscriptionId",
  "optionData",
  "optionEventDate",
  "accountNumber",
  "utility",
  "processDoc",
  "paymentSchedule",
];

export const PACKAGE_PROLONGATION = [
  "message",
  "documentSourceGuid",
  "documentDateTime",
  "eventType",
  "packageSubscriptionId",
  "packageData",
  "accountNumber",
  "utility",
  "processDoc",
  "paymentSchedule",
];

export const OPTION_PROLONGATION = [
  "message",
  "documentSourceGuid",
  "documentDateTime",
  "eventType",
  "packageSubscriptionId",
  "optionSubscriptionId",
  "optionData",
  "accountNumber",
  "utility",
  "processDoc",
  "paymentSchedule",
];

export const PACKAGE_CHANGE = [
  "message",
  "documentSourceGuid",
  "documentDateTime",
  "processingDepartmentCode",
  "eventType",
  "packageSubscriptionId",
  "newPackageData",
  "accountNumber",
  "utility",
  "vatDocumentType",
  "processDoc",
  "paymentSchedule",
];

export const PACKAGE_MIGRATION = [
  "message",
  "documentSourceGuid",
  "documentDateTime",
  "processingBranchCode",
  "eventType",
  "packageSubscriptionId",
  "packageEventDate",
  "packageData",
  "accountNumber",
  "payer",
  "utility",
  "processDoc",
  "paymentSchedule",
];

export const OPTION_MIGRATION = [
  "message",
  "documentSourceGuid",
  "documentDateTime",
  "eventType",
  "packageSubscriptionId",
  "optionSubscriptionId",
  "optionData",
  "optionEventDate",
  "accountNumber",
  "utility",
  "processDoc",
  "paymentSchedule",
];

export const PRE_OPTION_ACTIVATION = [
  "message",
  "documentSourceGuid",
  "documentDateTime",
  "eventType",
  "packageSubscriptionId",
  "optionSubscriptionId",
  "optionData",
  "optionEventDate",
  "accountNumber",
  "utility",
  "processDoc",
  "paymentSchedule",
];
export const PRIORITY_CHANGE = [
  "message",
  "documentSourceGuid",
  "eventType",
  "accountNumber",
  "utility",
];
export const SCHEDULE_UPDATE = [
  "message",
  "documentSourceGuid",
  "processingBranchCode",
  "eventType",
  "packageSubscriptionId",
  "accountNumber",
];

export const requiredFromEventType: keyof typeof EventType = {
  PACKAGE_ACTIVATION,
  OPTION_ACTIVATION,
  PACKAGE_PROLONGATION,
  OPTION_PROLONGATION,
  PACKAGE_CHANGE,
  PACKAGE_MIGRATION,
  OPTION_MIGRATION,
  PRE_OPTION_ACTIVATION,
  PRIORITY_CHANGE,
  SCHEDULE_UPDATE,
};
