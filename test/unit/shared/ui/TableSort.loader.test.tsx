import { TableSort } from "@shared/ui/TableSort/TableSort";
import { QueryClientProvider } from "@tanstack/react-query";
import { screen } from "@testing-library/react";
import { createTestQueryClient } from "../../../createTestQueryClient";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";
import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-query", async (importOriginal) => {
  const mod = await importOriginal<typeof import("@tanstack/react-query")>();
  return {
    ...mod,
    useIsFetching: () => 1,
  };
});

describe("TableSort — загрузка", () => {
  it("показывает Loader при isFetching и пустых строках", () => {
    const qc = createTestQueryClient();
    const { container } = renderWithAdmiralTheme(
      <QueryClientProvider client={qc}>
        <TableSort
          queryKey="loading-table"
          rowList={[]}
          columnList={[{ name: "x", title: "X", width: "100%" }]}
        />
      </QueryClientProvider>,
    );
    expect(container.querySelector("svg")).toBeTruthy();
  });
});
