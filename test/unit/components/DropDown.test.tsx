import { DropDown } from "@shared/ui/DropDown/DropDown";
import { fireEvent, screen } from "@testing-library/react";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("DropDown", () => {
  it("по клику показывает и скрывает содержимое", () => {
    renderWithAdmiralTheme(
      <DropDown headerChildren="Меню">Содержимое панели</DropDown>,
    );

    expect(screen.queryByText("Содержимое панели")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /меню/i }));
    expect(screen.getByText("Содержимое панели")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /меню/i }));
    expect(screen.queryByText("Содержимое панели")).not.toBeInTheDocument();
  });
});
