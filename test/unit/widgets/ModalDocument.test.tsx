import { ModalDocument } from "@widgets/Modals/ModalDocument/ModalDocument";
import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, screen } from "@testing-library/react";
import { createTestQueryClient } from "../../createTestQueryClient";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it, vi } from "vitest";

const closeModal = vi.fn();
const mutateAsync = vi.fn().mockResolvedValue(undefined);

vi.mock("@features/ModalRouting/useModalManager", () => ({
  useModalManager: () => ({ closeModal }),
}));

vi.mock("@entities/document", async (importOriginal) => {
  const mod = await importOriginal<typeof import("@entities/document")>();
  return {
    ...mod,
    useGetDocument: () => ({
      data: {
        id: "doc-1",
        documentDate: "01.01.2024",
        availableAt: "2024-01-01T12:00:00.000Z",
        paramsPkgQueueCompleteDate: "2024-01-01T12:00:00.000Z",
      },
      isSuccess: true,
    }),
    usePatchResetDocumentDates: () => ({
      mutateAsync,
    }),
  };
});

describe("ModalDocument", () => {
  it("рендерит кнопки отправки и подстановки дат", () => {
    const client = createTestQueryClient();
    renderWithAdmiralTheme(
      <QueryClientProvider client={client}>
        <ModalDocument id="doc-1" />
      </QueryClientProvider>,
    );
    expect(
      screen.getByRole("button", { name: "Поставить текущие даты" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Отправить" }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Поставить текущие даты" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Отправить" }));
    expect(mutateAsync).toHaveBeenCalled();
  });
});
