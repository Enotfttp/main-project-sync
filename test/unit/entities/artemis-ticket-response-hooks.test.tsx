import {
  useGetReceiveMessageRequest,
  useGetReceiveMessagesRequest,
} from "@entities/artemis-ticket-response-messages/hooks";
import { QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { createTestQueryClient } from "../../createTestQueryClient";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockAxios = vi.hoisted(() =>
  vi.fn(() => Promise.resolve([] as unknown[])),
);

vi.mock("@shared/api/axiosInstance", () => ({
  axiosInstance: mockAxios,
}));

describe("artemis ticket response hooks", () => {
  let queryClient: ReturnType<typeof createTestQueryClient>;

  function wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  }

  beforeEach(() => {
    queryClient = createTestQueryClient();
    mockAxios.mockImplementation(() => Promise.resolve([{ messageId: "m1" }]));
  });

  afterEach(() => {
    queryClient.clear();
  });

  it("useGetReceiveMessagesRequest", async () => {
    const { result } = renderHook(
      () =>
        useGetReceiveMessagesRequest({
          query: {},
        }),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual([{ messageId: "m1" }]);
    expect(result.current.queryKey).toEqual([
      "/artemis/ticket-response-messages",
    ]);
  });

  it("useGetReceiveMessageRequest", async () => {
    mockAxios.mockImplementation(() =>
      Promise.resolve({ messageId: "x", body: {} }),
    );

    const { result } = renderHook(
      () =>
        useGetReceiveMessageRequest("req-9", {
          query: {},
        }),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.queryKey).toEqual([
      "/artemis/ticket-response-messages/req-9",
    ]);
  });
});
