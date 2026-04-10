import { columnList } from "@pages/DocumentsPage/components/TableSection/column";
import { describe, expect, it } from "vitest";

describe("DocumentsPage TableSection columnList", () => {
  it("содержит ожидаемые колонки", () => {
    expect(columnList.length).toBeGreaterThan(0);
    const names = columnList.map((c) => c.name);
    expect(names).toContain("id");
    expect(names).toContain("status");
  });
});
