import { columnList } from "./column";
import { StyledBtnAction } from "./TableSection.styled";
import { SystemDeleteOutline, SystemUpdateOutline } from "@admiral-ds/icons";
import { RowAction, TooltipHoc } from "@admiral-ds/react-ui";
import { useGetArtemisTipp } from "@entities/artemisTipp/hooks";
import { FilterValue } from "@features/Filter/Filter.types";
import { TableSort } from "@shared/ui";
import { TPaginationTable } from "@shared/ui/TableSort/components/Pagination.types";
import * as React from "react";
import { FC, useCallback, useMemo, useState } from "react";

interface IProps {
  tableKey: number;
  filters?: FilterValue;
}
const TooltipedRowAction = TooltipHoc(RowAction);

export const TableSection: FC<IProps> = ({ tableKey, filters }) => {
  const [pagination, setPagination] = useState<TPaginationTable>();
  const { data: dataArtemis } = useGetArtemisTipp();

  const handlePaginationChange = useCallback((pagination: TPaginationTable) => {
    setPagination(pagination);
  }, []);

  const rowList = useMemo(() => {
    return dataArtemis?.map((message) => {
      return {
        id: message.messageId,
        ...message,
        actionRender: () => (
          <StyledBtnAction>
            <TooltipedRowAction
              renderContent={() => `Удалить текущий запрос`}
              onClick={() => console.log("row action happens")}
            >
              <SystemDeleteOutline />
            </TooltipedRowAction>
            <TooltipedRowAction
              renderContent={() => `Перезапрос`}
              onClick={() => console.log("row action happens")}
            >
              <SystemUpdateOutline />
            </TooltipedRowAction>
          </StyledBtnAction>
        ),
      };
    });
  }, [dataArtemis]);

  return (
    <TableSort
      greyHeader
      showDividerForLastColumn
      showBorders
      showLastRowUnderline
      key={tableKey}
      queryKey="artemis-tipp"
      rowList={rowList || []}
      columnList={columnList}
      showRowsActions
    />
  );
};
