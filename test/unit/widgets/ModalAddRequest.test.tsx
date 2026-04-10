import { ModalAddRequest } from "@widgets/Modals/ModalAddRequest/ModalAddRequest";
import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, screen } from "@testing-library/react";
import { createTestQueryClient } from "../../createTestQueryClient";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it, vi } from "vitest";

vi.mock(
  "@entities/artemis-ticket-response-messages",
  async (importOriginal) => {
    const mod =
      await importOriginal<
        typeof import("@entities/artemis-ticket-response-messages")
      >();
    return {
      ...mod,
      useGetReceiveMessageRequest: () => ({
        data: undefined,
        isLoading: false,
      }),
    };
  },
);

vi.mock("@entities/artemis-tipp-incoming-messages", async (importOriginal) => {
  const mod =
    await importOriginal<
      typeof import("@entities/artemis-tipp-incoming-messages")
    >();
  return {
    ...mod,
    usePostTippRequest: () => ({
      mutateAsync: vi.fn().mockResolvedValue(undefined),
    }),
  };
});

vi.mock("@features/ModalRouting/useModalManager", () => ({
  useModalManager: () => ({
    closeModal: vi.fn(),
    isModalOpen: true,
  }),
}));

describe("ModalAddRequest", () => {
  it("рендерит секции Metadata и COMC Messages для нового запроса", () => {
    const client = createTestQueryClient();
    renderWithAdmiralTheme(
      <QueryClientProvider client={client}>
        <ModalAddRequest id="new" />
      </QueryClientProvider>,
    );
    expect(screen.getByText("Metadata")).toBeInTheDocument();
    expect(screen.getByText(/COMC Messages \(0\)/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Отправить" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("button", { name: "Заполнить все поля" }).length,
    ).toBeGreaterThan(0);
  });

  it("открывает ModalDataAutoGen по кнопке «Заполнить все поля» в нижней панели и закрывает по Отмена", () => {
    const client = createTestQueryClient();
    renderWithAdmiralTheme(
      <QueryClientProvider client={client}>
        <ModalAddRequest id="new" />
      </QueryClientProvider>,
    );
    const fillAll = screen.getAllByRole("button", {
      name: "Заполнить все поля",
    });
    fireEvent.click(fillAll[fillAll.length - 1]!);
    expect(
      screen.getByText("Дополнительная настройка автогенерации"),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Отмена" }));
    expect(
      screen.queryByText("Дополнительная настройка автогенерации"),
    ).not.toBeInTheDocument();
  });

  it("кнопка Сбросить вызывает сброс формы без ошибки", () => {
    const client = createTestQueryClient();
    renderWithAdmiralTheme(
      <QueryClientProvider client={client}>
        <ModalAddRequest id="new" />
      </QueryClientProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Сбросить" }));
    expect(screen.getByText(/COMC Messages \(0\)/)).toBeInTheDocument();
  });
});
