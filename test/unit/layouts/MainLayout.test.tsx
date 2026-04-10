import { MainLayout } from "@layouts/MainLayout/MainLayout";
import { screen } from "@testing-library/react";
import { RouterProvider, createMemoryRouter } from "react-router-dom";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it, vi } from "vitest";

vi.mock("@features/ModalRouting/ModalRouteHanlder", () => ({
  ModalRouteHandler: () => null,
}));

vi.mock("@shared/ui", async (importOriginal) => {
  const mod = await importOriginal<typeof import("@shared/ui")>();
  return {
    ...mod,
    HorizontalTabsTemplate: ({
      tabs,
    }: {
      tabs: { text: string; tabId: string }[];
    }) => (
      <nav data-testid="horizontal-tabs">
        {tabs.map((t) => (
          <span key={t.tabId}>{t.text}</span>
        ))}
      </nav>
    ),
  };
});

describe("MainLayout", () => {
  it("рендерит шапку, вкладки и Outlet", () => {
    const router = createMemoryRouter(
      [
        {
          path: "/",
          element: <MainLayout />,
          children: [
            {
              path: "artemisTipp",
              element: <div data-testid="child-page">Artemis</div>,
            },
          ],
        },
      ],
      { initialEntries: ["/artemisTipp"] },
    );

    renderWithAdmiralTheme(<RouterProvider router={router} />);

    expect(screen.getByText("Мок Сервис")).toBeInTheDocument();
    expect(screen.getByText("Артемис")).toBeInTheDocument();
    expect(screen.getByText("Документы")).toBeInTheDocument();
    expect(screen.getByTestId("child-page")).toHaveTextContent("Artemis");
  });
});
