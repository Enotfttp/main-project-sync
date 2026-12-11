// src/features/dynamic-filters/lib/hasFilledFilter.test.ts
import { hasFilledFilter, isFilledFilterValue } from "./hasFilledFilter";
import { TValue } from "../model/RenderFields.types";

describe("isFilledFilterValue", () => {
  it("должен возвращать false для undefined", () => {
    expect(isFilledFilterValue(undefined)).toBe(false);
  });

  it("должен возвращать false для null", () => {
    expect(isFilledFilterValue(null)).toBe(false);
  });

  it("должен возвращать false для пустой строки", () => {
    expect(isFilledFilterValue("")).toBe(false);
  });

  it("должен возвращать false для строки из пробелов", () => {
    expect(isFilledFilterValue("  ")).toBe(false);
  });

  it("должен возвращать true для непустой строки", () => {
    expect(isFilledFilterValue("a")).toBe(true);
  });

  it("должен возвращать true для числа 0", () => {
    expect(isFilledFilterValue(0)).toBe(true);
  });

  it("должен возвращать true для булева false", () => {
    expect(isFilledFilterValue(false)).toBe(true);
  });

  it("должен возвращать true для булева true", () => {
    expect(isFilledFilterValue(true)).toBe(true);
  });

  it("должен возвращать true для корректной даты", () => {
    expect(isFilledFilterValue(new Date("2026-06-15"))).toBe(true);
  });

  it("должен возвращать false для некорректной даты", () => {
    expect(isFilledFilterValue(new Date("нет"))).toBe(false);
  });

  it("должен возвращать false для пустого массива", () => {
    expect(isFilledFilterValue([])).toBe(false);
  });

  it("должен возвращать false для массива с пустой строкой", () => {
    expect(isFilledFilterValue([""])).toBe(false);
  });

  it("должен возвращать false для массива с null", () => {
    expect(isFilledFilterValue([null] as unknown as TValue)).toBe(false);
  });

  it("должен возвращать true для массива с непустой строкой", () => {
    expect(isFilledFilterValue(["a"])).toBe(true);
  });

  it("должен возвращать false для диапазона с обеими null", () => {
    expect(
      isFilledFilterValue({ min: null, max: null } as unknown as TValue),
    ).toBe(false);
  });

  it("должен возвращать true для диапазона с установленным min", () => {
    expect(
      isFilledFilterValue({ min: 0, max: null } as unknown as TValue),
    ).toBe(true);
  });
});

describe("hasFilledFilter", () => {
  it("должен возвращать false для undefined", () => {
    expect(hasFilledFilter(undefined)).toBe(false);
  });

  it("должен возвращать false для пустого объекта", () => {
    expect(hasFilledFilter({})).toBe(false);
  });

  it("должен возвращать true для объекта с одним заполненным полем", () => {
    expect(hasFilledFilter({ name: "  ", sum: 0 })).toBe(true);
  });

  it("должен возвращать false для объекта с только незаполненными полями", () => {
    expect(hasFilledFilter({ name: "", sum: null })).toBe(false);
  });
});
