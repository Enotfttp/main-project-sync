import { toListParams } from "./list";

describe("toListParams", () => {
  it("возвращает undefined для всех полей при отсутствии аргументов", () => {
    expect(toListParams()).toEqual({
      page: undefined,
      size: undefined,
      sort: undefined,
    });
  });

  it("возвращает undefined для всех полей при передаче пустого объекта", () => {
    expect(toListParams({})).toEqual({
      page: undefined,
      size: undefined,
      sort: undefined,
    });
  });

  it("преобразует page.page в page и page.pageSize в size", () => {
    expect(toListParams({ page: { page: 1, pageSize: 25 } })).toEqual({
      page: 1,
      size: 25,
      sort: undefined,
    });
  });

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

  it("сохраняет пустой массив сортировки как пустой массив", () => {
    expect(toListParams({ sort: [] })).toEqual({
      page: undefined,
      size: undefined,
      sort: [],
    });
  });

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
