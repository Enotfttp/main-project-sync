import { ErrorBoundary } from "@app/providers/errorBoundary/ErrorBoundary";
import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@app/providers/errorBoundary/RouterErrorBoundary", () => ({
  RouterErrorBoundary: () => (
    <div data-testid="router-error-fallback">router-error</div>
  ),
}));

function ThrowBoom(): ReactElement {
  throw new Error("boom");
}

describe("ErrorBoundary", () => {
  it("при ошибке дочернего компонента показывает RouterErrorBoundary", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    try {
      render(
        <ErrorBoundary type="page">
          <ThrowBoom />
        </ErrorBoundary>,
      );
      expect(screen.getByTestId("router-error-fallback")).toHaveTextContent(
        "router-error",
      );
    } finally {
      spy.mockRestore();
    }
  });

  it("без ошибки рендерит children", () => {
    render(
      <ErrorBoundary>
        <span data-testid="child">ok</span>
      </ErrorBoundary>,
    );
    expect(screen.getByTestId("child")).toHaveTextContent("ok");
  });
});
