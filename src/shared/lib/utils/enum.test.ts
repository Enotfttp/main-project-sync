import { enumKey, keysOf, text, valuesOf } from "./enum";

// Тестирует функцию keysOf на извлечение собственных ключей объекта в порядке объявления
describe("keysOf", () => {
  // Проверяет, что функция возвращает ключи константного объекта в порядке их объявления
  it("возвращает собственные ключи в порядке объявления", () => {
    const status = { CREATED: "Создан", SENT: "Отправлен" } as const;
    expect(keysOf(status)).toEqual(["CREATED", "SENT"]);
  });

  // Проверяет, что пустой объект возвращает пустой массив
  it("возвращает пустой массив для пустого объекта", () => {
    expect(keysOf({})).toEqual([]);
  });

  // Проверяет, что унаследованные свойства из прототипа игнорируются
  it("исключает унаследованные свойства", () => {
    const proto = { inherited: "x" };
    const record = Object.create(proto);
    record.own = "y";
    expect(keysOf(record)).toEqual(["own"]);
  });
});

// Тестирует функцию valuesOf на извлечение собственных значений объекта в порядке объявления
describe("valuesOf", () => {
  // Проверяет, что функция возвращает значения константного объекта в порядке их объявления
  it("возвращает собственные значения в порядке объявления", () => {
    const status = { CREATED: "Создан", SENT: "Отправлен" } as const;
    expect(valuesOf(status)).toEqual(["Создан", "Отправлен"]);
  });

  // Проверяет, что пустой объект возвращает пустой массив
  it("возвращает пустой массив для пустого объекта", () => {
    expect(valuesOf({})).toEqual([]);
  });

  // Проверяет, что унаследованные свойства из прототипа игнорируются
  it("исключает унаследованные свойства", () => {
    const proto = { inherited: "x" };
    const record = Object.create(proto);
    record.own = "y";
    expect(valuesOf(record)).toEqual(["y"]);
  });
});

// Тестирует функцию text на валидацию строкового значения
describe("text", () => {
  // Проверяет, что непустые строки (включая пробелы и цифры) возвращаются без изменений
  it("возвращает непустую строку без изменений", () => {
    expect(text("abc")).toBe("abc");
    expect(text("0")).toBe("0");
    expect(text("  ")).toBe("  ");
  });

  // Проверяет, что пустая строка, null, undefined и нестроковые значения возвращают undefined
  it("возвращает undefined для пустой строки, null, undefined или нестроковых значений", () => {
    expect(text("")).toBeUndefined();
    expect(text(undefined)).toBeUndefined();
    expect(text(null)).toBeUndefined();
    expect(text(0)).toBeUndefined();
    expect(text(1)).toBeUndefined();
    expect(text(false)).toBeUndefined();
    expect(text(true)).toBeUndefined();
  });
});

// Тестирует функцию enumKey на поиск ключа по значению в перечислении
describe("enumKey", () => {
  // Проверяет, что функция возвращает ключ, если переданное значение совпадает с ключом (а не с значением)
  it("возвращает ключ, если значение совпадает с ключом", () => {
    const status = { CREATED: "Создан", SENT: "Отправлен" } as const;
    expect(enumKey(status, "CREATED")).toBe("CREATED");
  });

  // Проверяет, что если передано значение (например, "Создан"), а не ключ — возвращается undefined
  it("возвращает undefined, если значение совпадает со значением (не ключом)", () => {
    const status = { CREATED: "Создан", SENT: "Отправлен" } as const;
    expect(enumKey(status, "Создан")).toBeUndefined();
  });

  // Проверяет обработку некорректных входных данных: пустая строка, null, undefined, число, системные свойства
  it("возвращает undefined для пустой строки, undefined, null, числа или несуществующего ключа", () => {
    const status = { CREATED: "Создан", SENT: "Отправлен" } as const;
    expect(enumKey(status, "")).toBeUndefined();
    expect(enumKey(status, undefined)).toBeUndefined();
    expect(enumKey(status, 1)).toBeUndefined();
    expect(enumKey(status, "toString")).toBeUndefined();
  });

  // Проверяет корректную работу с унаследованными свойствами: ключ должен быть собственным
  it("корректно обрабатывает унаследованные свойства", () => {
    const proto = { inherited: "x" };
    const record = Object.create(proto);
    record.own = "y";
    expect(enumKey(record, "own")).toBe("own");
    expect(enumKey(record, "inherited")).toBeUndefined();
  });
});
