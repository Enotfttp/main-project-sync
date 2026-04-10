import { flattenValidationErrors } from "@widgets/Modals/ModalFileUploader/utils/validateJsonIncomingMessage";
import { describe, expect, it } from "vitest";

describe("flattenValidationErrors (snapshot)", () => {
  it("вложенные ошибки", () => {
    const errors = {
      metadata: { uuid: "пусто", timestamp: "пусто" },
      comcMessages: [{ documentSourceGuid: "нужен guid" }],
    };
    expect(flattenValidationErrors(errors)).toMatchSnapshot();
  });
});
