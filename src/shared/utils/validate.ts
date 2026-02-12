import { TValue } from "@features/Fields/RenderFields.types";

export const emailRegexp = new RegExp(
  /^[A-Z0-9._%+-]+@[A-Z0-9-]+.+.[A-Z]{2,4}$/i,
);

export const required = (value?: TValue, fieldName?: string) => {
  if (value === undefined || value === null) {
    return fieldName
      ? `Поле ${fieldName || ""} обязательно`
      : "Данное поле обязательное";
  }

  if (typeof value === "string" && value.trim() === "") {
    return fieldName
      ? `Поле ${fieldName || ""} обязательно`
      : "Данное поле обязательное";
  }

  if (typeof value === "number" && isNaN(value)) {
    return fieldName
      ? `Поле ${fieldName || ""} обязательно`
      : "Данное поле обязательное";
  }

  if (Array.isArray(value) && value.length === 0) {
    return fieldName
      ? `Поле ${fieldName || ""} обязательно`
      : "Данное поле обязательное";
  }

  return undefined;
};
