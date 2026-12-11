import { formatFilterValue } from "./formatFilterValue";
import { IRenderField, RenderFieldType } from "../model/RenderFields.types";

// Вспомогательная функция для создания тестового поля фильтра с фиксированными свойствами и возможными переопределениями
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

// Тестирует функцию formatFilterValue на корректное преобразование значений фильтров в отображаемый формат
describe("formatFilterValue", () => {
  // Проверяет преобразование ISO-даты (yyyy-mm-dd) в локальный формат dd.mm.yyyy
  it("должен форматировать тип date", () => {
    expect(formatFilterValue(field("date"), "2026-06-15")).toBe("15.06.2026");
  });

  // Проверяет, что нестроковые значения (число, объект и т.д.) для типа date возвращают пустую строку
  it("должен возвращать пустую строку для нестрокового значения date", () => {
    expect(formatFilterValue(field("date"), 123)).toBe("");
  });

  // Проверяет преобразование диапазона дат из ISO-формата в отображаемый формат с разделителем " - "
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

  // Проверяет, что для select значение заменяется на соответствующую метку из options, если найдено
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

  // Проверяет, что нестроковые значения (число, boolean и т.д.) для select возвращают пустую строку
  it("должен возвращать пустую строку для нестрокового значения select", () => {
    expect(
      formatFilterValue(
        field("select", { options: [{ value: "a", label: "Альфа" }] }),
        123,
      ),
    ).toBe("");
  });

  // Проверяет, что для multiselect массив значений преобразуется в строку с метками и непонятными значениями через запятую
  it("должен форматировать тип multiselect", () => {
    expect(
      formatFilterValue(
        field("multiselect", { options: [{ value: "a", label: "Альфа" }] }),
        ["a", "z"],
      ),
    ).toBe("Альфа, z");
  });

  // Проверяет, что не-массивные значения (строка, число) для multiselect возвращают пустую строку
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

  // Проверяет, что любая непустая строка (даже "true") интерпретируется как true для boolean
  it("считает непустую строку boolean истинной", () => {
    expect(formatFilterValue(field("boolean"), "true")).toBe("Да");
  });

  // Проверяет, что объект range с min и max преобразуется в строку "min – max"
  it("должен форматировать тип range", () => {
    expect(formatFilterValue(field("range"), { min: 1, max: 9 })).toBe("1 – 9");
  });

  // Проверяет, что не-объектные значения (строка, число) для range возвращают пустую строку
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
