import { AppRouter } from "@app/AppRouter";
import { screen } from "@testing-library/react";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it, vi } from "vitest";

vi.mock("@app/providers/config/routes", () => ({
  routes: [{ path: "/", element: <div data-testid="route-root">ok</div> }],
}));

describe("AppRouter", () => {
  it("рендерит RouterProvider с маршрутом из конфига", async () => {
    renderWithAdmiralTheme(<AppRouter />);
    expect(await screen.findByTestId("route-root")).toHaveTextContent("ok");
  });
});
