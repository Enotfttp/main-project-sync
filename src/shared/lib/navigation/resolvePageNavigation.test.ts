import {
  compileMatchedPath,
  resolveChildPath,
  resolvePageNavigation,
} from "./resolvePageNavigation";

// Тестирует функцию resolvePageNavigation на корректное определение навигационных данных по пути
describe("resolvePageNavigation", () => {
  // Проверяет, что корневой путь возвращает null (нет навигации для главной страницы)
  it("возвращает null для корневого пути", () => {
    expect(resolvePageNavigation("/")).toBeNull();
  });

  // Проверяет, что несуществующий путь не вызывает ошибок и возвращает null
  it("возвращает null для несуществующего пути", () => {
    expect(resolvePageNavigation("/unknown")).toBeNull();
  });

  // Проверяет навигационные данные для списка графиков
  it("возвращает данные навигации для /schedules", () => {
    expect(resolvePageNavigation("/schedules")).toEqual({
      to: "/",
      backLabel: "Главная страница",
      title: "Графики",
    });
  });

  // Проверяет навигацию для списка периодов конкретного графика
  it("возвращает данные навигации для /schedules/sch-1/periods", () => {
    expect(resolvePageNavigation("/schedules/sch-1/periods")).toEqual({
      to: "/schedules?id=sch-1",
      backLabel: "Подробная информация по графику",
      title: "Список периодов по графику №sch-1",
    });
  });

  // Проверяет навигацию для истории запроса
  it("возвращает данные навигации для /requests/req-1/history", () => {
    expect(resolvePageNavigation("/requests/req-1/history")).toEqual({
      to: "/requests?id=req-1",
      backLabel: "Подробная информация о запросе",
      title: "История по запросу №req-1",
    });
  });

  // Проверяет навигацию для объединённых документов документа в пакете
  it("возвращает данные навигации для /packages/pkg-1/documents/doc-9/documentUnions", () => {
    expect(
      resolvePageNavigation("/packages/pkg-1/documents/doc-9/documentUnions"),
    ).toEqual({
      to: "/packages/pkg-1/documents?id=doc-9",
      backLabel: "Подробная информация по документу",
      title: "Документы объединённого документа №doc-9",
    });
  });

  // Проверяет навигацию для отчёта по карточному контролю с параметром графика
  it("возвращает данные навигации для /reports/cardIndexControl/sch-1/periods", () => {
    expect(
      resolvePageNavigation("/reports/cardIndexControl/sch-1/periods"),
    ).toEqual({
      to: "/reports/cardIndexControl?id=sch-1",
      backLabel: "Подробная информация по графику",
      title: "Список периодов по графику №sch-1",
    });
  });
});

// Тестирует функцию resolveChildPath на корректное построение дочерних маршрутов
describe("resolveChildPath", () => {
  // Проверяет формирование дочернего пути с одним параметром id
  it("возвращает путь дочернего маршрута с параметром id", () => {
    expect(resolveChildPath("/schedules", "period", { id: "sch-1" })).toBe(
      "/schedules/sch-1/periods",
    );
  });

  // Проверяет формирование пути с несколькими параметрами
  it("возвращает путь дочернего маршрута с несколькими параметрами", () => {
    expect(
      resolveChildPath("/schedules", "packageInfo", {
        id: "sch-1",
        idPackage: "42",
      }),
    ).toBe("/schedules/sch-1/package/42");
  });

  // Проверяет, что отсутствие обязательного параметра возвращает null
  it("возвращает null, если обязательный параметр отсутствует", () => {
    expect(
      resolveChildPath("/schedules", "packageInfo", { id: "sch-1" }),
    ).toBeNull();
  });

  // Проверяет, что дочерний маршрут не может быть создан, если он не является прямым потомком
  it("возвращает null, если дочерний маршрут не является прямым потомком детального маршрута", () => {
    expect(
      resolveChildPath("/schedules", "document", { id: "sch-1" }),
    ).toBeNull();
  });

  // Проверяет, что несуществующий родительский путь возвращает null
  it("возвращает null для несуществующего родительского пути", () => {
    expect(resolveChildPath("/unknown", "period")).toBeNull();
  });

  // Проверяет формирование вложенного дочернего маршрута в отчёте
  it("возвращает путь дочернего маршрута с несколькими параметрами в вложенной навигации", () => {
    expect(
      resolveChildPath("/reports/cardIndexControl", "optionInfo", {
        id: "sch-1",
        idOption: "15",
      }),
    ).toBe("/reports/cardIndexControl/sch-1/option/15");
  });

  // Проверяет формирование пути к документам пакета (без ID документа)
  it("возвращает путь документа под пакетом", () => {
    expect(
      resolveChildPath("/packages", "document", { idPackage: "pkg-1" }),
    ).toBe("/packages/pkg-1/documents");
  });
});

// Тестирует функцию compileMatchedPath на замену параметров в маршруте
describe("compileMatchedPath", () => {
  // Проверяет замену параметра в пути (например, old → new)
  it("заменяет параметр маршрута на новое значение", () => {
    expect(compileMatchedPath("/schedules/old/periods", { id: "new" })).toBe(
      "/schedules/new/periods",
    );
  });

  // Проверяет, что пустое значение параметра возвращает null (валидация)
  it("возвращает null, если значение параметра пустое", () => {
    expect(compileMatchedPath("/schedules/old/periods", { id: "" })).toBeNull();
  });

  // Проверяет, что неизвестный путь не поддерживается и возвращает null
  it("возвращает null, если путь неизвестен", () => {
    expect(compileMatchedPath("/unknown", { id: "new" })).toBeNull();
  });
});
