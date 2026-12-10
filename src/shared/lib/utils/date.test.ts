import {
  addCalendarMonths,
  calculateMaxDate,
  normalizedDate,
  parseIsoDate,
  splitDateValue,
  startOfToday,
  toDisplayDateValue,
  toIsoDateValue,
} from "./date";
import { jest } from "@jest/globals";

describe("splitDateValue", () => {
  it("возвращает массив с одним элементом для неразделённого ввода", () => {
    expect(splitDateValue("15.06.2026")).toEqual(["15.06.2026"]);
  });

  it("разделяет диапазон дат, если isRange = true", () => {
    expect(splitDateValue("15.06.2026 - 16.06.2026", true)).toEqual([
      "15.06.2026",
      "16.06.2026",
    ]);
  });

  it("возвращает всю строку как один элемент, если isRange = false", () => {
    expect(splitDateValue("15.06.2026 - 16.06.2026")).toEqual([
      "15.06.2026 - 16.06.2026",
    ]);
  });
});

describe("normalizedDate", () => {
  it("возвращает пустую строку для undefined или пустой строки", () => {
    expect(normalizedDate(undefined)).toBe("");
    expect(normalizedDate("")).toBe("");
  });

  it("преобразует дату в формат ru-RU без времени", () => {
    expect(normalizedDate("2026-06-15")).toBe("15.06.2026");
    expect(normalizedDate("2026-06-05")).toBe("05.06.2026");
  });

  it("преобразует дату в формат ru-RU с временем, если withTime = true", () => {
    expect(normalizedDate("2026-06-15T08:05:00.000Z", true)).toBe(
      "15.06.2026, 08:05",
    );
    expect(normalizedDate("2026-06-15", true)).toBe("15.06.2026, 00:00");
  });

  it("корректно обрабатывает переполнение даты (например, 31 февраля)", () => {
    expect(normalizedDate("2026-02-31")).toBe("03.03.2026");
  });
});

describe("toIsoDateValue", () => {
  it("преобразует дату из формата dd.mm.yyyy в yyyy-mm-dd", () => {
    expect(toIsoDateValue("15.06.2026")).toBe("2026-06-15");
    expect(toIsoDateValue("05.06.2026")).toBe("2026-06-05");
  });

  it("преобразует диапазон дат из формата dd.mm.yyyy - dd.mm.yyyy в yyyy-mm-dd - yyyy-mm-dd", () => {
    expect(toIsoDateValue("15.06.2026 - 16.06.2026", true)).toBe(
      "2026-06-15 - 2026-06-16",
    );
  });

  it("возвращает null для некорректных или неполных дат", () => {
    expect(toIsoDateValue("31.02.2026")).toBeNull();
    expect(toIsoDateValue("15.06.2026 - 31.02.2026", true)).toBeNull();
    expect(toIsoDateValue("15.06.____")).toBeNull();
  });

  it("обрабатывает одиночную дату с isRange=true, даже если разделителя нет", () => {
    expect(toIsoDateValue("15.06.2026", true)).toBe("2026-06-15");
  });
});

describe("toDisplayDateValue", () => {
  it("преобразует дату из формата yyyy-mm-dd в dd.mm.yyyy", () => {
    expect(toDisplayDateValue("2026-06-05")).toBe("05.06.2026");
  });

  it("преобразует диапазон дат из формата yyyy-mm-dd - yyyy-mm-dd в dd.mm.yyyy - dd.mm.yyyy", () => {
    expect(toDisplayDateValue("2026-06-15 - 2026-06-16", true)).toBe(
      "15.06.2026 - 16.06.2026",
    );
  });

  it("заменяет некорректную часть на маску __.__.____", () => {
    expect(toDisplayDateValue("2026-06-15 - nope", true)).toBe(
      "15.06.2026 - __.__.____",
    );
  });

  it("возвращает пустую строку для пустого ввода", () => {
    expect(toDisplayDateValue("")).toBe("");
  });
});

