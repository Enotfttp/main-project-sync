import { columnList } from "./column";
import { StyledBtnAction } from "./TableSection.styled";
import { SystemDeleteOutline } from "@admiral-ds/icons";
import { RowAction, TooltipHoc } from "@admiral-ds/react-ui";
import { useGetArtemisTipp } from "@entities/artemisTipp/hooks";
import { useModalManager } from "@features/ModalRouting/useModalManager";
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
  const { openModal } = useModalManager();

  const handleRowClick = (rowId: string | number) => {
    openRequestModal(rowId);
  };

  const openRequestDeleteModal = (id: string) => {
    openModal("modalRequestDelete", { params: { id: id } });
  };

  const rowList = useMemo(() => {
    if (!dataArtemis) return [];
    return dataArtemis?.map((message) => {
      return {
        id: message.messageId,
        ...message,
        actionRender: () => (
          <StyledBtnAction>
            <TooltipedRowAction
              renderContent={() => `Удалить текущий запрос`}
              onClick={() => openRequestDeleteModal(message.messageId)}
            >
              <SystemDeleteOutline />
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
