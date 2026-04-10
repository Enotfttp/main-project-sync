import {
  getGetDocumentQueryKey,
  getGetDocumentsQueryKey,
} from "@entities/document/api";
import { describe, expect, it } from "vitest";

describe("document API query keys", () => {
  it("getGetDocumentsQueryKey", () => {
    expect(getGetDocumentsQueryKey()).toEqual(["/document"]);
  });

  it("getGetDocumentQueryKey", () => {
    expect(getGetDocumentQueryKey("id-1")).toEqual(["/document/id-1"]);
  });
});