describe("parseIsoDate", () => {
  it("парсит корректную ISO-дату и обрезает пробелы", () => {
    const date1 = parseIsoDate("2026-06-15");
    const date2 = parseIsoDate(" 2026-06-15 ");
    expect(date1?.getFullYear()).toBe(2026);
    expect(date1?.getMonth()).toBe(5);
    expect(date1?.getDate()).toBe(15);
    expect(date2?.getFullYear()).toBe(2026);
    expect(date2?.getMonth()).toBe(5);
    expect(date2?.getDate()).toBe(15);
  });

  it("возвращает undefined для некорректных дат", () => {
    expect(parseIsoDate("2026-02-31")).toBeUndefined();
    expect(parseIsoDate("2026-13-01")).toBeUndefined();
    expect(parseIsoDate("2026-06-15T00:00:00.000Z")).toBeUndefined();
    expect(parseIsoDate("")).toBeUndefined();
    expect(parseIsoDate(null)).toBeUndefined();
    expect(parseIsoDate()).toBeUndefined();
  });
});

describe("startOfToday", () => {
  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 5, 15, 18, 30));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it("возвращает локальное время 00:00:00 текущего дня", () => {
    const result = startOfToday();
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(5);
    expect(result.getDate()).toBe(15);
    expect(result.getHours()).toBe(0);
    expect(result.getMinutes()).toBe(0);
    expect(result.getSeconds()).toBe(0);
  });
});

describe("addCalendarMonths", () => {
  it("добавляет один месяц к 31 января 2026 → 28 февраля 2026", () => {
    const date = new Date(2026, 0, 31);
    const result = addCalendarMonths(date, 1);
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(1);
    expect(result.getDate()).toBe(28);
  });

  it("добавляет один месяц к 31 января 2024 → 29 февраля 2024 (високосный год)", () => {
    const date = new Date(2024, 0, 31);
    const result = addCalendarMonths(date, 1);
    expect(result.getFullYear()).toBe(2024);
    expect(result.getMonth()).toBe(1);
    expect(result.getDate()).toBe(29);
  });

  it("добавляет один месяц к 31 марта 2026 → 30 апреля 2026", () => {
    const date = new Date(2026, 2, 31);
    const result = addCalendarMonths(date, 1);
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(3);
    expect(result.getDate()).toBe(30);
  });

  it("вычитает 3 месяца из 15 июня 2026 → 15 марта 2026", () => {
    const date = new Date(2026, 5, 15);
    const result = addCalendarMonths(date, -3);
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(2);
    expect(result.getDate()).toBe(15);
  });

  it("добавляет 0 месяцев → дата не меняется", () => {
    const date = new Date(2026, 0, 15);
    const result = addCalendarMonths(date, 0);
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(0);
    expect(result.getDate()).toBe(15);
  });
});

describe("calculateMaxDate", () => {
  it("добавляет 10 дней к 2026-06-15 → 2026-06-25", () => {
    const result = calculateMaxDate("2026-06-15", "10d");
    expect(result?.getFullYear()).toBe(2026);
    expect(result?.getMonth()).toBe(5);
    expect(result?.getDate()).toBe(25);
  });

  it("добавляет 2 дня с пробелами к 2026-06-15 → 2026-06-17", () => {
    const result = calculateMaxDate("2026-06-15", " 2D ");
    expect(result?.getFullYear()).toBe(2026);
    expect(result?.getMonth()).toBe(5);
    expect(result?.getDate()).toBe(17);
  });

  it("добавляет 1 месяц к 31 января 2026 → 28 февраля 2026", () => {
    const result = calculateMaxDate("2026-01-31", "1m");
    expect(result?.getFullYear()).toBe(2026);
    expect(result?.getMonth()).toBe(1);
    expect(result?.getDate()).toBe(28);
  });

  it("добавляет 1 год к 2026-06-15 → 2027-06-15", () => {
    const result = calculateMaxDate("2026-06-15", "1y");
    expect(result?.getFullYear()).toBe(2027);
    expect(result?.getMonth()).toBe(5);
    expect(result?.getDate()).toBe(15);
  });

  it("вычитает 3 месяца из 2026-06-15 → 2026-03-15", () => {
    const result = calculateMaxDate("2026-06-15", "-3m");
    expect(result?.getFullYear()).toBe(2026);
    expect(result?.getMonth()).toBe(2);
    expect(result?.getDate()).toBe(15);
  });

  it("возвращает undefined для некорректной единицы измерения или некорректной даты", () => {
    expect(calculateMaxDate("2026-06-15", "1w")).toBeUndefined();
    expect(calculateMaxDate("2026-02-31", "1d")).toBeUndefined();
    expect(calculateMaxDate("2026-06-15")).toBeUndefined();
  });
});
