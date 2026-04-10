import {
  columnList,
  statusConfig,
} from "@pages/ArtemisPage/components/TableSection/column";
import { describe, expect, it } from "vitest";

describe("ArtemisPage TableSection column", () => {
  it("statusConfig задаёт kind и текст", () => {
    expect(statusConfig.DELIVERED.kind).toBe("warning");
    expect(statusConfig.ERROR.text).toBe("Ошибка");
  });

  it("columnList содержит колонки id и status", () => {
    const names = columnList.map((c) => c.name);
    expect(names).toContain("id");
    expect(names).toContain("status");
  });
});
