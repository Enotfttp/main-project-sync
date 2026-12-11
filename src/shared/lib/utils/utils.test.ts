import { addIdAndHoverTableRowData } from "./utils";

// Тестирует функцию addIdAndHoverTableRowData на добавление полей id и hover к элементам массива
describe("addIdAndHoverTableRowData", () => {
  // Определяем тестовые данные с фиксированными свойствами
  const first = { scheduleSourceGuid: "a", name: "Первый" } as const;
  const second = { scheduleSourceGuid: "b", name: "Второй" } as const;

  // Проверяет, что при передаче undefined возвращает пустой массив
  it("возвращает пустой массив, если arr равен undefined", () => {
    expect(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      addIdAndHoverTableRowData<any, any>("scheduleSourceGuid", undefined),
    ).toEqual([]);
  });

  // Проверяет, что при передаче пустого массива возвращает пустой массив
  it("возвращает пустой массив, если arr пустой", () => {
    expect(addIdAndHoverTableRowData("scheduleSourceGuid", [])).toEqual([]);
  });

  // Проверяет, что для каждого элемента добавляются поля id (на основе указанного ключа) и hover=false по умолчанию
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

  // Проверяет, что при isHover=true поле hover устанавливается в true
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

  // Проверяет, что функция не мутирует исходный массив и его элементы (создаёт новые объекты)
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

  // Проверяет, что существующие свойства id и hover в исходных объектах перезаписываются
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
