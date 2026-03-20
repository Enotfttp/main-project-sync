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
import { FC, useCallback, useMemo } from "react";

interface IProps {
  openRequestModal(id: string | number): void;
}

const TooltipRowAction = TooltipHoc(RowAction);
const artemisQueryKey = getGetReceiveMessagesRequestQueryKey()[0];

export const TableSection: FC<IProps> = ({ openRequestModal }) => {
  const { data: dataArtemis } = useGetReceiveTippMessagesResponse({
    query: {
      refetchInterval: 5000,
    },
  });
  const { openModal } = useModalManager();

  const handleRowClick = useCallback(
    (rowId: string | number) => {
      openRequestModal(rowId);
    },
    [openRequestModal],
  );

  const openRequestDeleteModal = useCallback(
    (id?: string) => {
      openModal("modalRequestDelete", { params: { id: id! } });
    },
    [openModal],
  );

  const rowList = useMemo(() => {
    if (!Array.isArray(dataArtemis)) return [];
    return dataArtemis?.map((message) => ({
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
    }));
  }, [dataArtemis, openRequestDeleteModal]);

  const finalRowList = useMemo(() => additionalHover(rowList) || [], [rowList]);

  return (
    <TableSort
      greyHeader
      showDividerForLastColumn
      showBorders
      showLastRowUnderline
      queryKey={artemisQueryKey}
      rowList={finalRowList}
      onRowClick={handleRowClick}
      columnList={columnList}
      showRowsActions
    />
  );
};
