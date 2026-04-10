import { createTestQueryClient } from "../../createTestQueryClient";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { TableSection } from "@pages/DocumentsPage/components/TableSection/TableSection";
import { uid } from "@shared/utils/utils.ts";
import { QueryClientProvider } from "@tanstack/react-query";
import { waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockAxios = vi.hoisted(() =>
  vi.fn(() =>
    Promise.resolve({
      items: [
        { id: "1", documentSourceGuid: "group-a" },
        { id: "2", documentSourceGuid: "group-a" },
      ],
    }),
  ),
);

vi.mock("@shared/api/axiosInstance", () => ({
  axiosInstance: mockAxios,
}));

const openModal = vi.fn();
vi.mock("@features/ModalRouting/useModalManager", () => ({
  useModalManager: () => ({ openModal }),
}));

describe("DocumentsPage TableSection", () => {
  let queryClient: ReturnType<typeof createTestQueryClient>;

  beforeEach(() => {
    queryClient = createTestQueryClient();
    openModal.mockClear();
    mockAxios.mockImplementation(() =>
      Promise.resolve({
        items: [
          { id: "1", documentSourceGuid: "group-a" },
          { id: "2", documentSourceGuid: "group-a" },
        ],
      }),
    );
  });

  afterEach(() => {
    queryClient.clear();
  });

  it("загружает документы и рендерит таблицу", async () => {
    const { container } = renderWithAdmiralTheme(
      <QueryClientProvider client={queryClient}>
        <TableSection listValue={[{ id: uid(), children: "123" }]} />
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(mockAxios).toHaveBeenCalledWith(
        expect.objectContaining({ url: "/document", method: "GET" }),
      );
    });

    await waitFor(() => {
      expect((container.textContent ?? "").length).toBeGreaterThan(0);
    });
  });
});
