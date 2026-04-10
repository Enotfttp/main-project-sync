import { Modal } from "@shared/ui/Modal/Modal";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

describe("Modal", () => {
  it("при isOpen показывает заголовок и контент", () => {
    const setClose = vi.fn();
    render(
      <Modal
        isOpen
        setClose={setClose}
        title="Заголовок модалки"
        children={{ contentChildren: <p>Основной текст</p> }}
      />,
    );

    expect(screen.getByText("Заголовок модалки")).toBeInTheDocument();
    expect(screen.getByText("Основной текст")).toBeInTheDocument();
  });

  it("при isOpen=false ничего не рендерит", () => {
    render(
      <Modal
        isOpen={false}
        setClose={vi.fn()}
        title="Скрыто"
        children={{ contentChildren: <p>Контент</p> }}
      />,
    );

    expect(screen.queryByText("Скрыто")).not.toBeInTheDocument();
    expect(screen.queryByText("Контент")).not.toBeInTheDocument();
  });
});
