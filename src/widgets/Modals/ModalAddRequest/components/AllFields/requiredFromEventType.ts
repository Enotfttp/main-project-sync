import { EventType } from "@entities/artemisTipp/types";

export const REQUIRED_PACKAGE_ACTIVATION = [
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

export const REQUIRED_OPTION_ACTIVATION = [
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

export const REQUIRED_PACKAGE_PROLONGATION = [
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

export const REQUIRED_OPTION_PROLONGATION = [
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

export const REQUIRED_PACKAGE_CHANGE = [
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

export const REQUIRED_PACKAGE_MIGRATION = [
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

export const REQUIRED_OPTION_MIGRATION = [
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

export const REQUIRED_PRE_OPTION_ACTIVATION = [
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

export const REQUIRED_PRIORITY_CHANGE = [
  "message",
  "documentSourceGuid",
  "eventType",
  "accountNumber",
  "utility",
];

export const REQUIRED_SCHEDULE_UPDATE = [
  "message",
  "documentSourceGuid",
  "processingBranchCode",
  "eventType",
  "packageSubscriptionId",
  "accountNumber",
];

export const REQUIRED_DISABLE_PACKAGE = [
  "message",
  "documentSourceGuid",
  "eventType",
  "eventDate",
  "packageSubscriptionId",
  "accountNumber",
  "paymentSchedules",
];

export const REQUIRED_DISABLE_OPTION = [
  "message",
  "documentSourceGuid",
  "eventType",
  "eventDate",
  "optionSubscriptionId",
  "accountNumber",
  "paymentSchedules",
];

export const REQUIRED_CANCEL_FEE = [
  "message",
  "documentSourceGuid",
  "eventType",
  "eventDate",
  "accountNumber",
  "paymentSchedules",
];

export const requiredFromEventType: Record<keyof typeof EventType, string[]> = {
  PACKAGE_ACTIVATION: REQUIRED_PACKAGE_ACTIVATION,
  OPTION_ACTIVATION: REQUIRED_OPTION_ACTIVATION,
  PACKAGE_PROLONGATION: REQUIRED_PACKAGE_PROLONGATION,
  OPTION_PROLONGATION: REQUIRED_OPTION_PROLONGATION,
  PACKAGE_CHANGE: REQUIRED_PACKAGE_CHANGE,
  PACKAGE_MIGRATION: REQUIRED_PACKAGE_MIGRATION,
  OPTION_MIGRATION: REQUIRED_OPTION_MIGRATION,
  PRE_OPTION_ACTIVATION: REQUIRED_PRE_OPTION_ACTIVATION,
  PRIORITY_CHANGE: REQUIRED_PRIORITY_CHANGE,
  SCHEDULE_UPDATE: REQUIRED_SCHEDULE_UPDATE,
  DISABLE_PACKAGE: REQUIRED_DISABLE_PACKAGE,
  DISABLE_OPTION: REQUIRED_DISABLE_OPTION,
  CANCEL_FEE: REQUIRED_CANCEL_FEE,
};
