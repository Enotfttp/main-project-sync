import { useFilter } from "@features/Filter/useFilter";
import { act, render, renderHook, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";

function withMemoryRouter(initialEntries: string[]) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
    );
  };
}

function PathProbe() {
  const { pathname } = useLocation();
  return <span data-testid="pathname">{pathname}</span>;
}

function OnRowClickProbe() {
  const { onRowClick } = useFilter();
  return (
    <>
      <PathProbe />
      <button type="button" onClick={() => onRowClick("/target")}>
        nav
      </button>
    </>
  );
}

describe("useFilter", () => {
  it("handleApplyFilters мержит фильтры и увеличивает tableKey", () => {
    const { result } = renderHook(() => useFilter(), {
      wrapper: withMemoryRouter(["/"]),
    });

    expect(result.current.filters).toBeUndefined();
    expect(result.current.tableKey).toBe(0);

    act(() => {
      result.current.handleApplyFilters({ a: 1 });
    });
    expect(result.current.filters).toEqual({ a: 1 });
    expect(result.current.tableKey).toBe(1);

    act(() => {
      result.current.handleApplyFilters({ b: 2 });
    });
    expect(result.current.filters).toEqual({ a: 1, b: 2 });
    expect(result.current.tableKey).toBe(2);
  });

  it("handleResetFilters сбрасывает фильтры и увеличивает tableKey", () => {
    const { result } = renderHook(() => useFilter(), {
      wrapper: withMemoryRouter(["/"]),
    });

    act(() => {
      result.current.handleApplyFilters({ x: "y" });
    });
    expect(result.current.filters).toEqual({ x: "y" });

    act(() => {
      result.current.handleResetFilters();
    });
    expect(result.current.filters).toBeUndefined();
    expect(result.current.tableKey).toBe(2);
  });

  it("onRowClick меняет pathname", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <OnRowClickProbe />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("pathname")).toHaveTextContent("/");

    act(() => {
      screen.getByRole("button", { name: "nav" }).click();
    });

    expect(screen.getByTestId("pathname")).toHaveTextContent("/target");
  });
});
