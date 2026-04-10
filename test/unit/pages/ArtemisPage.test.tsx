import ArtemisPage from "@pages/ArtemisPage/ArtemisPage";
import { fireEvent, screen } from "@testing-library/react";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { openModal } = vi.hoisted(() => ({
  openModal: vi.fn(),
}));

vi.mock("@features/ModalRouting/useModalManager", () => ({
  useModalManager: () => ({
    openModal,
    closeModal: vi.fn(),
    getModalParam: vi.fn(),
    isModalOpen: vi.fn(),
    currentModal: null,
  }),
}));

vi.mock("@pages/ArtemisPage/components", () => ({
  TableSection: () => <div data-testid="artemis-table-stub" />,
}));

describe("ArtemisPage", () => {
  beforeEach(() => {
    openModal.mockClear();
  });

  it("рендерит заголовок и кнопки", () => {
    renderWithAdmiralTheme(<ArtemisPage />);

    expect(screen.getByText("Артемис")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Создать новый запрос" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Удалить все запросы" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("artemis-table-stub")).toBeInTheDocument();
  });

  it("открывает модалку нового запроса", () => {
    renderWithAdmiralTheme(<ArtemisPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Создать новый запрос" }),
    );
    expect(openModal).toHaveBeenCalledWith("modalRequestType", {
      params: { id: "new" },
    });
  });

  it("открывает модалку удаления всех запросов", () => {
    renderWithAdmiralTheme(<ArtemisPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Удалить все запросы" }),
    );
    expect(openModal).toHaveBeenCalledWith("modalRequestDelete", {});
  });
});
