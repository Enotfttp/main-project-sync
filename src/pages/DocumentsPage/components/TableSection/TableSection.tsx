import { columnList } from "./column";
import { getGetDocumentsQueryKey, useGetDocuments } from "@entities/document";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import { TableSort } from "@shared/ui";
import { additionalHover } from "@shared/utils/utils";
import * as React from "react";
import { FC, useMemo } from "react";

const test = {
  items: [
    {
      id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      documentSourceGuid: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
      payerAccountCode: "40702810000000001234",
      priority: 100,
      eventType: "PACKAGE_ACTIVATION",
      status: "DELIVERED",
      orderStatus: "ACCEPTED",
      docType: "PT_COM",
      vkus: "VKUS001",
      vkusPattern: "PT_*",
      nameTs: "Пакет комиссий Базовый",
      amountFullCur: 15000.5,
      amountCur: 15000.5,
      vatDocumentVatRate: 20,
      vatDocumentAmountNdsCur: 2500.08,
      documentDate: "2025-03-01",
      processEndDate: "2025-12-31",
      processAccDate: "2025-03-15",
      executionDateTime: "2025-03-10T14:30:00.000Z",
      availableAt: "2025-03-10T12:00:00.000Z",
      paramsPkgQueueCompleteDate: "2025-03-10T13:00:00.000Z",
    },
    {
      id: "c3d4e5f6-a7b8-9012-cdef-123456789012",
      documentSourceGuid: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
      payerAccountCode: "40702810000000005678",
      priority: 200,
      eventType: "OPTION_ACTIVATION",
      status: "SENT",
      orderStatus: "QUEUE",
      docType: "PT_COMNDS",
      nameTs: "Доп. опция Консультации",
      amountFullCur: 5000.0,
      documentDate: "2025-03-05",
      processEndDate: "2025-06-30",
    },
    {
      id: "d4e5f6a7-b8c9-0123-def0-234567890123",
      documentSourceGuid: "e5f6a7b8-c9d0-1234-ef01-345678901234",
      payerAccountCode: "40702810000000009999",
      priority: 50,
      eventType: "PACKAGE_PROLONGATION",
      status: "CREATED",
      orderStatus: "CREATED",
      docType: "UNIVERSALDOC",
      amountFullCur: 32000.0,
      documentDate: "2025-03-12",
    },
  ],
};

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
        expanded: false,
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
      rowList={additionalHover(rowList) || []}
      onRowClick={handleRowClick}
      columnList={columnList}
      showRowsActions
    />
  );
};
