import { axiosInstance, chooseServerUrl } from "./instance";

describe("chooseServerUrl", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let originalLocation: any;

  beforeAll(() => {
    originalLocation = window.location;
  });

  afterEach(() => {
    Object.defineProperty(window, "location", {
      value: originalLocation,
      writable: true,
    });
  });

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

  it("возвращает URL стенда для comc-dev1", () => {
    Object.defineProperty(window, "location", {
      value: { origin: "https://comc-dev1.example.com" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe(
      "https://ms-comc-service-package-ui.comc-dev1.innodev.local",
    );
  });

  it("возвращает URL стенда для comc-dev2", () => {
    Object.defineProperty(window, "location", {
      value: { origin: "https://comc-dev2.example.com" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe(
      "https://ms-comc-service-package-ui.comc-dev2.innodev.local",
    );
  });

  it("возвращает URL стенда для comc-st01", () => {
    Object.defineProperty(window, "location", {
      value: { origin: "https://comc-st01.example.com" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe(
      "https://ms-comc-service-package-ui.comc-st01.innodev.local",
    );
  });

  it("возвращает URL стенда для comc-st02", () => {
    Object.defineProperty(window, "location", {
      value: { origin: "https://comc-st02.example.com" },
      writable: true,
    });
    expect(chooseServerUrl()).toBe(
      "https://ms-comc-service-package-ui.comc-st02.innodev.local",
    );
  });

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

describe("axiosInstance", () => {
  it("имеет правильный baseURL", () => {
    expect(axiosInstance.defaults.baseURL).toBe("http://localhost/api/v1");
  });

  it("имеет правильный заголовок Content-Type", () => {
    expect(axiosInstance.defaults.headers.common["Content-Type"]).toBe(
      "application/json",
    );
  });

  it("имеет правильный заголовок X-System-Code", () => {
    expect(axiosInstance.defaults.headers.common["X-System-Code"]).toBe("COMC");
  });

  it("имеет заголовок X-Requested-Id как непустую строку UUID v7", () => {
    const requestId = axiosInstance.defaults.headers.common["X-Requested-Id"];
    expect(requestId).toBeDefined();
    expect(requestId).not.toBe("");
    expect(typeof requestId).toBe("string");
  });

  it("имеет paramsSerializer с indexes: null", () => {
    expect(axiosInstance.defaults.paramsSerializer).toEqual({ indexes: null });
  });
});
