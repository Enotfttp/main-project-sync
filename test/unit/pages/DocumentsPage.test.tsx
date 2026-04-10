import DocumentsPage from "@pages/DocumentsPage/DocumentsPage";
import { screen } from "@testing-library/react";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it, vi } from "vitest";

vi.mock("@pages/DocumentsPage/components", () => ({
  TableSection: () => <div data-testid="documents-table-stub">table-stub</div>,
}));

describe("DocumentsPage", () => {
  it("рендерит заголовок и секцию таблицы", () => {
    renderWithAdmiralTheme(<DocumentsPage />);

    expect(screen.getByText("Документы")).toBeInTheDocument();
    expect(screen.getByTestId("documents-table-stub")).toBeInTheDocument();
  });
});
