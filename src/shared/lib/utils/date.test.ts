import {
  addCalendarMonths,
  calculateMaxDate,
  normalizedDate,
  parseIsoDate,
  splitDateValue,
  startOfToday,
  toDisplayDateValue,
  toIsoDateValue,
} from "./date";
import { jest } from "@jest/globals";

// Тестирует функцию splitDateValue на корректное разделение дат по разделителю " - "
describe("splitDateValue", () => {
  // Проверяет, что одиночная дата возвращается как один элемент, даже если содержит точки
  it("возвращает массив с одним элементом для неразделённого ввода", () => {
    expect(splitDateValue("15.06.2026")).toEqual(["15.06.2026"]);
  });

  // Проверяет, что при isRange=true строка разделяется по " - " на два элемента
  it("разделяет диапазон дат, если isRange = true", () => {
    expect(splitDateValue("15.06.2026 - 16.06.2026", true)).toEqual([
      "15.06.2026",
      "16.06.2026",
    ]);
  });

  // Проверяет, что при isRange=false диапазон не разбивается, возвращается вся строка
  it("возвращает всю строку как один элемент, если isRange = false", () => {
    expect(splitDateValue("15.06.2026 - 16.06.2026")).toEqual([
      "15.06.2026 - 16.06.2026",
    ]);
  });
});

// Тестирует функцию normalizedDate на преобразование ISO-даты в формат dd.mm.yyyy (и с временем)
describe("normalizedDate", () => {
  // Проверяет, что undefined и пустая строка возвращаются как пустая строка
  it("возвращает пустую строку для undefined или пустой строки", () => {
    expect(normalizedDate(undefined)).toBe("");
    expect(normalizedDate("")).toBe("");
  });

  // Проверяет преобразование ISO-даты (yyyy-mm-dd) в локальный формат dd.mm.yyyy
  it("преобразует дату в формат ru-RU без времени", () => {
    expect(normalizedDate("2026-06-15")).toBe("15.06.2026");
    expect(normalizedDate("2026-06-05")).toBe("05.06.2026");
  });

  // Проверяет преобразование с временем: добавляется ", HH:mm" при withTime=true
  it("преобразует дату в формат ru-RU с временем, если withTime = true", () => {
    expect(normalizedDate("2026-06-15T08:05:00.000Z", true)).toBe(
      "15.06.2026, 08:05",
    );
    expect(normalizedDate("2026-06-15", true)).toBe("15.06.2026, 00:00");
  });

  // Проверяет автоматическую коррекцию некорректных дат (например, 31 февраля → 3 марта)
  it("корректно обрабатывает переполнение даты (например, 31 февраля)", () => {
    expect(normalizedDate("2026-02-31")).toBe("03.03.2026");
  });
});

// Тестирует функцию toIsoDateValue на преобразование dd.mm.yyyy в yyyy-mm-dd
describe("toIsoDateValue", () => {
  // Проверяет преобразование одиночной даты из формата ru-RU в ISO
  it("преобразует дату из формата dd.mm.yyyy в yyyy-mm-dd", () => {
    expect(toIsoDateValue("15.06.2026")).toBe("2026-06-15");
    expect(toIsoDateValue("05.06.2026")).toBe("2026-06-05");
  });

  // Проверяет преобразование диапазона дат с сохранением структуры
  it("преобразует диапазон дат из формата dd.mm.yyyy - dd.mm.yyyy в yyyy-mm-dd - yyyy-mm-dd", () => {
    expect(toIsoDateValue("15.06.2026 - 16.06.2026", true)).toBe(
      "2026-06-15 - 2026-06-16",
    );
  });

  // Проверяет, что некорректные даты (например, 31 февраля) возвращают null
  it("возвращает null для некорректных или неполных дат", () => {
    expect(toIsoDateValue("31.02.2026")).toBeNull();
    expect(toIsoDateValue("15.06.2026 - 31.02.2026", true)).toBeNull();
    expect(toIsoDateValue("15.06.____")).toBeNull();
  });

  // Проверяет, что одиночная дата обрабатывается корректно даже при isRange=true
  it("обрабатывает одиночную дату с isRange=true, даже если разделителя нет", () => {
    expect(toIsoDateValue("15.06.2026", true)).toBe("2026-06-15");
  });
});

