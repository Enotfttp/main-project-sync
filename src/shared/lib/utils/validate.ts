import { TValue } from "@features/dynamic-filters";
import { DATE_RANGE_SEPARATOR, parseIsoDate, startOfToday } from "@shared/lib";

const THREE_MONTHS_ERROR = "Для вывода доступны данные за три месяца";
const CURRENT_DAY_ERROR = "Для вывода доступны данные не позднее текущего дня";
const PERIOD_ORDER_ERROR = "Окончание периода не может быть раньше его начала";
const REQUIRED_FIELD = "Данное поле обязательное";

export const required = <T>(value?: T) => {
  if (typeof value !== "number" && !value) {
    return REQUIRED_FIELD;
  }
  if (Array.isArray(value) && !value.length) {
    return REQUIRED_FIELD;
  }
  return undefined;
};

export const validateReceiptDate = (value: TValue | undefined) => {
  if (typeof value !== "string" || !value) return;

  const [fromIso, toIso] = value.split(DATE_RANGE_SEPARATOR);
  const from = parseIsoDate(fromIso);
  const to = parseIsoDate(toIso);
  if (!from || !to) return;

  if (to < from) return PERIOD_ORDER_ERROR;

  const today = startOfToday();
  const minDate = new Date(today.getFullYear(), today.getMonth() - 3, 1);

  if (to > today || from > today) return CURRENT_DAY_ERROR;
  if (from < minDate || to < minDate) return THREE_MONTHS_ERROR;
};

export const validateAmount = (value: TValue | undefined) => {
  if (!value || typeof value !== "string") return;
  const [first, second] = value.split(".");

  if (first && first.length > 18) {
    return "Заполните поле, согласно формату 18,2";
  }
  if (second && second.length > 2) {
    return "Заполните поле, согласно формату 18,2";
  }
};

export const validatePackageName = (value: TValue | undefined) => {
  if (!value || typeof value !== "string") return;
  if (value.length > 255) return "Допустим ввод не более 255 символов";

  const name = value.trim();
  if (!name || /^[А-Яа-яЁё0-9() "./\\_-]+$/.test(name)) return;

  if (/\p{L}/u.test(name.replace(/[А-Яа-яЁё]/g, ""))) {
    return "Для ввода доступны только буквы Кириллица в верхнем и нижнем регистре";
  }

  return 'Для ввода доступны только символы () "" . / \\ - _';
};

export const validateCountNum = (minCount: number, maxCount: number) => {
  return function (value: TValue | undefined) {
    if (value == null || value === "") return;

    const length = String(value).length;

    if (length < minCount) {
      return `Допустим ввод не менее ${minCount} символов`;
    }

    if (length > maxCount) {
      return `Допустим ввод не более ${maxCount} символов`;
    }
  };
};
