import { columnList } from "./column";
import { getGetDocumentsQueryKey, useGetDocuments } from "@entities/document";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import { TableSort } from "@shared/ui";
import { additionalHover } from "@shared/utils/utils";
import * as React from "react";
import { FC, useMemo } from "react";

export const TableSection: FC = () => {
  const { openModal } = useModalManager();
  const { data: dataDocuments } = useGetDocuments({
    query: {
      refetchInterval: 5000,
    },
  });

  const handleRowClick = (rowId: string | number) => {
    openModal("modalDocument", {
      params: { id: rowId ? String(rowId) : "new" },
    });
  };

  const rowList = useMemo(() => {
    if (!dataDocuments || !dataDocuments?.items) return [];
    const resultData = [...dataDocuments.items];
    const groupArr = {};
    resultData.forEach((doc) => {
      if (!doc?.documentSourceGuid) return;
      if (!groupArr[doc.documentSourceGuid]) {
        groupArr[doc.documentSourceGuid] = [];
      }
      groupArr[doc.documentSourceGuid].push(doc.id);
    });

    Object.entries(groupArr).forEach(([key, val]) => {
      resultData.push({
        id: key,
        expanded: true,
        groupTitle: key,
        groupRows: val,
        hover: false,
      } as never);
    });

    return resultData;
  }, [dataDocuments]);

  return (
    <TableSort
      greyHeader
      showDividerForLastColumn
      showBorders
      showLastRowUnderline
      queryKey={getGetDocumentsQueryKey()[0]}
      rowList={rowList ? additionalHover(rowList as never) : []}
      onRowClick={handleRowClick}
      columnList={columnList}
      showRowsActions
    />
  );
};
