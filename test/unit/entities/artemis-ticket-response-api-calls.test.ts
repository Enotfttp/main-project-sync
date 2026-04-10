import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockAxios = vi.hoisted(() =>
  vi.fn(() => Promise.resolve([] as unknown[])),
);

vi.mock("@shared/api/axiosInstance", () => ({
  axiosInstance: mockAxios,
}));

import {
  GetReceiveMessageRequest,
  GetReceiveMessagesRequest,
  getGetReceiveMessageRequestQueryKey,
  getGetReceiveMessageRequestQueryOptions,
  getGetReceiveMessagesRequestQueryKey,
  getGetReceiveMessagesRequestQueryOptions,
} from "@entities/artemis-ticket-response-messages/api";

describe("artemis ticket response messages api", () => {
  beforeEach(() => {
    mockAxios.mockResolvedValue([]);
  });

  afterEach(() => {
    mockAxios.mockClear();
  });

  it("GetReceiveMessagesRequest", async () => {
    await GetReceiveMessagesRequest();
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/artemis/ticket-response-messages",
        method: "GET",
      }),
    );
  });

  it("GetReceiveMessageRequest", async () => {
    await GetReceiveMessageRequest("req-1");
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/artemis/ticket-response-messages/req-1",
        method: "GET",
      }),
    );
  });

  it("getGetReceiveMessagesRequestQueryKey", () => {
    expect(getGetReceiveMessagesRequestQueryKey()).toEqual([
      "/artemis/ticket-response-messages",
    ]);
  });

  it("getGetReceiveMessagesRequestQueryOptions — queryFn", async () => {
    const opts = getGetReceiveMessagesRequestQueryOptions();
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
      expect.objectContaining({ signal: ac.signal }),
    );
  });

  it("getGetReceiveMessageRequestQueryKey", () => {
    expect(getGetReceiveMessageRequestQueryKey("x")).toEqual([
      "/artemis/ticket-response-messages/x",
    ]);
  });

  it("getGetReceiveMessageRequestQueryOptions — queryFn и enabled", async () => {
    const opts = getGetReceiveMessageRequestQueryOptions("id-2");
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
      expect.objectContaining({
        url: "/artemis/ticket-response-messages/id-2",
        signal: ac.signal,
      }),
    );
  });
});
