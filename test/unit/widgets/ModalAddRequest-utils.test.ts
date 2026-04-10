import { EMPTY_COMC_MESSAGE } from "@widgets/Modals/ModalAddRequest/utils";
import { describe, expect, it } from "vitest";

describe("ModalAddRequest utils", () => {
  it("EMPTY_COMC_MESSAGE — структура по умолчанию", () => {
    expect(EMPTY_COMC_MESSAGE).toMatchSnapshot();
  });

  it("metadata и comcMessages присутствуют", () => {
    expect(EMPTY_COMC_MESSAGE.metadata).toBeDefined();
    expect(EMPTY_COMC_MESSAGE.comcMessages).toBeDefined();
  });
});
