import { getVariantFields } from "./getVariantFields";
import { FilterVariant } from "../model/DynamicFilters.types";

// Тестирует функцию getVariantFields на выбор полей фильтра по метке варианта
describe("getVariantFields", () => {
  // Определяет два тестовых варианта фильтров с уникальными метками и полями
  const first: FilterVariant = {
    label: "Первый",
    fields: [{ id: "a", name: "a", type: "text", label: "A" }],
  };
  const second: FilterVariant = {
    label: "Второй",
    fields: [{ id: "b", name: "b", type: "text", label: "B" }],
  };

  // Проверяет, что при совпадении метки возвращаются поля соответствующего варианта
  it("должен возвращать поля варианта с совпадающей меткой", () => {
    expect(getVariantFields([first, second], "Второй")).toEqual(second.fields);
  });

  // Проверяет, что при передаче undefined возвращаются поля первого варианта по умолчанию
  it("должен возвращать поля первого варианта, если метка undefined", () => {
    expect(getVariantFields([first, second], undefined)).toEqual(first.fields);
  });

  // Проверяет, что при отсутствии совпадения метки возвращаются поля первого варианта как fallback
  it("должен возвращать поля первого варианта, если метка не найдена", () => {
    expect(getVariantFields([first, second], "Нет")).toEqual(first.fields);
  });
});
