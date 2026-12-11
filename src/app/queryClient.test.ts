import { jest } from "@jest/globals";

// Мокаем функцию notifyRestError для отслеживания вызовов при ошибках запросов
const notifyRestError = jest.fn();

// Мокаем модуль с API уведомлений, чтобы перехватить вызов notifyRestError
jest.unstable_mockModule("@features/notification-rest-api", () => ({
  notifyRestError,
}));

// Асинхронно импортируем queryClient для тестирования его конфигурации
const { queryClient } = await import("./queryClient");

// Тестирует глобальную конфигурацию QueryClient из react-query
describe("queryClient", () => {
  // Проверяет, что количество попыток повтора для запросов установлено в 1
  it("настраивает queries.retry на 1", () => {
    expect(queryClient.getDefaultOptions().queries?.retry).toBe(1);
  });

  // Проверяет, что автоматическое обновление при фокусе окна отключено
  it("настраивает queries.refetchOnWindowFocus на false", () => {
    expect(queryClient.getDefaultOptions().queries?.refetchOnWindowFocus).toBe(
      false,
    );
  });

  // Проверяет, что количество попыток повтора для мутаций установлено в 1
  it("настраивает mutations.retry на 1", () => {
    expect(queryClient.getDefaultOptions().mutations?.retry).toBe(1);
  });

  // Проверяет, что при ошибке в QueryCache вызывается notifyRestError с переданной ошибкой
  it("вызывает notifyRestError при ошибке в QueryCache", () => {
    const error = new Error("fail");
    queryClient.getQueryCache().config.onError?.(error, {} as never);
    expect(notifyRestError).toHaveBeenCalledWith(error);
  });

  // Проверяет, что при ошибке в MutationCache вызывается notifyRestError с переданной ошибкой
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
