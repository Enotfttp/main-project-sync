import { ModalRouteHandler } from "@features/ModalRouting/ModalRouteHanlder";
import { ModalProvider } from "@features/ModalRouting/ModalProvider";
import { act, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@widgets/Modals", () => ({
  ModalAddRequest: () => (
    <div data-testid="stub-modal-add">ModalAddRequest</div>
  ),
  ModalRequestDelete: () => (
    <div data-testid="stub-modal-delete">ModalRequestDelete</div>
  ),
  ModalFileUploader: () => (
    <div data-testid="stub-modal-file">ModalFileUploader</div>
  ),
  ModalDocument: () => <div data-testid="stub-modal-doc">ModalDocument</div>,
}));

describe("ModalRouteHandler", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("по search modal=modalRequestType монтирует заглушку ModalAddRequest", async () => {
    renderWithAdmiralTheme(
      <MemoryRouter
        initialEntries={["/artemisTipp?modal=modalRequestType&id=new"]}
      >
        <ModalProvider>
          <ModalRouteHandler />
        </ModalProvider>
      </MemoryRouter>,
    );

    await act(async () => {});

    expect(await screen.findByTestId("stub-modal-add")).toBeInTheDocument();
  });

  it("по modal=modalDocument монтирует заглушку ModalDocument", async () => {
    renderWithAdmiralTheme(
      <MemoryRouter initialEntries={["/x?modal=modalDocument&id=1"]}>
        <ModalProvider>
          <ModalRouteHandler />
        </ModalProvider>
      </MemoryRouter>,
    );

    await act(async () => {});

    expect(await screen.findByTestId("stub-modal-doc")).toBeInTheDocument();
  });
});
