import { columnList } from "./column";
import { StyledBtnAction } from "./TableSection.styled";
import { SystemDeleteOutline, SystemUpdateOutline } from "@admiral-ds/icons";
import { RowAction, TooltipHoc } from "@admiral-ds/react-ui";
import { useGetArtemisTipp } from "@entities/artemisTipp/hooks";
import { TableSort } from "@shared/ui";
import { additionalHover } from "@shared/utils/utils";
import * as React from "react";
import { FC, useMemo } from "react";

interface IProps {
  tableKey: number;
  openRequestModal(id: string | number): void;
}
const TooltipedRowAction = TooltipHoc(RowAction);

export const TableSection: FC<IProps> = ({ tableKey, openRequestModal }) => {
  const { data: dataArtemis } = useGetArtemisTipp();

  const handleRowClick = (rowId: string | number) => {
    openRequestModal(rowId);
  };

  const rowList = useMemo(() => {
    return dataArtemis?.map((message) => {
      return {
        id: message.messageId,
        ...message,
        actionRender: () => (
          <StyledBtnAction>
            <TooltipedRowAction renderContent={() => `Удалить текущий запрос`}>
              <SystemDeleteOutline />
            </TooltipedRowAction>
            <TooltipedRowAction renderContent={() => `Перезапрос`}>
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
      rowList={additionalHover(rowList) || []}
      onRowClick={handleRowClick}
      columnList={columnList}
      showRowsActions
    />
  );
};
