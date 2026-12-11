// src/features/dynamic-filters/lib/hasFilledFilter.test.ts
import { hasFilledFilter, isFilledFilterValue } from "./hasFilledFilter";
import { TValue } from "../model/RenderFields.types";

// Тестирует функцию isFilledFilterValue на определение "заполненного" значения фильтра
describe("isFilledFilterValue", () => {
  // Проверяет, что undefined считается незаполненным
  it("должен возвращать false для undefined", () => {
    expect(isFilledFilterValue(undefined)).toBe(false);
  });

  // Проверяет, что null считается незаполненным
  it("должен возвращать false для null", () => {
    expect(isFilledFilterValue(null)).toBe(false);
  });

  // Проверяет, что пустая строка считается незаполненной
  it("должен возвращать false для пустой строки", () => {
    expect(isFilledFilterValue("")).toBe(false);
  });

  // Проверяет, что строка из пробелов считается незаполненной
  it("должен возвращать false для строки из пробелов", () => {
    expect(isFilledFilterValue("  ")).toBe(false);
  });

  // Проверяет, что непустая строка считается заполненной
  it("должен возвращать true для непустой строки", () => {
    expect(isFilledFilterValue("a")).toBe(true);
  });

  // Проверяет, что число 0 считается заполненным (не как пустое)
  it("должен возвращать true для числа 0", () => {
    expect(isFilledFilterValue(0)).toBe(true);
  });

  // Проверяет, что булево false считается заполненным (не как отсутствие значения)
  it("должен возвращать true для булева false", () => {
    expect(isFilledFilterValue(false)).toBe(true);
  });

  // Проверяет, что булево true считается заполненным
  it("должен возвращать true для булева true", () => {
    expect(isFilledFilterValue(true)).toBe(true);
  });

  // Проверяет, что корректная дата считается заполненной
  it("должен возвращать true для корректной даты", () => {
    expect(isFilledFilterValue(new Date("2026-06-15"))).toBe(true);
  });

  // Проверяет, что некорректная дата (invalid Date) считается незаполненной
  it("должен возвращать false для некорректной даты", () => {
    expect(isFilledFilterValue(new Date("нет"))).toBe(false);
  });

  // Проверяет, что пустой массив считается незаполненным
  it("должен возвращать false для пустого массива", () => {
    expect(isFilledFilterValue([])).toBe(false);
  });

  // Проверяет, что массив с одной пустой строкой считается незаполненным
  it("должен возвращать false для массива с пустой строкой", () => {
    expect(isFilledFilterValue([""])).toBe(false);
  });

  // Проверяет, что массив с null считается незаполненным
  it("должен возвращать false для массива с null", () => {
    expect(isFilledFilterValue([null] as unknown as TValue)).toBe(false);
  });

  // Проверяет, что массив с непустым значением считается заполненным
  it("должен возвращать true для массива с непустой строкой", () => {
    expect(isFilledFilterValue(["a"])).toBe(true);
  });

  // Проверяет, что диапазон с обеими полями null считается незаполненным
  it("должен возвращать false для диапазона с обеими null", () => {
    expect(
      isFilledFilterValue({ min: null, max: null } as unknown as TValue),
    ).toBe(false);
  });

  // Проверяет, что диапазон с хотя бы одним установленным полем (min или max) считается заполненным
  it("должен возвращать true для диапазона с установленным min", () => {
    expect(
      isFilledFilterValue({ min: 0, max: null } as unknown as TValue),
    ).toBe(true);
  });
});

// Тестирует функцию hasFilledFilter на проверку наличия хотя бы одного заполненного поля в объекте фильтров
describe("hasFilledFilter", () => {
  // Проверяет, что undefined считается отсутствием фильтров
  it("должен возвращать false для undefined", () => {
    expect(hasFilledFilter(undefined)).toBe(false);
  });

  // Проверяет, что пустой объект считается без заполненных полей
  it("должен возвращать false для пустого объекта", () => {
    expect(hasFilledFilter({})).toBe(false);
  });

  // Проверяет, что объект с хотя бы одним заполненным полем (даже если другое пустое) возвращает true
  it("должен возвращать true для объекта с одним заполненным полем", () => {
    expect(hasFilledFilter({ name: "  ", sum: 0 })).toBe(true);
  });

  // Проверяет, что объект с только незаполненными полями (пустые строки, null) возвращает false
  it("должен возвращать false для объекта с только незаполненными полями", () => {
    expect(hasFilledFilter({ name: "", sum: null })).toBe(false);
  });
});
