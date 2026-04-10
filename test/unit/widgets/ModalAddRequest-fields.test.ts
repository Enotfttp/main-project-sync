import { ComcRequestContentDtoEventType } from "@entities/artemis-tipp-incoming-messages";
import { requiredFieldsFromEventType } from "@widgets/Modals/ModalAddRequest/components/AllFields/fields";
import { describe, expect, it } from "vitest";

describe("requiredFieldsFromEventType (fields)", () => {
  it("без eventType возвращает полную карту полей", () => {
    const full = requiredFieldsFromEventType("comcMessages[0]", undefined);
    expect(Object.keys(full).length).toBeGreaterThan(10);
    expect(full.documentSourceGuid).toBeDefined();
  });

  it("с eventType — только обязательные для события", () => {
    const subset = requiredFieldsFromEventType(
      "comcMessages[0]",
      ComcRequestContentDtoEventType.PACKAGE_ACTIVATION,
    );
    expect(Object.keys(subset).length).toBeGreaterThan(0);
    expect(subset.documentSourceGuid).toBeDefined();
  });
});
