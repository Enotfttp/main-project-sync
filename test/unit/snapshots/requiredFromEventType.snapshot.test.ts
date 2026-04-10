import { requiredFromEventType } from "@widgets/Modals/ModalAddRequest/components/AllFields/requiredFromEventType";
import { describe, expect, it } from "vitest";

describe("requiredFromEventType (snapshot)", () => {
  it("наборы обязательных полей по event type", () => {
    expect(requiredFromEventType).toMatchSnapshot();
  });
});
