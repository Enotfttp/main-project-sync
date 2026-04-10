import { Loader } from "@shared/ui/Loader/Loader";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("Loader", () => {
  it("рендерится", () => {
    const { container } = renderWithAdmiralTheme(<Loader />);
    expect(container.firstChild).toBeTruthy();
  });
});
