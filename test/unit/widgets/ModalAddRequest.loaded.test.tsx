import { ComcRequestContentDtoEventType } from "@entities/artemis-tipp-incoming-messages";
import { ModalAddRequest } from "@widgets/Modals/ModalAddRequest/ModalAddRequest";
import { EMPTY_COMC_MESSAGE } from "@widgets/Modals/ModalAddRequest/utils";
import { QueryClientProvider } from "@tanstack/react-query";
import { screen } from "@testing-library/react";
import { createTestQueryClient } from "../../createTestQueryClient";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it, vi } from "vitest";

const loadedMessage = {
  metadata: {
    uuid: "loaded-uuid",
    timestamp: "2024-01-01T00:00:00.000Z",
    systemCode: "SYS",
  },
  comcMessages: [
    {
      ...EMPTY_COMC_MESSAGE.comcMessages,
      eventType: ComcRequestContentDtoEventType.PACKAGE_ACTIVATION,
    },
  ],
};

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
        data: loadedMessage,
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

describe("ModalAddRequest (редактирование)", () => {
  it("подставляет initialValues из useGetReceiveMessageRequest при id !== new", () => {
    const client = createTestQueryClient();
    renderWithAdmiralTheme(
      <QueryClientProvider client={client}>
        <ModalAddRequest id="msg-1" />
      </QueryClientProvider>,
    );
    expect(screen.getByText(/COMC Messages \(1\)/)).toBeInTheDocument();
  });
});
