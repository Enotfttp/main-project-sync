import { resolveRoutes, routePages } from "./utils";

describe("resolveRoutes", () => {
  it("заменяет родителя на абсолютный root", () => {
    const result = resolveRoutes(
      { root: "/abs", label: "Абсолютный" },
      "/parent",
    );
    expect(result.root).toBe("/abs");
    expect(result.label).toBe("Абсолютный");
  });

  it("склеивает относительный root с родителем", () => {
    const result = resolveRoutes(
      { root: "child", label: "Ребёнок" },
      "/parent",
    );
    expect(result.root).toBe("/parent/child");
    expect(result.label).toBe("Ребёнок");
  });

  it("добавляет root к корню '/'", () => {
    const result = resolveRoutes({ root: "child", label: "Ребёнок" }, "/");
    expect(result.root).toBe("/child");
    expect(result.label).toBe("Ребёнок");
  });

  it("сохраняет query-параметры родителя в root при наличии '?'", () => {
    const result = resolveRoutes(
      { root: "?id=:id", label: "Модалка" },
      "/schedules",
    );
    expect(result.root).toBe("/schedules?id=:id");
    expect(result.label).toBe("Модалка");
  });

  it("игнорирует query-параметры родителя при добавлении дочернего пути", () => {
    const result = resolveRoutes(
      { root: "periods", label: "Периоды" },
      "/schedules?id=:id",
    );
    expect(result.root).toBe("/schedules/periods");
    expect(result.label).toBe("Периоды");
  });

  it("обрабатывает вложенные истории с root и label", () => {
    const result = resolveRoutes({
      root: "reports",
      label: "Отчёты",
      history: { root: ":id/history", label: "История" },
    });
    expect(result.history?.root).toBe("/reports/:id/history");
    expect(result.history?.label).toBe("История");
  });

  it("наследует parentPath, если у узла нет root", () => {
    const result = resolveRoutes(
      {
        label: "Пусто",
        history: { root: "history", label: "История" },
      },
      "/requests",
    );
    expect(result.history?.root).toBe("/requests/history");
    expect(result.history?.label).toBe("История");
  });
});

describe("routePages", () => {
  it("добавляет путь в routePages только для ключей без '?' и из разрешённого списка", () => {
    resolveRoutes(
      { root: ":id/history", label: "История" },
      "/requests",
      "history",
    );
    expect(routePages.history).toContain("/requests/:id/history");

    resolveRoutes(
      { root: "?id=:id", label: "Модалка" },
      "/requests",
      "history",
    );
    expect(routePages.history).not.toContain("/requests?id=:id");

    resolveRoutes(
      { root: "?id=:id", label: "Модалка" },
      "/schedules",
      "detail",
    );
    expect(routePages).not.toHaveProperty("detail");
  });
});
