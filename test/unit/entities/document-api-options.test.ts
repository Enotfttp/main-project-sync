import type { DocumentDatesDto } from "@entities/document";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockAxios = vi.hoisted(() => vi.fn(() => Promise.resolve({ items: [] })));

vi.mock("@shared/api/axiosInstance", () => ({
  axiosInstance: mockAxios,
}));

import {
  getGetDocumentQueryKey,
  getGetDocumentQueryOptions,
  getGetDocumentsQueryKey,
  getGetDocumentsQueryOptions,
  getPatchResetDocumentDatesMutationOptions,
} from "@entities/document/api";

describe("document api — query/mutation options", () => {
  beforeEach(() => {
    mockAxios.mockImplementation(() => Promise.resolve({ items: [] }));
  });

  afterEach(() => {
    mockAxios.mockClear();
  });

  it("getGetDocumentsQueryKey", () => {
    expect(getGetDocumentsQueryKey()).toEqual(["/document"]);
  });

  it("getGetDocumentsQueryOptions — queryFn вызывает GetDocuments", async () => {
    const opts = getGetDocumentsQueryOptions();
    expect(opts.queryKey).toEqual(["/document"]);
    const ac = new AbortController();
    await opts.queryFn!({
      client: {} as never,
      meta: undefined,
      queryKey: opts.queryKey,
      signal: ac.signal,
      pageParam: undefined,
      direction: undefined,
    });
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({ url: "/document", signal: ac.signal }),
    );
  });

  it("getGetDocumentQueryKey", () => {
    expect(getGetDocumentQueryKey("x")).toEqual(["/document/x"]);
  });

  it("getGetDocumentQueryOptions — queryFn и enabled", async () => {
    const opts = getGetDocumentQueryOptions("doc-1");
    expect(opts.enabled).toBe(true);
    const ac = new AbortController();
    await opts.queryFn!({
      client: {} as never,
      meta: undefined,
      queryKey: opts.queryKey,
      signal: ac.signal,
      pageParam: undefined,
      direction: undefined,
    });
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({ url: "/document/doc-1", signal: ac.signal }),
    );
  });

  it("getPatchResetDocumentDatesMutationOptions — mutationFn", async () => {
    const body: DocumentDatesDto = { documentId: "d1" };
    const opts = getPatchResetDocumentDatesMutationOptions();
    await opts.mutationFn!({ data: body });
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/document/dates",
        method: "PATCH",
        data: body,
      }),
    );
  });

  it("getPatchResetDocumentDatesMutationOptions — сохраняет mutationKey из options", () => {
    const opts = getPatchResetDocumentDatesMutationOptions({
      mutation: { mutationKey: ["custom"] },
    });
    expect(opts.mutationKey).toEqual(["custom"]);
  });
});
