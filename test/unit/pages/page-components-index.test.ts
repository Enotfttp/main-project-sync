import { TableSection as ArtemisTableSection } from "@pages/ArtemisPage/components";
import { TableSection as DocumentsTableSection } from "@pages/DocumentsPage/components";
import { describe, expect, it } from "vitest";

describe("page components index", () => {
  it("ArtemisPage экспортирует TableSection", () => {
    expect(ArtemisTableSection).toBeTypeOf("function");
  });

  it("DocumentsPage экспортирует TableSection", () => {
    expect(DocumentsTableSection).toBeTypeOf("function");
  });
});
