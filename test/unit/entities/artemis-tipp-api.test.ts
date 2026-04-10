import { getGetReceiveTippMessagesResponseQueryKey } from "@entities/artemis-tipp-incoming-messages/api";
import { describe, expect, it } from "vitest";

describe("artemis tipp incoming API query keys", () => {
  it("getGetReceiveTippMessagesResponseQueryKey", () => {
    expect(getGetReceiveTippMessagesResponseQueryKey()).toEqual([
      "/artemis/tipp-incoming-messages",
    ]);
  });
});
