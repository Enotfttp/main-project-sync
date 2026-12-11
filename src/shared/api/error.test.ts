import { getErrorMessage, getErrorStatus } from "./error";

// Тестирует функцию getErrorMessage на корректную обработку различных форматов ошибок
describe("getErrorMessage", () => {
  // Проверяет, что функция возвращает стандартное сообщение для undefined, null, пустого объекта или пустых данных
  it("возвращает стандартное сообщение для undefined, null, пустого объекта или пустых данных", () => {
    const defaultMessage = "Не удалось выполнить запрос. Попробуйте ещё раз";
    expect(getErrorMessage(undefined)).toBe(defaultMessage);
    expect(getErrorMessage(null)).toBe(defaultMessage);
    expect(getErrorMessage({})).toBe(defaultMessage);
    expect(getErrorMessage({ response: { data: {} } })).toBe(defaultMessage);
  });

  // Проверяет, что функция возвращает стандартное сообщение для некорректной структуры ошибки (например, Network Error)
  it("возвращает стандартное сообщение для структуры, не соответствующей API-ошибке", () => {
    const defaultMessage = "Не удалось выполнить запрос. Попробуйте ещё раз";
    expect(getErrorMessage({ message: "Network Error" })).toBe(defaultMessage);
  });

  // Проверяет, что функция извлекает сообщение об ошибке из response.data.errorMessage, если оно существует
  it("возвращает сообщение об ошибке от бэкенда, если оно присутствует", () => {
    expect(
      getErrorMessage({
        response: { data: { errorMessage: "Счёт не найден" } },
      }),
    ).toBe("Счёт не найден");
  });

  // Проверяет, что пустая строка в errorMessage возвращает пустую строку, а не стандартное сообщение
  it("возвращает пустую строку, если errorMessage пустой", () => {
    expect(getErrorMessage({ response: { data: { errorMessage: "" } } })).toBe(
      "",
    );
  });
});

// Тестирует функцию getErrorStatus на корректное извлечение кода статуса из разных источников
describe("getErrorStatus", () => {
  // Проверяет, что функция возвращает числовое значение status из response, если оно присутствует
  it("возвращает status из response, если он является числом", () => {
    expect(getErrorStatus({ response: { status: 404 } })).toBe(404);
  });

  // Проверяет приоритет status над errorCode, даже если status равен 0
  it("приоритет имеет status из response, даже если он равен 0", () => {
    expect(
      getErrorStatus({ response: { status: 0, data: { errorCode: "500" } } }),
    ).toBe(0);
  });

  // Проверяет, что функция парсит errorCode из response.data как число, если status отсутствует
  it("возвращает распарсенный errorCode, если status отсутствует", () => {
    expect(getErrorStatus({ response: { data: { errorCode: "400" } } })).toBe(
      400,
    );
  });

  // Проверяет, что пустая строка в errorCode преобразуется в 0 (как Number(""))
  it('возвращает 0, если errorCode — пустая строка (Number("") === 0)', () => {
    expect(getErrorStatus({ response: { data: { errorCode: "" } } })).toBe(0);
  });

  // Проверяет, что некорректный errorCode (не число) или отсутствие response возвращает 500 как дефолт
  it("возвращает 500 для некорректного errorCode или отсутствующего response", () => {
    expect(getErrorStatus({ response: { data: { errorCode: "400.5" } } })).toBe(
      500,
    );
    expect(getErrorStatus({ response: { data: { errorCode: "abc" } } })).toBe(
      500,
    );
    expect(getErrorStatus(undefined)).toBe(500);
    expect(getErrorStatus({})).toBe(500);
  });
});
