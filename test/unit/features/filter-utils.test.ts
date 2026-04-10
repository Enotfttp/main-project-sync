import type { RenderField } from "@features/Fields/RenderFields.types";
import {
  calculateMaxDate,
  filterData,
  parseDateString,
  validate as validateFilter,
} from "@features/Filter/utils";
import { describe, expect, it } from "vitest";

describe("filterData", () => {
  const rows = [
    { name: "Alpha", count: 5 },
    { name: "Beta", count: 15 },
  ];

  it("фильтр по подстроке (без учёта регистра)", () => {
    expect(filterData(rows, { name: "alp" })).toEqual([rows[0]]);
  });

  it("пустой фильтр-ключ пропускает", () => {
    expect(filterData(rows, { name: null })).toEqual(rows);
  });

  it("диапазон чисел", () => {
    expect(filterData(rows, { count: { min: 10, max: 20 } })).toEqual([
      rows[1],
    ]);
  });

  it("мультиселект", () => {
    expect(filterData(rows, { name: ["Alpha"] })).toEqual([rows[0]]);
  });

  it("boolean", () => {
    const b = [{ flag: true }, { flag: false }];
    expect(filterData(b, { flag: true })).toEqual([b[0]]);
  });

  it("точное совпадение числа", () => {
    expect(filterData([{ n: 5 }, { n: 10 }], { n: 5 })).toEqual([{ n: 5 }]);
  });

  it("несколько фильтров одновременно", () => {
    const rows = [
      { a: "hello", b: 1 },
      { a: "world", b: 2 },
    ];
    expect(filterData(rows, { a: "hel", b: 1 })).toEqual([rows[0]]);
  });
});

describe("parseDateString", () => {
  it("DD.MM.YYYY", () => {
    const d = parseDateString("15.03.2024");
    expect(d?.getFullYear()).toBe(2024);
    expect(d?.getMonth()).toBe(2);
    expect(d?.getDate()).toBe(15);
  });

  it("невалидная строка", () => {
    expect(parseDateString("")).toBeNull();
  });
});

describe("calculateMaxDate", () => {
  it("без сдвига", () => {
    const d = calculateMaxDate("01.01.2024");
    expect(d?.getFullYear()).toBe(2024);
  });

  it("+1 год", () => {
    const d = calculateMaxDate("01.01.2024", "1y");
    expect(d?.getFullYear()).toBe(2025);
  });

  it("+1 месяц", () => {
    const d = calculateMaxDate("15.06.2024", "1m");
    expect(d?.getMonth()).toBe(6);
  });

  it("+10 дней", () => {
    const d = calculateMaxDate("01.01.2024", "10d");
    expect(d?.getDate()).toBe(11);
  });
});

describe("validate (Filter)", () => {
  it("обязательное поле", () => {
    const fields: RenderField[] = [{ id: "q", required: true } as RenderField];
    const errors = validateFilter({}, fields);
    expect(errors.q).toBeDefined();
  });
});
