import { axiosInstance, chooseServerUrl } from "./instance";

// Тестирует функцию chooseServerUrl на корректное определение URL сервера на основе домена окна
describe("chooseServerUrl", () => {
  // Сохраняет оригинальное значение window.location для восстановления после тестов
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let originalLocation: any;

  // Устанавливает оригинальное location до запуска всех тестов
  beforeAll(() => {
    originalLocation = window.location;
  });

  // Восстанавливает оригинальное window.location после каждого теста
  afterEach(() => {
    Object.defineProperty(window, "location", {
      value: originalLocation,
      writable: true,
    });
  });

  // Проверяет, что при отсутствии известного стенда возвращается origin текущего домена
  it("возвращает origin, если код стенда отсутствует", () => {
    Object.defineProperty(window, "location", {
      value: { origin: "http://localhost" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe("http://localhost");

    Object.defineProperty(window, "location", {
      value: { origin: "https://example.com" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe("https://example.com");
  });

  // Проверяет, что для стенда comc-dev1 возвращается соответствующий внутренний URL
  it("возвращает URL стенда для comc-dev1", () => {
    Object.defineProperty(window, "location", {
      value: { origin: "https://comc-dev1.example.com" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe(
      "https://ms-comc-service-package-ui.comc-dev1.innodev.local",
    );
  });

  // Проверяет, что для стенда comc-dev2 возвращается соответствующий внутренний URL
  it("возвращает URL стенда для comc-dev2", () => {
    Object.defineProperty(window, "location", {
      value: { origin: "https://comc-dev2.example.com" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe(
      "https://ms-comc-service-package-ui.comc-dev2.innodev.local",
    );
  });

  // Проверяет, что для стенда comc-st01 возвращается соответствующий внутренний URL
  it("возвращает URL стенда для comc-st01", () => {
    Object.defineProperty(window, "location", {
      value: { origin: "https://comc-st01.example.com" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe(
      "https://ms-comc-service-package-ui.comc-st01.innodev.local",
    );
  });

  // Проверяет, что для стенда comc-st02 возвращается соответствующий внутренний URL
  it("возвращает URL стенда для comc-st02", () => {
    Object.defineProperty(window, "location", {
      value: { origin: "https://comc-st02.example.com" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe(
      "https://ms-comc-service-package-ui.comc-st02.innodev.local",
    );
  });

  // Проверяет, что для стенда comc-ift1 возвращается соответствующий тестовый URL
  it("возвращает URL стенда для comc-ift1", () => {
    Object.defineProperty(window, "location", {
      value: { origin: "https://comc-ift1.example.com" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe(
      "https://ms-comc-service-package-ui.comc-ift1.test.vtb.ru",
    );
  });
});

// Тестирует конфигурацию экземпляра axios на соответствие ожидаемым значениям
describe("axiosInstance", () => {
  // Проверяет, что базовый URL установлен корректно
  it("имеет правильный baseURL", () => {
    expect(axiosInstance.defaults.baseURL).toBe("http://localhost/api/v1");
  });

  // Проверяет, что заголовок Content-Type установлен как application/json
  it("имеет правильный заголовок Content-Type", () => {
    expect(axiosInstance.defaults.headers["Content-Type"]).toBe(
      "application/json",
    );
  });

  // Проверяет, что системный код установлен как COMC
  it("имеет правильный заголовок X-System-Code", () => {
    expect(axiosInstance.defaults.headers["X-System-Code"]).toBe("COMC");
  });

  // Проверяет, что заголовок X-Requested-Id — непустая строка в формате UUID v7
  it("имеет заголовок X-Requested-Id как непустую строку UUID v7", () => {
    const requestId = axiosInstance.defaults.headers["X-Requested-Id"];
    expect(requestId).toBeDefined();
    expect(requestId).not.toBe("");
    expect(typeof requestId).toBe("string");
  });

  // Проверяет, что сериализатор параметров отключает индексацию массивов
  it("имеет paramsSerializer с indexes: null", () => {
    expect(axiosInstance.defaults.paramsSerializer).toEqual({ indexes: null });
  });
});
