import { IAccountInfo } from "@entities/correctional-scenario/model/types";
import { validateCountNum } from "@shared/lib";

const REQUIRED_NUMBER = "Для ввода доступны только цифры";

export type TSskUpdateForm = Pick<
  IAccountInfo,
  | "iterimAccountId"
  | "iterimAccountCode"
  | "accrueAccountId"
  | "accrueAccountCode"
>;

const validateFunc = validateCountNum(20, 20);
const validateId = validateCountNum(36, 36);

const accountId = (value?: string) => {
  if (!value) return;
  return validateId(value);
};

const validateAccountCode = (code?: string) => {
  if (!code) return;
  if (!/^\d+$/.test(code)) {
    return REQUIRED_NUMBER;
  }
  return validateFunc(code);
};

export const validateSskSearch = (values: { accountCode?: string }) => {
  return { accountCode: validateAccountCode(values?.accountCode) };
};

export const validateSskUpdate = (values: TSskUpdateForm) => ({
  iterimAccountId: accountId(values.iterimAccountId),
  iterimAccountCode: validateAccountCode(values.iterimAccountCode),
  accrueAccountId: accountId(values.accrueAccountId),
  accrueAccountCode: validateAccountCode(values.accrueAccountCode),
});
