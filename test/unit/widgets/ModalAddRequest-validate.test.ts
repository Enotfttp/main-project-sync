import { ComcRequestContentDtoEventType } from "@entities/artemis-tipp-incoming-messages";
import { validate } from "@widgets/Modals/ModalAddRequest/validate";
import { describe, expect, it } from "vitest";

const metaOk = { uuid: "u", timestamp: "t", systemCode: "s" };

describe("ModalAddRequest validate", () => {
  it("ошибки metadata при частично заполненных полях", () => {
    const errors = validate(
      {
        metadata: { uuid: "", timestamp: "t", systemCode: "s" },
        comcMessages: [],
      },
      undefined,
    );
    expect(errors.metadata).toBeDefined();
    expect((errors.metadata as Record<string, string>).uuid).toBeDefined();
  });

  it("нет comcMessages", () => {
    const errors = validate({ metadata: metaOk, comcMessages: [] }, undefined);
    expect(errors.comcMessages).toBe("Добавьте хотя бы одно сообщение");
  });

  it("comcMessages undefined", () => {
    const errors = validate({ metadata: metaOk }, undefined);
    expect(errors.comcMessages).toBeDefined();
  });

  it("есть сообщение — вложенные ошибки при пустом теле", () => {
    const errors = validate(
      {
        metadata: metaOk,
        comcMessages: [
          {
            eventType: ComcRequestContentDtoEventType.PACKAGE_ACTIVATION,
          },
        ],
      },
      ComcRequestContentDtoEventType.PACKAGE_ACTIVATION,
    );
    expect(Object.keys(errors).length).toBeGreaterThan(0);
    expect(errors.comcMessages).toBeDefined();
  });
});
