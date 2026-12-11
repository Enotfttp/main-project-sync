import { resolveRoutes, routePages } from "./utils";

// Тестирует функцию resolveRoutes на корректное разрешение маршрутов с учётом родительского пути и структуры
describe("resolveRoutes", () => {
  // Проверяет, что абсолютный путь (начинается с '/') игнорирует родителя и используется как есть
  it("заменяет родителя на абсолютный root", () => {
    const result = resolveRoutes(
      { root: "/abs", label: "Абсолютный" },
      "/parent",
    );
    expect(result.root).toBe("/abs");
    expect(result.label).toBe("Абсолютный");
  });

  // Проверяет, что относительный путь (без '/') корректно конкатенируется с родительским путём
  it("склеивает относительный root с родителем", () => {
    const result = resolveRoutes(
      { root: "child", label: "Ребёнок" },
      "/parent",
    );
    expect(result.root).toBe("/parent/child");
    expect(result.label).toBe("Ребёнок");
  });

  // Проверяет, что при родителе '/' относительный путь добавляется напрямую к корню
  it("добавляет root к корню '/'", () => {
    const result = resolveRoutes({ root: "child", label: "Ребёнок" }, "/");
    expect(result.root).toBe("/child");
    expect(result.label).toBe("Ребёнок");
  });

  // Проверяет, что query-параметры в родительском пути сохраняются, если дочерний root начинается с '?'
  it("сохраняет query-параметры родителя в root при наличии '?'", () => {
    const result = resolveRoutes(
      { root: "?id=:id", label: "Модалка" },
      "/schedules",
    );
    expect(result.root).toBe("/schedules?id=:id");
    expect(result.label).toBe("Модалка");
  });

  // Проверяет, что query-параметры родителя игнорируются при добавлении обычного дочернего пути
  it("игнорирует query-параметры родителя при добавлении дочернего пути", () => {
    const result = resolveRoutes(
      { root: "periods", label: "Периоды" },
      "/schedules?id=:id",
    );
    expect(result.root).toBe("/schedules/periods");
    expect(result.label).toBe("Периоды");
  });

  // Проверяет, что вложенные объекты history корректно обрабатываются и наследуют родительский путь
  it("обрабатывает вложенные истории с root и label", () => {
    const result = resolveRoutes({
      root: "reports",
      label: "Отчёты",
      history: { root: ":id/history", label: "История" },
    });
    expect(result.history?.root).toBe("/reports/:id/history");
    expect(result.history?.label).toBe("История");
  });

  // Проверяет, что если у узла нет root, но есть history — он наследует parentPath для построения пути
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

// Тестирует поведение routePages при регистрации маршрутов через resolveRoutes
describe("routePages", () => {
  // Проверяет, что маршрут добавляется в routePages только если:
  // 1. он не содержит query-параметров (не начинается с '?')
  // 2. его ключ (третий аргумент) присутствует в разрешённом списке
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
