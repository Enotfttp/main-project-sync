import { useFiltersStore } from "./filtersStore";

// Тесты для хранилища фильтров (useFiltersStore): проверяют логику управления состоянием фильтров, сохранением в sessionStorage и синхронизацией между страницами
describe("useFiltersStore", () => {
  beforeEach(() => {
    // Очистка sessionStorage и состояния хранилища перед каждым тестом
    sessionStorage.clear();
    useFiltersStore.setState({ pages: {} });
  });

  it("applyFilters сохраняет фильтр, вариант и пишет страницы в sessionStorage", () => {
    // Проверяет, что applyFilters корректно сохраняет фильтры, вариант отображения и состояние панели,
    // а также синхронизирует их с sessionStorage для сохранения между сессиями
    useFiltersStore
      .getState()
      .applyFilters("schedules", { name: "a" }, "По имени");

    expect(useFiltersStore.getState().pages.schedules).toEqual({
      filters: { name: "a" },
      variant: "По имени",
      isShowFilters: true,
    });
    expect(
      JSON.parse(sessionStorage.getItem("dynamic-filters") ?? "{}"),
    ).toEqual({
      pages: {
        schedules: {
          filters: { name: "a" },
          variant: "По имени",
          isShowFilters: true,
        },
      },
    });
  });

  it("пустой apply оставляет панель открытой", () => {
    // Проверяет, что при применении пустого фильтра ({ name: "" }) панель не закрывается,
    // даже если ранее была закрыта — это позволяет пользователю исправить обязательные поля
    useFiltersStore.getState().applyFilters("schedules", { name: "a" });
    useFiltersStore.getState().setShowFilters("schedules", false);
    useFiltersStore.getState().applyFilters("schedules", { name: "" });

    expect(useFiltersStore.getState().pages.schedules?.isShowFilters).toBe(
      true,
    );
  });

  it("resetFilters очищает значения и оставляет вариант", () => {
    // Проверяет, что сброс фильтров (resetFilters) удаляет только значения полей,
    // но сохраняет выбранный вариант отображения и открывает панель
    useFiltersStore
      .getState()
      .applyFilters("schedules", { name: "a" }, "По имени");
    useFiltersStore.getState().resetFilters("schedules");

    expect(useFiltersStore.getState().pages.schedules).toEqual({
      filters: undefined,
      variant: "По имени",
      isShowFilters: true,
    });
  });

  it("setShowFilters закрывает панель только при заполненном фильтре", () => {
    // Проверяет, что закрытие панели (setShowFilters(false)) разрешено только при наличии непустых фильтров.
    // Если фильтры пусты — панель остаётся открытой для корректировки.
    useFiltersStore.getState().setShowFilters("schedules", false);
    expect(useFiltersStore.getState().pages.schedules?.isShowFilters).toBe(
      true,
    );

    useFiltersStore.getState().applyFilters("schedules", { name: "a" });
    useFiltersStore.getState().setShowFilters("schedules", false);
    expect(useFiltersStore.getState().pages.schedules?.isShowFilters).toBe(
      false,
    );
  });

  it("removeField убирает ключ, а последний заполненный ключ сбрасывает filters", () => {
    // Проверяет, что удаление поля из фильтров удаляет только этот ключ,
    // а при удалении последнего поля — полностью сбрасывает объект filters (ставит в undefined),
    // при этом панель остаётся открытой
    useFiltersStore
      .getState()
      .applyFilters("schedules", { name: "a", extra: "b" });
    useFiltersStore.getState().removeField("schedules", "extra");
    expect(useFiltersStore.getState().pages.schedules?.filters).toEqual({
      name: "a",
    });

    useFiltersStore.getState().removeField("schedules", "name");
    expect(useFiltersStore.getState().pages.schedules?.filters).toBeUndefined();
    expect(useFiltersStore.getState().pages.schedules?.isShowFilters).toBe(
      true,
    );
  });

  it("retainFilters(null) очищает страницы, а пустой стор оставляет как есть", () => {
    // Проверяет, что retainFilters(null) полностью очищает все страницы,
    // а вызов без предварительных данных не создаёт артефактов
    useFiltersStore.getState().retainFilters(null);
    expect(useFiltersStore.getState().pages).toEqual({});

    useFiltersStore.getState().applyFilters("schedules", { name: "a" });
    useFiltersStore.getState().retainFilters(null);
    expect(useFiltersStore.getState().pages).toEqual({});
  });

  it("retainFilters оставляет одну текущую страницу и не трогает её повторно", () => {
    // Проверяет, что retainFilters("page") оставляет только указанную страницу,
    // а повторный вызов с тем же именем не модифицирует состояние (оптимизация: не перезаписывает, если не изменилось)
    useFiltersStore.getState().applyFilters("schedules", { name: "a" });
    useFiltersStore.getState().applyFilters("requests", { name: "b" });
    const before = useFiltersStore.getState();

    useFiltersStore.getState().retainFilters("schedules");
    expect(useFiltersStore.getState().pages).toEqual({
      schedules: {
        filters: { name: "a" },
        variant: undefined,
        isShowFilters: true,
      },
    });

    const single = useFiltersStore.getState();
    useFiltersStore.getState().retainFilters("schedules"); // Повторный вызов
    expect(useFiltersStore.getState()).toBe(single); // Объект не заменён — оптимизация
    expect(before).not.toBe(single); // Предыдущее состояние изменено
  });

  it("retainFilters для отсутствующей страницы очищает стор", () => {
    // Проверяет, что если передать имя страницы, которой нет в хранилище — всё хранилище очищается,
    // чтобы избежать накопления устаревших данных
    useFiltersStore.getState().applyFilters("schedules", { name: "a" });
    useFiltersStore.getState().retainFilters("packages");

    expect(useFiltersStore.getState().pages).toEqual({});
  });
});
