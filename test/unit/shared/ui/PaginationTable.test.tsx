import { PaginationTable } from "@shared/ui/TableSort/components/PaginationTable";
import { describe, expect, it, vi } from "vitest";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";

describe("PaginationTable", () => {
  it("рендерит контейнер пагинации Admiral", () => {
    const { container } = renderWithAdmiralTheme(
      <PaginationTable
        handlePaginationChange={vi.fn()}
        handleResetSortCols={vi.fn()}
        totalItems={40}
        page={1}
        pageSize={8}
      />,
    );
    expect(
      container.querySelector(
        '[data-dropdown-container-id="pagination-with-dropdown"]',
      ),
    ).toBeTruthy();
  });
});
