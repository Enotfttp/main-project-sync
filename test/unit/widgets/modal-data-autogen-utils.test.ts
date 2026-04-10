import { autoFillForm } from "@widgets/Modals/ModalAddRequest/components/ModalDataAutoGen/utils";
import { ComcRequestContentDtoEventType } from "@entities/artemis-tipp-incoming-messages";
import { describe, expect, it } from "vitest";

describe("ModalDataAutoGen utils — autoFillForm", () => {
  it("сохраняет uuid в metadata, если он уже задан", () => {
    const r = autoFillForm({
      metadata: { uuid: "kept-uuid", timestamp: "", systemCode: "" },
    });
    expect(r.metadata.uuid).toBe("kept-uuid");
  });

  it("проставляет eventType при переданном типе события", () => {
    const r = autoFillForm(
      {},
      false,
      ComcRequestContentDtoEventType.PACKAGE_ACTIVATION,
    );
    expect(r.comcMessages.eventType).toBe(
      ComcRequestContentDtoEventType.PACKAGE_ACTIVATION,
    );
  });
});
