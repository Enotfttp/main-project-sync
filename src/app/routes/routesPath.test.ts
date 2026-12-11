import { routesPath } from "./routesPath";
import { routePages } from "./utils";

// Тестирует структуру routesPath на корректность определения маршрутов приложения
describe("routesPath", () => {
  // Проверяет, что корневой путь приложения установлен как "/"
  it("имеет корневой путь", () => {
    expect(routesPath.root).toBe("/");
  });

  // Проверяет, что маршрут для списка графиков имеет правильный путь и метку
  it("имеет правильный путь и label для schedule", () => {
    expect(routesPath.schedule.root).toBe("/schedules");
    expect(routesPath.schedule.label).toBe("Графики");
  });

  // Проверяет, что детальный маршрут графика использует query-параметр id
  it("имеет правильный путь для schedule.detail", () => {
    expect(routesPath.schedule.detail.root).toBe("/schedules?id=:id");
  });

  // Проверяет, что маршрут списка периодов графика использует параметр :id в пути
  it("имеет правильный путь для schedule.detail.period", () => {
    expect(routesPath.schedule.detail.period.root).toBe(
      "/schedules/:id/periods",
    );
  });

  // Проверяет, что маршрут информации о пакете графика использует два параметра: id и idPackage
  it("имеет правильный путь для schedule.detail.packageInfo", () => {
    expect(routesPath.schedule.detail.packageInfo.root).toBe(
      "/schedules/:id/package/:idPackage",
    );
  });

  // Проверяет, что маршрут истории запроса использует параметр idHistory
  it("имеет правильный путь для request.detail.history", () => {
    expect(routesPath.request.detail.history.root).toBe(
      "/requests/:idHistory/history",
    );
  });

  // Проверяет, что маршрут документов пакета использует параметр idPackage
  it("имеет правильный путь для package.detail.document", () => {
    expect(routesPath.package.detail.document.root).toBe(
      "/packages/:idPackage/documents",
    );
  });

  // Проверяет, что маршрут объединённых документов использует два параметра: idPackage и idDocumentUnion
  it("имеет правильный путь для package.detail.document.detail.documentUnion", () => {
    expect(routesPath.package.detail.document.detail.documentUnion.root).toBe(
      "/packages/:idPackage/documents/:idDocumentUnion/documentUnions",
    );
  });

  // Проверяет, что корневой путь отчётов установлен корректно
  it("имеет правильный путь для report", () => {
    expect(routesPath.report.root).toBe("/reports");
  });

  // Проверяет, что маршрут отчёта по карточному контролю установлен корректно
  it("имеет правильный путь для report.cardIndexControl", () => {
    expect(routesPath.report.cardIndexControl.root).toBe(
      "/reports/cardIndexControl",
    );
  });

  // Проверяет, что маршрут списка периодов в отчёте использует параметр :id
  it("имеет правильный путь для report.cardIndexControl.detail.period", () => {
    expect(routesPath.report.cardIndexControl.detail.period.root).toBe(
      "/reports/cardIndexControl/:id/periods",
    );
  });
});

// Тестирует структуру routePages на корректное объединение маршрутов для навигации
describe("routePages", () => {
  // Проверяет, что маршрут периода графика присутствует в списке периодов
  it("содержит путь периода для графиков", () => {
    expect(routePages.period).toContain("/schedules/:id/periods");
  });

  // Проверяет, что маршрут периода отчёта присутствует в списке периодов
  it("содержит путь периода для отчётов", () => {
    expect(routePages.period).toContain(
      "/reports/cardIndexControl/:id/periods",
    );
  });

  // Проверяет, что ни один из путей в routePages не содержит query-параметров (все пути — параметризированные с :id)
  it("не содержит путей с query-параметрами", () => {
    Object.values(routePages).forEach((pageArray) => {
      if (Array.isArray(pageArray)) {
        pageArray.forEach((path) => {
          expect(path).not.toContain("?");
        });
      }
    });
  });
});
