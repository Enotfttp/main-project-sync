import { useServerSort } from "./useServerSort";
import { act, renderHook } from "@testing-library/react";

type Row = { name: string };

describe("useServerSort", () => {
  it("без начальной сортировки page и sort пустые", () => {
    const { result } = renderHook(() => useServerSort<Row>());

    expect(result.current.page).toBeUndefined();
    expect(result.current.sort).toBeUndefined();
  });

  it("пустой начальный список сортировки не сохраняется", () => {
    const { result } = renderHook(() => useServerSort<Row>([]));

    expect(result.current.sort).toBeUndefined();
  });

  it("начальная сортировка сохраняется до первого изменения", () => {
    const { result } = renderHook(() =>
      useServerSort<Row>([{ field: "name", direction: "asc" }]),
    );

    expect(result.current.sort).toEqual([{ field: "name", direction: "asc" }]);
  });

  it("handlePaginationChange записывает страницу", () => {
    const { result } = renderHook(() => useServerSort<Row>());

    act(() => result.current.handlePaginationChange({ page: 2, pageSize: 25 }));

    expect(result.current.page).toEqual({ page: 2, pageSize: 25 });
  });

  it("handleSortChange записывает столбцы, а пустой список сбрасывает sort", () => {
    const { result } = renderHook(() => useServerSort<Row>());

    act(() =>
      result.current.handleSortChange([{ field: "name", direction: "desc" }]),
    );
    expect(result.current.sort).toEqual([{ field: "name", direction: "desc" }]);

    act(() => result.current.handleSortChange([]));
    expect(result.current.sort).toBeUndefined();
  });
});
