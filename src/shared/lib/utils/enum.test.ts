import { enumKey, keysOf, text, valuesOf } from "./enum";

describe("keysOf", () => {
  it("возвращает собственные ключи в порядке объявления", () => {
    const status = { CREATED: "Создан", SENT: "Отправлен" } as const;
    expect(keysOf(status)).toEqual(["CREATED", "SENT"]);
  });

  it("возвращает пустой массив для пустого объекта", () => {
    expect(keysOf({})).toEqual([]);
  });

  it("исключает унаследованные свойства", () => {
    const proto = { inherited: "x" };
    const record = Object.create(proto);
    record.own = "y";
    expect(keysOf(record)).toEqual(["own"]);
  });
});

describe("valuesOf", () => {
  it("возвращает собственные значения в порядке объявления", () => {
    const status = { CREATED: "Создан", SENT: "Отправлен" } as const;
    expect(valuesOf(status)).toEqual(["Создан", "Отправлен"]);
  });

  it("возвращает пустой массив для пустого объекта", () => {
    expect(valuesOf({})).toEqual([]);
  });

  it("исключает унаследованные свойства", () => {
    const proto = { inherited: "x" };
    const record = Object.create(proto);
    record.own = "y";
    expect(valuesOf(record)).toEqual(["y"]);
  });
});

describe("text", () => {
  it("возвращает непустую строку без изменений", () => {
    expect(text("abc")).toBe("abc");
    expect(text("0")).toBe("0");
    expect(text("  ")).toBe("  ");
  });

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

describe("enumKey", () => {
  it("возвращает ключ, если значение совпадает с ключом", () => {
    const status = { CREATED: "Создан", SENT: "Отправлен" } as const;
    expect(enumKey(status, "CREATED")).toBe("CREATED");
  });

  it("возвращает undefined, если значение совпадает со значением (не ключом)", () => {
    const status = { CREATED: "Создан", SENT: "Отправлен" } as const;
    expect(enumKey(status, "Создан")).toBeUndefined();
  });

  it("возвращает undefined для пустой строки, undefined, null, числа или несуществующего ключа", () => {
    const status = { CREATED: "Создан", SENT: "Отправлен" } as const;
    expect(enumKey(status, "")).toBeUndefined();
    expect(enumKey(status, undefined)).toBeUndefined();
    expect(enumKey(status, 1)).toBeUndefined();
    expect(enumKey(status, "toString")).toBeUndefined();
  });

  it("корректно обрабатывает унаследованные свойства", () => {
    const proto = { inherited: "x" };
    const record = Object.create(proto);
    record.own = "y";
    expect(enumKey(record, "own")).toBe("own");
    expect(enumKey(record, "inherited")).toBeUndefined();
  });
});
