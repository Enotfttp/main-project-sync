import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockAxios = vi.hoisted(() =>
  vi.fn(() => Promise.resolve({ items: [], id: "doc-1" })),
);

vi.mock("@shared/api/axiosInstance", () => ({
  axiosInstance: mockAxios,
}));

import {
  GetDocument,
  GetDocuments,
  PatchResetDocumentDates,
} from "@entities/document/api";

describe("document api — вызовы axiosInstance", () => {
  beforeEach(() => {
    mockAxios.mockImplementation(() =>
      Promise.resolve({ items: [], id: "doc-1" }),
    );
  });

  afterEach(() => {
    mockAxios.mockClear();
  });

  it("GetDocuments", async () => {
    await GetDocuments();
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({ url: "/document", method: "GET" }),
    );
  });

  it("GetDocuments с signal", async () => {
    const ac = new AbortController();
    await GetDocuments(ac.signal);
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({ signal: ac.signal }),
    );
  });

  it("GetDocument", async () => {
    await GetDocument("id-99");
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({ url: "/document/id-99", method: "GET" }),
    );
  });

  it("PatchResetDocumentDates", async () => {
    await PatchResetDocumentDates({ dates: [] } as never);
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({ url: "/document/dates", method: "PATCH" }),
    );
  });
});
