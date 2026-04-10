import { Filter } from "@features/Filter/Filter";
import { fireEvent, screen } from "@testing-library/react";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it, vi } from "vitest";

const fields = [
  {
    id: "1",
    name: "query",
    type: "text" as const,
    label: "Строка",
  },
];

describe("Filter", () => {
  it("рендерит заголовок и кнопки в раскрытом фильтре", () => {
    const onApply = vi.fn();
    const onReset = vi.fn();

    renderWithAdmiralTheme(
      <Filter fields={fields} onApply={onApply} onReset={onReset} />,
    );

    expect(screen.getByText("Фильтр")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /фильтр/i }));

    expect(
      screen.getByRole("button", { name: "Сбросить" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Применить" }),
    ).toBeInTheDocument();
  });

  it("onReset при сбросе", () => {
    const onReset = vi.fn();
    renderWithAdmiralTheme(
      <Filter fields={fields} onApply={vi.fn()} onReset={onReset} />,
    );

    fireEvent.click(screen.getByRole("button", { name: /фильтр/i }));
    fireEvent.click(screen.getByRole("button", { name: "Сбросить" }));
    expect(onReset).toHaveBeenCalled();
  });
});
