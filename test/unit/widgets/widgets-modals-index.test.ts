import * as Modals from "@widgets/Modals";
import { describe, expect, it } from "vitest";

describe("@widgets/Modals (index)", () => {
  it("экспортирует модальные компоненты", () => {
    expect(typeof Modals.ModalAddRequest).toBe("function");
    expect(typeof Modals.ModalDocument).toBe("function");
    expect(typeof Modals.ModalFileUploader).toBe("function");
    expect(typeof Modals.ModalRequestDelete).toBe("function");
  });
});
