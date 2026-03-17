import { columnList } from "./column";
import type { DocumentListDto } from "@entities/document";
import { getGetDocumentsQueryKey, useGetDocuments } from "@entities/document";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import { TableSort } from "@shared/ui";
import { additionalHover } from "@shared/utils/utils";
import * as React from "react";
import { FC, useCallback, useMemo } from "react";

const selectItems = (data: DocumentListDto) => data?.items;
const documentsQueryKey = getGetDocumentsQueryKey()[0];

export const TableSection: FC = () => {
  const { openModal } = useModalManager();
  const { data: dataDocuments } = useGetDocuments({
    query: {
      refetchInterval: 5000,
      select: selectItems,
    },
  });

  const handleRowClick = useCallback(
    (rowId: string | number) => {
      openModal("modalDocument", {
        params: { id: rowId ? String(rowId) : "new" },
      });
    },
    [openModal],
  );

  const rowList = useMemo(() => {
    if (!dataDocuments) return [];
    const resultData = [...dataDocuments];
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

  const finalRowList = useMemo(() => {
    return rowList ? additionalHover(rowList as never) : [];
  }, [rowList]);

  return (
    <TableSort
      greyHeader
      showDividerForLastColumn
      showBorders
      showLastRowUnderline
      queryKey={documentsQueryKey}
      rowList={finalRowList}
      onRowClick={handleRowClick}
      columnList={columnList}
      showRowsActions
    />
  );
};
