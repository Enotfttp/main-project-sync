import { formatFilterValue } from "./formatFilterValue";
import { IRenderField, RenderFieldType } from "../model/RenderFields.types";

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

describe("formatFilterValue", () => {
  it("должен форматировать тип date", () => {
    expect(formatFilterValue(field("date"), "2026-06-15")).toBe("15.06.2026");
  });

  it("должен возвращать пустую строку для нестрокового значения date", () => {
    expect(formatFilterValue(field("date"), 123)).toBe("");
  });

  it("должен форматировать тип date-range", () => {
    expect(
      formatFilterValue(field("date-range"), "2026-06-15 - 2026-06-16"),
    ).toBe("15.06.2026 - 16.06.2026");
  });

  it("должен возвращать пустую строку для нестрокового значения date-range", () => {
    expect(
      formatFilterValue(field("date-range"), ["2026-06-15", "2026-06-16"]),
    ).toBe("");
  });

  it("должен форматировать тип select с совпадающим значением", () => {
    expect(
      formatFilterValue(
        field("select", { options: [{ value: "a", label: "Альфа" }] }),
        "a",
      ),
    ).toBe("Альфа");
  });

  it("должен возвращать исходное значение для select, если нет совпадения", () => {
    expect(
      formatFilterValue(
        field("select", { options: [{ value: "a", label: "Альфа" }] }),
        "z",
      ),
    ).toBe("z");
  });

  it("должен возвращать пустую строку для нестрокового значения select", () => {
    expect(
      formatFilterValue(
        field("select", { options: [{ value: "a", label: "Альфа" }] }),
        123,
      ),
    ).toBe("");
  });

  it("должен форматировать тип multiselect", () => {
    expect(
      formatFilterValue(
        field("multiselect", { options: [{ value: "a", label: "Альфа" }] }),
        ["a", "z"],
      ),
    ).toBe("Альфа, z");
  });

  it("должен возвращать пустую строку для не-массивного значения multiselect", () => {
    expect(
      formatFilterValue(
        field("multiselect", { options: [{ value: "a", label: "Альфа" }] }),
        "a",
      ),
    ).toBe("");
  });

  it("должен форматировать boolean true", () => {
    expect(formatFilterValue(field("boolean"), true)).toBe("Да");
  });

  it("должен форматировать boolean false", () => {
    expect(formatFilterValue(field("boolean"), false)).toBe("Нет");
  });

  it("считает непустую строку boolean истинной", () => {
    expect(formatFilterValue(field("boolean"), "true")).toBe("Да");
  });

  it("должен форматировать тип range", () => {
    expect(formatFilterValue(field("range"), { min: 1, max: 9 })).toBe("1 – 9");
  });

  it("должен возвращать пустую строку для не-объектного значения range", () => {
    expect(formatFilterValue(field("range"), "1-9")).toBe("");
  });

  it("должен форматировать тип text с числом", () => {
    expect(formatFilterValue(field("text"), 10)).toBe("10");
  });

  it("должен форматировать тип text со строкой", () => {
    expect(formatFilterValue(field("text"), "hello")).toBe("hello");
  });
});
