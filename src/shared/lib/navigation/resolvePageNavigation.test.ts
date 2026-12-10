import {
  compileMatchedPath,
  resolveChildPath,
  resolvePageNavigation,
} from "./resolvePageNavigation";

describe("resolvePageNavigation", () => {
  it("возвращает null для корневого пути", () => {
    expect(resolvePageNavigation("/")).toBeNull();
  });

  it("возвращает null для несуществующего пути", () => {
    expect(resolvePageNavigation("/unknown")).toBeNull();
  });

  it("возвращает данные навигации для /schedules", () => {
    expect(resolvePageNavigation("/schedules")).toEqual({
      to: "/",
      backLabel: "Главная страница",
      title: "Графики",
    });
  });

  it("возвращает данные навигации для /schedules/sch-1/periods", () => {
    expect(resolvePageNavigation("/schedules/sch-1/periods")).toEqual({
      to: "/schedules?id=sch-1",
      backLabel: "Подробная информация по графику",
      title: "Список периодов по графику №sch-1",
    });
  });

  it("возвращает данные навигации для /requests/req-1/history", () => {
    expect(resolvePageNavigation("/requests/req-1/history")).toEqual({
      to: "/requests?id=req-1",
      backLabel: "Подробная информация о запросе",
      title: "История по запросу №req-1",
    });
  });

  it("возвращает данные навигации для /packages/pkg-1/documents/doc-9/documentUnions", () => {
    expect(
      resolvePageNavigation("/packages/pkg-1/documents/doc-9/documentUnions"),
    ).toEqual({
      to: "/packages/pkg-1/documents?id=doc-9",
      backLabel: "Подробная информация по документу",
      title: "Документы объединённого документа №doc-9",
    });
  });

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

describe("resolveChildPath", () => {
  it("возвращает путь дочернего маршрута с параметром id", () => {
    expect(resolveChildPath("/schedules", "period", { id: "sch-1" })).toBe(
      "/schedules/sch-1/periods",
    );
  });

  it("возвращает путь дочернего маршрута с несколькими параметрами", () => {
    expect(
      resolveChildPath("/schedules", "packageInfo", {
        id: "sch-1",
        idPackage: "42",
      }),
    ).toBe("/schedules/sch-1/package/42");
  });

  it("возвращает null, если обязательный параметр отсутствует", () => {
    expect(
      resolveChildPath("/schedules", "packageInfo", { id: "sch-1" }),
    ).toBeNull();
  });

  it("возвращает null, если дочерний маршрут не является прямым потомком детального маршрута", () => {
    expect(
      resolveChildPath("/schedules", "document", { id: "sch-1" }),
    ).toBeNull();
  });

  it("возвращает null для несуществующего родительского пути", () => {
    expect(resolveChildPath("/unknown", "period")).toBeNull();
  });

  it("возвращает путь дочернего маршрута с несколькими параметрами в вложенной навигации", () => {
    expect(
      resolveChildPath("/reports/cardIndexControl", "optionInfo", {
        id: "sch-1",
        idOption: "15",
      }),
    ).toBe("/reports/cardIndexControl/sch-1/option/15");
  });

  it("возвращает путь документа под пакетом", () => {
    expect(
      resolveChildPath("/packages", "document", { idPackage: "pkg-1" }),
    ).toBe("/packages/pkg-1/documents");
  });
});

describe("compileMatchedPath", () => {
  it("заменяет параметр маршрута на новое значение", () => {
    expect(compileMatchedPath("/schedules/old/periods", { id: "new" })).toBe(
      "/schedules/new/periods",
    );
  });

  it("возвращает null, если значение параметра пустое", () => {
    expect(compileMatchedPath("/schedules/old/periods", { id: "" })).toBeNull();
  });

  it("возвращает null, если путь неизвестен", () => {
    expect(compileMatchedPath("/unknown", { id: "new" })).toBeNull();
  });
});
