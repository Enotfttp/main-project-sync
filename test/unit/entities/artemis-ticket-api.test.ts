import {
  getGetReceiveMessageRequestQueryKey,
  getGetReceiveMessagesRequestQueryKey,
} from "@entities/artemis-ticket-response-messages/api";
import { describe, expect, it } from "vitest";

describe("artemis ticket-response API query keys", () => {
  it("getGetReceiveMessagesRequestQueryKey", () => {
    expect(getGetReceiveMessagesRequestQueryKey()).toEqual([
      "/artemis/ticket-response-messages",
    ]);
  });

  it("getGetReceiveMessageRequestQueryKey", () => {
    expect(getGetReceiveMessageRequestQueryKey("id-1")).toEqual([
      "/artemis/ticket-response-messages/id-1",
    ]);
  });
});
