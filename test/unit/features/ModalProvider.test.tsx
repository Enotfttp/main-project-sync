import { useModalContext } from "@features/ModalRouting/ModalContext";
import { ModalProvider } from "@features/ModalRouting/ModalProvider";
import { act, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

function OpenProbe() {
  const { openModal, closeModal } = useModalContext();
  return (
    <>
      <button
        type="button"
        onClick={() =>
          openModal(<span data-testid="modal-inner">content</span>, "Заголовок")
        }
      >
        open
      </button>
      <button type="button" onClick={() => closeModal()}>
        close
      </button>
    </>
  );
}

describe("ModalProvider", () => {
  it("предоставляет openModal и рендерит портал", async () => {
    renderWithAdmiralTheme(
      <MemoryRouter initialEntries={["/test"]}>
        <ModalProvider>
          <OpenProbe />
        </ModalProvider>
      </MemoryRouter>,
    );

    await act(async () => {
      screen.getByRole("button", { name: "open" }).click();
    });

    expect(await screen.findByTestId("modal-inner")).toHaveTextContent(
      "content",
    );
    expect(screen.getByText("Заголовок")).toBeInTheDocument();
  });
});
