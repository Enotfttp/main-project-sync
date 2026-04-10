import {
  flattenValidationErrors,
  validateJsonIncomingMessage,
} from "@widgets/Modals/ModalFileUploader/utils/validateJsonIncomingMessage";
import { describe, expect, it } from "vitest";

describe("flattenValidationErrors", () => {
  it("строковые ошибки", () => {
    expect(flattenValidationErrors({ a: "err" })).toEqual(["a: err"]);
  });

  it("вложенный объект", () => {
    const lines = flattenValidationErrors({ outer: { inner: "x" } });
    expect(lines.some((l) => l.includes("outer.inner"))).toBe(true);
  });

  it("массив строк", () => {
    expect(flattenValidationErrors({ a: ["e1", "e2"] })).toEqual([
      "a[0]: e1",
      "a[1]: e2",
    ]);
  });
});

describe("validateJsonIncomingMessage", () => {
  it("невалидный JSON", () => {
    const r = validateJsonIncomingMessage("{");
    expect(r.success).toBe(false);
  });

  it("не объект", () => {
    expect(validateJsonIncomingMessage("null").success).toBe(false);
  });

  it("пустой объект даёт ошибки валидации", () => {
    const r = validateJsonIncomingMessage("{}");
    expect(r.success).toBe(false);
  });
});
