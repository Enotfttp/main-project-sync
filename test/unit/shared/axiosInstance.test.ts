/* eslint-disable import/order -- vi.mock должен быть до импорта модуля с axios */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mockRequest } = vi.hoisted(() => ({ mockRequest: vi.fn() }));

vi.mock("axios", () => ({
  default: {
    create: () => mockRequest,
    CancelToken: {
      source: () => ({ token: {}, cancel: vi.fn() }),
    },
  },
}));

import { axiosInstance } from "@shared/api/axiosInstance";

describe("axiosInstance", () => {
  beforeEach(() => {
    mockRequest.mockResolvedValue({ data: { items: [1, 2] } });
  });

  afterEach(() => {
    mockRequest.mockClear();
  });

  it("возвращает data из ответа", async () => {
    const p = axiosInstance<{ items: number[] }>({
      url: "/document",
      method: "GET",
    });
    await expect(p).resolves.toEqual({ items: [1, 2] });
    expect(mockRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/document",
        cancelToken: expect.anything(),
      }),
    );
  });

  it("promise.cancel отменяет запрос", async () => {
    const p = axiosInstance({ url: "/x", method: "GET" });
    expect(typeof p["cancel"]).toBe("function");
    expect(() => p["cancel"]()).not.toThrow();
  });
});
