import type { IncomingMessageDto } from "@entities/artemis-tipp-incoming-messages/types";
import {
  useDeleteClearTippResponse,
  useDeleteClearTippResponseQueue,
  useGetReceiveTippMessageResponse,
  useGetReceiveTippMessagesResponse,
  usePostTippRequest,
} from "@entities/artemis-tipp-incoming-messages/hooks";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { createTestQueryClient } from "../../createTestQueryClient";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockAxios = vi.hoisted(() =>
  vi.fn(() => Promise.resolve([] as unknown[])),
);

vi.mock("@shared/api/axiosInstance", () => ({
  axiosInstance: mockAxios,
}));

describe("artemis tipp hooks", () => {
  let queryClient: ReturnType<typeof createTestQueryClient>;

  function wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  }

  beforeEach(() => {
    queryClient = createTestQueryClient();
    mockAxios.mockImplementation(() => Promise.resolve([]));
  });

  afterEach(() => {
    queryClient.clear();
  });

  it("useGetReceiveTippMessagesResponse", async () => {
    const { result } = renderHook(
      () =>
        useGetReceiveTippMessagesResponse({
          query: {},
        }),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.queryKey).toEqual([
      "/artemis/tipp-incoming-messages",
    ]);
  });

  it("useGetReceiveTippMessageResponse", async () => {
    mockAxios.mockImplementation(() =>
      Promise.resolve({ messageId: "mid", body: "" }),
    );

    const { result } = renderHook(
      () =>
        useGetReceiveTippMessageResponse("mid", {
          query: {},
        }),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.queryKey).toEqual([
      "/artemis/tipp-incoming-messages/mid",
    ]);
  });

  it("usePostTippRequest", async () => {
    mockAxios.mockImplementation(() => Promise.resolve(undefined));
    const dto = {} as IncomingMessageDto;

    const { result } = renderHook(() => usePostTippRequest(), { wrapper });

    await act(async () => {
      await result.current.mutateAsync({ data: dto });
    });

    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({ method: "POST", data: dto }),
    );
  });

  it("useDeleteClearTippResponseQueue", async () => {
    mockAxios.mockImplementation(() => Promise.resolve(undefined));

    const { result } = renderHook(() => useDeleteClearTippResponseQueue(), {
      wrapper,
    });

    await act(async () => {
      await result.current.mutateAsync();
    });

    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/artemis/tipp-incoming-messages",
        method: "DELETE",
      }),
    );
  });

  it("useDeleteClearTippResponse", async () => {
    mockAxios.mockImplementation(() => Promise.resolve(undefined));

    const { result } = renderHook(() => useDeleteClearTippResponse(), {
      wrapper,
    });

    await act(async () => {
      await result.current.mutateAsync({ id: "z9" });
    });

    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/artemis/tipp-incoming-messages/z9",
        method: "DELETE",
      }),
    );
  });
});
