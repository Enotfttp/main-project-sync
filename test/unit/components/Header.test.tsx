import { Header } from "@layouts/Header/Header";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

describe("Header", () => {
  it("рендерит ссылку на главную с названием сервиса", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    const link = screen.getByRole("link", { name: /мок сервис/i });
    expect(link).toHaveAttribute("href", "/");
  });
});
