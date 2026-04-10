import { FileInputFieldUI } from "@shared/ui/FileInputField/FileInputField";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";

describe("FileInputFieldUI", () => {
  it("без name рендерит с title по умолчанию", () => {
    renderWithAdmiralTheme(<FileInputFieldUI dimension="xl" />);
    expect(screen.getByText("Загрузите файлы")).toBeInTheDocument();
  });
});
