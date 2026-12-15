import { filterSectionId, useFilters } from "./useFilters";
import { useSyncFiltersWithRoute } from "./useSyncFiltersWithRoute";
import { useModal } from "../../modal/hooks/useModal";
import { useFiltersStore } from "../model/filtersStore";
import { IRenderField } from "../model/RenderFields.types";
import { filterVariants } from "@pages/request/lib/filters";
import { act, renderHook } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";

const textField = (patch: Partial<IRenderField> = {}): IRenderField => ({
  id: "name",
  name: "name",
  type: "text",
  label: "Имя",
  ...patch,
});

// Тесты для функции filterSectionId: проверяет преобразование URL-пути в идентификатор секции фильтров
describe("filterSectionId", () => {
  it('"/requests/1" даёт "requests"', () => {
    expect(filterSectionId("/requests/1")).toBe("requests");
  });

  it('"/schedules" даёт "schedules"', () => {
    expect(filterSectionId("/schedules")).toBe("schedules");
  });

  it('"/" даёт null', () => {
    expect(filterSectionId("/")).toBeNull();
  });

  it('"" даёт null', () => {
    expect(filterSectionId("")).toBeNull();
  });
});

// Тесты для хука useFilters: проверяет логику управления фильтрами, состоянием панели и синхронизацию с маршрутом
describe("useFilters", () => {
  beforeEach(() => {
    // Очистка sessionStorage и состояния хранилища перед каждым тестом
    sessionStorage.clear();
    useFiltersStore.setState({ pages: {} });
  });

  it("сразу isShowFilters true, queryFilters undefined, filters undefined", () => {
    // Рендер хука на начальном маршруте /schedules — ожидается, что панель открыта, данные не загружены
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(() => useFilters([textField()]), { wrapper });

    expect(result.current.isShowFilters).toBe(true);
    expect(result.current.queryFilters).toBeUndefined();
    expect(result.current.filters).toBeUndefined();
  });

  it("handleApplyFilters записывает filters в pages, queryFilters остаётся undefined, tableKey становится 1", () => {
    // Применение фильтров сохраняет их в хранилище по ключу секции, но не копирует в queryFilters, пока панель открыта
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(() => useFilters([textField()]), { wrapper });

    act(() => result.current.handleApplyFilters({ name: "a" }));

    const state = useFiltersStore.getState();
    expect(state.pages.schedules?.filters).toEqual({ name: "a" });
    expect(result.current.queryFilters).toBeUndefined();
    expect(result.current.tableKey).toBe(1);
  });

  it("handleCloseFilters ставит isShowFilters false, queryFilters равен { name: 'a' }", () => {
    // Закрытие панели копирует текущие filters в queryFilters для использования в таблице
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(() => useFilters([textField()]), { wrapper });

    act(() => result.current.handleApplyFilters({ name: "a" }));
    act(() => result.current.handleCloseFilters());

    expect(result.current.isShowFilters).toBe(false);
    expect(result.current.queryFilters).toEqual({ name: "a" });
  });

  it("handleOpenFilters снова открывает панель, queryFilters становится undefined", () => {
    // Открытие панели очищает queryFilters, чтобы пользователь мог редактировать фильтры заново
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(() => useFilters([textField()]), { wrapper });

    act(() => result.current.handleApplyFilters({ name: "a" }));
    act(() => result.current.handleCloseFilters());
    act(() => result.current.handleOpenFilters());

    expect(result.current.isShowFilters).toBe(true);
    expect(result.current.queryFilters).toBeUndefined();
  });

  it("handleResetFilters очищает filters, queryFilters становится undefined, tableKey увеличивается на 1", () => {
    // Сброс фильтров удаляет все значения и обновляет tableKey для принудительного ререндера таблицы
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(() => useFilters([textField()]), { wrapper });

    act(() => result.current.handleApplyFilters({ name: "a" }));
    act(() => result.current.handleResetFilters());

    const state = useFiltersStore.getState();
    expect(state.pages.schedules?.filters).toBeUndefined();
    expect(result.current.queryFilters).toBeUndefined();
    expect(result.current.tableKey).toBe(2);
  });

  it("apply { name: 'a', extra: 'b' }, затем handleRemoveField('extra') оставляет { name: 'a' } и сбрасывает queryFilters", () => {
    // Удаление поля из фильтров автоматически сбрасывает queryFilters, чтобы избежать несоответствия
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(() => useFilters([textField()]), { wrapper });

    act(() => result.current.handleApplyFilters({ name: "a", extra: "b" }));
    act(() => result.current.handleRemoveField("extra"));

    const state = useFiltersStore.getState();
    expect(state.pages.schedules?.filters).toEqual({ name: "a" });
    expect(result.current.queryFilters).toBeUndefined();
  });

  it("handleRemoveField('name') после единственного поля ставит filters в undefined", () => {
    // Если после удаления поля фильтры становятся пустыми — хранилище устанавливает filters в undefined
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(() => useFilters([textField()]), { wrapper });

    act(() => result.current.handleApplyFilters({ name: "a" }));
    act(() => result.current.handleRemoveField("name"));

    const state = useFiltersStore.getState();
    expect(state.pages.schedules?.filters).toBeUndefined();
  });

  it("handleCloseFilters на /schedules уходит на /", () => {
    // Пустой набор фильтров закрывает страницу и возвращает на предыдущий экран
    let pathname = "";
    const TestComponent = () => {
      const location = useLocation();
      pathname = location.pathname;
      return null;
    };

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>
        {children}
        <TestComponent />
      </MemoryRouter>
    );

    const { result } = renderHook(() => useFilters([textField()]), { wrapper });

    act(() => result.current.handleCloseFilters());

    expect(pathname).toBe("/");
  });

  it("required-поле apply { name: '' } и close не меняет pathname и оставляет isShowFilters true", () => {
    // Если обязательное поле пустое — панель не закрывается и маршрут не меняется, чтобы пользователь мог исправить ошибку
    let pathname = "";
    const TestComponent = () => {
      const location = useLocation();
      pathname = location.pathname;
      return null;
    };

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>
        {children}
        <TestComponent />
      </MemoryRouter>
    );

    const { result } = renderHook(
      () => useFilters([textField({ required: true })]),
      { wrapper },
    );

    act(() => result.current.handleApplyFilters({ name: "" }));
    act(() => result.current.handleCloseFilters());

    expect(pathname).toBe("/");
    expect(result.current.isShowFilters).toBe(true);
  });

  it("на initialEntries={ ['/'] } все обработчики ничего не пишут в pages", () => {
    // На корневом маршруте ("/") фильтры не сохраняются — нет секции для идентификации
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(() => useFilters([textField()]), { wrapper });

    act(() => result.current.handleApplyFilters({ name: "a" }));
    act(() => result.current.handleCloseFilters());
    act(() => result.current.handleOpenFilters());
    act(() => result.current.handleResetFilters());
    act(() => result.current.handleRemoveField("name"));

    const state = useFiltersStore.getState();
    expect(state.pages).toEqual({});
  });

  it("вариант записывается вместе с фильтрами и после закрытия уходит в queryFilters", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(
      () =>
        useFilters({
          variants: [
            { label: "По имени", fields: [textField()] },
            {
              label: "По коду",
              fields: [textField({ id: "code", name: "code", label: "Код" })],
            },
          ],
        }),
      { wrapper },
    );

    act(() => result.current.handleApplyFilters({ code: "1" }, "По коду"));
    act(() => result.current.handleCloseFilters());

    expect(result.current.variant).toBe("По коду");
    expect(result.current.queryFilters).toEqual({ code: "1" });
  });

  it("закрытие сразу после «Общий» не требует дату стандартного варианта", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/requests"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(
      () => useFilters({ variants: filterVariants }),
      {
        wrapper,
      },
    );

    act(() => {
      result.current.handleApplyFilters(
        { accountCode: "12345678901234567890" },
        "Общий",
      );
      result.current.handleCloseFilters();
    });

    expect(result.current.isShowFilters).toBe(false);
    expect(result.current.variant).toBe("Общий");
    expect(result.current.queryFilters).toEqual({
      accountCode: "12345678901234567890",
    });
  });

  it("закрытая страница с уже сохранённым фильтром сразу отдаёт его в queryFilters", () => {
    useFiltersStore.setState({
      pages: {
        schedules: { filters: { name: "a" }, isShowFilters: false },
      },
    });
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(() => useFilters([textField()]), { wrapper });

    expect(result.current.isShowFilters).toBe(false);
    expect(result.current.queryFilters).toEqual({ name: "a" });
  });

  it("заполненное невалидное значение не закрывает панель и не меняет маршрут", () => {
    let pathname = "";
    const TestComponent = () => {
      const location = useLocation();
      pathname = location.pathname;
      return null;
    };
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>
        {children}
        <TestComponent />
      </MemoryRouter>
    );
    const { result } = renderHook(
      () =>
        useFilters([
          textField({
            validate: (value) => (value === "плохо" ? "Нельзя" : undefined),
          }),
        ]),
      { wrapper },
    );

    act(() => result.current.handleApplyFilters({ name: "плохо" }));
    act(() => result.current.handleCloseFilters());

    expect(pathname).toBe("/schedules");
    expect(result.current.isShowFilters).toBe(true);
  });

  it("удаление обязательного поля при закрытой панели снова открывает её", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    const { result } = renderHook(
      () =>
        useFilters([
          textField({ required: true }),
          textField({ id: "extra", name: "extra", label: "Ещё" }),
        ]),
      { wrapper },
    );

    act(() => result.current.handleApplyFilters({ name: "a", extra: "b" }));
    act(() => result.current.handleCloseFilters());
    act(() => result.current.handleRemoveField("name"));

    expect(result.current.isShowFilters).toBe(true);
    expect(useFiltersStore.getState().pages.schedules?.filters).toEqual({
      extra: "b",
    });
  });
});

