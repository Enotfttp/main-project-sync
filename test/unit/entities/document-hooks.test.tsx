import type { DocumentDatesDto } from "@entities/document";
import {
  useGetDocument,
  useGetDocuments,
  usePatchResetDocumentDates,
} from "@entities/document/hooks";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { createTestQueryClient } from "../../createTestQueryClient";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockAxios = vi.hoisted(() =>
  vi.fn((): Promise<unknown> => Promise.resolve({ items: [] })),
);

vi.mock("@shared/api/axiosInstance", () => ({
  axiosInstance: mockAxios,
}));

describe("document hooks", () => {
  let queryClient: ReturnType<typeof createTestQueryClient>;

  function wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  }

  beforeEach(() => {
    queryClient = createTestQueryClient();
    mockAxios.mockImplementation(() =>
      Promise.resolve({ items: [{ id: "1" }] }),
    );
  });

  afterEach(() => {
    queryClient.clear();
  });

  it("useGetDocuments возвращает данные и queryKey", async () => {
    const { result } = renderHook(
      () =>
        useGetDocuments({
          query: {},
        }),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual({ items: [{ id: "1" }] });
    expect(result.current.queryKey).toEqual(["/document"]);
  });

  it("useGetDocument", async () => {
    mockAxios.mockImplementation(() =>
      Promise.resolve({ id: "doc-1", status: "OK" }),
    );

    const { result } = renderHook(
      () =>
        useGetDocument("doc-1", {
          query: {},
        }),
      { wrapper },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toMatchObject({ id: "doc-1" });
    expect(result.current.queryKey).toEqual(["/document/doc-1"]);
  });

  it("usePatchResetDocumentDates", async () => {
    mockAxios.mockImplementation(() => Promise.resolve(undefined));

    const { result } = renderHook(() => usePatchResetDocumentDates(), {
      wrapper,
    });

    const body: DocumentDatesDto = { documentId: "d1" };
    await act(async () => {
      await result.current.mutateAsync({ data: body });
    });

    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/document/dates",
        method: "PATCH",
        data: body,
      }),
    );
  });
});