// Тестирует функцию toDisplayDateValue на обратное преобразование ISO → ru-RU
describe("toDisplayDateValue", () => {
  // Проверяет преобразование ISO-даты в формат dd.mm.yyyy
  it("преобразует дату из формата yyyy-mm-dd в dd.mm.yyyy", () => {
    expect(toDisplayDateValue("2026-06-05")).toBe("05.06.2026");
  });

  // Проверяет преобразование диапазона дат с сохранением разделителя
  it("преобразует диапазон дат из формата yyyy-mm-dd - yyyy-mm-dd в dd.mm.yyyy - dd.mm.yyyy", () => {
    expect(toDisplayDateValue("2026-06-15 - 2026-06-16", true)).toBe(
      "15.06.2026 - 16.06.2026",
    );
  });

  // Проверяет замену некорректной части диапазона на маску __.__.____
  it("заменяет некорректную часть на маску __.__.____", () => {
    expect(toDisplayDateValue("2026-06-15 - nope", true)).toBe(
      "15.06.2026 - __.__.____",
    );
  });

  // Проверяет, что пустая строка возвращает пустую строку
  it("возвращает пустую строку для пустого ввода", () => {
    expect(toDisplayDateValue("")).toBe("");
  });
});

// Тестирует функцию parseIsoDate на безопасный парсинг ISO-даты
describe("parseIsoDate", () => {
  // Проверяет корректный парсинг ISO-даты и удаление пробелов
  it("парсит корректную ISO-дату и обрезает пробелы", () => {
    const date1 = parseIsoDate("2026-06-15");
    const date2 = parseIsoDate(" 2026-06-15 ");
    expect(date1?.getFullYear()).toBe(2026);
    expect(date1?.getMonth()).toBe(5);
    expect(date1?.getDate()).toBe(15);
    expect(date2?.getFullYear()).toBe(2026);
    expect(date2?.getMonth()).toBe(5);
    expect(date2?.getDate()).toBe(15);
  });

  // Проверяет, что некорректные даты (неправильный формат, високосные ошибки, время) возвращают undefined
  it("возвращает undefined для некорректных дат", () => {
    expect(parseIsoDate("2026-02-31")).toBeUndefined();
    expect(parseIsoDate("2026-13-01")).toBeUndefined();
    expect(parseIsoDate("2026-06-15T00:00:00.000Z")).toBeUndefined();
    expect(parseIsoDate("")).toBeUndefined();
    expect(parseIsoDate(null)).toBeUndefined();
    expect(parseIsoDate()).toBeUndefined();
  });
});

// Тестирует функцию startOfToday на получение начала текущего дня в локальном часовом поясе
describe("startOfToday", () => {
  // Фиксируем время для детерминированного тестирования
  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 5, 15, 18, 30));
  });

  // Восстанавливаем реальное время после тестов
  afterAll(() => {
    jest.useRealTimers();
  });

  // Проверяет, что возвращается дата с нулевым временем (00:00:00) текущего дня
  it("возвращает локальное время 00:00:00 текущего дня", () => {
    const result = startOfToday();
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(5);
    expect(result.getDate()).toBe(15);
    expect(result.getHours()).toBe(0);
    expect(result.getMinutes()).toBe(0);
    expect(result.getSeconds()).toBe(0);
  });
});

