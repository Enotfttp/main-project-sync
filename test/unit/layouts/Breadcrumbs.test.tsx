import { Breadcrumbs } from "@layouts/Breadcrumbs/Breadcrumbs";
import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("Breadcrumbs", () => {
  it("рендерит крошки при непустом списке", () => {
    renderWithAdmiralTheme(
      <MemoryRouter initialEntries={["/documents"]}>
        <Breadcrumbs />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("breadcrumbs")).toBeInTheDocument();
  });

  it("не рендерит разметку при корне /", () => {
    const { container } = renderWithAdmiralTheme(
      <MemoryRouter initialEntries={["/"]}>
        <Breadcrumbs />
      </MemoryRouter>,
    );

    expect(container.querySelector('[data-testid="breadcrumbs"]')).toBeNull();
  });
});
