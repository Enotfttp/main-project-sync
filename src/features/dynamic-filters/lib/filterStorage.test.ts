import { readStoredPages, writeStoredPages } from "./filterStorage";
import { jest } from "@jest/globals";

describe("filterStorage", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("должен возвращать пустой объект при пустом sessionStorage", () => {
    expect(readStoredPages()).toEqual({});
  });

  it('должен возвращать пустой объект при JSON "null"', () => {
    sessionStorage.setItem("dynamic-filters", "null");
    expect(readStoredPages()).toEqual({});
  });

  it('должен возвращать пустой объект при JSON {"pages": null}', () => {
    sessionStorage.setItem("dynamic-filters", '{"pages": null}');
    expect(readStoredPages()).toEqual({});
  });

  it('должен возвращать пустой массив при JSON {"pages": []}', () => {
    sessionStorage.setItem("dynamic-filters", '{"pages": []}');
    expect(readStoredPages()).toEqual([]);
  });

  it("должен корректно записывать и читать сохранённые страницы", () => {
    const data = {
      requests: {
        filters: { name: "a" },
        variant: "Первый",
        isShowFilters: false,
      },
    };
    writeStoredPages(data);
    expect(readStoredPages()).toEqual(data);
  });

  it("должен не выбрасывать ошибку, если sessionStorage.setItem бросает исключение", () => {
    const originalSetItem = sessionStorage.setItem;
    sessionStorage.setItem = jest.fn().mockImplementation(() => {
      throw new Error("Storage full");
    });

    expect(() => writeStoredPages({ requests: {} })).not.toThrow();

    sessionStorage.setItem = originalSetItem;
  });
});
