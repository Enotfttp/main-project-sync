import * as sharedApi from "@shared/api";
import { describe, expect, it } from "vitest";

describe("@shared/api", () => {
  it("экспортирует axiosInstance", () => {
    expect(sharedApi.axiosInstance).toBeDefined();
  });
});
