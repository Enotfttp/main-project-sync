import { ModalRequestDelete } from "@widgets/Modals/ModalRequestDelete/ModalRequestDelete";
import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { createTestQueryClient } from "../../createTestQueryClient";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { beforeEach, describe, expect, it, vi } from "vitest";

const closeModal = vi.fn();
const singleDeleteAsync = vi.fn().mockResolvedValue(undefined);
const allDeleteAsync = vi.fn().mockResolvedValue(undefined);

vi.mock("@features/ModalRouting/ModalContext", () => ({
  useModalContext: () => ({ closeModal }),
}));

vi.mock("@entities/artemis-tipp-incoming-messages", async (importOriginal) => {
  const mod =
    await importOriginal<
      typeof import("@entities/artemis-tipp-incoming-messages")
    >();
  return {
    ...mod,
    useDeleteClearTippResponse: () => ({
      mutateAsync: singleDeleteAsync,
    }),
    useDeleteClearTippResponseQueue: () => ({
      mutateAsync: allDeleteAsync,
    }),
  };
});

function renderWithQuery(ui: ReactElement) {
  const client = createTestQueryClient();
  return renderWithAdmiralTheme(
    <QueryClientProvider client={client}>{ui}</QueryClientProvider>,
  );
}

describe("ModalRequestDelete", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("при id показывает текст одного запроса и вызывает удаление по id", async () => {
    renderWithQuery(<ModalRequestDelete id="req-1" />);
    expect(
      screen.getByText(/Вы точно хотите удалить\s+запрос\?/),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Удалить/ }));
    expect(singleDeleteAsync).toHaveBeenCalledWith({ id: "req-1" });
    expect(allDeleteAsync).not.toHaveBeenCalled();
    expect(closeModal).toHaveBeenCalled();
  });

  it("без id удаляет все запросы", async () => {
    renderWithQuery(<ModalRequestDelete id={undefined} />);
    expect(
      screen.getByText("Вы точно хотите удалить все запросы?"),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Удалить/ }));
    expect(allDeleteAsync).toHaveBeenCalled();
    expect(singleDeleteAsync).not.toHaveBeenCalled();
    expect(closeModal).toHaveBeenCalled();
  });

  it("кнопка Нет закрывает модалку", async () => {
    renderWithQuery(<ModalRequestDelete id="x" />);
    fireEvent.click(screen.getByRole("button", { name: /Нет/ }));
    expect(closeModal).toHaveBeenCalled();
    expect(singleDeleteAsync).not.toHaveBeenCalled();
  });
});
