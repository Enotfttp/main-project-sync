import { useFiltersStore } from "./filtersStore";

describe("useFiltersStore", () => {
  beforeEach(() => {
    sessionStorage.clear();
    useFiltersStore.setState({ pages: {} });
  });

  it("applyFilters сохраняет фильтр, вариант и пишет страницы в sessionStorage", () => {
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
    useFiltersStore.getState().applyFilters("schedules", { name: "a" });
    useFiltersStore.getState().setShowFilters("schedules", false);
    useFiltersStore.getState().applyFilters("schedules", { name: "" });

    expect(useFiltersStore.getState().pages.schedules?.isShowFilters).toBe(
      true,
    );
  });

  it("resetFilters очищает значения и оставляет вариант", () => {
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
    useFiltersStore.getState().retainFilters(null);
    expect(useFiltersStore.getState().pages).toEqual({});

    useFiltersStore.getState().applyFilters("schedules", { name: "a" });
    useFiltersStore.getState().retainFilters(null);
    expect(useFiltersStore.getState().pages).toEqual({});
  });

  it("retainFilters оставляет одну текущую страницу и не трогает её повторно", () => {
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
    useFiltersStore.getState().retainFilters("schedules");
    expect(useFiltersStore.getState()).toBe(single);
    expect(before).not.toBe(single);
  });

  it("retainFilters для отсутствующей страницы очищает стор", () => {
    useFiltersStore.getState().applyFilters("schedules", { name: "a" });
    useFiltersStore.getState().retainFilters("packages");

    expect(useFiltersStore.getState().pages).toEqual({});
  });
});
