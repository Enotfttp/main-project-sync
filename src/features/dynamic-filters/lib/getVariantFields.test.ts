import { getVariantFields } from "./getVariantFields";
import { FilterVariant } from "../model/DynamicFilters.types";

describe("getVariantFields", () => {
  const first: FilterVariant = {
    label: "Первый",
    fields: [{ id: "a", name: "a", type: "text", label: "A" }],
  };
  const second: FilterVariant = {
    label: "Второй",
    fields: [{ id: "b", name: "b", type: "text", label: "B" }],
  };

  it("должен возвращать поля варианта с совпадающей меткой", () => {
    expect(getVariantFields([first, second], "Второй")).toEqual(second.fields);
  });

  it("должен возвращать поля первого варианта, если метка undefined", () => {
    expect(getVariantFields([first, second], undefined)).toEqual(first.fields);
  });

  it("должен возвращать поля первого варианта, если метка не найдена", () => {
    expect(getVariantFields([first, second], "Нет")).toEqual(first.fields);
  });
});
