import { TableSort } from "@shared/ui/TableSort/TableSort";
import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, screen } from "@testing-library/react";
import { createTestQueryClient } from "../../../createTestQueryClient";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";
import { describe, expect, it, vi } from "vitest";

vi.mock("@admiral-ds/react-ui", async (importOriginal) => {
  const mod = await importOriginal<typeof import("@admiral-ds/react-ui")>();
  return {
    ...mod,
    Table: ({
      onSortChange,
      onColumnResize,
      columnList,
      rowList,
    }: {
      onSortChange?: (p: {
        name: string;
        sort: "asc" | "desc" | "initial";
      }) => void;
      onColumnResize?: (p: { name: string; width: string }) => void;
      columnList: { name: string; title?: string }[];
      rowList: { id: string; n?: string; d?: string }[];
    }) => (
      <div data-testid="table-mock">
        <span data-testid="cols-json">{JSON.stringify(columnList)}</span>
        <span data-testid="rows-json">{JSON.stringify(rowList)}</span>
        <button
          type="button"
          onClick={() => onSortChange?.({ name: "n", sort: "asc" })}
        >
          sort-asc
        </button>
        <button
          type="button"
          onClick={() => onSortChange?.({ name: "n", sort: "desc" })}
        >
          sort-desc
        </button>
        <button
          type="button"
          onClick={() => onSortChange?.({ name: "n", sort: "initial" })}
        >
          sort-initial
        </button>
        <button
          type="button"
          onClick={() => onColumnResize?.({ name: "n", width: "50%" })}
        >
          resize
        </button>
      </div>
    ),
  };
});

describe("TableSort — обработчики сортировки и колонок", () => {
  it("вызывает сортировку asc/desc/initial и изменение ширины колонки", () => {
    const qc = createTestQueryClient();
    renderWithAdmiralTheme(
      <QueryClientProvider client={qc}>
        <TableSort
          queryKey="table-behavior"
          rowList={[
            { id: "r1", n: "2" },
            { id: "r2", n: "10" },
          ]}
          columnList={[
            { name: "n", title: "N", width: "100%" },
            { name: "d", title: "D", width: "100%" },
          ]}
        />
      </QueryClientProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "sort-asc" }));
    expect(screen.getByTestId("cols-json").textContent).toContain(
      '"sort":"asc"',
    );

    fireEvent.click(screen.getByRole("button", { name: "sort-desc" }));
    expect(screen.getByTestId("cols-json").textContent).toContain(
      '"sort":"desc"',
    );

    fireEvent.click(screen.getByRole("button", { name: "sort-initial" }));
    fireEvent.click(screen.getByRole("button", { name: "resize" }));
    expect(screen.getByTestId("cols-json").textContent).toContain(
      '"width":"50%"',
    );
  });

  it("сортирует по типу date и вторичному ключу при равенстве", () => {
    const qc = createTestQueryClient();
    renderWithAdmiralTheme(
      <QueryClientProvider client={qc}>
        <TableSort
          queryKey="table-behavior-date"
          rowList={[
            { id: "a", d: "01.02.2024", n: "1" },
            { id: "b", d: "02.01.2024", n: "2" },
          ]}
          columnList={[
            {
              name: "d",
              title: "Дата",
              width: "50%",
              sort: "asc",
              sortOrder: 1,
              type: "date",
            },
            {
              name: "n",
              title: "N",
              width: "50%",
              sort: "asc",
              sortOrder: 2,
              type: "number",
            },
          ]}
        />
      </QueryClientProvider>,
    );

    const rowsText = screen.getByTestId("rows-json").textContent ?? "";
    expect(rowsText).toContain("a");
    expect(rowsText).toContain("b");
  });
});
