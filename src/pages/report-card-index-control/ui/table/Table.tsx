import { columnList } from "../../lib/columns";
import { useGetCardIndexControlReports } from "@entities/report/api/hook";
import { IReportCardIndexControlInfo } from "@entities/report/model";
import { addIdAndHoverTableRowData } from "@shared/lib";
import { TSort } from "@shared/types";
import { TableSort, useServerSort } from "@shared/ui";
import { FC, useCallback, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

const DEFAULT_SORT: TSort<IReportCardIndexControlInfo>[] = [
  { field: "date", direction: "desc" },
];

interface IProps {
  onRowClick: (id: string) => void;
  onTotalElementsChange: (totalElements?: number) => void;
}

export const Table: FC<IProps> = ({ onTotalElementsChange, onRowClick }) => {
  const [searchParams] = useSearchParams();
  const dateFrom = searchParams.get("dateFrom");
  const dateTo = searchParams.get("dateTo");

  const { page, sort, handlePaginationChange, handleSortChange } =
    useServerSort<IReportCardIndexControlInfo>(DEFAULT_SORT);

  const { data } = useGetCardIndexControlReports({
    page,
    sort,
    ...(dateFrom ? { dateFrom: dateFrom as IsoDate } : {}),
    ...(dateTo ? { dateTo: dateTo as IsoDate } : {}),
  });

  const rows = useMemo(
    () => addIdAndHoverTableRowData("scheduleSourceGuid", data?.content, true),
    [data?.content],
  );

  useEffect(() => {
    onTotalElementsChange(data?.totalElements);
  }, [data?.totalElements, onTotalElementsChange]);

  const handleRowClick = useCallback(
    (rowId: string | number) => {
      onRowClick(String(rowId));
    },
    [onRowClick],
  );

  return (
    <TableSort
      isPagination
      columnList={columnList}
      rowList={rows}
      onRowClick={handleRowClick}
      queryKey={["reports", "cardIndexControl"]}
      sort={sort}
      handleSortChange={handleSortChange}
      handlePaginationChange={handlePaginationChange}
      pagination={data}
    />
  );
};
