import { Notification } from "@shared/ui/Notification/Notification";
import { screen } from "@testing-library/react";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("Notification", () => {
  it("показывает заголовок и текст", () => {
    renderWithAdmiralTheme(
      <Notification status="info" title="Заголовок" body="Текст уведомления" />,
    );

    expect(screen.getByText("Заголовок")).toBeInTheDocument();
    expect(screen.getByText("Текст уведомления")).toBeInTheDocument();
  });

  it("рендерит кнопки при передаче buttonChildren", () => {
    renderWithAdmiralTheme(
      <Notification
        status="success"
        title="T"
        body="B"
        buttonChildren={<button type="button">Действие</button>}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Действие" }),
    ).toBeInTheDocument();
  });
});
