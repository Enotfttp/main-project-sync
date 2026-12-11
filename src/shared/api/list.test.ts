import { toListParams } from "./list";

// Тестирует функцию toListParams на корректное преобразование параметров пагинации и сортировки
describe("toListParams", () => {
  // Проверяет, что при отсутствии аргументов возвращаются все поля как undefined
  it("возвращает undefined для всех полей при отсутствии аргументов", () => {
    expect(toListParams()).toEqual({
      page: undefined,
      size: undefined,
      sort: undefined,
    });
  });

  // Проверяет, что пустой объект не вызывает ошибок и возвращает дефолтные undefined значения
  it("возвращает undefined для всех полей при передаче пустого объекта", () => {
    expect(toListParams({})).toEqual({
      page: undefined,
      size: undefined,
      sort: undefined,
    });
  });

  // Проверяет преобразование вложенного объекта page.page → page и page.pageSize → size
  it("преобразует page.page в page и page.pageSize в size", () => {
    expect(toListParams({ page: { page: 1, pageSize: 25 } })).toEqual({
      page: 1,
      size: 25,
      sort: undefined,
    });
  });

  // Проверяет преобразование массива объектов сортировки в массив строк формата "field,direction"
  it("преобразует массив сортировки в строки формата 'field,direction'", () => {
    expect(
      toListParams({
        sort: [
          { field: "date", direction: "desc" },
          { field: "name", direction: "asc" },
        ],
      }),
    ).toEqual({
      page: undefined,
      size: undefined,
      sort: ["date,desc", "name,asc"],
    });
  });

  // Проверяет, что пустой массив сортировки сохраняется как пустой массив (не превращается в undefined)
  it("сохраняет пустой массив сортировки как пустой массив", () => {
    expect(toListParams({ sort: [] })).toEqual({
      page: undefined,
      size: undefined,
      sort: [],
    });
  });

  // Проверяет корректное объединение параметров page и sort при одновременной передаче
  it("корректно объединяет параметры page и sort", () => {
    expect(
      toListParams({
        page: { page: 0, pageSize: 10 },
        sort: [{ field: "id", direction: "asc" }],
      }),
    ).toEqual({
      page: 0,
      size: 10,
      sort: ["id,asc"],
    });
  });
});
