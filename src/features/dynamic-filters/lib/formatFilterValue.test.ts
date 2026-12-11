import { formatFilterValue } from "./formatFilterValue";

describe("formatFilterValue", () => {
  it("должен форматировать тип date", () => {
    const field = { id: "date", name: "date", type: "date", label: "Дата" };
    expect(formatFilterValue(field, "2026-06-15")).toBe("15.06.2026");
  });

  it("должен возвращать пустую строку для нестрокового значения date", () => {
    const field = { id: "date", name: "date", type: "date", label: "Дата" };
    expect(formatFilterValue(field, 123)).toBe("");
  });

  it("должен форматировать тип date-range", () => {
    const field = {
      id: "dateRange",
      name: "dateRange",
      type: "date-range",
      label: "Диапазон",
    };
    expect(formatFilterValue(field, "2026-06-15 - 2026-06-16")).toBe(
      "15.06.2026 – 16.06.2026",
    );
  });

  it("должен возвращать пустую строку для нестрокового значения date-range", () => {
    const field = {
      id: "dateRange",
      name: "dateRange",
      type: "date-range",
      label: "Диапазон",
    };
    expect(formatFilterValue(field, ["2026-06-15", "2026-06-16"])).toBe("");
  });

  it("должен форматировать тип select с совпадающим значением", () => {
    const field = {
      id: "select",
      name: "select",
      type: "select",
      label: "Выбор",
      options: [{ value: "a", label: "Альфа" }],
    };
    expect(formatFilterValue(field, "a")).toBe("Альфа");
  });

  it("должен возвращать исходное значение для select, если нет совпадения", () => {
    const field = {
      id: "select",
      name: "select",
      type: "select",
      label: "Выбор",
      options: [{ value: "a", label: "Альфа" }],
    };
    expect(formatFilterValue(field, "z")).toBe("z");
  });

  it("должен возвращать пустую строку для нестрокового значения select", () => {
    const field = {
      id: "select",
      name: "select",
      type: "select",
      label: "Выбор",
      options: [{ value: "a", label: "Альфа" }],
    };
    expect(formatFilterValue(field, 123)).toBe("");
  });

  it("должен форматировать тип multiselect", () => {
    const field = {
      id: "multiselect",
      name: "multiselect",
      type: "multiselect",
      label: "Множественный выбор",
      options: [{ value: "a", label: "Альфа" }],
    };
    expect(formatFilterValue(field, ["a", "z"])).toBe("Альфа, z");
  });

  it("должен возвращать пустую строку для не-массивного значения multiselect", () => {
    const field = {
      id: "multiselect",
      name: "multiselect",
      type: "multiselect",
      label: "Множественный выбор",
      options: [{ value: "a", label: "Альфа" }],
    };
    expect(formatFilterValue(field, "a")).toBe("");
  });

  it("должен форматировать boolean true", () => {
    const field = {
      id: "bool",
      name: "bool",
      type: "boolean",
      label: "Булево",
    };
    expect(formatFilterValue(field, true)).toBe("Да");
  });

  it("должен форматировать boolean false", () => {
    const field = {
      id: "bool",
      name: "bool",
      type: "boolean",
      label: "Булево",
    };
    expect(formatFilterValue(field, false)).toBe("Нет");
  });

  it("должен возвращать пустую строку для не-булевого значения", () => {
    const field = {
      id: "bool",
      name: "bool",
      type: "boolean",
      label: "Булево",
    };
    expect(formatFilterValue(field, "true")).toBe("");
  });

  it("должен форматировать тип range", () => {
    const field = {
      id: "range",
      name: "range",
      type: "range",
      label: "Диапазон",
    };
    expect(formatFilterValue(field, { min: 1, max: 9 })).toBe("1 – 9");
  });

  it("должен возвращать пустую строку для не-объектного значения range", () => {
    const field = {
      id: "range",
      name: "range",
      type: "range",
      label: "Диапазон",
    };
    expect(formatFilterValue(field, "1-9")).toBe("");
  });

  it("должен форматировать тип text с числом", () => {
    const field = { id: "text", name: "text", type: "text", label: "Текст" };
    expect(formatFilterValue(field, 10)).toBe("10");
  });

  it("должен форматировать тип text со строкой", () => {
    const field = { id: "text", name: "text", type: "text", label: "Текст" };
    expect(formatFilterValue(field, "hello")).toBe("hello");
  });
});
