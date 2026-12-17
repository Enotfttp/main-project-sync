import { filters, validatePackageFilter } from "./filters";
import { validate } from "@features/dynamic-filters/lib/validate";
import { TFilterValue } from "@features/dynamic-filters/model/DynamicFilters.types";
import { jest } from "@jest/globals";

const PACKAGE_DATE_ERROR = "Укажите дату поступления или отключения пакета";
const ACTIVATION_DATE_ERROR = "Укажите дату поступления";
const VALID_PERIOD = "2026-03-15 - 2026-06-15";

describe("validatePackageFilter", () => {
  it("пустой фильтр просит указать фильтры для поиска", () => {
    expect(validatePackageFilter({})).toBe("Укажите фильтры для поиска");
    expect(
      validatePackageFilter({
        packageName: "",
        activationDate: null,
        packageSubscriptionId: null,
      }),
    ).toBe("Укажите фильтры для поиска");
  });

  it("другой фильтр без дат просит дату поступления или отключения", () => {
    expect(validatePackageFilter({ packageName: "Пакет" })).toBe(
      PACKAGE_DATE_ERROR,
    );
    expect(validatePackageFilter({ packageStatus: "ACTIVE" })).toBe(
      PACKAGE_DATE_ERROR,
    );
    expect(validatePackageFilter({ paymentPeriod: VALID_PERIOD })).toBe(
      PACKAGE_DATE_ERROR,
    );
    expect(validatePackageFilter({ amountFullCur: "10.00" })).toBe(
      PACKAGE_DATE_ERROR,
    );
  });

  it("номер пакета и дата поступления сами сообщение не вызывают", () => {
    expect(
      validatePackageFilter({ packageSubscriptionId: "12" }),
    ).toBeUndefined();
    expect(
      validatePackageFilter({ activationDate: VALID_PERIOD }),
    ).toBeUndefined();
  });

  it("только дата отключения оставляет ошибку пустой даты поступления", () => {
    expect(validatePackageFilter({ deactivationDate: VALID_PERIOD })).toBe(
      ACTIVATION_DATE_ERROR,
    );
  });

  it("указанная дата снимает требование другого фильтра", () => {
    expect(
      validatePackageFilter({
        packageName: "Пакет",
        activationDate: VALID_PERIOD,
      }),
    ).toBeUndefined();
    expect(
      validatePackageFilter({
        packageStatus: "ACTIVE",
        deactivationDate: VALID_PERIOD,
      }),
    ).toBe(ACTIVATION_DATE_ERROR);
  });

  it("номер пакета не заменяет дату, если выбран другой фильтр", () => {
    expect(
      validatePackageFilter({
        packageSubscriptionId: "12",
        packageName: "Пакет",
      }),
    ).toBe(PACKAGE_DATE_ERROR);
  });
});

describe("поля фильтра пакета", () => {
  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 5, 15));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  const fieldErrors = (values: TFilterValue) => validate(values, filters);

  it("пустые поля не подменяют свои ошибки общим сообщением", () => {
    expect(fieldErrors({})).toEqual({});
  });

  it("некорректное значение остаётся ошибкой своего поля", () => {
    expect(
      fieldErrors({
        packageName: "Package",
        amountFullCur: "123456789.00",
        paymentPeriod: "2026-06-01 - 2026-06-16",
        packageSubscriptionId: "1",
        activationDate: "2026-01-01 - 2026-06-15",
      }),
    ).toEqual({
      packageName:
        "Для ввода доступны только буквы Кириллица в верхнем и нижнем регистре",
      amountFullCur: "Заполните поле, согласно формату 18,2",
      paymentPeriod: "Для вывода доступны данные не позднее текущего дня",
      packageSubscriptionId: "Допустим ввод не менее 2 символов",
      activationDate: "Для вывода доступны данные за три месяца",
    });
  });
});