// Тестирует функцию addCalendarMonths на корректное добавление/вычитание месяцев с учётом дней месяца
describe("addCalendarMonths", () => {
  // Проверяет переход с 31 января на 28 февраля (не високосный год)
  it("добавляет один месяц к 31 января 2026 → 28 февраля 2026", () => {
    const date = new Date(2026, 0, 31);
    const result = addCalendarMonths(date, 1);
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(1);
    expect(result.getDate()).toBe(28);
  });

  // Проверяет переход с 31 января на 29 февраля (високосный год)
  it("добавляет один месяц к 31 января 2024 → 29 февраля 2024 (високосный год)", () => {
    const date = new Date(2024, 0, 31);
    const result = addCalendarMonths(date, 1);
    expect(result.getFullYear()).toBe(2024);
    expect(result.getMonth()).toBe(1);
    expect(result.getDate()).toBe(29);
  });

  // Проверяет переход с 31 марта на 30 апреля (31 день → 30 дней)
  it("добавляет один месяц к 31 марта 2026 → 30 апреля 2026", () => {
    const date = new Date(2026, 2, 31);
    const result = addCalendarMonths(date, 1);
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(3);
    expect(result.getDate()).toBe(30);
  });

  // Проверяет вычитание месяцев (отрицательное значение)
  it("вычитает 3 месяца из 15 июня 2026 → 15 марта 2026", () => {
    const date = new Date(2026, 5, 15);
    const result = addCalendarMonths(date, -3);
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(2);
    expect(result.getDate()).toBe(15);
  });

  // Проверяет, что добавление 0 месяцев не меняет дату
  it("добавляет 0 месяцев → дата не меняется", () => {
    const date = new Date(2026, 0, 15);
    const result = addCalendarMonths(date, 0);
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(0);
    expect(result.getDate()).toBe(15);
  });
});

// Тестирует функцию calculateMaxDate на вычисление максимальной даты по заданному смещению
describe("calculateMaxDate", () => {
  // Проверяет добавление 10 дней к дате
  it("добавляет 10 дней к 2026-06-15 → 2026-06-25", () => {
    const result = calculateMaxDate("2026-06-15", "10d");
    expect(result?.getFullYear()).toBe(2026);
    expect(result?.getMonth()).toBe(5);
    expect(result?.getDate()).toBe(25);
  });

  // Проверяет обработку пробелов в строке смещения
  it("добавляет 2 дня с пробелами к 2026-06-15 → 2026-06-17", () => {
    const result = calculateMaxDate("2026-06-15", " 2D ");
    expect(result?.getFullYear()).toBe(2026);
    expect(result?.getMonth()).toBe(5);
    expect(result?.getDate()).toBe(17);
  });

  // Проверяет добавление 1 месяца с коррекцией дней (31 января → 28 февраля)
  it("добавляет 1 месяц к 31 января 2026 → 28 февраля 2026", () => {
    const result = calculateMaxDate("2026-01-31", "1m");
    expect(result?.getFullYear()).toBe(2026);
    expect(result?.getMonth()).toBe(1);
    expect(result?.getDate()).toBe(28);
  });

  // Проверяет добавление 1 года
  it("добавляет 1 год к 2026-06-15 → 2027-06-15", () => {
    const result = calculateMaxDate("2026-06-15", "1y");
    expect(result?.getFullYear()).toBe(2027);
    expect(result?.getMonth()).toBe(5);
    expect(result?.getDate()).toBe(15);
  });

  // Проверяет вычитание 3 месяцев
  it("вычитает 3 месяца из 2026-06-15 → 2026-03-15", () => {
    const result = calculateMaxDate("2026-06-15", "-3m");
    expect(result?.getFullYear()).toBe(2026);
    expect(result?.getMonth()).toBe(2);
    expect(result?.getDate()).toBe(15);
  });

  // Проверяет, что некорректные единицы (например, 'w' — недели) или некорректные даты возвращают undefined
  it("возвращает undefined для некорректной единицы измерения или некорректной даты", () => {
    expect(calculateMaxDate("2026-06-15", "1w")).toBeUndefined();
    expect(calculateMaxDate("2026-02-31", "1d")).toBeUndefined();
    expect(calculateMaxDate("2026-06-15")).toBeUndefined();
  });
});
