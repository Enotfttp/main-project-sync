import { columnList } from "./column";
import type { DocumentListDto } from "@entities/document";
import { getGetDocumentsQueryKey, useGetDocuments } from "@entities/document";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import { TableSort } from "@shared/ui";
import { StyledChip } from "@shared/ui/Search/Search.styled";
import { additionalHover } from "@shared/utils/utils";
import * as React from "react";
import { FC, useCallback, useMemo, useRef } from "react";

const selectItems = (data: DocumentListDto) => data?.items;
const documentsQueryKey = getGetDocumentsQueryKey()[0];

interface IProps {
  listValue: React.ComponentProps<typeof StyledChip>[];
}

export const TableSection: FC<IProps> = ({ listValue }) => {
  const { openModal } = useModalManager();

  const refGroupId = useRef({});

  const { data: dataDocuments } = useGetDocuments({
    query: {
      refetchInterval: 5000,
      select: selectItems,
    },
  });

  const handleRowClick = useCallback(
    (rowId: string | number) => {
      if (refGroupId.current[rowId]) return;
      openModal("modalDocument", {
        params: { id: rowId ? String(rowId) : "new" },
      });
    },
    [openModal],
  );

  const searchItems = useMemo(
    () => listValue.map((el) => String(el.children).toLowerCase()),
    [listValue],
  );

  const rowList = useMemo(() => {
    if (!dataDocuments) return [];
    let resultData = [...dataDocuments];
    if (listValue.length > 0) {
      const filtered = dataDocuments.filter((doc) => {
        if (!doc.documentSourceGuid) return false;
        const guid = doc.documentSourceGuid.toLowerCase();
        return searchItems.some((item) => guid.includes(item));
      });
      resultData = [...filtered];
    }

    const groupArr = {};
    resultData.forEach((doc) => {
      if (!doc?.documentSourceGuid) return;
      if (!groupArr[doc.documentSourceGuid]) {
        groupArr[doc.documentSourceGuid] = [];
      }
      groupArr[doc.documentSourceGuid].push(doc.id);
    });

    refGroupId.current = groupArr;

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
  }, [dataDocuments, searchItems]);

  const finalRowList = useMemo(() => {
    return rowList ? additionalHover(rowList as never) : [];
  }, [rowList]);

  return (
    <TableSort
      greyHeader
      showDividerForLastColumn
      showBorders
      showLastRowUnderline
      virtualScroll={
        rowList?.length
          ? {
              fixedRowHeight: 40,
            }
          : undefined
      }
      queryKey={documentsQueryKey}
      rowList={finalRowList}
      onRowClick={handleRowClick}
      columnList={columnList}
      showRowsActions
      style={{
        height: rowList?.length ? "calc(100vh - 400px)" : "auto",
        maxHeight: "calc(100vh - 400px)",
        overflowX: "hidden",
      }}
    />
  );
};
