import { Column } from "@admiral-ds/react-ui";
import { mapEventType, mapResultType } from "@entities/request/model";
import { RequestStatusTag } from "@entities/request/ui";
import { normalizedDate } from "@shared/lib";
import React from "react";

export const columnList: Column[] = [
  {
    name: "requestId",
    title: "Идентификатор",
    width: "20%",
    sortable: true,
  },
  {
    name: "requestDate",
    title: "Дата поступления",
    width: "20%",
    sortable: true,
    renderCell: (date) => {
      return normalizedDate(date);
    },
  },
  {
    name: "eventType",
    title: "Тип события",
    width: "20%",
    sortable: true,
    renderCell: (status) => {
      return mapEventType(status);
    },
  },
  {
    name: "requestStatus",
    title: "Статус запроса",
    width: "20%",
    sortable: true,
    renderCell(status) {
      return <RequestStatusTag status={status} />;
    },
  },
  {
    name: "resultType",
    title: "Результат обработки",
    width: "20%",
    sortable: true,
    renderCell(status) {
      return mapResultType(status);
    },
  },
];
