import { readStoredPages, writeStoredPages } from "./filterStorage";
import { jest } from "@jest/globals";

// Тестирует функции readStoredPages и writeStoredPages для работы с сохранением фильтров в sessionStorage
describe("filterStorage", () => {
  // Очищает sessionStorage перед каждым тестом для изоляции состояния
  beforeEach(() => {
    sessionStorage.clear();
  });

  // Проверяет, что при отсутствии данных в sessionStorage возвращается пустой объект
  it("должен возвращать пустой объект при пустом sessionStorage", () => {
    expect(readStoredPages()).toEqual({});
  });

  // Проверяет, что строка "null" в sessionStorage интерпретируется как пустой объект (не как null)
  it('должен возвращать пустой объект при JSON "null"', () => {
    sessionStorage.setItem("dynamic-filters", "null");
    expect(readStoredPages()).toEqual({});
  });

  // Проверяет, что объект с полем pages: null возвращает пустой объект, а не { pages: null }
  it('должен возвращать пустой объект при JSON {"pages": null}', () => {
    sessionStorage.setItem("dynamic-filters", '{"pages": null}');
    expect(readStoredPages()).toEqual({});
  });

  // Проверяет, что массив в поле pages корректно парсится и возвращается как массив
  it('должен возвращать пустой массив при JSON {"pages": []}', () => {
    sessionStorage.setItem("dynamic-filters", '{"pages": []}');
    expect(readStoredPages()).toEqual([]);
  });

  // Проверяет корректную сериализацию и десериализацию сложного объекта фильтров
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

  // Проверяет, что функция writeStoredPages корректно обрабатывает ошибки записи в sessionStorage (например, переполнение)
  it("должен не выбрасывать ошибку, если sessionStorage.setItem бросает исключение", () => {
    const originalSetItem = sessionStorage.setItem;
    sessionStorage.setItem = jest.fn().mockImplementation(() => {
      throw new Error("Storage full");
    });

    expect(() => writeStoredPages({ requests: {} })).not.toThrow();

    sessionStorage.setItem = originalSetItem;
  });
});
