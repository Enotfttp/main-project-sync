import { TableSort } from "@shared/ui/TableSort/TableSort";
import { QueryClientProvider } from "@tanstack/react-query";
import { screen, waitFor } from "@testing-library/react";
import { createTestQueryClient } from "../../../createTestQueryClient";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("TableSort", () => {
  it("рендерит таблицу с колонкой и строкой", async () => {
    const qc = createTestQueryClient();

    const { container } = renderWithAdmiralTheme(
      <QueryClientProvider client={qc}>
        <TableSort
          queryKey="unit-test-table"
          rowList={[{ id: "r1", name: "cell" }]}
          columnList={[{ name: "name", title: "Имя", width: "100%" }]}
        />
      </QueryClientProvider>,
    );

    expect(screen.getAllByText("Имя").length).toBeGreaterThan(0);
    await waitFor(() => {
      expect((container.textContent ?? "").length).toBeGreaterThan(0);
    });
  });

  it("с пагинацией рендерит PaginationTable", () => {
    const qc = createTestQueryClient();
    const { container } = renderWithAdmiralTheme(
      <QueryClientProvider client={qc}>
        <TableSort
          queryKey="unit-test-table-pag"
          isPagination={true}
          pagination={{
            page: 1,
            pageSizes: [8, 20],
            totalItems: 40,
            pageSize: 8,
          }}
          rowList={[{ id: "r1", name: "cell" }]}
          columnList={[{ name: "name", title: "Имя", width: "100%" }]}
        />
      </QueryClientProvider>,
    );

    expect(
      container.querySelector(
        '[data-dropdown-container-id="pagination-with-dropdown"]',
      ),
    ).toBeTruthy();
  });
});
