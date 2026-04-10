import { FileInput } from "@shared/ui/FileInput/FileInput";
import { screen } from "@testing-library/react";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("FileInput", () => {
  it("рендерит заголовок по умолчанию", () => {
    renderWithAdmiralTheme(<FileInput onFilesChange={() => {}} />);
    expect(screen.getByText("Загрузите файлы")).toBeInTheDocument();
  });

  it("подставляет заголовок для компактного размера", () => {
    renderWithAdmiralTheme(
      <FileInput dimension="m" onFilesChange={() => {}} />,
    );
    expect(screen.getByText("Добавьте файлы")).toBeInTheDocument();
  });
});
