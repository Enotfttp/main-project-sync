import { routesPath } from "@app/providers/config/routesPath";
import { describe, expect, it } from "vitest";

describe("routesPath", () => {
  it("корневые пути", () => {
    expect(routesPath.root).toBe("/");
    expect(routesPath.artemis.root).toBe("/artemisTipp");
    expect(routesPath.documents.root).toBe("/documents");
  });

  it("лейблы заданы", () => {
    expect(routesPath.artemis.label.length).toBeGreaterThan(0);
    expect(routesPath.documents.label.length).toBeGreaterThan(0);
  });
});
