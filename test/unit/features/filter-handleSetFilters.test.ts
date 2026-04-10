import { handleSetFilters } from "@features/Filter/useFilter";
import { describe, expect, it } from "vitest";

describe("handleSetFilters", () => {
  it("мержит новые ключи в предыдущее состояние", () => {
    expect(handleSetFilters({ b: 2 }, { a: 1 })).toEqual({ a: 1, b: 2 });
  });

  it("без prevState — только newFilters", () => {
    expect(handleSetFilters({ x: "a" }, undefined)).toEqual({ x: "a" });
  });

  it("перезаписывает существующий ключ", () => {
    expect(handleSetFilters({ a: "new" }, { a: "old", b: 1 })).toEqual({
      a: "new",
      b: 1,
    });
  });
});
