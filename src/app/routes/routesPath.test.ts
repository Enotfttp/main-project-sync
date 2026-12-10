import { routesPath } from "./routesPath";
import { routePages } from "./utils";

describe("routesPath", () => {
  it("имеет корневой путь", () => {
    expect(routesPath.root).toBe("/");
  });

  it("имеет правильный путь и label для schedule", () => {
    expect(routesPath.schedule.root).toBe("/schedules");
    expect(routesPath.schedule.label).toBe("Графики");
  });

  it("имеет правильный путь для schedule.detail", () => {
    expect(routesPath.schedule.detail.root).toBe("/schedules?id=:id");
  });

  it("имеет правильный путь для schedule.detail.period", () => {
    expect(routesPath.schedule.detail.period.root).toBe(
      "/schedules/:id/periods",
    );
  });

  it("имеет правильный путь для schedule.detail.packageInfo", () => {
    expect(routesPath.schedule.detail.packageInfo.root).toBe(
      "/schedules/:id/package/:idPackage",
    );
  });

  it("имеет правильный путь для request.detail.history", () => {
    expect(routesPath.request.detail.history.root).toBe(
      "/requests/:idHistory/history",
    );
  });

  it("имеет правильный путь для package.detail.document", () => {
    expect(routesPath.package.detail.document.root).toBe(
      "/packages/:idPackage/documents",
    );
  });

  it("имеет правильный путь для package.detail.document.detail.documentUnion", () => {
    expect(routesPath.package.detail.document.detail.documentUnion.root).toBe(
      "/packages/:idPackage/documents/:idDocumentUnion/documentUnions",
    );
  });

  it("имеет правильный путь для report", () => {
    expect(routesPath.report.root).toBe("/reports");
  });

  it("имеет правильный путь для report.cardIndexControl", () => {
    expect(routesPath.report.cardIndexControl.root).toBe(
      "/reports/cardIndexControl",
    );
  });

  it("имеет правильный путь для report.cardIndexControl.detail.period", () => {
    expect(routesPath.report.cardIndexControl.detail.period.root).toBe(
      "/reports/cardIndexControl/:id/periods",
    );
  });
});

describe("routePages", () => {
  it("содержит путь периода для графиков", () => {
    expect(routePages.period).toContain("/schedules/:id/periods");
  });

  it("содержит путь периода для отчётов", () => {
    expect(routePages.period).toContain(
      "/reports/cardIndexControl/:id/periods",
    );
  });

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
