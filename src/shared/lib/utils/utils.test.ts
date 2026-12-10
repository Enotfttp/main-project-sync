import { addIdAndHoverTableRowData } from "./utils";

describe("addIdAndHoverTableRowData", () => {
  const first = { scheduleSourceGuid: "a", name: "Первый" } as const;
  const second = { scheduleSourceGuid: "b", name: "Второй" } as const;

  it("возвращает пустой массив, если arr равен undefined", () => {
    expect(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      addIdAndHoverTableRowData<any, any>("scheduleSourceGuid", undefined),
    ).toEqual([]);
  });

  it("возвращает пустой массив, если arr пустой", () => {
    expect(addIdAndHoverTableRowData("scheduleSourceGuid", [])).toEqual([]);
  });

  it("добавляет поля id и hover (по умолчанию false) к каждому элементу", () => {
    const result = addIdAndHoverTableRowData("scheduleSourceGuid", [
      first,
      second,
    ]);
    expect(result).toEqual([
      { scheduleSourceGuid: "a", name: "Первый", id: "a", hover: false },
      { scheduleSourceGuid: "b", name: "Второй", id: "b", hover: false },
    ]);
  });

  it("устанавливает hover в true, если isHover = true", () => {
    const result = addIdAndHoverTableRowData(
      "scheduleSourceGuid",
      [first],
      true,
    );
    expect(result).toEqual([
      { scheduleSourceGuid: "a", name: "Первый", id: "a", hover: true },
    ]);
  });

  it("не изменяет исходный массив и его элементы", () => {
    const originalArray = [first, second];
    const result = addIdAndHoverTableRowData(
      "scheduleSourceGuid",
      originalArray,
    );

    expect(originalArray).toEqual([first, second]);
    expect(first).not.toHaveProperty("id");
    expect(first).not.toHaveProperty("hover");
    expect(result[0]).not.toBe(first);
  });

  it("перезаписывает существующие свойства id и hover", () => {
    const itemWithExistingProps = {
      scheduleSourceGuid: "a",
      id: "old",
      hover: true,
    } as const;
    const result = addIdAndHoverTableRowData("scheduleSourceGuid", [
      itemWithExistingProps,
    ]);
    expect(result).toEqual([
      { scheduleSourceGuid: "a", id: "a", hover: false },
    ]);
  });
});
