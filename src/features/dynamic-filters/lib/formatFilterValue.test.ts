import { formatFilterValue } from "./formatFilterValue";
import { IRenderField, RenderFieldType } from "../model/RenderFields.types";

// Вспомогательная функция для создания тестового поля с фиксированными свойствами и возможными переопределениями
const field = (
  type: RenderFieldType,
  extra?: Partial<IRenderField>,
): IRenderField => ({
  id: type,
  name: type,
  type,
  label: type,
  ...extra,
});

// Тестирует функцию formatFilterValue на корректное преобразование значений фильтров по типу поля
describe("formatFilterValue", () => {
  // Проверяет преобразование ISO-даты в формат dd.mm.yyyy
  it("должен форматировать тип date", () => {
    expect(formatFilterValue(field("date"), "2026-06-15")).toBe("15.06.2026");
  });

  // Проверяет, что нестроковые значения для date возвращают пустую строку
  it("должен возвращать пустую строку для нестрокового значения date", () => {
    expect(formatFilterValue(field("date"), 123)).toBe("");
  });

  // Проверяет преобразование диапазона дат из ISO в формат dd.mm.yyyy - dd.mm.yyyy
  it("должен форматировать тип date-range", () => {
    expect(
      formatFilterValue(field("date-range"), "2026-06-15 - 2026-06-16"),
    ).toBe("15.06.2026 - 16.06.2026");
  });

  // Проверяет, что нестроковые значения (например, массив) для date-range возвращают пустую строку
  it("должен возвращать пустую строку для нестрокового значения date-range", () => {
    expect(
      formatFilterValue(field("date-range"), ["2026-06-15", "2026-06-16"]),
    ).toBe("");
  });

  // Проверяет, что для select значение заменяется на метку, если найдено в options
  it("должен форматировать тип select с совпадающим значением", () => {
    expect(
      formatFilterValue(
        field("select", { options: [{ value: "a", label: "Альфа" }] }),
        "a",
      ),
    ).toBe("Альфа");
  });

  // Проверяет, что для select неизвестное значение возвращается без изменений
  it("должен возвращать исходное значение для select, если нет совпадения", () => {
    expect(
      formatFilterValue(
        field("select", { options: [{ value: "a", label: "Альфа" }] }),
        "z",
      ),
    ).toBe("z");
  });

  // Проверяет, что нестроковые значения для select возвращают пустую строку
  it("должен возвращать пустую строку для нестрокового значения select", () => {
    expect(
      formatFilterValue(
        field("select", { options: [{ value: "a", label: "Альфа" }] }),
        123,
      ),
    ).toBe("");
  });

  // Проверяет, что для multiselect массив значений преобразуется в строку с метками и непонятными значениями
  it("должен форматировать тип multiselect", () => {
    expect(
      formatFilterValue(
        field("multiselect", { options: [{ value: "a", label: "Альфа" }] }),
        ["a", "z"],
      ),
    ).toBe("Альфа, z");
  });

  // Проверяет, что не-массивные значения для multiselect возвращают пустую строку
  it("должен возвращать пустую строку для не-массивного значения multiselect", () => {
    expect(
      formatFilterValue(
        field("multiselect", { options: [{ value: "a", label: "Альфа" }] }),
        "a",
      ),
    ).toBe("");
  });

  // Проверяет, что boolean true преобразуется в "Да"
  it("должен форматировать boolean true", () => {
    expect(formatFilterValue(field("boolean"), true)).toBe("Да");
  });

  // Проверяет, что boolean false преобразуется в "Нет"
  it("должен форматировать boolean false", () => {
    expect(formatFilterValue(field("boolean"), false)).toBe("Нет");
  });

  // Проверяет, что непустая строка "true" (любая) интерпретируется как true
  it("считает непустую строку boolean истинной", () => {
    expect(formatFilterValue(field("boolean"), "true")).toBe("Да");
  });

  // Проверяет, что диапазон (объект с min/max) преобразуется в строку "min – max"
  it("должен форматировать тип range", () => {
    expect(formatFilterValue(field("range"), { min: 1, max: 9 })).toBe("1 – 9");
  });

  // Проверяет, что не-объектные значения (например, строка) для range возвращают пустую строку
  it("должен возвращать пустую строку для не-объектного значения range", () => {
    expect(formatFilterValue(field("range"), "1-9")).toBe("");
  });

  // Проверяет, что тип text корректно отображает числовые значения как строки
  it("должен форматировать тип text с числом", () => {
    expect(formatFilterValue(field("text"), 10)).toBe("10");
  });

  // Проверяет, что тип text сохраняет строковые значения без изменений
  it("должен форматировать тип text со строкой", () => {
    expect(formatFilterValue(field("text"), "hello")).toBe("hello");
  });
});