// Тесты для хука useSyncFiltersWithRoute: синхронизирует состояние фильтров с текущим маршрутом
describe("useSyncFiltersWithRoute", () => {
  beforeEach(() => {
    // Предварительная настройка хранилища с двумя секциями фильтров
    useFiltersStore.setState({
      pages: {
        requests: { filters: { name: "a" }, isShowFilters: true },
        schedules: { filters: { name: "a" }, isShowFilters: true },
      },
    });
  });

  it("хук на '/schedules' оставляет в pages только schedules", () => {
    // Хук удаляет все страницы, кроме текущей, чтобы избежать накопления устаревших данных
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules"]}>{children}</MemoryRouter>
    );
    renderHook(() => useSyncFiltersWithRoute(), { wrapper });

    const state = useFiltersStore.getState();
    expect(state.pages).toEqual({
      schedules: { filters: { name: "a" }, isShowFilters: true },
    });
  });

  it("хук на '/' очищает pages до {}", () => {
    // На корневом маршруте все фильтры сбрасываются — нет контекста для сохранения
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/"]}>{children}</MemoryRouter>
    );
    renderHook(() => useSyncFiltersWithRoute(), { wrapper });

    const state = useFiltersStore.getState();
    expect(state.pages).toEqual({});
  });
});

// Тесты для хука useModal: управляет открытием/закрытием модалок через URL-параметры
describe("useModal", () => {
  beforeEach(() => {
    // Очистка sessionStorage перед каждым тестом
    sessionStorage.clear();
  });

  it("сначала id undefined, isOpen false", () => {
    // Проверка начального состояния — модалка закрыта, id не задан
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules?keep=1"]}>
        {children}
      </MemoryRouter>
    );
    const { result } = renderHook(() => useModal(), { wrapper });

    expect(result.current.id).toBeUndefined();
    expect(result.current.isOpen).toBe(false);
  });

  it("open('abc') ставит id 'abc', isOpen true, keep остаётся в адресе", () => {
    // Открытие модалки добавляет параметр в URL, но не удаляет другие (например, keep)
    let search = "";
    const Probe = () => {
      search = useLocation().search;
      return null;
    };
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules?keep=1"]}>
        <Probe />
        {children}
      </MemoryRouter>
    );
    const { result } = renderHook(() => useModal(), { wrapper });

    act(() => result.current.open("abc"));

    expect(result.current.id).toBe("abc");
    expect(result.current.isOpen).toBe(true);
    expect(search).toBe("?keep=1&id=abc");
  });

  it("close() удаляет id, isOpen false, keep остаётся", () => {
    // Закрытие модалки удаляет только её параметр, сохраняя остальные параметры URL
    let search = "";
    const Probe = () => {
      search = useLocation().search;
      return null;
    };
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules?keep=1"]}>
        <Probe />
        {children}
      </MemoryRouter>
    );
    const { result } = renderHook(() => useModal(), { wrapper });

    act(() => result.current.open("abc"));
    act(() => result.current.close());

    expect(result.current.id).toBeUndefined();
    expect(result.current.isOpen).toBe(false);
    expect(search).toBe("?keep=1");
  });

  it("useModal('doc'): open('15') пишет doc=15, close удаляет только doc", () => {
    // При передаче имени параметра в useModal — используется он, а не "id"
    let search = "";
    const Probe = () => {
      search = useLocation().search;
      return null;
    };
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <MemoryRouter initialEntries={["/schedules?keep=1"]}>
        <Probe />
        {children}
      </MemoryRouter>
    );
    const { result } = renderHook(() => useModal("doc"), { wrapper });

    act(() => result.current.open("15"));
    expect(search).toBe("?keep=1&doc=15");

    act(() => result.current.close());
    expect(search).toBe("?keep=1");
    expect(result.current.id).toBeUndefined();
  });
});
