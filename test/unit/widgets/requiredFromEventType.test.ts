import { ComcRequestContentDtoEventType } from "@entities/artemis-tipp-incoming-messages";
import { requiredFromEventType } from "@widgets/Modals/ModalAddRequest/components/AllFields/requiredFromEventType";
import { describe, expect, it } from "vitest";

describe("requiredFromEventType", () => {
  it("каждый event type имеет список полей", () => {
    for (const key of Object.values(ComcRequestContentDtoEventType)) {
      expect(requiredFromEventType[key]).toBeDefined();
      expect(requiredFromEventType[key]).toContain("documentSourceGuid");
    }
  });
});
