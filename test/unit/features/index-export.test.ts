import { Filter } from "../../../src/features/index";
import { describe, expect, it } from "vitest";

describe("@features/index", () => {
  it("реэкспортирует Filter", () => {
    expect(Filter).toBeTypeOf("function");
  });
});
