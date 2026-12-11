import {
  required,
  validateAmount,
  validateCountNum,
  validatePackageName,
  validateReceiptDate,
} from "./validate";
import { jest } from "@jest/globals";

// Тестирует функцию required на проверку обязательного поля
describe("required", () => {
  // Проверяет, что пустые/некорректные значения (undefined, null, "", false, []) возвращают сообщение об обязательности
  it('возвращает "Данное поле обязательное" для undefined, null, "", false, []', () => {
    expect(required(undefined)).toBe("Данное поле обязательное");
    expect(required(null)).toBe("Данное поле обязательное");
    expect(required("")).toBe("Данное поле обязательное");
    expect(required(false)).toBe("Данное поле обязательное");
    expect(required([])).toBe("Данное поле обязательное");
  });

  // Проверяет, что непустые/корректные значения (0, 1, "a", ["x"], true) не вызывают ошибки — возвращают undefined
  it('возвращает undefined для 0, 1, "a", ["x"], true', () => {
    expect(required(0)).toBeUndefined();
    expect(required(1)).toBeUndefined();
    expect(required("a")).toBeUndefined();
    expect(required(["x"])).toBeUndefined();
    expect(required(true)).toBeUndefined();
  });
});

// Тестирует функцию validateAmount на валидацию числового значения с форматом 18,2
describe("validateAmount", () => {
  // Проверяет, что пустые, нестроковые или корректные форматы (включая дроби и целые) возвращают undefined
  it("возвращает undefined для пустой строки, нестрокового значения или корректного формата", () => {
    expect(validateAmount(undefined)).toBeUndefined();
    expect(validateAmount("")).toBeUndefined();
    expect(validateAmount(10)).toBeUndefined();
    expect(validateAmount("12345678.12")).toBeUndefined();
    expect(validateAmount("1.")).toBeUndefined();
    expect(validateAmount(".12")).toBeUndefined();
  });

  // Проверяет, что значение превышает допустимую длину (более 18 цифр до запятой или более 2 после)
  it('возвращает "Заполните поле, согласно формату 18,2" при неверной длине', () => {
    expect(validateAmount("123456789")).toBe(
      "Заполните поле, согласно формату 18,2",
    );
    expect(validateAmount("1.123")).toBe(
      "Заполните поле, согласно формату 18,2",
    );
  });
});

// Тестирует функцию validateCountNum на ограничение длины ввода (мин/макс)
describe("validateCountNum", () => {
  const validator = validateCountNum(2, 4);

  // Проверяет, что длина меньше минимума вызывает ошибку
  it("возвращает ошибку, если длина меньше минимальной", () => {
    expect(validator("a")).toBe("Допустим ввод не менее 2 символов");
  });

  // Проверяет, что длина больше максимума вызывает ошибку
  it("возвращает ошибку, если длина больше максимальной", () => {
    expect(validator("abcde")).toBe("Допустим ввод не более 4 символов");
  });

  // Проверяет, что корректная длина и числовые значения не вызывают ошибок
  it("возвращает undefined для корректной длины или числового значения", () => {
    expect(validator("abcd")).toBeUndefined();
    expect(validator(12)).toBeUndefined();
  });

  // Проверяет, что null и пустая строка игнорируются (не валидируются)
  it("пропускает null и пустую строку", () => {
    expect(validator(null)).toBeUndefined();
    expect(validator("")).toBeUndefined();
  });
});

// Тестирует функцию validatePackageName на запрет определённых символов (например, кириллица)
describe("validatePackageName", () => {
  // Проверяет, что пустые, пробельные, латинские или спецсимволы не вызывают ошибки
  it("возвращает undefined для некорректных или пустых значений", () => {
    expect(validatePackageName(undefined)).toBeUndefined();
    expect(validatePackageName("")).toBeUndefined();
    expect(validatePackageName("   ")).toBeUndefined();
    expect(validatePackageName("Package")).toBeUndefined();
    expect(validatePackageName("Пакет!")).toBeUndefined();
  });

  // Проверяет, что строки, содержащие только кириллицу или кириллицу с дефисом, запрещены
  it('возвращает "Недопустимый формат данных" для значений, соответствующих регулярному выражению', () => {
    expect(validatePackageName("Пакет")).toBe("Недопустимый формат данных");
    expect(validatePackageName("Пакет-1")).toBe("Недопустимый формат данных");
  });
});

// Тестирует функцию validateReceiptDate на валидацию диапазона дат с ограничением по времени
describe("validateReceiptDate", () => {
  // Фиксируем текущую дату для детерминированного тестирования
  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 5, 15)); // 15 июня 2026
  });

  // Восстанавливаем реальное время после тестов
  afterAll(() => {
    jest.useRealTimers();
  });

  // Проверяет, что корректный диапазон (в пределах 3 месяцев и не позднее сегодняшнего дня) возвращает undefined
  it("возвращает undefined для корректного диапазона дат", () => {
    expect(validateReceiptDate("2026-03-15 - 2026-06-15")).toBeUndefined();
  });

  // Проверяет, что начало диапазона раньше 3 месяцев назад вызывает ошибку
  it('возвращает "Для вывода доступны данные за три месяца", если начало диапазона раньше трех месяцев назад', () => {
    expect(validateReceiptDate("2026-03-14 - 2026-06-15")).toBe(
      "Для вывода доступны данные за три месяца",
    );
  });

  // Проверяет, что конец диапазона после текущей даты вызывает ошибку
  it('возвращает "Для вывода доступны данные не позднее текущего дня", если конец диапазона после сегодняшнего дня', () => {
    expect(validateReceiptDate("2026-06-01 - 2026-06-16")).toBe(
      "Для вывода доступны данные не позднее текущего дня",
    );
  });

  // Проверяет, что конец диапазона раньше начала вызывает ошибку
  it('возвращает "Окончание периода не может быть раньше его начала", если конец раньше начала', () => {
    expect(validateReceiptDate("2026-06-10 - 2026-06-01")).toBe(
      "Окончание периода не может быть раньше его начала",
    );
  });

  // Проверяет, что некорректные форматы (не ISO, не диапазон, null, пусто) игнорируются
  it("возвращает undefined для некорректных форматов", () => {
    expect(validateReceiptDate(undefined)).toBeUndefined();
    expect(validateReceiptDate("")).toBeUndefined();
    expect(validateReceiptDate("15.06.2026 - 15.06.2026")).toBeUndefined();
    expect(validateReceiptDate("2026-06-01")).toBeUndefined();
  });
});
