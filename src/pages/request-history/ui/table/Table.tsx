import { columnList } from "../../lib/columns";
import { useGetRequestHistory } from "@entities/request/api/hook";
import { IRequestHistoryInfo } from "@entities/request/model";
import { addIdAndHoverTableRowData } from "@shared/lib";
import { TSort } from "@shared/types";
import { TableSort, useServerSort } from "@shared/ui";
import { FC, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";

const DEFAULT_SORT: TSort<IRequestHistoryInfo>[] = [
  { field: "createdAt", direction: "desc" },
];

interface IProps {
  onTotalElementsChange: (totalElements?: number) => void;
}

export const Table: FC<IProps> = ({ onTotalElementsChange }) => {
  const { idHistory } = useParams();

  if (!idHistory) throw new Error("Нет id запроса");

  const { page, sort, handlePaginationChange, handleSortChange } =
    useServerSort<IRequestHistoryInfo>(DEFAULT_SORT);

  const { data } = useGetRequestHistory({ id: idHistory, page, sort });

  useEffect(() => {
    onTotalElementsChange(data?.totalElements);
  }, [data?.totalElements, onTotalElementsChange]);

  const rows = useMemo(
    () => addIdAndHoverTableRowData("requestHistoryId", data?.content),
    [data?.content],
  );

  return (
    <TableSort
      isPagination
      columnList={columnList}
      rowList={rows}
      queryKey={["request", "history"]}
      sort={sort}
      handleSortChange={handleSortChange}
      handlePaginationChange={handlePaginationChange}
      pagination={data}
    />
  );
};
