import { jest } from "@jest/globals";

const notifyRestError = jest.fn();

jest.unstable_mockModule("@features/notification-rest-api", () => ({
  notifyRestError,
}));

const { queryClient } = await import("./queryClient");

describe("queryClient", () => {
  it("настраивает queries.retry на 1", () => {
    expect(queryClient.getDefaultOptions().queries?.retry).toBe(1);
  });

  it("настраивает queries.refetchOnWindowFocus на false", () => {
    expect(queryClient.getDefaultOptions().queries?.refetchOnWindowFocus).toBe(
      false,
    );
  });

  it("настраивает mutations.retry на 1", () => {
    expect(queryClient.getDefaultOptions().mutations?.retry).toBe(1);
  });

  it("вызывает notifyRestError при ошибке в QueryCache", () => {
    const error = new Error("fail");
    queryClient.getQueryCache().config.onError?.(error, {} as never);
    expect(notifyRestError).toHaveBeenCalledWith(error);
  });

  it("вызывает notifyRestError при ошибке в MutationCache", () => {
    const error = new Error("mutation");
    queryClient
      .getMutationCache()
      .config.onError?.(
        error,
        {} as never,
        undefined,
        {} as never,
        {} as never,
      );
    expect(notifyRestError).toHaveBeenCalledWith(error);
  });
});
