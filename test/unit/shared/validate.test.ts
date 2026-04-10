import { emailRegexp, required } from "@shared/utils/validate";
import { describe, expect, it } from "vitest";

describe("required", () => {
  it("undefined / null", () => {
    expect(required(undefined)).toBe("Данное поле обязательное");
    expect(required(null)).toBe("Данное поле обязательное");
  });

  it("пустая строка", () => {
    expect(required("  ")).toBe("Данное поле обязательное");
  });

  it("NaN", () => {
    expect(required(Number.NaN)).toBe("Данное поле обязательное");
  });

  it("пустой массив", () => {
    expect(required([])).toBe("Данное поле обязательное");
  });

  it("валидное значение", () => {
    expect(required("ok")).toBeUndefined();
  });

  it("с именем поля", () => {
    expect(required(undefined, "Email")).toBe("Поле Email обязательно");
  });

  it("пустая строка с именем поля", () => {
    expect(required("   ", "Имя")).toBe("Поле Имя обязательно");
  });

  it("NaN с именем поля", () => {
    expect(required(Number.NaN, "Число")).toBe("Поле Число обязательно");
  });

  it("пустой массив с именем поля", () => {
    expect(required([], "Список")).toBe("Поле Список обязательно");
  });
});

describe("emailRegexp", () => {
  it("принимает типичный email", () => {
    expect(emailRegexp.test("user@example.com")).toBe(true);
  });

  it("отклоняет строку без @", () => {
    expect(emailRegexp.test("not-an-email")).toBe(false);
  });
});
