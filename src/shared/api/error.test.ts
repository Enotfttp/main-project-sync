import { getErrorMessage, getErrorStatus } from "./error";

describe("getErrorMessage", () => {
  it("возвращает стандартное сообщение для undefined, null, пустого объекта или пустых данных", () => {
    const defaultMessage = "Не удалось выполнить запрос. Попробуйте ещё раз";
    expect(getErrorMessage(undefined)).toBe(defaultMessage);
    expect(getErrorMessage(null)).toBe(defaultMessage);
    expect(getErrorMessage({})).toBe(defaultMessage);
    expect(getErrorMessage({ response: { data: {} } })).toBe(defaultMessage);
  });

  it("возвращает стандартное сообщение для структуры, не соответствующей API-ошибке", () => {
    const defaultMessage = "Не удалось выполнить запрос. Попробуйте ещё раз";
    expect(getErrorMessage({ message: "Network Error" })).toBe(defaultMessage);
  });

  it("возвращает сообщение об ошибке от бэкенда, если оно присутствует", () => {
    expect(
      getErrorMessage({
        response: { data: { errorMessage: "Счёт не найден" } },
      }),
    ).toBe("Счёт не найден");
  });

  it("возвращает пустую строку, если errorMessage пустой", () => {
    expect(getErrorMessage({ response: { data: { errorMessage: "" } } })).toBe(
      "",
    );
  });
});

describe("getErrorStatus", () => {
  it("возвращает status из response, если он является числом", () => {
    expect(getErrorStatus({ response: { status: 404 } })).toBe(404);
  });

  it("приоритет имеет status из response, даже если он равен 0", () => {
    expect(
      getErrorStatus({ response: { status: 0, data: { errorCode: "500" } } }),
    ).toBe(0);
  });

  it("возвращает распарсенный errorCode, если status отсутствует", () => {
    expect(getErrorStatus({ response: { data: { errorCode: "400" } } })).toBe(
      400,
    );
  });

  it('возвращает 0, если errorCode — пустая строка (Number("") === 0)', () => {
    expect(getErrorStatus({ response: { data: { errorCode: "" } } })).toBe(0);
  });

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
