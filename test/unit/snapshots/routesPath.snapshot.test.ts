import { routesPath } from "@app/providers/config/routesPath";
import { describe, expect, it } from "vitest";

describe("routesPath (snapshot)", () => {
  it("структура маршрутов стабильна", () => {
    expect(routesPath).toMatchSnapshot();
  });
});
