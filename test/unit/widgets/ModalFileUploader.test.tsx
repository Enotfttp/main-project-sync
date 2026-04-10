import { createTestQueryClient } from "../../createTestQueryClient";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { QueryClientProvider } from "@tanstack/react-query";
import { act, screen } from "@testing-library/react";
import { ModalFileUploader } from "@widgets/Modals/ModalFileUploader/ModalFileUploader";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

const mutateAsync = vi.fn().mockResolvedValue(undefined);

afterEach(() => {
  vi.unstubAllGlobals();
});

vi.mock("@entities/artemis-tipp-incoming-messages", async (importOriginal) => {
  const mod =
    await importOriginal<
      typeof import("@entities/artemis-tipp-incoming-messages")
    >();
  return {
    ...mod,
    usePostTippRequest: () => ({ mutateAsync }),
  };
});

describe("ModalFileUploader", () => {
  it("показывает загрузку файла до выбора JSON", () => {
    const client = createTestQueryClient();
    renderWithAdmiralTheme(
      <MemoryRouter>
        <QueryClientProvider client={client}>
          <ModalFileUploader />
        </QueryClientProvider>
      </MemoryRouter>,
    );
    expect(
      screen.getByText("Загрузите файл (.json, .txt)"),
    ).toBeInTheDocument();
  });

  it("после выбора валидного JSON показывает редактор и кнопку отправки", async () => {
    const json =
      '{"metadata":{"uuid":"","timestamp":"","systemCode":""},"comcMessages":[]}';
    class FileReaderMock {
      result: string | ArrayBuffer | null = null;
      onload: (() => void) | null = null;
      readAsText() {
        queueMicrotask(() => {
          this.result = json;
          this.onload?.();
        });
      }
    }
    vi.stubGlobal("FileReader", FileReaderMock);

    const client = createTestQueryClient();
    renderWithAdmiralTheme(
      <MemoryRouter>
        <QueryClientProvider client={client}>
          <ModalFileUploader />
        </QueryClientProvider>
      </MemoryRouter>,
    );

    const file = new File([json], "t.json", { type: "application/json" });
    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    expect(input).toBeTruthy();

    const fileList = {
      0: file,
      length: 1,
      item: (i: number) => (i === 0 ? file : null),
      [Symbol.iterator]: function* () {
        yield file;
      },
    };
    Object.defineProperty(input, "files", {
      value: fileList,
      configurable: true,
    });
    await act(async () => {
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });

    expect(
      await screen.findByText("Редактируйте JSON", {}, { timeout: 3000 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Отправить запрос" }),
    ).toBeInTheDocument();
  });
});
