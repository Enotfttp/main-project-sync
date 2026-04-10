import type { DocumentFullInfoDto } from "@entities/document";
import {
  ALL_FIELDS,
  NUMBER_FIELDS,
  validate,
} from "@widgets/Modals/ModalDocument/validate";
import { describe, expect, it } from "vitest";

describe("ModalDocument validate", () => {
  it("undefined / null", () => {
    expect(validate(undefined)).toBeUndefined();
    expect(validate(null as never)).toBeUndefined();
  });

  it("пустой объект даёт ошибки обязательных полей", () => {
    const errors = validate({});
    expect(errors).toBeDefined();
    expect(errors?.id).toBeDefined();
  });

  it("amountFullCur: не число", () => {
    const values: Partial<DocumentFullInfoDto> = {};
    for (const key of ALL_FIELDS) {
      if (key === "amountFullCur") {
        values.amountFullCur = "not-a-number" as never;
        continue;
      }
      values[key] = (NUMBER_FIELDS.includes(key) ? 1 : "x") as never;
    }
    const errors = validate(values);
    expect(errors?.amountFullCur).toBe("Введите число");
  });
});
