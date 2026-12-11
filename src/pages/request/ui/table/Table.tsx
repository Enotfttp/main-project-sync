import { columnList } from "../../lib/columns";
import { toRequestFilter } from "../../lib/filters";
import { useGetRequests } from "@entities/request/api/hook";
import { IRequestInfo } from "@entities/request/model";
import { hasFilledFilter, TFilterValue } from "@features/dynamic-filters";
import { addIdAndHoverTableRowData } from "@shared/lib";
import { TSort } from "@shared/types";
import { TableSort, useServerSort } from "@shared/ui";
import { FC, useCallback, useEffect, useMemo } from "react";

/**
 * Список уже загружается при применении фильтров, поэтому ответ какое-то время
 * считается свежим — иначе таблица повторит тот же запрос сразу после закрытия формы
 */
const FRESH_TIME = 5_000;

const DEFAULT_SORT: TSort<IRequestInfo>[] = [
  { field: "requestDate", direction: "desc" },
];

interface IProps {
  tableKey: number;
  filters?: TFilterValue;
  onRowClick: (id: string) => void;
  onTotalElementsChange: (totalElements?: number) => void;
}

export const Table: FC<IProps> = ({
  tableKey,
  filters,
  onRowClick,
  onTotalElementsChange,
}) => {
  const { page, sort, handlePaginationChange, handleSortChange } =
    useServerSort<IRequestInfo>(DEFAULT_SORT);
  const hasFilters = hasFilledFilter(filters);
  const { data } = useGetRequests(
    {
      filters: toRequestFilter(filters),
      page,
      sort,
    },
    { enabled: hasFilters, staleTime: FRESH_TIME },
  );
  const rows = useMemo(
    () =>
      hasFilters
        ? addIdAndHoverTableRowData("requestId", data?.content, true)
        : [],
    [data?.content, hasFilters],
  );

  const handleRowClick = useCallback(
    (rowId: string | number) => {
      onRowClick(String(rowId));
    },
    [onRowClick],
  );

  useEffect(() => {
    onTotalElementsChange(hasFilters ? data?.totalElements : undefined);
  }, [data?.totalElements, hasFilters, onTotalElementsChange]);

  return (
    <TableSort
      isPagination
      key={tableKey}
      columnList={columnList}
      rowList={rows}
      onRowClick={handleRowClick}
      queryKey="requests"
      sort={sort}
      handleSortChange={handleSortChange}
      handlePaginationChange={handlePaginationChange}
      pagination={hasFilters ? data : undefined}
    />
  );
};
