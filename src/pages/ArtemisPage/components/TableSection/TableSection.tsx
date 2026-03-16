import { columnList } from "./column";
import { StyledBtnAction } from "./TableSection.styled";
import { SystemDeleteOutline } from "@admiral-ds/icons";
import { RowAction, TooltipHoc } from "@admiral-ds/react-ui";
import { getGetReceiveMessagesRequestQueryKey } from "@entities/artemis-ticket-response-messages";
import { useGetReceiveTippMessagesResponse } from "@entities/artemis-tipp-incoming-messages";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import { TableSort } from "@shared/ui";
import { additionalHover } from "@shared/utils/utils";
import * as React from "react";
import { FC, useMemo } from "react";

interface IProps {
  openRequestModal(id: string | number): void;
}
const TooltipRowAction = TooltipHoc(RowAction);

export const TableSection: FC<IProps> = ({ openRequestModal }) => {
  const { data: dataArtemis } = useGetReceiveTippMessagesResponse({
    query: {
      refetchInterval: 5000,
    },
  });
  const { openModal } = useModalManager();

  const handleRowClick = (rowId: string | number) => {
    openRequestModal(rowId);
  };

  const openRequestDeleteModal = (id?: string) => {
    openModal("modalRequestDelete", { params: { id: id! } });
  };

  const rowList = useMemo(() => {
    if (!dataArtemis) return [];
    return dataArtemis?.map((message) => {
      return {
        id: message.messageId!,
        ...message,
        actionRender: () => (
          <StyledBtnAction>
            <TooltipRowAction
              renderContent={() => `Удалить текущий запрос`}
              onClick={() => openRequestDeleteModal(message.messageId)}
            >
              <SystemDeleteOutline />
            </TooltipRowAction>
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
      queryKey={getGetReceiveMessagesRequestQueryKey()[0]}
      rowList={additionalHover(rowList) || []}
      onRowClick={handleRowClick}
      columnList={columnList}
      showRowsActions
    />
  );
};
