import type { IncomingMessageDto } from "@entities/artemis-tipp-incoming-messages/types";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockAxios = vi.hoisted(() =>
  vi.fn(() => Promise.resolve([] as unknown[])),
);

vi.mock("@shared/api/axiosInstance", () => ({
  axiosInstance: mockAxios,
}));

import {
  DeleteClearTippResponse,
  DeleteClearTippResponseQueue,
  GetReceiveTippMessageResponse,
  GetReceiveTippMessagesResponse,
  PostTippRequest,
  getDeleteClearTippResponseMutationOptions,
  getDeleteClearTippResponseQueueMutationOptions,
  getGetReceiveTippMessageResponseQueryKey,
  getGetReceiveTippMessageResponseQueryOptions,
  getGetReceiveTippMessagesResponseQueryKey,
  getGetReceiveTippMessagesResponseQueryOptions,
  getPostTippRequestMutationOptions,
} from "@entities/artemis-tipp-incoming-messages/api";

describe("artemis tipp incoming api — вызовы и options", () => {
  beforeEach(() => {
    mockAxios.mockResolvedValue([]);
  });

  afterEach(() => {
    mockAxios.mockClear();
  });

  it("GetReceiveTippMessagesResponse", async () => {
    await GetReceiveTippMessagesResponse();
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/artemis/tipp-incoming-messages",
        method: "GET",
      }),
    );
  });

  it("PostTippRequest", async () => {
    const dto = {} as IncomingMessageDto;
    await PostTippRequest(dto);
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/artemis/tipp-incoming-messages",
        method: "POST",
        data: dto,
      }),
    );
  });

  it("DeleteClearTippResponseQueue", async () => {
    await DeleteClearTippResponseQueue();
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/artemis/tipp-incoming-messages",
        method: "DELETE",
      }),
    );
  });

  it("GetReceiveTippMessageResponse", async () => {
    await GetReceiveTippMessageResponse("msg-1");
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/artemis/tipp-incoming-messages/msg-1",
        method: "GET",
      }),
    );
  });

  it("DeleteClearTippResponse", async () => {
    await DeleteClearTippResponse("id-9");
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/artemis/tipp-incoming-messages/id-9",
        method: "DELETE",
      }),
    );
  });

  it("getGetReceiveTippMessagesResponseQueryKey", () => {
    expect(getGetReceiveTippMessagesResponseQueryKey()).toEqual([
      "/artemis/tipp-incoming-messages",
    ]);
  });

  it("getGetReceiveTippMessagesResponseQueryOptions — queryFn", async () => {
    const opts = getGetReceiveTippMessagesResponseQueryOptions();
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

  it("getGetReceiveTippMessageResponseQueryKey", () => {
    expect(getGetReceiveTippMessageResponseQueryKey("a")).toEqual([
      "/artemis/tipp-incoming-messages/a",
    ]);
  });

  it("getGetReceiveTippMessageResponseQueryOptions — queryFn и enabled", async () => {
    const opts = getGetReceiveTippMessageResponseQueryOptions("mid");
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
        url: "/artemis/tipp-incoming-messages/mid",
        signal: ac.signal,
      }),
    );
  });

  it("getPostTippRequestMutationOptions — mutationFn", async () => {
    const dto = {} as IncomingMessageDto;
    const opts = getPostTippRequestMutationOptions();
    await opts.mutationFn!({ data: dto });
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({ method: "POST", data: dto }),
    );
  });

  it("getDeleteClearTippResponseQueueMutationOptions — mutationFn", async () => {
    const opts = getDeleteClearTippResponseQueueMutationOptions();
    await opts.mutationFn!();
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({ method: "DELETE" }),
    );
  });

  it("getDeleteClearTippResponseMutationOptions — mutationFn", async () => {
    const opts = getDeleteClearTippResponseMutationOptions();
    await opts.mutationFn!({ id: "z" });
    expect(mockAxios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/artemis/tipp-incoming-messages/z",
        method: "DELETE",
      }),
    );
  });
});
