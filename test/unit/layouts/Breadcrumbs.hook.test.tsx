import { useBreadcrumbs } from "@layouts/Breadcrumbs/Breadcrumbs.hook";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

function withRoute(initialEntries: string[]) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
    );
  };
}

describe("useBreadcrumbs", () => {
  it("для / пустой список", () => {
    const { result } = renderHook(() => useBreadcrumbs(), {
      wrapper: withRoute(["/"]),
    });
    expect(result.current).toEqual([]);
  });

  it("для /documents возвращает крошку с подписью", () => {
    const { result } = renderHook(() => useBreadcrumbs(), {
      wrapper: withRoute(["/documents"]),
    });
    expect(result.current.length).toBeGreaterThan(0);
    expect(result.current[0]?.text).toBe("Документы");
  });

  it("для /artemisTipp — Артемис", () => {
    const { result } = renderHook(() => useBreadcrumbs(), {
      wrapper: withRoute(["/artemisTipp"]),
    });
    expect(result.current.length).toBeGreaterThan(0);
    expect(result.current[0]?.text).toBe("Артемис");
  });
});
