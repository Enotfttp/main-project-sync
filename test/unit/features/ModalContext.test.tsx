import { useModalContext } from "@features/ModalRouting/ModalContext";
import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

describe("useModalContext", () => {
  it("без ModalProvider выбрасывает ошибку", () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      expect(() => {
        renderHook(() => useModalContext());
      }).toThrow(/useModalContext must be used within a ModalProvider/);
    } finally {
      err.mockRestore();
    }
  });
});
