import { NotFoundPage } from "@app/providers/errorBoundary/NotFoundPage";
import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("NotFoundPage", () => {
  it("рендерит текст, ссылки и кликабельные действия", () => {
    renderWithAdmiralTheme(
      <MemoryRouter initialEntries={["/missing"]}>
        <NotFoundPage />
      </MemoryRouter>,
    );

    expect(screen.getByText("Упс! Что-то пошло не так")).toBeInTheDocument();
    expect(screen.getByText("Страница не найдена")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "На главную" })).toHaveAttribute(
      "href",
      "/artemisTipp",
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Вернуться на предыдущую страницу",
      }),
    );
  });
});
