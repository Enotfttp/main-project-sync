import { TableSection } from "@pages/ArtemisPage/components/TableSection/TableSection";
import { QueryClientProvider } from "@tanstack/react-query";
import { waitFor } from "@testing-library/react";
import { createTestQueryClient } from "../../createTestQueryClient";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockAxios = vi.hoisted(() =>
  vi.fn(() =>
    Promise.resolve([
      {
        messageId: "msg-1",
        status: "DELIVERED",
        statusCode: "200",
        statusDescription: "ok",
      },
    ]),
  ),
);

vi.mock("@shared/api/axiosInstance", () => ({
  axiosInstance: mockAxios,
}));

const openModal = vi.fn();
vi.mock("@features/ModalRouting/useModalManager", () => ({
  useModalManager: () => ({ openModal }),
}));

describe("ArtemisPage TableSection", () => {
  let queryClient: ReturnType<typeof createTestQueryClient>;
  const openRequestModal = vi.fn();

  beforeEach(() => {
    queryClient = createTestQueryClient();
    openModal.mockClear();
    openRequestModal.mockClear();
    mockAxios.mockImplementation(() =>
      Promise.resolve([
        {
          messageId: "msg-1",
          status: "DELIVERED",
          statusCode: "200",
          statusDescription: "ok",
        },
      ]),
    );
  });

  afterEach(() => {
    queryClient.clear();
  });

  it("загружает сообщения TiPP и рендерит таблицу", async () => {
    const { container } = renderWithAdmiralTheme(
      <QueryClientProvider client={queryClient}>
        <TableSection openRequestModal={openRequestModal} />
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(mockAxios).toHaveBeenCalledWith(
        expect.objectContaining({
          url: "/artemis/tipp-incoming-messages",
          method: "GET",
        }),
      );
    });

    await waitFor(() => {
      expect((container.textContent ?? "").length).toBeGreaterThan(0);
    });
  });
});
