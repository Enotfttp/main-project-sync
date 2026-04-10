import {
  addIdTableRowData,
  additionalHover,
  normalizedDate,
  toLocalISOString,
  uid,
} from "@shared/utils/utils";
import { describe, expect, it } from "vitest";

describe("uid", () => {
  it("возвращает непустую строку", () => {
    expect(uid().length).toBeGreaterThan(0);
  });

  it("разные значения при повторных вызовах", () => {
    expect(uid()).not.toBe(uid());
  });
});

describe("additionalHover", () => {
  it("пустой вход", () => {
    expect(additionalHover(undefined)).toEqual([]);
    expect(additionalHover([])).toEqual([]);
  });

  it("hover: true по умолчанию", () => {
    const rows = [{ id: "1" }];
    expect(additionalHover(rows as never)).toEqual([{ id: "1", hover: true }]);
  });

  it("сохраняет hover если boolean", () => {
    const rows = [{ id: "1", hover: false }];
    expect(additionalHover(rows as never)).toEqual([{ id: "1", hover: false }]);
  });
});

describe("addIdTableRowData", () => {
  it("пустой массив", () => {
    expect(addIdTableRowData("name", undefined)).toEqual([]);
  });

  it("добавляет id из поля", () => {
    expect(addIdTableRowData("name", [{ name: "x" }])).toEqual([
      { name: "x", id: "x" },
    ]);
  });
});

describe("normalizedDate", () => {
  it("дата без времени", () => {
    const s = normalizedDate("2024-06-01T12:00:00.000Z");
    expect(s).toMatch(/\d/);
  });

  it("с временем", () => {
    const s = normalizedDate("2024-06-01T12:30:00.000Z", true);
    expect(s).toMatch(/\d{2}:\d{2}/);
  });
});

describe("toLocalISOString", () => {
  it("формат ISO с оффсетом", () => {
    const s = toLocalISOString(new Date(2024, 3, 10, 15, 0, 0, 0));
    expect(s).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}[+-]\d{2}:\d{2}$/,
    );
  });
});
