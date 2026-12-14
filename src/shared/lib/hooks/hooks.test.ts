import { usePrevious } from "./hooks";
import { renderHook } from "@testing-library/react";

describe("usePrevious", () => {
  it("первый рендер возвращает текущее значение, следующие — значение первого рендера", () => {
    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: "a" },
    });

    expect(result.current).toBe("a");

    rerender({ value: "b" });
    expect(result.current).toBe("a");

    rerender({ value: "c" });
    expect(result.current).toBe("a");
  });
});
